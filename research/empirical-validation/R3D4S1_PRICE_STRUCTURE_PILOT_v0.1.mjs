// Original research code, exact pilot logic run in V8, no external code copied.
// Run: node R3D4S1_PRICE_STRUCTURE_PILOT_v0.1.mjs /authorized/local/archived-dataset /local/output
// Uses the pinned source's raw Git blobs; no network or install. Does not write to source.
// Historical proxy only (not a broker execution system). See research report limitations.
import { readFileSync,writeFileSync,mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
export function structurePilot(inputs) {
  const excluded=new Set(["2010-04-26","2010-11-19"]), blocked=new Set(["2010-04-27","2010-11-22"]);
  const gapDates=[...excluded].sort();
  const start="2006-01-03",end="2017-11-10", fee=0.001, horizon=5;
  const prior=new Set(["AAPL","MSFT","IBM","JPM","BAC","XOM","CVX","WMT","KO","PFE","JNJ","GE"]);
  const cohort=t=>prior.has(t)?"prior12":"added12";
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length, round=x=>Number.isFinite(x)?+x.toFixed(6):null;
  function parse(input) {
    return input.rows.map(s=>{let [date,o,h,l,c,v]=s.split(",");return {date,o:+o,h:+h,l:+l,c:+c,v:+v}}).filter(x=>!excluded.has(x.date)).map((x,i,a)=>{if(!(x.h>=Math.max(x.c,x.o)&&x.l<=Math.min(x.c,x.o)&&x.l>0&&x.v>0&&(i===0||x.date>a[i-1].date)))throw Error("invalid "+input.ticker+" "+x.date);return x});
  }
  function crossGap(a,b){return gapDates.some(d=>a<d&&d<b)}
  function features(a){
    let piv=[],lastVcpId=null,lastPivotId=null,out=[],mid=Array(a.length).fill(null),upper=Array(a.length).fill(null),pivsnap=[],sma200=Array(a.length).fill(null); 
    for(let t=0;t<a.length;t++){
      let x=a[t];
      if(t>=19){let m=a.slice(t-19,t+1).map(x=>x.c);mid[t]=mean(m);upper[t]=mid[t]+2*Math.sqrt(mean(m.map(c=>(c-mid[t])**2)));}
      if(t>=199)sma200[t]=mean(a.slice(t-199,t+1).map(x=>x.c));
      if(t>=220&&x.date>=start){
        let p=a[t-1],w=a.slice(t-20,t),R=Math.max(...w.map(x=>x.h)),S=Math.min(...w.map(x=>x.l)),rv=x.v/mean(w.map(x=>x.v)),vb=rv>=1.5?"high":rv<=.8?"low":"middle",clv=x.h>x.l?(x.c-x.l)/(x.h-x.l):null;
        let prev=a.slice(t-50,t),m50=mean(prev.map(x=>x.c)),m150=mean(a.slice(t-150,t).map(x=>x.c)),m200=sma200[t-1];
        let stage=p.c>m50&&m50>m150&&m150>m200&&m200>sma200[t-21];
        const save=(family,group,extra={})=>out.push({t,date:x.date,family,group,rv,vb,clv,stage,...extra});
        // Rolling levels frozen at t-1; two-sided sweep excluded. No threshold treated as a confirmed top/bottom.
        if(x.h>R&&x.l>=S)save("rolling_level",x.c>R?"resistance_close_break":"resistance_reject");
        if(x.l<S&&x.h<=R)save("rolling_level",x.c<S?"support_close_break":"support_reclaim");
        // Require only past-confirmed pivots. Snapshot state before processing t's confirmed pivot.
        const recent=piv.slice(-4);
        if(recent.length===4&&recent.map(p=>p.kind).join("")==="HLHL"){
          const [h1,l1,h2,l2]=recent;
          const d1=(h1.price-l1.price)/h1.price,d2=(h2.price-l2.price)/h2.price;
          const closeBreak=p.c<=h2.price&&x.c>h2.price;
          const stable=(l2.confirm<=t-1&&t-h1.i<=80&&t-l2.i<=30&&h2.price>=h1.price*.92&&h2.price<=h1.price*1.08&&l2.price>l1.price&&d1>0&&d2>0);
          const id=recent.map(q=>q.i).join(",");
          if(stable&&closeBreak&&lastPivotId!==id){
            lastPivotId=id;
            const v1=mean(a.slice(h1.i+1,l1.i+1).map(q=>q.v)),v2=mean(a.slice(h2.i+1,l2.i+1).map(q=>q.v));
            const contract=d2/d1<=.75,dry=v2/v1<=.8;
            save("swing_pivot","near_two_peak_higher_low",{contract,dry,d1,d2,legVolumeRatio:v2/v1,anchor:id,pivotConfirmedAt:l2.confirm,stage});
            if(contract&&lastVcpId!==id){lastVcpId=id;save("vcp",dry?"contract_dry":"contract_not_dry",{contract,dry,d1,d2,legVolumeRatio:v2/v1,anchor:id,pivotConfirmedAt:l2.confirm,stage});}
          }
        }
        if(upper[t]!==null&&upper[t-1]!==null&&p.c<=upper[t-1]&&x.c>upper[t])save("bollinger","upper_close_cross");
      }
      // At t close, j=t-2 is known only now. A dual pivot is ambiguous so skip.
      if(t>=4){
        const j=t-2, window=a.slice(j-2,j+3), q=a[j], others=window.filter((_,k)=>k!==2);
        const high=others.every(z=>q.h>z.h),low=others.every(z=>q.l<z.l);
        if(high!==low){
          const z={kind:high?"H":"L",price:high?q.h:q.l,i:j,confirm:t};
          if(piv.length&&piv.at(-1).kind===z.kind){
            const prev=piv.at(-1);if(z.kind==="H"?z.price>prev.price:z.price<prev.price)piv[piv.length-1]=z;
          }else piv.push(z);
        }
      }
      pivsnap.push(piv.slice(-4).map(q=>[q.kind,q.i,q.confirm,q.price]));
    }
    return {out,mid,pivsnap};
  }
  let events=[],trades=[],check={assets:0,prefix:0,pivotAvailability:0,gapExcluded:0,bbGapExcluded:0,bbBlocked:0},counts={};
  for(const inp of inputs){
    const a=parse(inp),f=features(a);check.assets++;
    for(const cut of [800,1600,2400]){
      if(cut>=a.length)continue;let ff=features(a.slice(0,cut));
      if(JSON.stringify(ff.out)!==JSON.stringify(f.out.filter(e=>e.t<cut))||JSON.stringify(ff.pivsnap)!==JSON.stringify(f.pivsnap.slice(0,cut)))throw Error("prefix mismatch "+inp.ticker+" "+cut);check.prefix++;
    }
    for(const q of f.out){
      if(q.pivotConfirmedAt!==undefined){if(q.pivotConfirmedAt>=q.t)throw Error("pivot leaked");check.pivotAvailability++}
      let i=q.t+1,j=i+horizon;if(j>=a.length||blocked.has(a[i].date)||crossGap(a[q.t].date,a[j].date)){check.gapExcluded++;continue;}
      let e=a[i].o,x=a[j].o,mfe=Math.max(...a.slice(i,j).map(b=>b.h))/e-1,mae=Math.min(...a.slice(i,j).map(b=>b.l))/e-1;
      // A later failure is label only, never used as prior signal filter.
      let r20=Math.max(...a.slice(q.t-20,q.t).map(b=>b.h)), fail=q.group==="resistance_close_break"?a.slice(q.t+1,q.t+4).some(b=>b.c<r20):null;
      events.push({...q,ticker:inp.ticker,cohort:cohort(inp.ticker),entryDate:a[i].date,exitDate:a[j].date,net:(x/e*(1-fee)/(1+fee)-1)*100,mfe:mfe*100,mae:mae*100,fail3:fail});
    }
    // Screenshot's upper close-cross -> hold until close below middle -> next open.
    // This is NOT the final strategy: no hard stop, no size other than independent trades. A single active position per ticker.
    let busy=-1;
    for(const q of f.out.filter(q=>q.family==="bollinger")){
      let i=q.t+1;if(i>=a.length||i<=busy)continue;
      if(blocked.has(a[i].date)){check.bbBlocked++;continue;}
      let j=i;while(j<a.length-1&&a[j].c>=f.mid[j])j++;
      let k=Math.min(j+1,a.length-1); if(k<=i)continue;
      busy=k;
      if(crossGap(a[q.t].date,a[k].date)){check.bbGapExcluded++;continue;}
      trades.push({ticker:inp.ticker,cohort:cohort(inp.ticker),entryDate:a[i].date,exitDate:a[k].date,terminalExit:j>=a.length-1,bars:k-i,net:(a[k].o/a[i].o*(1-fee)/(1+fee)-1)*100,stage:q.stage,vb:q.vb});
    }
  }
  function stats(list){if(!list.length)return {n:0};const n=list.length,win=list.filter(e=>e.net>0).length;return {n,active:new Set(list.map(x=>x.ticker)).size,meanNetPct:round(mean(list.map(x=>x.net))),winPct:round(100*win/n),medianNetPct:round([...list].sort((a,b)=>a.net-b.net)[Math.floor((n-1)/2)].net),meanMfePct:list[0].mfe===undefined?undefined:round(mean(list.map(x=>x.mfe))),meanMaePct:list[0].mae===undefined?undefined:round(mean(list.map(x=>x.mae))),fail3Pct:list[0].fail3===true||list[0].fail3===false?round(100*list.filter(x=>x.fail3).length/n):undefined,meanHold:list[0].bars===undefined?undefined:round(mean(list.map(x=>x.bars))),terminalExit:list[0].bars===undefined?undefined:list.filter(x=>x.terminalExit).length}}
  let result={checks:check,counts:{events:events.length,trades:trades.length},rolling:[],vcp:[],bollinger:[]};
  for(const c of ["prior12","added12"]){
    for(const g of ["resistance_close_break","resistance_reject","support_close_break","support_reclaim"]){
      for(const vb of ["low","middle","high"]){let arr=events.filter(e=>e.cohort===c&&e.family==="rolling_level"&&e.group===g&&e.vb===vb);result.rolling.push({c,g,vb,...stats(arr)});}
    }
    for(const g of ["all","contract","contract_dry","contract_dry_stage","contract_dry_stage_high_volume","noncontract"]){
      const arr=events.filter(e=>e.cohort===c&&e.family==="swing_pivot"&&(g==="all"||g==="contract"&&e.contract||g==="contract_dry"&&e.contract&&e.dry||g==="contract_dry_stage"&&e.contract&&e.dry&&e.stage||g==="contract_dry_stage_high_volume"&&e.contract&&e.dry&&e.stage&&e.vb==="high"||g==="noncontract"&&!e.contract));result.vcp.push({c,g,...stats(arr)});
    }
    result.bollinger.push({c,...stats(trades.filter(x=>x.cohort===c))});
  }
  return {result,events,trades};
}
export function highVolumeCloseLocation(p){
  let rows=[];
  for(const c of ["prior12","added12"])for(const g of ["resistance_close_break","resistance_reject","support_close_break","support_reclaim"])for(const pos of ["lowClose","middle","highClose"]){
    let a=p.events.filter(x=>x.family==="rolling_level"&&x.cohort===c&&x.group===g&&x.vb==="high"&&x.clv!=null&&(x.clv<=.35?"lowClose":x.clv>=.65?"highClose":"middle")===pos);
    if(!a.length)continue;
    rows.push({c,g,pos,n:a.length,meanNetPct:+(a.reduce((s,x)=>s+x.net,0)/a.length).toFixed(6),fail3Pct:g==="resistance_close_break"?+(100*a.filter(x=>x.fail3).length/a.length).toFixed(6):null});
  }
  return rows;
}
const pinned = {
  "AAPL": {
    "path": "Stocks/aapl.us.txt",
    "sha": "26ccd86e42188ef7cb66c294486aa22b73a8c410"
  },
  "MSFT": {
    "path": "Stocks/msft.us.txt",
    "sha": "394efa0e43af2ff7581bb42f5db714ef0b4d1ccb"
  },
  "IBM": {
    "path": "Stocks/ibm.us.txt",
    "sha": "e0530eaf3cb338739b4de37b08ad7de3edeae929"
  },
  "JPM": {
    "path": "Stocks/jpm.us.txt",
    "sha": "0087c5a2248b4fc4ec55bffcab7c78e67bffcc8b"
  },
  "BAC": {
    "path": "Stocks/bac.us.txt",
    "sha": "6a341dfba37717274655f46abb75d6bac49726f0"
  },
  "XOM": {
    "path": "Stocks/xom.us.txt",
    "sha": "46647fb0b14bbdcbfa0ab3d238979e4429e4b54d"
  },
  "CVX": {
    "path": "Stocks/cvx.us.txt",
    "sha": "dde843bc38f41c1d261eb2d3bb563ebdd61770f7"
  },
  "WMT": {
    "path": "Stocks/wmt.us.txt",
    "sha": "521337da65b7e2e223e191edc2e27670c5ca6d67"
  },
  "KO": {
    "path": "Stocks/ko.us.txt",
    "sha": "62710551f4f774cb32e762a9602e7d0e7795ec21"
  },
  "PFE": {
    "path": "Stocks/pfe.us.txt",
    "sha": "e5a473f40122ba19126bb0df90f1aafb183da79c"
  },
  "JNJ": {
    "path": "Stocks/jnj.us.txt",
    "sha": "381cd3ca464b6095b3edcc508cb57bcbdc8f0c86"
  },
  "GE": {
    "path": "Stocks/ge.us.txt",
    "sha": "261cc113052de98ed8f284ed4f27ee6b0a071586"
  },
  "PG": {
    "path": "Stocks/pg.us.txt",
    "sha": "a02b32cdb3dd535e5f19bce41b50464a13f80d4f"
  },
  "CAT": {
    "path": "Stocks/cat.us.txt",
    "sha": "7b10674b089d0465baaeecd0dc69aabd713ad4e8"
  },
  "DIS": {
    "path": "Stocks/dis.us.txt",
    "sha": "de182b5503aa54370718146de8581ac8d72e8933"
  },
  "MCD": {
    "path": "Stocks/mcd.us.txt",
    "sha": "c267811952dc618cf23b49f5e6e7a9b87c405465"
  },
  "HD": {
    "path": "Stocks/hd.us.txt",
    "sha": "282243ee36e2801d6c8063531f79c9168199b21f"
  },
  "INTC": {
    "path": "Stocks/intc.us.txt",
    "sha": "6436328258cf3033c947118b98c225ea15e3e22b"
  },
  "CSCO": {
    "path": "Stocks/csco.us.txt",
    "sha": "858fcd61eb736390732b8482a90916b84e981254"
  },
  "MRK": {
    "path": "Stocks/mrk.us.txt",
    "sha": "ba6ebcb5f11dc1e015fb1f21996349472af7eeb6"
  },
  "WFC": {
    "path": "Stocks/wfc.us.txt",
    "sha": "8f262b5c56a89a664e8c77f288ef439369171116"
  },
  "UNH": {
    "path": "Stocks/unh.us.txt",
    "sha": "0047222830ee3ba729d285932c07f3600c24743e"
  },
  "BA": {
    "path": "Stocks/ba.us.txt",
    "sha": "137f66d0e2f615d6fb96352367b2cb03b7f25cdf"
  },
  "UPS": {
    "path": "Stocks/ups.us.txt",
    "sha": "e090024c14fabfc9f56f5d5d27848df1325469cb"
  }
};
if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root=process.argv[2],outDir=process.argv[3];
  if(!root||!outDir)throw Error("Usage: node method.mjs <pinned dataset root> <local output dir>");
  const arr=Object.entries(pinned).map(([ticker,m])=>{
    const raw=readFileSync(join(root,m.path));
    const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
    if(sha!==m.sha)throw Error("Source blob mismatch: "+ticker);
    const d=raw.toString("utf8").trim().split(/\r?\n/);
    return {ticker,sha,header:d[0],allRows:d.length-1,rows:d.slice(1).filter(x=>x.slice(0,10)>="2005-02-25"&&x.slice(0,10)<="2017-11-10")};
  });
  const out=structurePilot(arr);
  mkdirSync(outDir,{recursive:true});
  writeFileSync(join(outDir,"aggregate.json"),JSON.stringify({result:out.result,postHocHighRvolClv:highVolumeCloseLocation(out)},null,2)+"\n");
  writeFileSync(join(outDir,"private-derived-event-ledger.json"),JSON.stringify(out.events)+"\n");
  writeFileSync(join(outDir,"private-derived-trade-ledger.json"),JSON.stringify(out.trades)+"\n");
  console.log(JSON.stringify(out.result.checks));
}
