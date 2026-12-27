// Independent arithmetic; no auth, market feed, third-party executable or investment performance claim.
export function auditAggregates(ad,vol,daily){
 const round=(x,n)=>Number(x.toFixed(n)), map=new Map(ad.data.map(x=>[x.date,x]));
 let cum=0;const A=ad.data, V=vol.data, D=daily.data, M=V.filter(x=>map.has(x.date));
 const n=(xs,f)=>xs.filter(f).length;
 const counts=A.map(r=>r.advances+r.declines);
 return {ad:{n:A.length,range:[A[0].date,A.at(-1).date],netIdentity:n(A,r=>r.net_advances===r.advances-r.declines),cumulativeIdentity:n(A,r=>(cum+=r.advances-r.declines)===r.ad_line),advDeclLessThanReportedUniverse:n(counts,k=>k<ad.metadata.total_stocks),advDeclRange:[Math.min(...counts),Math.max(...counts)],latestCountMatch:A.at(-1).advances===D.advances_declines.advances&&A.at(-1).declines===D.advances_declines.declines},volume:{n:V.length,matched:M.length,oppositeCountVolumeSigns:n(M,r=>Math.sign(map.get(r.date).net_advances)*Math.sign(r.advancing_volume-r.declining_volume)<0),ratioN:n(M,r=>r.declining_volume>0),ratioPass:n(M,r=>r.declining_volume>0&&round(r.advancing_volume/r.declining_volume,3)===r.volume_ratio),pctN:n(M,r=>r.total_volume>0),pctPass:n(M,r=>r.total_volume>0&&round(100*r.advancing_volume/r.total_volume,2)===r.advancing_volume_pct),nonNegativeResidual:n(M,r=>r.advancing_volume+r.declining_volume<=r.total_volume),positiveResidual:n(M,r=>r.advancing_volume+r.declining_volume<r.total_volume),exclusionDays:n(V,r=>r.excluded_tickers.length>0),latestMatch:["advancing_volume","declining_volume","total_volume"].every(k=>V.at(-1)[k]===D.volume_metrics[k])}};
}
const sum=a=>a.reduce((s,x)=>s+x,0);
export function tradeProfile(rows){
 let bins=new Map(),v=sum(rows.map(r=>r.q)),value=sum(rows.map(r=>r.p*r.q));
 for(const {p,q} of rows) bins.set(p,(bins.get(p)||0)+q);
 const max=Math.max(...bins.values());
 const p=rows.map(r=>r.p);
 const o=p[0],h=Math.max(...p),l=Math.min(...p),c=p.at(-1);
 return {ohlcv:[o,h,l,c,v],vwap:value/v,turnover:value,ohlc4:(o+h+l+c)/4,hlc3:(h+l+c)/3,closeBinnedPOC:c,POCs:[...bins].filter(([,q])=>q===max).map(([p])=>p).sort((a,b)=>a-b)};
}
export function wilson(w,n,z=1.95996398454){let p=w/n,k=z*z,a=1+k/n,m=(p+k/(2*n))/a,h=z*Math.sqrt((p*(1-p)+k/(4*n))/n)/a;return [m-h,m+h]}
export function expectancy(p,g,l,cost){return {win:p,meanWin:g,meanLoss:l,cost,gross:p*g-(1-p)*l,net:p*g-(1-p)*l-cost,breakEven:(l+cost)/(g+l)}}
function emaSeeded(xs,n){let seed=[],state=null;return xs.map(z=>{if(z===null)return null;if(state===null){seed.push(z);if(seed.length<n)return null;state=sum(seed)/n;}else state+=2/(n+1)*(z-state);return state})}
// Standalone conceptual re-expression of observed gap-selection logic, not external library execution.
export function globalGapMaskFixture(series){
 const N=series[0].length,range=Array.from({length:N},(_,i)=>i),vals=range.map(i=>{
   let up=0,down=0,flat=0;
   for(let a of series){if(a[i]===null)continue;let k=i-1;while(k>=0&&a[k]===null)k--;if(k<0)continue;let v=a[i]-a[k];if(v>0)up++;else if(v<0)down++;else flat++;}
   return up+down?1000*(up-down)/(up+down):flat?0:null;
 });
 const gapped=series.filter(a=>a.some((x,i)=>x===null&&a.slice(0,i).some(z=>z!==null)&&a.slice(i+1).some(z=>z!==null)));
 const masked=vals.map((v,i)=>gapped.length&&!gapped.some(a=>a[i]!==null)?null:v);
 const fast=emaSeeded(masked,19),slow=emaSeeded(masked,39);
 return {rana:masked,mcclellan:fast.map((v,i)=>v===null||slow[i]===null?null:v-slow[i])};
}
export function synthetic(){
 const mk=qs=>[100,90,110,100].map((p,i)=>({p,q:qs[i]}));
 const paths=[[1,97,1,1],[1,1,97,1],[1,49,49,1],[1,1,1,97]].map(q=>tradeProfile(mk(q)));
 const a=Array.from({length:44},(_,i)=>i===42?null:100+i+(i%2===0?0:2));
 const b=Array.from({length:44},(_,i)=>100+i);
 const pre=globalGapMaskFixture([a.slice(0,43),b.slice(0,43)]),full=globalGapMaskFixture([a,b]);
 return {tradeProfile:paths,globalGapMask:{targetIndex:42,prefixRANA:pre.rana[42],fullRANA:full.rana[42],prefixMcClellan:pre.mcclellan[42],fullMcClellan:full.mcclellan[42]},relativeStrength:{assetReturn:-.05,benchmarkReturn:-.10,relativeRatioReturn:.95/.90-1,excessArithmetic:.05},equalWeight:{fixedInitialShares:100*(1+1)/2,rebalanceDaily:100*(1+(1+0)/2)*(1+(-.5+0)/2)},winRate:[expectancy(.9,1,12,.1),expectancy(.6,2,1,.1),expectancy(.7,.4,1,.1)],wilson95:{nineOfTen:wilson(9,10),ninetyOf100:wilson(90,100),sixtyOf100:wilson(60,100)},coverageExample:{expected:100,observed:60,advance:40,conditionalAdvance:.6666666666666666,expectedUniverseAdvanceLowerBound:.4,upperBound:.8}};
}

export function membershipFixture2026(yaml){
 let set=new Set(),phase="start",date=null,op=null,events=[],badRemove=0,dupAdd=0,startCount=null,adds=0,removes=0;
 for(let l of yaml.split("\n")){
  if(/^\s*#/.test(l))continue;
  if(l.startsWith("changes:")){phase="changes";startCount=set.size;continue;}
  const dm=l.match(/^\s+"(\d{4}-\d{2}-\d{2})":/);
  if(dm){if(date)events.push({date,count:set.size});date=dm[1];continue;}
  const om=l.match(/^\s+(union|difference):/);if(om){op=om[1];continue;}
  const it=l.match(/^\s*-\s+(\S+)/);if(!it)continue;
  const value=it[1];
  if(phase==="start")set.add(value);
  else if(op==="union"){adds++;if(set.has(value))dupAdd++;set.add(value);}
  else if(op==="difference"){removes++;if(!set.has(value))badRemove++;set.delete(value);}
 }
 if(date)events.push({date,count:set.size});
 return {startCount,changes:events.length,adds,removes,dupAdd,badRemove,endCount:set.size,minCount:Math.min(startCount,...events.map(x=>x.count)),maxCount:Math.max(startCount,...events.map(x=>x.count))};
}
export function tieFixture(){const vals=Array(10).fill(1),selected=vals[0],rank=vals.filter(x=>x<=selected).length,w=rank/(vals.length+1);return {n:vals.length,inclusiveRank:rank,w,logit:Math.log(w/(1-w)),uninformative:true};}
