// Run with authorized, pinned source files obtained outside this module; no downloads or credentials.
function parseAggregate(text,folder,sha) {
 function csv(line){let a=[],v="",q=false;for(let i=0;i<line.length;i++){let c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++}else q=!q}else if(c===','&&!q){a.push(v);v=""}else v+=c;}a.push(v);if(q)throw Error("csv unclosed");return a;}
 let l=text.trimEnd().split(/\r?\n/),asof=l[0].match(/as of (\d{4}-\d\d-\d\d)/)?.[1];
 if(!asof||l[1]!=="ticker,name_en,market,last_close,f_1d_sh,f_5d_sh,f_5d_val,f_20d_sh,f_20d_val,i_1d_sh,i_5d_sh,i_20d_sh") throw Error("schema mismatch");
 let rows=l.slice(2).map(csv);if(rows.some(x=>x.length!==12))throw Error("row width");
 const valid=x=>/^\d{6}$/.test(x[0])&&["KOSPI","KOSDAQ"].includes(x[2])&&[3,4,5,9,10].every(i=>x[i]!==""&&Number.isFinite(+x[i]));
 return {date:folder,asof,sha,dups:rows.length-new Set(rows.map(x=>x[0])).size,bad:rows.filter(x=>!valid(x)).length,count:rows.length,rows:rows.filter(valid).map(x=>[x[0],x[2]==="KOSPI"?0:1,+x[3],+x[4],+x[5],+x[10],+x[9]])};
}

function runFlow(calendar,audit,days) {
 const names=["ALL","Fpos","Fneg","Fhi","Flo","Ipos","Pup","Pnotup","Ipos_Pup","Ipos_Pnotup","Fpos_Ipos","Fhi_Ipos","Fhi_Ipos_Pup","Fhi_Ipos_Pnotup","Flo_Ineg","Flo_Ineg_Pup"];
 const cmp={Fpos:"ALL",Fneg:"ALL",Fhi:"ALL",Flo:"ALL",Ipos:"ALL",Pup:"ALL",Pnotup:"ALL",Ipos_Pup:"Pup",Ipos_Pnotup:"Pnotup",Fpos_Ipos:"Ipos",Fhi_Ipos:"Ipos",Fhi_Ipos_Pup:"Ipos_Pup",Fhi_Ipos_Pnotup:"Ipos_Pnotup",Flo_Ineg:"ALL",Flo_Ineg_Pup:"Pup"};
 let by=new Map;for(const a of audit){if(!by.has(a.asof))by.set(a.asof,[]);by.get(a.asof).push(a);}
 const m=calendar.map(date=>{let a=by.get(date);if(!a||new Set(a.map(x=>x.sha)).size!==1||a.some(x=>x.dups))return null;return new Map(days[a[0].date].rows.map(x=>[x[0],x]))});
 let trace={signals:0,candidate:0,priorMissing:0,invalidPrice:0,boardMismatch:0,fMismatch:0,iMismatch:0,bothMismatch:0,zeroDenominator:0,qualifiedAtSignal:0,futureMissing:0,valid:0,completeFuture:0,jump:0,samePriceAllFuture:0,dates:[]};let rows=[];
 const cell=(vals)=>{let n=vals.length;if(!n)return null;let s=[0,0,0,0,0,0,0,0];for(let v of vals){let net5=(1+v)*(1-.0005)/(1+.0005)-1;let net25=(1+v)*(1-.0025)/(1+.0025)-1;s[0]+=v;s[1]+=v>0;s[2]+=v===0;s[3]+=net5;s[4]+=net5>0;s[5]+=net25;s[6]+=net25>0;s[7]+=v<0;}return {n,mean:s[0]/n,win:s[1]/n,zero:s[2]/n,net5:s[3]/n,win5:s[4]/n,net25:s[5]/n,win25:s[6]/n,loss:s[7]/n}};
 for(let t=5;t+6<m.length;t++){
   if(![t-5,t-4,t-3,t-2,t-1,t,t+1,t+2,t+6].every(k=>m[k]))continue;
   trace.signals++;let ds={date:calendar[t],prior:0,qualified:0,valid:0};let vals=Array.from({length:2},()=>Array.from({length:2},()=>Object.fromEntries(names.map(n=>[n,[]]))));let sens=Array.from({length:2},()=>Array.from({length:2},()=>Object.fromEntries(names.map(n=>[n,[]]))));
   for(let [ticker,x] of m[t]){
     trace.candidate++;ds.prior++;let prev=Array.from({length:6},(_,i)=>m[t-5+i].get(ticker));if(prev.some(x=>!x)){trace.priorMissing++;continue}if(prev.some(y=>y[1]!==x[1])){trace.boardMismatch++;continue}if(prev.some(y=>y[2]<=0)){trace.invalidPrice++;continue}
     let f=prev.slice(1).reduce((s,y)=>s+y[3],0),i=prev.slice(1).reduce((s,y)=>s+y[6],0),den=prev.slice(1).reduce((s,y)=>s+Math.abs(y[3]),0);let fm=f!==x[4],im=i!==x[5];if(fm)trace.fMismatch++;if(im)trace.iMismatch++;if(fm&&im)trace.bothMismatch++;if(fm||im)continue;if(!den){trace.zeroDenominator++;continue;}
     trace.qualifiedAtSignal++;ds.qualified++;
     let fut=[m[t+1].get(ticker),m[t+2].get(ticker),m[t+6].get(ticker)];if(fut.some(y=>!y||y[1]!==x[1]||y[2]<=0)){trace.futureMissing++;continue;}
     trace.valid++;ds.valid++;
     let full=Array.from({length:6},(_,k)=>m[t+1+k]?.get(ticker));let complete=full.every(y=>y&&y[1]===x[1]&&y[2]>0);let jump=false;if(complete){trace.completeFuture++;jump=full.slice(1).some((y,k)=>Math.abs(y[2]/full[k][2]-1)>.35);if(jump)trace.jump++;if(full.every(y=>y[2]===full[0][2]))trace.samePriceAllFuture++;}
     let Fpos=f>0,Fneg=f<0,Fhi=f/den>=.5,Flo=f/den<=-.5,Ipos=i>0,Ineg=i<0,Pup=x[2]>prev[0][2],Pn=!Pup;
     let tag={ALL:true,Fpos,Fneg,Fhi,Flo,Ipos,Pup,Pnotup:Pn,Ipos_Pup:Ipos&&Pup,Ipos_Pnotup:Ipos&&Pn,Fpos_Ipos:Fpos&&Ipos,Fhi_Ipos:Fhi&&Ipos,Fhi_Ipos_Pup:Fhi&&Ipos&&Pup,Fhi_Ipos_Pnotup:Fhi&&Ipos&&Pn,Flo_Ineg:Flo&&Ineg,Flo_Ineg_Pup:Flo&&Ineg&&Pup};
     let rr=[fut[1][2]/fut[0][2]-1,fut[2][2]/fut[0][2]-1];for(let z=0;z<2;z++)for(let n of names)if(tag[n]){vals[z][x[1]][n].push(rr[z]);if(complete&&!jump)sens[z][x[1]][n].push(rr[z]);}
   }
   trace.dates.push(ds);
   for(let z=0;z<2;z++)for(let board=0;board<2;board++)for(let [type,v] of [["primary",vals],["sensitivity",sens]]){let cells=Object.fromEntries(names.map(n=>[n,cell(v[z][board][n])]));for(let n of names){let a=cells[n];if(a){a.excess=a.mean-cells.ALL.mean;let b=cells[cmp[n]];a.delta=b?a.mean-b.mean:null;a.deltaWin=b?a.win-b.win:null;}}rows.push({date:calendar[t],t,segment:t<=58?"early":"late",h:z===0?1:5,board:board===0?"KOSPI":"KOSDAQ",type,cells});}
 }
 function aggregate(sel){return Object.fromEntries(names.map(n=>{let xs=sel.map(x=>x.cells[n]).filter(Boolean),nc=xs.length;const mean=k=>{let y=xs.map(x=>x[k]).filter(v=>v!=null);return y.length?y.reduce((s,v)=>s+v,0)/y.length:null;};return [n,{cells:nc,n:xs.reduce((s,x)=>s+x.n,0),mean:mean("mean"),win:mean("win"),zero:mean("zero"),loss:mean("loss"),net5:mean("net5"),win5:mean("win5"),net25:mean("net25"),win25:mean("win25"),excess:mean("excess"),delta:mean("delta"),deltaWin:mean("deltaWin"),positiveExcessCells:xs.filter(x=>x.excess>0).length,positiveDeltaCells:xs.filter(x=>x.delta>0).length}]}))}
 let agg={};for(let type of ["primary","sensitivity"])for(let h of [1,5])for(let segment of ["all","early","late"])for(let board of ["all","KOSPI","KOSDAQ"]){let s=rows.filter(x=>x.type===type&&x.h===h&&(segment==="all"||x.segment===segment)&&(board==="all"||x.board===board));agg[[type,h,segment,board].join("/")]=aggregate(s);}
 let blocks={};for(let x of rows.filter(x=>x.h===5&&x.type==="primary")){let b=Math.floor(x.t/5);(blocks[b]??=[]).push(x);}let bs=Object.fromEntries(Object.entries(blocks).map(([k,v])=>[k,aggregate(v)]));
 let coverage=Object.fromEntries(trace.dates.map(x=>[x.date,x.valid/x.prior]));let coverageAgg={};for(let h of [1,5])for(let segment of ["all","early","late"])for(let board of ["all","KOSPI","KOSDAQ"]){let ss=rows.filter(x=>x.type==="primary"&&x.h===h&&coverage[x.date]>=.9&&(segment==="all"||x.segment===segment)&&(board==="all"||x.board===board)&&x.cells.ALL?.n>=500);coverageAgg[[h,segment,board].join("/")]=aggregate(ss);}return {trace,agg,bs,comparators:cmp,coverageAgg};
}
export {parseAggregate,runFlow};
