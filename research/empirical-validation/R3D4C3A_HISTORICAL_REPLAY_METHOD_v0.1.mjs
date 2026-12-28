// Independent adjusted-OHLC research diagnostic; no external runtime/library required.
// Run: node R3D4C3A_HISTORICAL_REPLAY_METHOD_v0.1.mjs plan.json local-csv-directory
// Each file <TICKER>.csv must be the pinned source blob, not reconstructed prices.
// Data are NOT raw executable quotes. No trading or source fetching is performed.
function run(plan,input) {
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const mean=x=>x.length?x.reduce((a,b)=>a+b,0)/x.length:null;
 const med=x=>{let a=x.slice().sort((a,b)=>a-b);return a.length?a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2:null};
 const sd=x=>{const m=mean(x);return x.length>1?Math.sqrt(x.reduce((a,b)=>a+(b-m)**2,0)/(x.length-1)):null};
 const pct=x=>x===null?null:x*100;
 const years=(d,e)=>(Date.parse(e)-Date.parse(d))/86400000/365.2425;
 const list=Object.values(plan.cohorts).flat(), start="2005-02-25";
 const grouped={},qa=[];
 for(const t of list){
   let lines=input[t].trim().split(/\r?\n/);assert(lines[0]==="Date,Open,High,Low,Close,Volume,OpenInt","header "+t);
   let rows=lines.slice(1).map(l=>{let z=l.split(",");assert(z.length===7,"fields "+t);return {d:z[0],o:+z[1],h:+z[2],l:+z[3],c:+z[4],v:+z[5]}});
   assert(rows.every((r,i)=>/^\d{4}-\d{2}-\d{2}$/.test(r.d)&&(!i||r.d>rows[i-1].d)),"order "+t);
   const inRange=rows.filter(r=>r.d>=start&&r.d<=plan.periods.at(-1).end);
   let invalid=inRange.filter(r=>![r.o,r.h,r.l,r.c,r.v].every(Number.isFinite)||r.l<=0||r.o<=0||r.c<=0||r.h<Math.max(r.o,r.c,r.l)-1e-8||r.l>Math.min(r.o,r.c,r.h)+1e-8||r.v<0);
   assert(invalid.length===0,"invalid bars "+t);
   grouped[t]=inRange;qa.push({t,total:rows.length,window_rows:inRange.length,zero_volume:inRange.filter(r=>r.v===0).map(r=>r.d),invalid:invalid.length});
 }
 const union=[...new Set(list.flatMap(t=>grouped[t].map(r=>r.d)))].sort(), indexes=Object.fromEntries(list.map(t=>[t,new Map(grouped[t].map(r=>[r.d,r]))]));
 const exc=union.map(d=>({d,missing:list.filter(t=>!indexes[t].has(d)),zero:list.filter(t=>indexes[t].get(d)?.v===0)})).filter(x=>x.missing.length||x.zero.length);
 const excluded=new Set(exc.map(x=>x.d)), common=union.filter(d=>!excluded.has(d)), unionIdx=new Map(union.map((d,i)=>[d,i]));
 const block=new Set(common.filter((d,i)=>i&&unionIdx.get(d)-unionIdx.get(common[i-1])>1));
 const prices=Object.fromEntries(list.map(t=>[t,common.map(d=>indexes[t].get(d))]));
 function calc(rows) {
   const n=rows.length, out=[],c=rows.map(x=>x.c); let gain=0,loss=0, e12=null,e26=null,esig=null;
   function sma(i,k){if(i<k-1)return null;let a=0;for(let j=i-k+1;j<=i;j++)a+=c[j];return a/k}
   function extreme(i,k,field,max){if(i<k-1)return null;let x=max?-Infinity:Infinity;for(let j=i-k+1;j<=i;j++)x=max?Math.max(x,rows[j][field]):Math.min(x,rows[j][field]);return x}
   function mid(i,k){const hi=extreme(i,k,"h",true),lo=extreme(i,k,"l",false);return hi===null||lo===null?null:(hi+lo)/2}
   let spanA=[],spanB=[];
   for(let i=0;i<n;i++){
     let rsi=null;if(i>0){let g=Math.max(c[i]-c[i-1],0),l=Math.max(c[i-1]-c[i],0);if(i<=14){gain+=g;loss+=l;if(i===14){gain/=14;loss/=14}}else{gain=(13*gain+g)/14;loss=(13*loss+l)/14}if(i>=14)rsi=gain===0&&loss===0?50:loss===0?100:100-100/(1+gain/loss)}
     if(i===11)e12=sma(i,12);else if(i>11)e12+=(2/13)*(c[i]-e12);
     if(i===25)e26=sma(i,26);else if(i>25)e26+=(2/27)*(c[i]-e26);
     const macd=e12!==null&&e26!==null?e12-e26:null;
     if(i===33){let s=macd;for(let j=25;j<33;j++)s+=out[j].macd;esig=s/9}else if(i>33)esig+=(2/10)*(macd-esig);
     let ten=mid(i,9),kij=mid(i,26);spanA.push(ten===null||kij===null?null:(ten+kij)/2);spanB.push(mid(i,52));
     let b20=sma(i,20),std20=null;if(b20!==null){let z=0;for(let j=i-19;j<=i;j++)z+=(c[j]-b20)**2;std20=Math.sqrt(z/20)}
     out.push({c:c[i],rsi,ma20:b20,ma50:sma(i,50),ma200:sma(i,200),macd,macdSignal:esig,ten,kij,cloudA:i>=26?spanA[i-26]:null,cloudB:i>=26?spanB[i-26]:null,priorHigh20:extreme(i-1,20,"h",true),priorLow10:extreme(i-1,10,"l",false),bbLower:b20===null?null:b20-2*std20,roc63:i>=63?c[i]/c[i-63]-1:null});
   }return out;
 }
 const ff=Object.fromEntries(list.map(t=>[t,calc(prices[t])]));
 function decision(p,f,pos) {
   if(p==="BuyHold")return 1;if(p==="Cash")return 0;if(!f)return pos;
   const has=(...k)=>k.every(x=>f[x]!==null&&Number.isFinite(f[x]));
   switch(p){
     case "SMA200":return has("ma200")?+(f.c>f.ma200):pos;
     case "SMA20_50":return has("ma20","ma50")?+(f.ma20>f.ma50):pos;
     case "SMA50_200":return has("ma50","ma200")?+(f.ma50>f.ma200):pos;
     case "RSI14_30_55":return has("rsi")?(pos?+(f.rsi<55):+(f.rsi<30)):pos;
     case "RSI14_40_60":return has("rsi")?(pos?+(f.rsi<60):+(f.rsi<40)):pos;
     case "MACD12_26_9":return has("macd","macdSignal")?+(f.macd>f.macdSignal):pos;
     case "Donchian20_10":return has("priorHigh20","priorLow10")?(pos?+(f.c>=f.priorLow10):+(f.c>f.priorHigh20)):pos;
     case "Ichimoku9_26_52":return has("ten","kij","cloudA","cloudB")?(pos?+!(f.c<Math.min(f.cloudA,f.cloudB)||f.ten<f.kij):+(f.c>Math.max(f.cloudA,f.cloudB)&&f.ten>f.kij)):pos;
     case "Bollinger20_2_meanrev":return has("bbLower","ma20")?(pos?+(f.c<f.ma20):+(f.c<f.bbLower)):pos;
     case "ROC63":return has("roc63")?+(f.roc63>0):pos;
     case "SMA200_RSI14":return has("rsi","ma200")?(pos?+!(f.rsi>=60||f.c<=f.ma200):+(f.c>f.ma200&&f.rsi<40)):pos;
   }throw Error("unknown policy "+p);
 }
 function pathMetrics(eq,d0,d1) {
   let peak=1,maxdd=0,rets=[];
   for(let i=0;i<eq.length;i++){let e=eq[i];assert(e>0&&Number.isFinite(e),"bad wealth");peak=Math.max(peak,e);maxdd=Math.max(maxdd,1-e/peak);if(i)rets.push(e/eq[i-1]-1)}
   const y=years(d0,d1),s=sd(rets);return {return_pct:pct(eq.at(-1)-1),cagr_pct:pct(eq.at(-1)**(1/y)-1),mdd_pct:pct(maxdd),sharpe:s>0?Math.sqrt(252)*mean(rets)/s:null};
 }
 // Each d is a mark at the open before trading. Costs at i accrue into interval i->i+1.
 // Liquidate at period-end open. No new last-open position.
 function replay(rows,feat,p,period,bps,blocked) {
   const s=rows.findIndex(x=>x.d>=period.start),e=rows.findLastIndex(x=>x.d<=period.end);
   assert(s>200&&e>s,"warmup/period");
   let wealth=1,pos=0,entered=null,entryIndex=0,eq=[1],exposure=0,tradeRet=[],holds=[],trans=0,blockedCount=0;
   const fee=bps/1e4;
   const exit=(i)=>{wealth*=1-fee;tradeRet.push(wealth/entered-1);holds.push(i-entryIndex);pos=0;trans++};
   for(let i=s;i<e;i++){
     const d=rows[i].d;let target=blocked.has(d)?pos:decision(p,feat[i-1],pos);
     if(blocked.has(d))blockedCount++;
     if(target!==pos){if(target){entered=wealth;entryIndex=i;wealth/=1+fee;pos=1;trans++}else exit(i)}
     if(pos){wealth*=rows[i+1].o/rows[i].o;exposure++}
     if(i+1===e&&pos)exit(e);
     eq.push(wealth);
   }
   assert(pos===0&&trans===tradeRet.length*2,"roundtrips "+p);
   // independent multiplication of realized round-trip net return.
   let prod=tradeRet.reduce((x,r)=>x*(1+r),1);assert(Math.abs(prod-wealth)<=1e-8*Math.max(1,wealth),"trade/equity reconciliation");
   return {eq,...pathMetrics(eq,rows[s].d,rows[e].d),start:rows[s].d,end:rows[e].d,intervals:e-s,completed:tradeRet.length,wins:tradeRet.filter(x=>x>0).length,win_pct:tradeRet.length?pct(tradeRet.filter(x=>x>0).length/tradeRet.length):null,mean_net_trade_pct:pct(mean(tradeRet)),median_hold_intervals:med(holds),mean_hold_intervals:mean(holds),exposure_pct:pct(exposure/(e-s)),transactions:trans,blockedCount};
 }
 const details=[],groups=[],checks={price_schema:list.length,prefix:0,trade_equity:0,baseline:0,cost_monotonic:0};
 // Verify prefix stability of indicator calculation at fixed cuts, never use later prices.
 for(let t of list){for(let i of [250,1000,2000,prices[t].length-1]){let last=calc(prices[t].slice(0,i+1)).at(-1);assert(JSON.stringify(last)===JSON.stringify(ff[t][i]),"prefix "+t);checks.prefix++}}
 for(let [cohort,ts] of Object.entries(plan.cohorts))for(let period of plan.periods)for(let p of plan.policies){
   const lastByAsset={};
   for(let bps of plan.costBps){
     let rs=ts.map(t=>({...replay(prices[t],ff[t],p,period,bps,block),t}));
     for(let x of rs){
       checks.trade_equity++;
       if(p==="Cash"){assert(x.return_pct===0&&x.completed===0,"cash");checks.baseline++}
       if(p==="BuyHold"){const a=indexes[x.t].get(x.start).o,b=indexes[x.t].get(x.end).o,expected=b/a*(1-bps/10000)/(1+bps/10000)-1;assert(Math.abs(x.return_pct-100*expected)<1e-7,"buyhold "+x.t);checks.baseline++}
       if(lastByAsset[x.t]!==undefined){assert(x.return_pct<=lastByAsset[x.t]+1e-8,"cost monotonic");checks.cost_monotonic++}lastByAsset[x.t]=x.return_pct;
       const {eq,...summary}=x;details.push({cohort,period:period.id,policy:p,bps,...summary});
     }
     let eq=rs[0].eq.map((_,i)=>mean(rs.map(x=>x.eq[i])));let ntr=rs.reduce((a,x)=>a+x.completed,0),w=rs.reduce((a,x)=>a+x.wins,0);
     groups.push({cohort,period:period.id,policy:p,bps,n:rs.length,...pathMetrics(eq,rs[0].start,rs[0].end),median_asset_cagr_pct:med(rs.map(x=>x.cagr_pct)),median_asset_mdd_pct:med(rs.map(x=>x.mdd_pct)),completed:ntr,wins:w,pooled_win_pct:ntr?pct(w/ntr):null,exposure_pct:mean(rs.map(x=>x.exposure_pct)),mean_hold_intervals: ntr?rs.reduce((z,x)=>z+x.completed*(x.mean_hold_intervals??0),0)/ntr:null,mean_net_trade_pct:ntr?rs.reduce((z,x)=>z+x.completed*(x.mean_net_trade_pct??0),0)/ntr:null,intervals:rs[0].intervals,blockedCount:rs[0].blockedCount});
   }
 }
 // Native valid observation sensitivity. Never pretend that no source row means a real holiday.
 // Per asset native observed calendar; no cross-asset portfolio path mixing.
 const sensitivity=[];
 for(let t of list){
   const rows=grouped[t].filter(x=>x.v>0);
   const nativeBlock=new Set(rows.filter((r,i)=>i&&unionIdx.get(r.d)-unionIdx.get(rows[i-1].d)>1).map(r=>r.d));
   const nf=calc(rows);
   for(let p of plan.policies){let base=details.find(d=>d.t===t&&d.period==="full"&&d.policy===p&&d.bps===10);let native=replay(rows,nf,p,plan.periods.at(-1),10,nativeBlock);
     sensitivity.push({t,policy:p,common_cagr:base.cagr_pct,native_cagr:native.cagr_pct,delta_pp:native.cagr_pct-base.cagr_pct,common_roundtrips:base.completed,native_roundtrips:native.completed,native_blocked:native.blockedCount})
   }
 }
 for(let g of groups){const baseline=groups.find(x=>x.cohort===g.cohort&&x.period===g.period&&x.bps===g.bps&&x.policy==="BuyHold");g.delta_cagr_vs_buyhold_pp=g.cagr_pct-baseline.cagr_pct;g.delta_mdd_vs_buyhold_pp=g.mdd_pct-baseline.mdd_pct;}
 // Descriptive ex-post exposure-matched buy-and-hold/cash counterfactual.
 // Holding fraction per initial sleeve is chosen from that policy's realized exposure,
 // therefore NOT a tradable ex-ante benchmark, and not volatility or notional-weight matched.
 const matched=[];
 for(let [cohort,ts] of Object.entries(plan.cohorts))for(let period of plan.periods){
   const bhs=Object.fromEntries(ts.map(t=>[t,replay(prices[t],ff[t],"BuyHold",period,10,block)]));
   for(let p of plan.policies){
     const g=groups.find(x=>x.cohort===cohort&&x.period===period.id&&x.policy===p&&x.bps===10);
     const weights=Object.fromEntries(ts.map(t=>[t,details.find(x=>x.t===t&&x.period===period.id&&x.policy===p&&x.bps===10).exposure_pct/100]));
     const eq=bhs[ts[0]].eq.map((_,i)=>mean(ts.map(t=>1+weights[t]*(bhs[t].eq[i]-1))));
     const b=pathMetrics(eq,bhs[ts[0]].start,bhs[ts[0]].end);
     matched.push({cohort,period:period.id,policy:p,bps:10,exposure_pct:g.exposure_pct,policy_cagr_pct:g.cagr_pct,static_cash_cagr_pct:b.cagr_pct,delta_cagr_pp:g.cagr_pct-b.cagr_pct,policy_mdd_pct:g.mdd_pct,static_cash_mdd_pct:b.mdd_pct,delta_mdd_pp:g.mdd_pct-b.mdd_pct});
   }
 }
 return {scope:"retrospective adjusted OHLC proxy; no raw execution or current recommendations",plan,qa:{assets:qa,union:union.length,common:common.length,excluded:exc,blocked_after_gap:[...block],common_first:common[0],common_last:common.at(-1),all_input_rows:qa.reduce((a,x)=>a+x.total,0),window_rows:qa.reduce((a,x)=>a+x.window_rows,0)},checks,groups,details,sensitivity,matched};
}

import {readFileSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";
const [,,planPath,dir]=process.argv;
if(!planPath||!dir)throw Error("usage: node method.mjs aggregates.json local-directory");
const manifest=JSON.parse(readFileSync(planPath,"utf8")),plan=manifest.plan??manifest;
const tickerList=Object.values(plan.cohorts).flat();
const input={};
for(const t of tickerList){
 const bytes=readFileSync(join(dir,t+".csv"));
 const expected=manifest.provenance?.files?.find(x=>x.repo==="masaok/kaggle-boris-huge-stock-market-dataset"&&x.path.toLowerCase().endsWith("/"+t.toLowerCase()+".us.txt"))?.blob;
 if(expected){const sha=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");if(sha!==expected)throw Error("source blob mismatch "+t+" "+sha)}
 input[t]=bytes.toString("utf8");
}
console.log(JSON.stringify(run(plan,input),null,2));
