// S3 original research; reconstructed after environment handoff and rerun.
// node R3D4S3_PRICE_VOLUME_EXECUTION_METHOD_v0.1.mjs <pinned dataset root>
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";
const manifest=[
  {
    "ticker": "AAPL",
    "sha": "26ccd86e42188ef7cb66c294486aa22b73a8c410",
    "rows": 3202,
    "sourceRows": 8364
  },
  {
    "ticker": "MSFT",
    "sha": "394efa0e43af2ff7581bb42f5db714ef0b4d1ccb",
    "rows": 3202,
    "sourceRows": 7983
  },
  {
    "ticker": "IBM",
    "sha": "e0530eaf3cb338739b4de37b08ad7de3edeae929",
    "rows": 3202,
    "sourceRows": 14059
  },
  {
    "ticker": "JPM",
    "sha": "0087c5a2248b4fc4ec55bffcab7c78e67bffcc8b",
    "rows": 3202,
    "sourceRows": 12074
  },
  {
    "ticker": "BAC",
    "sha": "6a341dfba37717274655f46abb75d6bac49726f0",
    "rows": 3202,
    "sourceRows": 7929
  },
  {
    "ticker": "XOM",
    "sha": "46647fb0b14bbdcbfa0ab3d238979e4429e4b54d",
    "rows": 3202,
    "sourceRows": 12074
  },
  {
    "ticker": "CVX",
    "sha": "dde843bc38f41c1d261eb2d3bb563ebdd61770f7",
    "rows": 3201,
    "sourceRows": 12073
  },
  {
    "ticker": "WMT",
    "sha": "521337da65b7e2e223e191edc2e27670c5ca6d67",
    "rows": 3202,
    "sourceRows": 11443
  },
  {
    "ticker": "KO",
    "sha": "62710551f4f774cb32e762a9602e7d0e7795ec21",
    "rows": 3202,
    "sourceRows": 12075
  },
  {
    "ticker": "PFE",
    "sha": "e5a473f40122ba19126bb0df90f1aafb183da79c",
    "rows": 3202,
    "sourceRows": 9042
  },
  {
    "ticker": "JNJ",
    "sha": "381cd3ca464b6095b3edcc508cb57bcbdc8f0c86",
    "rows": 3202,
    "sourceRows": 12074
  },
  {
    "ticker": "GE",
    "sha": "261cc113052de98ed8f284ed4f27ee6b0a071586",
    "rows": 3202,
    "sourceRows": 14058
  },
  {
    "ticker": "PG",
    "sha": "a02b32cdb3dd535e5f19bce41b50464a13f80d4f",
    "rows": 3202,
    "sourceRows": 12075
  },
  {
    "ticker": "CAT",
    "sha": "7b10674b089d0465baaeecd0dc69aabd713ad4e8",
    "rows": 3202,
    "sourceRows": 12075
  },
  {
    "ticker": "DIS",
    "sha": "de182b5503aa54370718146de8581ac8d72e8933",
    "rows": 3202,
    "sourceRows": 12072
  },
  {
    "ticker": "MCD",
    "sha": "c267811952dc618cf23b49f5e6e7a9b87c405465",
    "rows": 3202,
    "sourceRows": 12075
  },
  {
    "ticker": "HD",
    "sha": "282243ee36e2801d6c8063531f79c9168199b21f",
    "rows": 3202,
    "sourceRows": 9114
  },
  {
    "ticker": "INTC",
    "sha": "6436328258cf3033c947118b98c225ea15e3e22b",
    "rows": 3202,
    "sourceRows": 11556
  },
  {
    "ticker": "CSCO",
    "sha": "858fcd61eb736390732b8482a90916b84e981254",
    "rows": 3202,
    "sourceRows": 6964
  },
  {
    "ticker": "MRK",
    "sha": "ba6ebcb5f11dc1e015fb1f21996349472af7eeb6",
    "rows": 3202,
    "sourceRows": 12075
  },
  {
    "ticker": "WFC",
    "sha": "8f262b5c56a89a664e8c77f288ef439369171116",
    "rows": 3202,
    "sourceRows": 8323
  },
  {
    "ticker": "UNH",
    "sha": "0047222830ee3ba729d285932c07f3600c24743e",
    "rows": 3202,
    "sourceRows": 6964
  },
  {
    "ticker": "BA",
    "sha": "137f66d0e2f615d6fb96352367b2cb03b7f25cdf",
    "rows": 3202,
    "sourceRows": 12074
  },
  {
    "ticker": "UPS",
    "sha": "e090024c14fabfc9f56f5d5d27848df1325469cb",
    "rows": 3202,
    "sourceRows": 4527
  }
];
function research(raw,manifest){
const START="2006-01-03",END="2017-11-10",GAPS=["2010-04-26","2010-11-19"],MAXH=20;
const variants=[{id:"base",h:10,r:1.5,bps:10},{id:"cost25",h:10,r:1.5,bps:25},{id:"target1",h:10,r:1,bps:10},{id:"target2",h:10,r:2,bps:10},{id:"hold20",h:20,r:1.5,bps:10},{id:"bothTargetFirst",h:10,r:1.5,bps:10,optimistic:true}];
const policies=["P","P_strong","P_high","P_low","P_context","P_context_dry","P_strong_high","P_strong_low","P_strong_context","P_strong_context_dry","P_strong_context_dry_high","P_weak_high","P_effort_price","P_effort_price_high"];
const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0,pct=x=>100*x,rnd=x=>x===null||!Number.isFinite(x)?null:+x.toFixed(6),era=d=>d<"2010-01-01"?"2006-09":d<"2014-01-01"?"2010-13":"2014-17",insist=(b,m)=>{if(!b)throw Error(m)};
function parse(lines){let segs=[[]],prev="";for(const line of lines){let[d,o,h,l,c,v]=line.split(",");insist(d>prev,"dates");if(GAPS.some(g=>prev&&prev<g&&d>=g)&&segs.at(-1).length)segs.push([]);prev=d;if(GAPS.includes(d))continue;let x={d,o:+o,h:+h,l:+l,c:+c,v:+v};insist(x.l>0&&x.h>=Math.max(x.o,x.c)&&x.l<=Math.min(x.o,x.c)&&x.v>0&&Object.values(x).slice(1).every(Number.isFinite),"bad OHLCV");segs.at(-1).push(x)}return segs}
function generate(a,ticker,seg){
let tr=a.map((b,i)=>Math.max(b.h-b.l,i?Math.abs(b.h-a[i-1].c):0,i?Math.abs(b.l-a[i-1].c):0)),atr=tr.map((_,i)=>i>=13?avg(tr.slice(i-13,i+1)):null),active=[],out=[],k=5,pubs=0;
for(let i=0;i<a.length;i++){let b=a[i],prev=a[i-1];active=active.filter(z=>i-z.pub<=80);
if(i>=30&&b.d>=START&&atr[i]>0){let pATR=atr[i-1],prior=prev.c;const vref=avg(a.slice(i-20,i).map(x=>x.v)),rvol=b.v/vref,dry=avg(a.slice(i-3,i).map(x=>x.v))/avg(a.slice(i-23,i-3).map(x=>x.v)),range=b.h-b.l,clv=range?(b.c-b.l)/range:.5,body=range?Math.abs(b.c-b.o)/range:0,lowerWick=range?(Math.min(b.c,b.o)-b.l)/range:0;
let under=active.filter(z=>z.kind==="S"&&z.hi<prior&&prior-z.hi<=2*pATR).sort((x,y)=>y.hi-x.hi||y.pub-x.pub)[0],over=active.filter(z=>z.kind==="R"&&z.hi>=prior&&z.hi-prior<=2*pATR).sort((x,y)=>x.hi-y.hi||y.pub-x.pub)[0];
for(const [family,z,ok] of [["support",under,under&&b.l<=under.hi&&b.h>=under.lo&&b.c>under.hi],["breakout",over,over&&b.c>over.hi&&b.h>=over.hi]])if(ok){insist(z.pub<i&&z.pivot+k===z.pub,"causality");const context=family==="support"?prev.c<a[i-4].c:Math.max(...a.slice(i-3,i).map(x=>x.h))-Math.min(...a.slice(i-3,i).map(x=>x.l))<=2*pATR,strong=clv>=.7,high=rvol>=1.5,low=rvol<=.8,weak=clv<=.5,dryOK=dry<=.8,effortPrice=family==="support"?strong&&lowerWick>=.3&&body<=.4:strong&&b.c>b.o&&body>=.5;const cond=[true,strong,high,low,context,context&&dryOK,strong&&high,strong&&low,strong&&context,strong&&context&&dryOK,strong&&context&&dryOK&&high,weak&&high,effortPrice,effortPrice&&high];out.push({ticker,seg,i,d:b.d,family,pub:z.pub,pivot:z.pivot,atr:atr[i],signalClose:b.c,stop:z.lo-.15*atr[i],flags:policies.filter((_,j)=>cond[j]),rvol,dry,clv,context,effortPrice})}}
active=active.filter(z=>z.kind==="S"?b.c>=z.lo:b.c<=z.hi);
if(i>=2*k&&atr[i]>0){const j=i-k,w=a.slice(i-2*k,i+1).filter((_,q)=>q!==k),p=a[j],hi=w.every(x=>p.h>x.h),lo=w.every(x=>p.l<x.l);if(hi!==lo){let kind=lo?"S":"R",price=lo?p.l:p.h,half=.35*atr[i],z={kind,pivot:j,pub:i,lo:price-half,hi:price+half};if((lo&&b.c>z.hi)||(hi&&b.c<z.lo)){active.push(z);pubs++}}}}
return {out,pubs}}
function fill(event,a,v){const i=event.i+1;if(i+MAXH>=a.length)return{status:"censored"};const entry=a[i].o,dist=entry-event.stop;if(!(dist>=.35*event.atr&&dist<=3*event.atr&&entry<=event.signalClose+.75*event.atr))return{status:"openGuard"};const target=entry+v.r*dist,fee=v.bps/10000;let exit=null,exit_i=null,phase=null,reason=null,both=false;
for(let j=i;j<i+v.h;j++){const b=a[j];if(j>i&&b.o<=event.stop){exit=b.o;exit_i=j;phase="open";reason="gapStop";break}if(j>i&&b.o>=target){exit=target;exit_i=j;phase="open";reason="gapTarget";break}const sl=b.l<=event.stop,tp=b.h>=target;if(sl||tp){both=sl&&tp;exit_i=j;phase="intra";if(sl&&!(both&&v.optimistic)){exit=event.stop;reason="stop"}else{exit=target;reason="target"}break}}
if(exit===null){exit_i=i+v.h;exit=a[exit_i].o;phase="open";reason="time"}const net=exit*(1-fee)/(entry*(1+fee))-1,riskR=(exit*(1-fee)-entry*(1+fee))/dist,dir5=a[i+5].o>entry;insist(exit_i>=i&&exit_i<=i+v.h&&exit>0&&entry>0,"trade bounds");return{status:"fill",entry,entry_i:i,entry_d:a[i].d,exit,exit_i,exit_d:a[exit_i].d,phase,reason,net,riskR,dir5,both,dist,target,stop:event.stop,fee,hold:exit_i-i+(phase==="intra"?1:0)}}
function summarize(tr){const winners=tr.filter(x=>x.net>0),losers=tr.filter(x=>x.net<0),aw=avg(winners.map(x=>x.net)),al=-avg(losers.map(x=>x.net)),tp=tr.filter(x=>["target","gapTarget"].includes(x.reason)).length,sl=tr.filter(x=>["stop","gapStop"].includes(x.reason)).length;return{n:tr.length,wins:winners.length,win_pct:tr.length?rnd(pct(winners.length/tr.length)):null,mean_net_pct:tr.length?rnd(pct(avg(tr.map(x=>x.net)))):null,mean_win_pct:winners.length?rnd(pct(aw)):null,mean_loss_pct:losers.length?rnd(pct(al)):null,payoff:losers.length&&winners.length?rnd(aw/al):null,mean_R:tr.length?rnd(avg(tr.map(x=>x.riskR))):null,target:tp,stop:sl,time:tr.filter(x=>x.reason==="time").length,both:tr.filter(x=>x.both).length,gapStop:tr.filter(x=>x.reason==="gapStop").length,dir5_pct:tr.length?rnd(pct(tr.filter(x=>x.dir5).length/tr.length)):null,mean_hold:tr.length?rnd(avg(tr.map(x=>x.hold))):null}}
const assets={};let all=[],pubs=0,prefix=0,rows=0,segments=0;const tickers=Object.keys(raw).sort();for(const t of tickers){let segs=parse(raw[t]);assets[t]=segs;rows+=segs.reduce((n,a)=>n+a.length,0);segments+=segs.length;for(let s=0;s<segs.length;s++){let a=segs[s],g=generate(a,t,s);all.push(...g.out);pubs+=g.pubs;for(const frac of [.45,.75]){let cut=Math.floor(a.length*frac),p=generate(a.slice(0,cut),t,s);insist(JSON.stringify(p.out)===JSON.stringify(g.out.filter(x=>x.i<cut)),"prefix");prefix++}}}
const dates=assets[tickers[0]].flat().filter(x=>x.d>=START).map(x=>x.d),bars={};for(let t of tickers){let a=assets[t].flat().filter(x=>x.d>=START);insist(a.length===dates.length&&a.every((b,i)=>b.d===dates[i]),"common calendar");bars[t]=a}
const initial=1,years=(Date.parse(dates.at(-1))-Date.parse(dates[0]))/86400000/365.2425;
function replay(fills){const entryBy=new Map();for(const x of fills){if(!entryBy.has(x.entry_d))entryBy.set(x.entry_d,[]);entryBy.get(x.entry_d).push(x)}let cash=initial,pos=new Map(),peak=initial,mdd=0,eq=initial,weight=[],allCash=0,completed=[],skippedActive=0,skippedCash=0,entryCount=0,priced=0,maxPositions=0;const exit=(t,p)=>{let proceeds=p.q*p.x.exit*(1-p.x.fee);cash+=proceeds;let actual=(proceeds-p.cost)/p.cost;insist(Math.abs(actual-p.x.net)<1e-10,"reconciliation");completed.push(p.x);pos.delete(t)};
for(let day=0;day<dates.length;day++){let d=dates[day];for(const[t,p]of[...pos])if(p.x.exit_d===d&&p.x.phase==="open")exit(t,p);let navOpen=cash+[...pos].reduce((n,[t,p])=>n+p.q*bars[t][day].o,0),e=(entryBy.get(d)||[]).sort((x,y)=>x.ticker.localeCompare(y.ticker)||x.family.localeCompare(y.family));for(const x of e){if(pos.has(x.ticker)){skippedActive++;continue}let riskPerShare=x.dist+x.entry*x.fee+x.stop*x.fee,q=Math.min(.005*navOpen/riskPerShare,.10*navOpen/(x.entry*(1+x.fee)),cash/(x.entry*(1+x.fee)));if(q*x.entry<.001*navOpen){skippedCash++;continue}let cost=q*x.entry*(1+x.fee);cash-=cost;insist(cash>=-1e-10,"cash negative");pos.set(x.ticker,{x,q,cost});entryCount++}maxPositions=Math.max(maxPositions,pos.size);for(const[t,p]of[...pos])if(p.x.exit_d===d&&p.x.phase==="intra")exit(t,p);for(const[t,p]of pos)insist(p.x.exit_d>d,"stale position");eq=cash+[...pos].reduce((n,[t,p])=>n+p.q*bars[t][day].c,0);insist(eq>0,"equity");if(pos.size===0)allCash++;weight.push(cash/eq);peak=Math.max(peak,eq);mdd=Math.max(mdd,1-eq/peak);priced++}
insist(pos.size===0&&entryCount===completed.length&&entryCount+skippedActive+skippedCash===fills.length,"portfolio ledger");return{return_pct:rnd(pct(eq-1)),cagr_pct:rnd(pct(eq**(1/years)-1)),mdd_pct:rnd(pct(mdd)),cash_weight_pct:rnd(pct(avg(weight))),fully_cash_days_pct:rnd(pct(allCash/priced)),skippedActive,skippedCash,maxPositions,...summarize(completed),eras:["2006-09","2010-13","2014-17"].map(e=>({era:e,...summarize(completed.filter(x=>era(x.d)===e))}))}}
let results=[],candidateCounts={};for(const family of["support","breakout"]){let candidates=all.filter(x=>x.family===family);candidateCounts[family]=candidates.length;for(const v of variants){let outcomes=candidates.map(x=>({...x,...fill(x,assets[x.ticker][x.seg],v)}));for(const p of policies){const subset=outcomes.filter(x=>x.flags.includes(p)),filled=subset.filter(x=>x.status==="fill");const counts={signals:subset.length,coverage_pct:rnd(pct(subset.length/candidates.length)),openGuard:subset.filter(x=>x.status==="openGuard").length,censored:subset.filter(x=>x.status==="censored").length};insist(counts.signals===filled.length+counts.openGuard+counts.censored,"candidate ledger");results.push({family,variant:v.id,policy:p,...counts,event:summarize(filled),eras:["2006-09","2010-13","2014-17"].map(e=>({era:e,...summarize(filled.filter(x=>era(x.d)===e))})),portfolio:replay(filled)})}}}
for(const family of["support","breakout"])for(const p of policies){let r=results.find(x=>x.family===family&&x.variant==="base"&&x.policy===p),o=results.find(x=>x.family===family&&x.variant==="bothTargetFirst"&&x.policy===p);insist(r.event.n===o.event.n&&r.event.both===o.event.both&&o.event.mean_net_pct>=r.event.mean_net_pct,"ambiguity")}
const contrasts=[],pairs=[["strong_high","P_strong","P_strong_high"],["strong_low","P_strong","P_strong_low"],["context_dry","P_context","P_context_dry"],["strong_context_dry","P_strong_context","P_strong_context_dry"],["effort_price_high","P_effort_price","P_effort_price_high"]],baseV=variants[0];
function blockKey(d){return d.slice(0,4)+"Q"+(Math.floor((+d.slice(5,7)-1)/3)+1)}
function compareGroups(a,b){let keys=[...new Set([...a,...b].map(x=>blockKey(x.d)))].sort(),blocks=keys.map(k=>[a.filter(x=>blockKey(x.d)===k),b.filter(x=>blockKey(x.d)===k)].map(t=>({n:t.length,w:t.filter(x=>x.net>0).length,sum:t.reduce((s,x)=>s+x.net,0)})));let state=246813579;function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}let ds=[],ws=[];for(let it=0;it<1500;it++){let n=[0,0],w=[0,0],sum=[0,0];for(let j=0;j<blocks.length;j++){let x=blocks[Math.floor(random()*blocks.length)];for(let k=0;k<2;k++){n[k]+=x[k].n;w[k]+=x[k].w;sum[k]+=x[k].sum}}if(n.every(x=>x)){ds.push(pct(sum[0]/n[0]-sum[1]/n[1]));ws.push(pct(w[0]/n[0]-w[1]/n[1]))}}const ci=x=>{x.sort((a,b)=>a-b);return x.length?[rnd(x[Math.floor(.025*(x.length-1))]),rnd(x[Math.floor(.975*(x.length-1))])]:null},strat=x=>x.ticker+"|"+era(x.d)+"|"+(x.atr/x.signalClose<.015?0:x.atr/x.signalClose<.03?1:2)+"|"+Number(x.context),ss=[...new Set(a.map(strat))];let weight=0,delta=0,winDelta=0,matched=0;const wr=z=>avg(z.map(x=>+(x.net>0)));for(const k of ss){const x=a.filter(z=>strat(z)===k),y=b.filter(z=>strat(z)===k),w=Math.min(x.length,y.length);if(w){matched++;weight+=w;delta+=w*(avg(x.map(z=>z.net))-avg(y.map(z=>z.net)));winDelta+=w*(wr(x)-wr(y))}}let favorable=0,represented=0;for(const t of tickers){let x=a.filter(z=>z.ticker===t),y=b.filter(z=>z.ticker===t);if(x.length&&y.length){represented++;if(avg(x.map(z=>z.net))>avg(y.map(z=>z.net)))favorable++}}return{yes:summarize(a),no:summarize(b),net_delta_pp:rnd(pct(avg(a.map(x=>x.net))-avg(b.map(x=>x.net)))),win_delta_pp:rnd(pct(wr(a)-wr(b))),quarter_blocks:blocks.length,bootstrap_replicates:ds.length,net_delta_95pct_descriptive:ci(ds),win_delta_95pct_descriptive:ci(ws),matched_strata:matched,matched_weight:weight,matched_delta_pp:weight?rnd(pct(delta/weight)):null,matched_win_delta_pp:weight?rnd(pct(winDelta/weight)):null,ticker_favorable:favorable,ticker_represented:represented}}
for(const family of["support","breakout"]){const filled=all.filter(x=>x.family===family).map(x=>({...x,...fill(x,assets[x.ticker][x.seg],baseV)})).filter(x=>x.status==="fill");for(const[id,parent,child]of pairs){let a=filled.filter(x=>x.flags.includes(child)),b=filled.filter(x=>x.flags.includes(parent)&&!x.flags.includes(child));insist(a.length+b.length===filled.filter(x=>x.flags.includes(parent)).length,"contrast disjoint");contrasts.push({family,id,parent,child,...compareGroups(a,b)})}}
let passive=[];for(const fraction of[0,.10,.25,.50,1]){const f=.001,qs=Object.fromEntries(tickers.map(t=>[t,fraction/tickers.length/(bars[t][0].o*(1+f))])),cash=1-fraction;let peak=1,mdd=0,eq=1,weights=[];for(let day=0;day<dates.length;day++){let held=tickers.reduce((s,t)=>s+qs[t]*bars[t][day].c,0);if(day===dates.length-1){eq=cash+held*(1-f);weights.push(1)}else{eq=cash+held;weights.push(cash/eq)}peak=Math.max(peak,eq);mdd=Math.max(mdd,1-eq/peak)}passive.push({initial_stock_fraction:fraction,return_pct:rnd(pct(eq-1)),cagr_pct:rnd(pct(eq**(1/years)-1)),mdd_pct:rnd(pct(mdd)),cash_weight_pct:rnd(pct(avg(weights)))})}
const fixture=()=>Array.from({length:25},(_,i)=>({d:"X"+i,o:100,h:101,l:99,c:100,v:1})),ev={i:0,atr:1,stop:98,signalClose:100};let fa=fixture();fa[1].l=97;fa[1].h=104;insist(fill(ev,fa,baseV).exit===98&&fill(ev,fa,baseV).both&&fill(ev,fa,{...baseV,optimistic:true}).exit===103,"dual touch fixture");fa=fixture();fa[2].o=95;fa[2].l=94;fa[2].h=96;fa[2].c=95;insist(fill(ev,fa,baseV).exit===95&&fill(ev,fa,baseV).reason==="gapStop","gap fixture");fa=fixture();insist(fill(ev,fa,baseV).reason==="time"&&fill(ev,fa,baseV).exit_i===11,"time fixture");fa=fixture();fa[1].o=104;insist(fill(ev,fa,baseV).status==="openGuard","guard fixture");insist(fill(ev,fa.slice(0,20),baseV).status==="censored","censor fixture");
return{contrasts,passive,fixtures:5,plan:{start:START,end:END,knownGaps:GAPS,variants,policies,riskBudget:.005,positionCap:.10,cashYield:0,maxH:MAXH,priceLevel:{pivotK:5,widthATR:.35,age:80,priorDistanceATR:2,stopBufferATR:.15},openGuard:{riskATR:[.35,3],maxGapUpATR:.75},coverage:"signal count / same family structural opportunities; last 20 bars in each data segment censored; next open conditional fill research proxy"},manifest,checks:{rows,segments,prefix,publications:pubs,commonDates:dates.length,candidateCounts,policyRuns:results.length},results}
}
if(!process.argv[2])throw Error("dataset root required");
const raw={};
for(const x of manifest){const bytes=readFileSync(join(process.argv[2],"Stocks",x.ticker.toLowerCase()+".us.txt"));const sha=createHash("sha1").update(Buffer.from("blob "+bytes.length+"\0")).update(bytes).digest("hex");if(sha!==x.sha)throw Error("wrong blob "+x.ticker);const rows=bytes.toString("utf8").trim().split(/\r?\n/).filter(z=>z.slice(0,10)>="2005-02-25"&&z.slice(0,10)<="2017-11-10"&&/^\d{4}-/.test(z));if(rows.length!==x.rows)throw Error("wrong row count "+x.ticker);raw[x.ticker]=rows;}
console.log(JSON.stringify(research(raw,manifest),null,2));
