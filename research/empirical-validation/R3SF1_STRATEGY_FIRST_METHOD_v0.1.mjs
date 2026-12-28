// R3-SF1, no external dependency. Requires separately obtained pinned public source CSV files.
// node R3SF1_STRATEGY_FIRST_METHOD_v0.1.mjs <replication package root> [plan] [amendment]
import {readFileSync} from "node:fs";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";

function runStudy(plan,amend,raw,hash){
 const assert=(cond,msg)=>{if(!cond)throw Error(msg)},avg=x=>x.reduce((s,y)=>s+y,0)/x.length,pct=x=>x*100,rr=x=>Number.isFinite(x)?+x.toFixed(6):null;
 function next(d){let y=Math.floor(d/100),m=d%100;return m===12?(y+1)*100+1:y*100+m+1}
 function dates(a,z){let d=[];for(let k=a;k<=z;k=next(k))d.push(k);return d}
 const common=dates(plan.periods.warmupStart,amend.secondary.end), evalDates=common.filter(d=>d>=plan.periods.evalStart),periods=[["primary",plan.periods.evalStart,plan.periods.end],...plan.periods.eras,["secondary",amend.secondary.start,amend.secondary.end]];
 let manifest=[],panels={};
 function loadFile(f){
  let s=raw[f.path];assert(typeof s==="string",f.path+" missing");assert(s.length===f.bytes,f.path+" byte size");assert(hash(s)===f.sha,f.path+" blob hash");
  let [head,...rows]=s.trimEnd().split(/\r?\n/);let header=head.split(",").map(t=>t.trim()), data=new Map(),prev=0;
  for(let line of rows){let cols=line.split(",").map(t=>t.trim());assert(cols.length===header.length,"width "+f.path);assert(/^\d{6}$/.test(cols[0]),"month");let d=+cols[0];assert(d%100>=1&&d%100<=12&&d>prev,"date ordering");prev=d;let vals=cols.slice(1).map(v=>v===""?NaN:Number(v));data.set(d,vals)}
  for(let d of common){let v=data.get(d);assert(v&&v.every(x=>Number.isFinite(x)&&x!==-99.99&&x!==-999&&x>-100),"missing/sentinel "+f.path+" "+d)}
  manifest.push({...f,header,sourceRows:rows.length,first:+rows[0].split(",")[0],last:+rows.at(-1).split(",")[0],usedMonths:common.length,valid:true});return{header,data}
 }
 for(let f of plan.source.files)panels[f.path]=loadFile(f);
 let factor=panels[plan.source.files[3].path];assert(JSON.stringify(factor.header)===JSON.stringify(["Date","Mkt-RF","SMB","HML","RF"]),"factor schema");const market=common.map(d=>{let v=factor.data.get(d);return (v[0]+v[3])/100}),rf=common.map(d=>factor.data.get(d)[3]/100);
 function regime(i,m){assert(i>=12,"warmup");return m.slice(i-12,i).reduce((p,x)=>p*(1+x),1)>1?1:0}
 let i0=common.indexOf(evalDates[0]),gate=common.map((d,i)=>i>=12?regime(i,market):null);let prefix=0;for(let i=i0;i<common.length;i++){assert(regime(i,market)===regime(i,market.slice(0,i)),"prefix leakage");prefix++}
 function decode(label,axis){if(label==="Lo"+axis||label===axis+"1")return 1;if(label==="Hi"+axis||label===axis+"5")return 5;for(let k=2;k<=4;k++)if(label===axis+k)return k;throw Error("bad axis "+label+" "+axis)}
 function grid(f){let p=panels[f.file];assert(p.header[0]==="Date"&&p.header.length===26,"grid headers");let cells=p.header.slice(1).map((s,i)=>{let a=s.split(/\s+/);assert(a.length===2,"coords");return{i,x:decode(a[0],f.axis1),y:decode(a[1],f.axis2)}});assert(new Set(cells.map(z=>z.x+","+z.y)).size===25,"duplicate cells");let group={all25:cells,first_good:cells.filter(z=>f.good1.includes(z.x)),second_good:cells.filter(z=>f.good2.includes(z.y)),both_good:cells.filter(z=>f.good1.includes(z.x)&&f.good2.includes(z.y)),both_bad:cells.filter(z=>f.bad1.includes(z.x)&&f.bad2.includes(z.y)),first_good_second_bad:cells.filter(z=>f.good1.includes(z.x)&&f.bad2.includes(z.y)),first_bad_second_good:cells.filter(z=>f.bad1.includes(z.x)&&f.good2.includes(z.y))};assert(Object.values(group).map(x=>x.length).join(",")==="25,10,10,4,4,4,4","group counts");let rets=common.map(d=>p.data.get(d).map(x=>x/100));return{group,rets,cells}}
 function step(prev,target,returns,cost){assert(prev.length===target.length&&target.length===returns.length,"length");assert(Math.abs(avg(target)*target.length-1)<1e-10&&Math.abs(avg(prev)*prev.length-1)<1e-10,"weights");let turn=.5*target.reduce((s,x,i)=>s+Math.abs(x-prev[i]),0),fee=cost*turn,gross=target.reduce((s,w,i)=>s+w*(1+returns[i]),0);assert(gross>0&&fee<1,"wealth");let next=target.map((w,i)=>w*(1+returns[i])/gross);assert(Math.abs(next.reduce((s,x)=>s+x,0)-1)<1e-9,"reconcile");return{net:(1-fee)*gross-1,turn,fee,next}}
 function stats(rows){let nav=1,hi=1,dd=0;for(let x of rows){nav*=1+x.ret;hi=Math.max(hi,nav);dd=Math.max(dd,1-nav/hi)}let mean=avg(rows.map(x=>x.ret)),vol=Math.sqrt(avg(rows.map(x=>(x.ret-mean)**2))*12);return{months:rows.length,cagr_pct:rr(pct(nav**(12/rows.length)-1)),mean_month_pct:rr(pct(mean)),positive_month_pct:rr(pct(rows.filter(x=>x.ret>0).length/rows.length)),beat_rf_month_pct:rr(pct(rows.filter(x=>x.ret>x.rf).length/rows.length)),mdd_monthend_pct:rr(pct(dd)),vol_annual_pct:rr(pct(vol)),mean_risky_target_pct:rr(pct(avg(rows.map(x=>x.exposure)))),cash_months:rows.filter(x=>x.exposure===0).length,mean_turnover_pct:rr(pct(avg(rows.map(x=>x.turn)))),total_fee_fraction_sum_pct:rr(pct(rows.reduce((s,x)=>s+x.fee,0))),terminal_multiple:rr(nav)}}
 function simulate(id,sel,rs,inds,allocation,bps){
  let prev=Array(rs[0].length+1).fill(0);prev[prev.length-1]=1;let rows=[];
  for(let i=i0;i<common.length;i++){let exposure=allocation==="full"?1:allocation==="half"?.5:gate[i];let weights=rs[i].map((_,j)=>inds.includes(j)?exposure/inds.length:0);weights.push(1-exposure);let s=step(prev,weights,[...rs[i],rf[i]],bps/10000);prev=s.next;rows.push({date:common[i],ret:s.net,rf:rf[i],exposure,turn:s.turn,fee:s.fee})}
  return{id,sel,allocation,bps,periods:Object.fromEntries(periods.map(([n,a,b])=>[n,stats(rows.filter(x=>x.date>=a&&x.date<=b))]))}
 }
 function compare(f,g){let series=Object.fromEntries(Object.entries(g.group).map(([k,v])=>[k,g.rets.map(row=>avg(v.map(z=>row[z.i])))]));let pairs=[["first_good","all25"],["second_good","all25"],["both_good","all25"],["both_good","first_good"],["both_good","second_good"],["both_good","both_bad"],["both_good","first_good_second_bad"],["both_good","first_bad_second_good"]];return pairs.map(([a,b])=>({family:f.id,a,b,periods:Object.fromEntries(periods.map(([name,start,end])=>{let idx=common.map((d,i)=>[d,i]).filter(([d])=>d>=start&&d<=end).map(([,i])=>i),d=idx.map(i=>series[a][i]-series[b][i]);return[name,{n:d.length,mean_delta_month_pp:rr(pct(avg(d))),higher_month_pct:rr(pct(d.filter(x=>x>0).length/d.length))}]}))}))}
 let results=[],comparisons=[],cellStats=[];
 for(let f of plan.families){let g=grid(f);for(let sel of plan.selection)for(let al of plan.allocation)for(let bps of [0,25])results.push(simulate(f.id,sel,g.rets,g.group[sel].map(z=>z.i),al,bps));comparisons.push(...compare(f,g));cellStats.push({family:f.id,cells:g.cells.map(z=>({x:z.x,y:z.y,primary_mean_pct:rr(pct(avg(g.rets.filter((_,i)=>common[i]>=plan.periods.evalStart&&common[i]<=plan.periods.end).map(row=>row[z.i])))),secondary_mean_pct:rr(pct(avg(g.rets.filter((_,i)=>common[i]>=amend.secondary.start).map(row=>row[z.i]))))}))})}
 for(let al of plan.allocation)for(let bps of [0,25])results.push(simulate("MARKET","market",market.map(x=>[x]),[0],al,bps));
 assert(results.length===96,"policy count");
 let check=[];
 function test(name,pass){assert(pass,name);check.push({name,pass})}
 let t=step([0,1],[0,1],[.4,.005],.0025);test("all cash receives RF/no turnover",Math.abs(t.net-.005)<1e-9&&t.turn===0);
 t=step([0,1],[1,0],[.1,0],.0025);test("enter charges one-way cost",Math.abs(t.net-(.9975*1.1-1))<1e-9&&t.turn===1);
 t=step([.5,.5],[.5,.5],[.1,-.1],0);test("drift then 5% turnover",Math.abs(step(t.next,[.5,.5],[0,0],0).turn-.05)<1e-9);
 test("gate causal, current month not consulted",regime(12,Array(12).fill(.01).concat(-.99))===1&&regime(12,Array(12).fill(-.01).concat(.99))===0);
 return{manifest,primaryMonths:evalDates.filter(d=>d<=plan.periods.end).length,secondaryMonths:evalDates.filter(d=>d>=amend.secondary.start).length,totalMonths:evalDates.length,prefixChecks:prefix,fixtures:check,results,comparisons,cellStats}
}

const dir=dirname(fileURLToPath(import.meta.url)),root=process.argv[2];if(!root)throw Error("Pinned replication source root required");
const plan=JSON.parse(readFileSync(process.argv[3]??join(dir,"R3SF1_STRATEGY_FIRST_PREREGISTRATION_v0.1.json"),"utf8")),amend=JSON.parse(readFileSync(process.argv[4]??join(dir,"R3SF1_STRATEGY_FIRST_PREREGISTRATION_AMENDMENT_v0.1.json"),"utf8")),raw={};for(let f of plan.source.files){let b=readFileSync(join(root,f.path));if(b.length!==f.bytes)throw Error("bytes "+f.path);raw[f.path]=b.toString("utf8")}
const hash=s=>{let b=Buffer.from(s,"utf8");return createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex")};
let r=runStudy(plan,amend,raw,hash),r2=runStudy(plan,amend,raw,hash);r.deterministicRepeat=JSON.stringify(r)===JSON.stringify(r2);console.log(JSON.stringify(r));
