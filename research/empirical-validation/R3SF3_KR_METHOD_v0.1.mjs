// R3-SF3 portable transcription of executed browser-REPL local arithmetic.
// Inputs: Map<code,{raw: visible JSON text or identical downloaded file text, doc: parsed JSON}>.
// No network calls; no raw data shipped. Historical data use must comply with source license.
// node --input-type=module -e 'import {replayStudy} from "./R3SF3_KR_METHOD_v0.1.mjs"; ...'
// All outcomes are modeled, not actual order fills. Use only noncommercial diagnostic aggregates.
export function replayStudy(plan,records){
const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null,ratio=(a,b)=>b?a/b:null;
const sum=a=>a.reduce((s,x)=>s+x,0);
const sha1=s=>{let b=Array.from(new TextEncoder().encode(s));let n=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(Math.floor(n/2**(8*i))&255);let H=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0],rot=(x,k)=>(x<<k)|(x>>>(32-k)),w=new Int32Array(80);for(let i=0;i<b.length;i+=64){for(let j=0;j<16;j++)w[j]=(b[i+4*j]<<24)|(b[i+4*j+1]<<16)|(b[i+4*j+2]<<8)|b[i+4*j+3];for(let j=16;j<80;j++)w[j]=rot(w[j-3]^w[j-8]^w[j-14]^w[j-16],1);let [a,c2,c,d,e]=H;for(let j=0;j<80;j++){let f,k;if(j<20){f=(c2&c)|(~c2&d);k=0x5a827999}else if(j<40){f=c2^c^d;k=0x6ed9eba1}else if(j<60){f=(c2&c)|(c2&d)|(c&d);k=0x8f1bbcdc}else{f=c2^c^d;k=0xca62c1d6}let t=(rot(a,5)+f+e+k+w[j])|0;e=d;d=c;c=rot(c2,30);c2=a;a=t}H=H.map((x,j)=>(x+[a,c2,c,d,e][j])|0)}return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')};
function ok(r){return Array.isArray(r)&&r.length===6&&/^20\d{6}$/.test(r[0])&&r.slice(1).every(x=>Number.isFinite(x)&&x>0)&&r[4]>=Math.max(r[1],r[3])&&r[5]<=Math.min(r[1],r[3])&&r[4]>=r[5]}
function bar(r){return {d:r[0],c:r[1],v:r[2],o:r[3],h:r[4],l:r[5]}}
const cal=records.get('005930').doc.rows.map(r=>r[0]);
if(new Set(cal).size!==cal.length||cal.some((d,i)=>i&&d<=cal[i-1]))throw Error('calendar');
const idx=new Map(cal.map((d,i)=>[d,i])),variants=plan.signal.variants,source=[],candidates=[],signals={};let preCount=0;
for(const code of plan.codes){
  const rec=records.get(code);if(!rec){source.push({code,missing:true});continue}
  const {doc,raw}=rec;
  if(doc.code!==code||JSON.stringify(doc.columns)!==JSON.stringify(['date','close','volume','open','high','low'])||doc.rows.length!==doc.count)throw Error('schema '+code);
  const rows=doc.rows,dates=rows.map(r=>r[0]);
  if(new Set(dates).size!==dates.length||dates.some((d,i)=>i&&d<=dates[i-1]))throw Error('date ordering '+code);
  const data=new Map(rows.filter(ok).map(r=>[r[0],bar(r)]));
  let series=cal.map(d=>data.get(d)??null),events=new Set([...doc.breaks,...doc.base_changes].map(x=>x.date));
  source.push({code,name:doc.name_ko,period:doc.period,rows:rows.length,valid:data.size,missingCalendar:cal.filter(d=>!data.has(d)).length,extraCalendar:dates.filter(d=>!idx.has(d)).length,breaks:doc.breaks.length,baseChanges:doc.base_changes.length,baseChecked:doc.base_changes_checked_from,sha1VisibleText:sha1(raw),bytes:new TextEncoder().encode(raw).length,snapshot:doc.snapshot_id});
  if(dates.some(d=>!idx.has(d)))throw Error('calendar extra');
  const range=a=>{let h=Math.max(...a.map(x=>x.h)),l=Math.min(...a.map(x=>x.l));return {h,l,depth:(h-l)/h,vol:avg(a.map(x=>x.v))}};
  for(let i=60;i<cal.length;i++){
    let cohort=plan.cohorts.find(([_,s,e])=>cal[i]>=s&&cal[i]<=e);if(!cohort)continue;
    let [co,st,en]=cohort,key=code+'|'+co;
    signals[key]??={sessions:0,featureEligible:0,missingHistory:0,eventHistory:0,baseCoverage:0,base:0};let f=signals[key];f.sessions++;
    let a=series.slice(i-60,i+1);
    if(co==='base_checked'&&cal[i-60]<doc.base_changes_checked_from){f.baseCoverage++;continue}
    if(a.some(x=>!x)){f.missingHistory++;continue}
    if(cal.slice(i-60,i+1).some(d=>events.has(d))){f.eventHistory++;continue}
    f.featureEligible++;
    const r=series[i],m50=avg(series.slice(i-49,i+1).map(x=>x.c)),old50=avg(series.slice(i-59,i-9).map(x=>x.c));
    let old=range(series.slice(i-20,i-10)),recent=range(series.slice(i-10,i)),pivot=Math.max(old.h,recent.h);
    if(!(r.c>pivot&&r.c>m50&&m50>old50))continue;f.base++;
    const price=recent.depth<=0.7*old.depth&&recent.l>=old.l,dry=recent.vol<=0.8*old.vol,expand=r.v>=1.5*(old.vol+recent.vol)/2;
    let v=['BASE',...(price?['PRICE']:[]),...(dry&&expand?['VOL_DRY_EXPAND']:[]),...(price&&expand?['PRICE_EXPAND']:[]),...(price&&dry&&expand?['FULL']:[])];
    candidates.push({code,group:Object.entries(plan.groups).find(([_,codes])=>codes.includes(code))[0],co,i,d:r.d,c:r.c,stop:recent.l,pivot,v,series,events,end:en});
    preCount++;
  }
}
function trade(x,delay){
  let {i,series,events,end,pivot,stop,c}=x,ei=i+delay;
  if(ei>=cal.length||cal[ei]>end)return {status:'no_entry_right_edge',ei};
  if(cal.slice(i+1,ei+1).some(d=>events.has(d)))return {status:'no_entry_event',ei};
  if(!series[ei])return {status:'no_entry_missing',ei};
  let entry=series[ei].o,risk=(entry-stop)/entry;
  if(entry<pivot||entry>1.03*c)return {status:'no_entry_gap',ei};
  if(risk<0.02||risk>0.12)return {status:'no_entry_risk',ei};
  let target=entry+2*(entry-stop),max=ei+19;
  for(let j=ei;j<=max;j++){
    if(j>=cal.length||cal[j]>end)return {status:'unresolved_boundary',ei,until:Math.min(max,cal.length-1),risk};
    let bar=series[j];if(events.has(cal[j])||!bar)return {status:events.has(cal[j])?'unresolved_event':'unresolved_missing',ei,until:Math.min(max,cal.length-1),risk};
    let px=null,reason=null;
    if(bar.o<=stop){px=bar.o;reason='gap_stop'}
    else if(bar.o>=target){px=target;reason='gap_target'}
    else if(bar.l<=stop){px=stop;reason=bar.h>=target?'both_stop':'stop'}
    else if(bar.h>=target){px=target;reason='target'}
    else if(j===max){px=bar.c;reason='time'}
    if(px!==null)return {status:'closed',ei,exit:j,risk,ret:px/entry-1,reason,hold:j-ei+1,weights:Math.min(1,.01/risk)};
  }throw Error('loop')
}
const rows=[];for(const x of candidates)for(const delay of [1,2])rows.push({code:x.code,group:x.group,co:x.co,i:x.i,v:x.v,delay,...trade(x,delay)});
function metrics(a,cost){
  let closed=a.filter(x=>x.status==='closed'),returns=closed.map(x=>x.ret-cost),pos=returns.filter(x=>x>0),neg=returns.filter(x=>x<0),states={},exits={};
  for(let x of a)states[x.status]=(states[x.status]??0)+1;
  for(let x of closed)exits[x.reason]=(exits[x.reason]??0)+1;
  return {signals:a.length,states,n:closed.length,win:ratio(pos.length,closed.length),mean:avg(returns),payoff:neg.length&&pos.length?avg(pos)/-avg(neg):null,profitFactor:neg.length?sum(pos)/-sum(neg):null,meanR:avg(closed.map(x=>(x.ret-cost)/x.risk)),worst:returns.length?Math.min(...returns):null,hold:avg(closed.map(x=>x.hold)),exits}
}
function seq(a,cost,co){
  let done=[],busy=0,unresolved=0,unexposed=0,occupied=0,sleeves=[];
  for(let code of plan.codes){
    let events=a.filter(x=>x.code===code).sort((x,y)=>x.i-y.i),last=-1,eq=1,peak=1,dd=0,unk=0,closed=0,occ=0;
    for(let x of events){
      if(x.i<=last){busy++;continue}
      if(x.status==='closed'){done.push(x);closed++;last=x.exit;eq*=1+x.weights*(x.ret-cost);peak=Math.max(eq,peak);dd=Math.max(dd,1-eq/peak);occ+=x.hold;occupied+=x.hold}
      else if(x.status.startsWith('unresolved')){unk++;unresolved++;last=x.until;unexposed+=Math.max(0,x.until-x.ei+1)}
      else done.push(x)
    }
    sleeves.push({code,closed,unresolved:unk,knownClosedCompound:unk?null:eq-1,tradeCloseDrawdown:unk?null:dd,knownOccupied:occ})
  }
  let sessions=cal.filter(d=>{let c=plan.cohorts.find(([_,s,e])=>d>=s&&d<=e);return c&&(co==='ALL'||c[0]===co)}).length*records.size;
  return {selected:metrics(done,cost),busy,unresolved,knownOccupied:occupied,unknownOccupied:unexposed,calendarSleeveDays:sessions,knownExposure:ratio(occupied,sessions),meanCompoundKnownOnly:avg(sleeves.filter(x=>x.knownClosedCompound!==null).map(x=>x.knownClosedCompound)),knownSleeves:sleeves.filter(x=>x.knownClosedCompound!==null).length,sleeves}
}
let result={source,calendar:cal.length,preCount,signals,groups:{}};
for(let co of ['ALL',...plan.cohorts.map(x=>x[0])])for(let delay of [1,2])for(let group of ['ALL','KOSPI','KOSDAQ'])for(let cost of plan.risk.costs){
  let bucket={};for(let v of variants){
    let a=rows.filter(x=>(co==='ALL'||x.co===co)&&x.delay===delay&&(group==='ALL'||x.group===group)&&x.v.includes(v));
    bucket[v]=metrics(a,cost);if(group==='ALL')bucket[v].sequential=seq(a,cost,co)
  }result.groups[[co,delay,group,cost].join('|')]=bucket
}
const known=rows.filter(x=>x.status==='closed');
let checks=[sha1('abc')==='a9993e364706816aba3e25717850c26c9cd0d89d',source.length===plan.codes.length,rows.length===candidates.length*2,known.every(x=>Number.isFinite(x.ret)&&x.exit>=x.ei&&x.hold<=20),candidates.every(x=>x.v.includes('BASE')&&(!x.v.includes('FULL')||x.v.includes('PRICE')&&x.v.includes('PRICE_EXPAND')&&x.v.includes('VOL_DRY_EXPAND'))),Object.values(signals).reduce((s,x)=>s+x.base,0)===candidates.length];
for(let [k,b] of Object.entries(result.groups)){checks.push(b.FULL.signals<=b.PRICE_EXPAND.signals&&b.PRICE_EXPAND.signals<=b.PRICE.signals&&b.PRICE.signals<=b.BASE.signals,b.FULL.n<=b.BASE.n);for(let v of variants)checks.push(Object.values(b[v].states).reduce((s,x)=>s+x,0)===b[v].signals)}
result.checks={n:checks.length,passed:checks.filter(Boolean).length};if(checks.some(x=>!x))throw Error('check fail');return result
}
// The executed REPL had a redundant undefined-field check in meanCompoundKnownOnly;
// it was always true, so the shorter equivalent filter above does not change results.
// Do not use incomplete-sleeve compounding as a calendar portfolio return.
