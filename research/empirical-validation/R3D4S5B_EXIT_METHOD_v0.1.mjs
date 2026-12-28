// S5B; uses own S4 signal/portfolio routines and new exits. No external dependencies.
// node R3D4S5B_EXIT_METHOD_v0.1.mjs <pinned dataset root> [observations json] [plan json]
import {readFileSync} from "node:fs";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
function runStudy(plan,raw,meta){
const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null,round=x=>x==null||!Number.isFinite(x)?null:+x.toFixed(6),P=x=>round(100*x), assert=(x,m)=>{if(!x)throw Error(m)}, known=new Set(["2010-04-26","2010-11-19"]), dates=raw.AAPL.map(x=>x.slice(0,10)), idxDate=new Map(dates.map((d,i)=>[d,i])), evalDates=dates.filter(d=>d>=plan.source.evaluation_start&&!known.has(d)), group=s=>plan.cohorts.old.includes(s)?"old":"new", era=d=>d<"2010-01-01"?"2006-09":d<"2014-01-01"?"2010-13":"2014-17";
const manifest=[],segments=[],byTicker={};
for(let m of meta){if(m.error){manifest.push(m);continue}assert(m.sha===m.expected,"SHA "+m.s);const cols=raw[m.s], parts=[];let cur=[],prev=-Infinity, invalid=0,off=0, gaps=0,knownExcluded=0;
const flush=()=>{if(cur.length){parts.push(cur);cur=[]}};let lastDate="";
for(let line of cols){let [d,o,h,l,c,v]=line.split(",");assert(d>lastDate,"source dates "+m.s);lastDate=d;const i=idxDate.get(d);if(i==null){off++;flush();prev=-Infinity;continue}if(known.has(d)){knownExcluded++;flush();prev=i;continue}let b={d,o:+o,h:+h,l:+l,c:+c,v:+v};if(![b.o,b.h,b.l,b.c,b.v].every(Number.isFinite)||b.o<=0||b.c<=0||b.l<=0||b.v<=0||b.h<Math.max(b.o,b.c)||b.l>Math.min(b.o,b.c)){invalid++;flush();prev=i;continue}if(cur.length&&i!==prev+1){gaps++;flush()}cur.push(b);prev=i}flush();
manifest.push({...m,validRows:parts.reduce((s,x)=>s+x.length,0),segments:parts.length,eligibleSegments:parts.filter(x=>x.length>=233).length,invalid,offCalendar:off,gaps,knownExcluded});
byTicker[m.s]={};for(let j=0;j<parts.length;j++){let a=parts[j];segments.push({s:m.s,g:group(m.s),id:m.s+":"+j,a});for(let b of a)byTicker[m.s][b.d]=b}}
function indicators(a){let tr=a.map((b,i)=>Math.max(b.h-b.l,i?Math.abs(b.h-a[i-1].c):0,i?Math.abs(b.l-a[i-1].c):0));const atr=tr.map((x,i)=>i>=13?avg(tr.slice(i-13,i+1)):null), pivot=a.map((b,i)=>{if(i<6)return null;let j=i-3,p=a[j],ns=a.slice(j-3,j+4).filter((_,k)=>k!==3),hi=ns.every(x=>p.h>x.h),lo=ns.every(x=>p.l<x.l);return hi===lo?null:{kind:hi?"H":"L",i:j,pub:i,price:hi?p.h:p.l}});return{atr,pivot}}
function generate(a,seg,includeCens=false){let {atr,pivot}=indicators(a), ps=[],out=[];
for(let i=0;i<a.length;i++){let b=a[i], prior=a[i-1],h=ps.at(-2),l=ps.at(-1);
if(i>=200&&b.d>=plan.source.evaluation_start&&h?.kind==="H"&&l?.kind==="L"&&i-h.i<=80&&i-l.i<=40&&prior.c<=h.price&&b.c>h.price&&a.slice(h.pub+1,i).every(x=>x.c<=h.price)){
assert(h.pub<i&&l.pub<i&&l.i>h.i,"pivot/pub cause");
let pairs=[];for(let j=0;j+1<ps.length;j++){let x=ps[j],y=ps[j+1];if(x.kind==="H"&&y.kind==="L"&&y.i>x.i&&i-x.i<=80){let d=1-y.price/x.price;if(d>0)pairs.push({h:x,l:y,d,v:avg(a.slice(x.i,y.i+1).map(k=>k.v))})}}
let p2=pairs.at(-2),p1=pairs.at(-1),p3=pairs.at(-3);let vcp2=!!(p2&&p1&&p1.h.i===h.i&&p1.l.i===l.i&&p2.d>=.03&&p2.d<=.35&&p1.d>=.005&&p1.d<=.8*p2.d),vcp3=!!(vcp2&&p3&&p3.d>=.03&&p3.d<=.35&&p2.d<=.8*p3.d);
let dry=!!(vcp2&&p1.v<=.8*p2.v),range=b.h-b.l,clv=range?(b.c-b.l)/range:.5,strong=clv>=.7,trend=i>=219&&b.c>avg(a.slice(i-49,i+1).map(x=>x.c))&&avg(a.slice(i-49,i+1).map(x=>x.c))>avg(a.slice(i-199,i+1).map(x=>x.c))&&avg(a.slice(i-199,i+1).map(x=>x.c))>avg(a.slice(i-219,i-19).map(x=>x.c)),rvol=b.v/avg(a.slice(i-20,i).map(x=>x.v)),low=rvol<=.8,high=rvol>=1.5;
let flags=[true,strong,strong&&trend,strong&&vcp2,strong&&vcp2&&dry,strong&&vcp2&&dry&&trend,strong&&vcp3,strong&&vcp2&&dry&&!low,strong&&vcp2&&dry&&high,strong&&!low,strong&&low];
out.push({s:seg.s,seg:seg.id,g:seg.g,i,date:b.d,pivot:h.price,pivotPub:h.pub,lowPub:l.pub,stop:l.price-.15*atr[i],atr:atr[i],signalClose:b.c,rvol,clv,flags,depth:p1?.d??null,priorDepth:p2?.d??null,dryRatio:p1&&p2?p1.v/p2.v:null,censored:i+22>=a.length});
}
let p=pivot[i];if(p){let last=ps.at(-1);if(last?.kind===p.kind){if((p.kind==="H"&&p.price>last.price)||(p.kind==="L"&&p.price<last.price))ps[ps.length-1]=p}else ps.push(p)}
}
return {out,atr,pivot}
}

function simulate(o,a,atr,piv,v,bps){
 let en=o.i+1,price=a[en].o,stop=o.stop,risk=price-stop,cost=bps/10000;
 if(!(risk>=.35*o.atr&&risk<=4*o.atr&&price<=o.signalClose+.75*o.atr))return{status:"guard"};
 let target=v.target==null?Infinity:price+v.target*risk,initialStop=stop,peak=price,scheduled=null,trailChanges=0,triggerCount=0;
 for(let j=en;j<=en+20;j++){let b=a[j],ex=null,reason=null,phase=null,dual=false,gapStop=false;
 if(j>en&&b.o<=stop){ex=b.o;reason="stop";phase="open";gapStop=true}
 else if(j>en&&b.o>=target){ex=target;reason="target";phase="open"}
 else if(j>=en+20||scheduled){ex=b.o;reason=scheduled??"time";phase="open"}
 else if(b.l<=stop){ex=stop;reason="stop";phase="intraday";dual=b.h>=target}
 else if(b.h>=target){ex=target;reason="target";phase="intraday"}
 if(ex!=null){let buy=price*(1+cost),sell=ex*(1-cost),loss=buy-initialStop*(1-cost);
 assert(loss>0,"risk");let knownPeak=Math.max(peak,b.o,ex);return{status:"fill",trade:{s:o.s,g:o.g,signal:o.date,era:era(o.date),entry:a[en].d,exit:b.d,phase,buy,sell,price,ex,initialStop,riskCost:loss,net:(sell-buy)/buy,R:(sell-buy)/loss,reason,dual,gapStop,hold:j-en+Number(phase==="intraday"),trailChanges,triggerCount,giveback:(knownPeak-ex)/risk,knownMFE:(knownPeak-price)/risk,signalExit:scheduled!=null}}
 }
 peak=Math.max(peak,b.h);let rvol=b.v/avg(a.slice(j-20,j).map(x=>x.v)),range=b.h-b.l,clv=range?(b.c-b.l)/range:.5,rej=range>=1.5*atr[j-1]&&clv<=.35,failed=b.c<Math.min(...a.slice(j-3,j).map(x=>x.l))&&rvol>=1.2;
 if(peak>=price+risk){
  if(v.climax&&rej&&rvol>=1.5){scheduled="climax";triggerCount++}
  else if(v.rejection&&rej){scheduled="rejection";triggerCount++}
  else if(v.failed&&failed){scheduled="failed";triggerCount++}
  if(v.atr){let proposed=peak-2*atr[j];if(proposed>stop&&proposed<b.c){stop=proposed;trailChanges++}}
 }
 if(v.hl&&piv[j]?.kind==="L"&&b.c>=price+risk){let proposed=piv[j].price-.15*atr[j];if(proposed>stop&&proposed<b.c){stop=proposed;trailChanges++}}
 }
 throw Error("unexpected censor");
}
function metrics(ts){let n=ts.length,w=ts.filter(t=>t.net>0),loss=ts.filter(t=>t.net<0),mw=avg(w.map(t=>t.net)),ml=avg(loss.map(t=>-t.net)),net=avg(ts.map(t=>t.net)),rs=avg(ts.map(t=>t.R)),reason={};for(let t of ts)reason[t.reason]=(reason[t.reason]??0)+1;return{n,wins:w.length,losses:loss.length,win_pct:n?P(w.length/n):null,mean_net_pct:P(net),mean_win_pct:P(mw),mean_loss_pct:P(ml),payoff:round(ml&&mw!=null?mw/ml:null),mean_R:round(rs),mean_hold:round(avg(ts.map(t=>t.hold))),exits:reason,gapStops:ts.filter(t=>t.gapStop).length,dual:ts.filter(t=>t.dual).length,trailChanges:ts.reduce((s,t)=>s+t.trailChanges,0)}}
// null percentage guard JS null*100 would be 0, fix explicitly in accessor
function safeMetrics(ts){let m=metrics(ts);if(!m.n){m.mean_net_pct=null;m.mean_win_pct=null;m.mean_loss_pct=null}else{if(m.wins===0)m.mean_win_pct=null;if(m.losses===0)m.mean_loss_pct=null}return m}
function portfolio(ts){let e=new Map(),ex=new Map();for(let t of ts){if(!e.has(t.entry))e.set(t.entry,[]);e.get(t.entry).push(t)}let cash=1,positions=new Map(),completed=[],nav=1,peak=1,mdd=0,avgCash=0,cashDays=0,positionReject=0,capitalReject=0,filled=0,openChecks=0,netLedger=0;
const mark=(d,k)=>cash+[...positions.values()].reduce((x,p)=>{let b=byTicker[p.t.s]?.[d];assert(b,"held missing price "+p.t.s+" "+d);return x+p.q*b[k]},0);
for(let d of evalDates){let closePosition=(phase)=>{for(let [s,p] of [...positions])if(p.t.exit===d&&p.t.phase===phase){cash+=p.q*p.t.sell;netLedger+=p.q*(p.t.sell-p.t.buy);positions.delete(s);completed.push(p.t)}};closePosition("open");let cands=(e.get(d)??[]).sort((a,b)=>a.s.localeCompare(b.s));let openNav=mark(d,"o");for(let t of cands){if(positions.has(t.s)){positionReject++;continue}let q=Math.min(cash/t.buy,openNav*.1/t.buy,openNav*.005/t.riskCost);if(!(q>1e-12)){capitalReject++;continue}cash-=q*t.buy;assert(cash>=-1e-9,"cash negative");if(Math.abs(cash)<1e-12)cash=0;positions.set(t.s,{t,q});filled++}
closePosition("intraday");nav=mark(d,"c");assert(nav>0&&cash>=-1e-9,"NAV");peak=Math.max(peak,nav);mdd=Math.max(mdd,1-nav/peak);avgCash+=cash/nav;if(!positions.size)cashDays++;openChecks++}
assert(positions.size===0&&completed.length===filled&&ts.length===filled+positionReject+capitalReject,"portfolio reconcile");assert(Math.abs(nav-(1+netLedger))<1e-8,"pnl reconcile");
let yrs=(Date.parse(evalDates.at(-1))-Date.parse(evalDates[0]))/(365.2425*864e5);return{...safeMetrics(completed),startNAV:1,endNAV:round(nav),CAGR_pct:P(nav**(1/yrs)-1),MDD_pct:P(mdd),avg_cash_pct:P(avgCash/evalDates.length),cash_days:cashDays,positionReject,capitalReject,tradeCandidates:ts.length,checks:openChecks}
}

function ext(ts){return {...safeMetrics(ts),mean_known_giveback_R:round(avg(ts.map(t=>t.giveback))),mean_known_MFE_R:round(avg(ts.map(t=>t.knownMFE))),signal_scheduled:ts.filter(t=>t.signalExit).length}}
const opps=[];let prefixChecks=0;for(let seg of segments){let a=seg.a;if(a.length<201)continue;let f=generate(a,seg);for(let cut of [Math.floor(.45*a.length),Math.floor(.75*a.length)]){if(cut<201)continue;let o=generate(a.slice(0,cut),seg);let clean=xs=>xs.map(({censored,...z})=>z);assert(JSON.stringify(clean(o.out))===JSON.stringify(clean(f.out.filter(x=>x.i<cut))),"prefix "+seg.id);prefixChecks++};for(let o of f.out){if(!o.flags[1])continue;let trials={};if(!o.censored)for(let bps of plan.cost_bps_each_side){trials[bps]=plan.policies.map(v=>simulate(o,a,f.atr,f.pivot,v,bps));assert(new Set(trials[bps].map(t=>t.status)).size===1,"matched fill/guard")};opps.push({o,trials})}}
let results=[],paired=[];for(let [cohort,flag] of [["strong",1],["VCP2",3]])for(let bps of plan.cost_bps_each_side){let all=opps.filter(x=>x.o.flags[flag]),valid=all.filter(x=>!x.o.censored),filled=valid.filter(x=>x.trials[bps][0].status==="fill");for(let [k,v] of plan.policies.entries()){let ts=filled.map(x=>x.trials[bps][k].trade);results.push({cohort,bps,policy:v.id,opportunities:all.length,censored:all.length-valid.length,guards:valid.length-filled.length,event:ext(ts),portfolio:portfolio(ts),era:Object.fromEntries(["2006-09","2010-13","2014-17"].map(e=>[e,ext(ts.filter(t=>t.era===e))]))});if(k!==1){let base=filled.map(x=>x.trials[bps][1].trade);paired.push({cohort,bps,policy:v.id,vs:"time",n:ts.length,mean_delta_pct:P(avg(ts.map((t,i)=>t.net-base[i].net))),mean_delta_R:round(avg(ts.map((t,i)=>t.R-base[i].R))),better:ts.filter((t,i)=>t.net>base[i].net+1e-12).length,worse:ts.filter((t,i)=>t.net<base[i].net-1e-12).length,equal:ts.filter((t,i)=>Math.abs(t.net-base[i].net)<=1e-12).length,win_flip_up:ts.filter((t,i)=>t.net>0&&base[i].net<=0).length,win_flip_down:ts.filter((t,i)=>t.net<=0&&base[i].net>0).length})}}
}

let fixtures=[];function testRun(id,mods){let a=Array.from({length:45},(_,i)=>({d:"D"+i,o:100,h:101,l:99,c:100,v:100}));for(let [i,b] of Object.entries(mods))Object.assign(a[i],b);return simulate({i:20,stop:95,atr:2,signalClose:100,s:"X",g:"old",date:"D20"},a,Array(45).fill(2),Array(45).fill(null),plan.policies.find(x=>x.id===id),10)}
const check=(name,pass)=>{assert(pass,name);fixtures.push({name,pass:!!pass})};let t=testRun("fixed2",{21:{l:94,h:111}}).trade;check("both same bar stop first",t.reason==="stop"&&t.dual&&t.ex===95&&t.exit==="D21");
t=testRun("fixed2",{22:{o:92,h:93,l:90,c:92}}).trade;check("gap stop worse than planned",t.ex===92&&t.gapStop);
t=testRun("fixed2",{22:{o:112,h:113,l:111,c:112}}).trade;check("gap target conservative",t.ex===110&&t.reason==="target");
t=testRun("climax",{21:{h:107,l:99,c:100.5,v:200},22:{o:101,h:102,l:100,c:101}}).trade;check("climax next open",t.reason==="climax"&&t.exit==="D22"&&t.ex===101);
let aa=testRun("rejection",{21:{h:107,l:99,c:100.5,v:100},22:{o:101,h:102,l:100,c:101}}).trade,bb=testRun("climax",{21:{h:107,l:99,c:100.5,v:100},22:{o:101,h:102,l:100,c:101}}).trade;check("volume increment blocks same rejection",aa.reason==="rejection"&&bb.reason==="time");
t=testRun("ATR",{21:{h:108,l:98,c:107},22:{o:103,h:105,l:102,c:104}}).trade;check("trail only effective next bar",t.exit==="D22"&&t.ex===103&&t.reason==="stop"&&t.trailChanges===1);
check("gap-entry reject",testRun("time",{21:{o:105,h:106,l:104,c:105}}).status==="guard");
t=testRun("time",{}).trade;check("time open 20 bars",t.exit==="D41"&&t.phase==="open");

return{source:plan.source,manifest,prefixChecks,totalStrong:opps.length,results,paired,fixtures}
}

const dir=dirname(fileURLToPath(import.meta.url)),root=process.argv[2];if(!root)throw Error("Dataset root required; obtain separately under source terms");
const obs=JSON.parse(readFileSync(process.argv[3]??join(dir,"R3D4S5B_EXIT_OBSERVATIONS_v0.1.json"),"utf8")),plan=JSON.parse(readFileSync(process.argv[4]??join(dir,"R3D4S5B_EXIT_PREREGISTRATION_v0.1.json"),"utf8"));let raw={},meta=[];
for(const m of obs.manifest){if(m.error){meta.push(m);continue}const b=readFileSync(join(root,m.path)),sha=createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");if(sha!==m.sha||b.length!==m.bytes)throw Error("SHA/size mismatch "+m.path);let [header,...lines]=b.toString("utf8").trimEnd().split(/\r?\n/);if(header!=="Date,Open,High,Low,Close,Volume,OpenInt")throw Error("schema");raw[m.s]=lines.filter(x=>x.slice(0,10)>=plan.source.start&&x.slice(0,10)<=plan.source.end);let {validRows,segments,eligibleSegments,invalid,offCalendar,gaps,knownExcluded,...orig}=m;meta.push(orig)}
let result=runStudy(plan,raw,meta),repeat=runStudy(plan,raw,meta);result.deterministicRepeat=JSON.stringify(result)===JSON.stringify(repeat);console.log(JSON.stringify(result));
