// Original research code. No external dependencies. Reuse S1's pinned Git blobs.
// Run: node R3D4S2_CAUSAL_PRICE_LEVELS_METHOD_v0.1.mjs <dataset root> <output dir>
// Only aggregate.json is intended for publication; private event ledger is not.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const START='2006-01-03', END='2017-11-10', WARM='2005-02-25', GAP=['2010-04-26','2010-11-19'];
const configs=[{name:'F2',k:2},{name:'F5',k:5},{name:'DC3',pct:.03},{name:'DC5',pct:.05},{name:'DCATR',atr:1.5},{name:'F5wide',k:5,width:.70},{name:'F5shift',k:5,shift:true},{name:'F5line',k:5,line:true}];
const avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
const rnd=x=>x==null||!Number.isFinite(x)?null:+x.toFixed(6);
const rate=(a,b)=>b?rnd(100*a/b):null;
const sign=k=>k==='S'?1:-1;
function segments(rows){
 let segs=[[]], last='';
 for(const l of rows){const [date,o,h,lw,c,v]=l.split(',');if(date< WARM||date>END)continue;if(date<=last)throw Error('date ordering');if(GAP.some(g=>last&&last<g&&date>=g)&&segs.at(-1).length)segs.push([]);last=date;
 if(GAP.includes(date))continue
 const b={date,o:+o,h:+h,l:+lw,c:+c,v:+v};if(!(b.l>0&&b.h>=Math.max(b.o,b.c)&&b.l<=Math.min(b.o,b.c)&&b.v>0))throw Error('OHLCV '+date);segs.at(-1).push(b)
 }return segs.filter(s=>s.length)
}
function indicators(a){const tr=a.map((b,i)=>Math.max(b.h-b.l,i?Math.abs(b.h-a[i-1].c):0,i?Math.abs(b.l-a[i-1].c):0));
 return {atr:tr.map((_,i)=>i>=13?avg(tr.slice(i-13,i+1)):null), sma:a.map((_,i)=>i>=49?avg(a.slice(i-49,i+1).map(b=>b.c)):null)}
}
function pivots(a,I,cfg){let p=[];
 if(cfg.k){let k=cfg.k;for(let t=2*k;t<a.length;t++){let j=t-k,b=a[j],w=a.slice(t-2*k,t+1).filter((_,i)=>i!==k);let hi=w.every(x=>b.h>x.h),lo=w.every(x=>b.l<x.l);if(hi!==lo)p.push({i:j,conf:t,kind:hi?'R':'S',price:hi?b.h:b.l})}}
 else {let dir=0,hi=30,lo=30,ext=30;if(a.length<=30)return p;
 const gap=j=>cfg.pct?a[j].c*cfg.pct:I.atr[j]*cfg.atr;
 for(let t=31;t<a.length;t++){let c=a[t].c;if(!dir){
  if(c>a[hi].c)hi=t;if(c<a[lo].c)lo=t;
  if(c-a[lo].c>=gap(lo)){p.push({i:lo,conf:t,kind:'S',price:a[lo].c});dir=1;ext=t}
  else if(a[hi].c-c>=gap(hi)){p.push({i:hi,conf:t,kind:'R',price:a[hi].c});dir=-1;ext=t}
 }else if(dir===1){if(c>a[ext].c)ext=t;else if(a[ext].c-c>=gap(ext)){p.push({i:ext,conf:t,kind:'R',price:a[ext].c});dir=-1;ext=t}}
 else {if(c<a[ext].c)ext=t;else if(c-a[ext].c>=gap(ext)){p.push({i:ext,conf:t,kind:'S',price:a[ext].c});dir=1;ext=t}}
 }}return p
}
function simulate(a,cfg,ticker,seg){
 const I=indicators(a),p=pivots(a,I,cfg),by=new Map();for(const x of p){if(!by.has(x.conf))by.set(x.conf,[]);by.get(x.conf).push(x)}
 let zones=[],last={S:null,R:null},events=[],publications=[],flags={up:0,down:0,merged:0,gapSkips:0,flips:0,bornFar:0},uid=0;const zoneCenter=(z,t)=>z.line?Math.exp(z.log0+z.slope*(t-z.ref)):z.center;
 const bounds=(z,t)=>{let m=zoneCenter(z,t);return [m-z.half,m+z.half]};
 const active=(z,t)=>!z.dead&&t<=z.exp&&t>z.pub&&bounds(z,t)[0]>0;
 function publish(z,t){const [lo,hi]=bounds(z,t);if(lo<=0|| (z.kind==='S'?a[t].c<lo:a[t].c>hi)){flags.bornFar++;return}z.id=++uid;z.pub=t;z.dead=false;z.contact=null;z.priorBounces=0;z.first=true;zones.push(z);publications.push({id:z.id,t,conf:z.conf,kind:z.kind,center:z.center,half:z.half,flip:z.flip,line:z.line,exp:z.exp})}
 function finish(z,t,outcome){
  const e=z.contact;if(!e)throw Error('contact');if(e.entry<=z.pub||z.pub<z.conf)throw Error('clock');
  const l=outcome==='bounce'?sign(z.kind):outcome==='break'?-sign(z.kind):0;
  const r=l&&t+6<a.length?100*l*(a[t+6].o/a[t+1].o-1):null;const net=l===1&&r!=null?r-.2:null;
  events.push({...e,ticker,seg,cfg:cfg.name,id:z.id,kind:z.kind,pub:z.pub,pubDate:a[z.pub].date,confirm:z.conf,end:t,outcome,flip:z.flip,line:z.line,first:z.first,dir:l,r,net,eligible20:z.flip&&z.pub+20<a.length});
  z.first=false;z.contact=null;if(outcome==='bounce')z.priorBounces++;
 }
 for(let t=30;t<a.length;t++){
 const b=a[t],prev=a[t-1],pending=[];
 // All selected levels already existed at preceding close. Select nearest by prior price/zone boundary.
 const nearest={};for(const z of zones){if(!active(z,t)||z.contact)continue;let [lo,hi]=bounds(z,t-1),d=z.kind==='S'?prev.c-hi:lo-prev.c;if(d>0&&(!nearest[z.kind]||d<nearest[z.kind].d))nearest[z.kind]={id:z.id,d}}
 for(const z of zones){
  if(z.dead)continue;if(t>z.exp||bounds(z,t)[0]<=0){if(z.contact)finish(z,t-1,'censor');z.dead=true;continue}
  if(t<=z.pub)continue;
  const [lo,hi]=bounds(z,t),[pl,ph]=bounds(z,t-1),approach=z.kind==='S'?prev.c>ph:prev.c<pl;
  const farClose=z.kind==='S'?b.c<lo:b.c>hi,nearClose=z.kind==='S'?b.c>hi:b.c<lo,intersect=b.h>=lo&&b.l<=hi;
  const openFar=z.kind==='S'?b.o<lo:b.o>hi,wickFar=z.kind==='S'?b.l<lo:b.h>hi;
  if(!z.contact&&approach&&intersect){
   if(!(I.atr[t-1]>0))throw Error('ATR');
   z.contact={entry:t,date:b.date,primary:nearest[z.kind]?.id===z.id,age:t-z.pub,anchors:z.anchors,priorBounces:z.priorBounces,openFar,wickFar,distance:(z.kind==='S'?prev.c-ph:pl-prev.c)/I.atr[t-1],trend:I.sma[t-1]==null?'unknown':prev.c>I.sma[t-1]?'up':'down',rv:b.v/avg(a.slice(t-20,t).map(x=>x.v)),clv:b.h>b.l?(b.c-b.l)/(b.h-b.l):null}
  }else if(z.contact){z.contact.openFar||=openFar;z.contact.wickFar||=wickFar}
  if(z.contact){if(farClose)finish(z,t,'break');else if(nearClose)finish(z,t,'bounce');else if(t-z.contact.entry>=4)finish(z,t,'timeout')}
  else if(approach&&farClose&&!intersect)flags.gapSkips++;
  if(farClose){if(z.contact)throw Error('unresolved break');z.dead=true;if(!z.flip&&!z.line&&(z.kind==='S'?prev.c>=pl:prev.c<=ph)){pending.push({...z,conf:t,kind:z.kind==='S'?'R':'S',flip:true,exp:t+20,anchors:1});flags.flips++}}
 }
 for(const q of pending)publish(q,t);
 // New pivots only become known after close. No same-bar use.
 for(const x of by.get(t)||[]){
  if(t<30||!(I.atr[t]>0))continue;const half=(cfg.width||.35)*I.atr[t];
  if(cfg.line){const q=last[x.kind];last[x.kind]=x;if(!q||x.i-q.i<5||x.i-q.i>60)continue;
   const slope=Math.log(x.price/q.price)/(x.i-q.i);
   if(sign(x.kind)*slope<=0)continue;const ref=x.i,log0=Math.log(x.price);
   const center=Math.exp(log0+slope*(t-ref));
   if(a.slice(q.i,t+1).some((b,j)=>sign(x.kind)*(b.c-Math.exp(log0+slope*(q.i+j-ref))) < -half))continue;
   publish({center,half,kind:x.kind,conf:t,exp:t+40,anchors:2,flip:false,line:true,ref,log0,slope},t);
  } else {
   let center=x.price;if(cfg.shift){const up=(Math.floor(x.i/7)+(x.kind==='S'?1:0))%2;center+=(up?1:-1)*1.5*I.atr[t];flags[up?'up':'down']++}
   if(center-half<=0)continue;
   const old=zones.find(z=>active(z,t)&&!z.flip&&!z.line&&z.kind===x.kind&&Math.abs(center-z.center)<=z.half);
   if(old){old.anchors++;flags.merged++;continue}
   publish({center,half,kind:x.kind,conf:t,exp:t+80,anchors:1,flip:false,line:false},t)
  }
 }
 zones=zones.filter(z=>!z.dead);
 }
 for(const z of zones)if(z.contact)finish(z,a.length-1,'censor');
 return {p,publications,events,flags}
}
function summary(e){let b=e.filter(x=>x.outcome==='bounce'),k=e.filter(x=>x.outcome==='break'),h=e.filter(x=>x.outcome==='timeout'),c=e.filter(x=>x.outcome==='censor');let bb=b.filter(x=>x.r!=null),kk=k.filter(x=>x.r!=null),long=e.filter(x=>x.net!=null);
 return {n:e.length,bounce:b.length,break:k.length,timeout:h.length,censor:c.length,bouncePctResolved:rate(b.length,b.length+k.length),bouncePctAll:rate(b.length,e.length),bounceMeanDirectional5Pct:rnd(avg(bb.map(x=>x.r))),breakMeanDirectional5Pct:rnd(avg(kk.map(x=>x.r))),bounceForwardN:bb.length,breakForwardN:kk.length,longNetN:long.length,longNetMeanPct:rnd(avg(long.map(x=>x.net)))}
}
const main=e=>e.primary&&!e.openFar&&!e.flip&&e.date>=START;
function match(a,b,withTicker){const key=x=>[withTicker?x.ticker:'all',x.kind,x.date<'2012-01-01'?'early':'late',x.distance<.5?'d0':x.distance<1?'d1':'d2',x.age<=10?'a0':x.age<=30?'a1':'a2',x.trend].join('|');
 const strata=new Map();for(const [j,arr] of [[0,a],[1,b]])for(const e of arr){if(!['bounce','break'].includes(e.outcome))continue;let k=key(e);if(!strata.has(k))strata.set(k,[[],[]]);strata.get(k)[j].push(e.outcome==='bounce'?1:0)}
 let n=0,x=0,y=0,z=0;for(const [a,b] of strata.values()){let q=Math.min(a.length,b.length);if(!q)continue;n+=q;x+=q*avg(a);y+=q*avg(b);z++}return {strata:z,weight:n,f5Pct:rate(x,n),shiftPct:rate(y,n),differencePP:rnd(100*(x-y)/n)}
}
export function pilot(inputs){
 let events=[],piv={},flags={},counts={segments:0,prefixRuns:0,pivotPrefixRuns:0,eventsChecked:0,publicationChecks:0,rowsIncluded:0},manifest=[];
 for(const input of inputs){const ss=segments(input.rows);manifest.push({ticker:input.ticker,sha:input.sha,sourceRows:input.allRows,filteredRows:input.rows.length,validRows:ss.reduce((n,s)=>n+s.length,0)});
 for(let i=0;i<ss.length;i++){const a=ss[i];counts.segments++;counts.rowsIncluded+=a.length;
 for(const cfg of configs){let full=simulate(a,cfg,input.ticker,i),cut=Math.floor(a.length*.65),pre=simulate(a.slice(0,cut),cfg,input.ticker,i);
 let pp=full.p.filter(x=>x.conf<cut);if(JSON.stringify(pp)!==JSON.stringify(pre.p))throw Error('pivot prefix');counts.pivotPrefixRuns++;
 if(JSON.stringify(full.publications.filter(x=>x.t<cut))!==JSON.stringify(pre.publications))throw Error('publication prefix');counts.publicationChecks+=pre.publications.length;
 const key=e=>JSON.stringify(Object.fromEntries(Object.entries(e).filter(([k])=>!['r','net','eligible20'].includes(k))));
 const safe=e=>e.end<cut-1&&e.outcome!=='censor';
 const aa=full.events.filter(safe).map(key),bb=pre.events.filter(safe).map(key);if(JSON.stringify(aa)!==JSON.stringify(bb))throw Error('event prefix '+input.ticker+' '+cfg.name);
 counts.prefixRuns++;counts.eventsChecked+=aa.length;events.push(...full.events);if(!piv[cfg.name])piv[cfg.name]={n:0,lags:[]};piv[cfg.name].n+=full.p.length;piv[cfg.name].lags.push(...full.p.map(x=>x.conf-x.i));
 if(!flags[cfg.name])flags[cfg.name]={up:0,down:0,merged:0,gapSkips:0,flips:0,bornFar:0,flipEligible20:0};for(const [k,v] of Object.entries(full.flags))flags[cfg.name][k]+=v;
 flags[cfg.name].flipEligible20+=full.publications.filter(z=>z.flip&&z.t+20<a.length&&a[z.t].date>=START).length;
 }}}
 const report={manifest,checks:counts,pivots:Object.fromEntries(Object.entries(piv).map(([k,v])=>[k,{n:v.n,lagMean:rnd(avg(v.lags)),lagMedian:v.lags.sort((a,b)=>a-b)[Math.floor(v.lags.length/2)],lagP90:v.lags[Math.floor(v.lags.length*.9)]}])),lifecycle:flags,rawEvents:events.length,methods:{},detail:{},eras:{},roleFlip:{}};
 for(const cfg of configs){const all=events.filter(x=>x.cfg===cfg.name&&x.date>=START),e=all.filter(main);
 report.methods[cfg.name]={...summary(e),uniqueTickerDates:new Set(e.map(x=>x.ticker+x.date)).size};
 report.eras[cfg.name]={early:summary(e.filter(x=>x.date<'2012-01-01')),late:summary(e.filter(x=>x.date>='2012-01-01'))};
 const f=all.filter(x=>x.flip&&x.first&&x.eligible20&&x.pubDate>=START);report.roleFlip[cfg.name]={eligible20:flags[cfg.name].flipEligible20,firstContactN:f.length,firstContactPrimaryNonGap:summary(f.filter(x=>x.primary&&!x.openFar))};
 }
 const f=events.filter(x=>x.cfg==='F5'&&main(x)),s=events.filter(x=>x.cfg==='F5shift'&&main(x));
 for(const role of ['S','R']){const g=f.filter(x=>x.kind===role);report.detail[role]={all:summary(g),byAnchors:{one:summary(g.filter(x=>x.anchors===1)),multiple:summary(g.filter(x=>x.anchors>1))},byPriorBounces:{zero:summary(g.filter(x=>x.priorBounces===0)),one:summary(g.filter(x=>x.priorBounces===1)),multiple:summary(g.filter(x=>x.priorBounces>=2))},byAge:{short:summary(g.filter(x=>x.age<=10)),medium:summary(g.filter(x=>x.age>10&&x.age<=30)),long:summary(g.filter(x=>x.age>30))}}}
 report.placebo={pooled:match(f,s,false),tickerStratified:match(f,s,true)};
 report.gapSensitivity=Object.fromEntries(configs.map(c=>[c.name,summary(events.filter(e=>e.cfg===c.name&&e.primary&&!e.flip&&e.date>=START))]));
 report.entryContext={};for(const role of ['S','R']){const q=f.filter(x=>x.kind===role);report.entryContext[role]={};for(const band of ['low','mid','high']){const w=q.filter(x=>band==='low'?x.rv<=.8:band==='high'?x.rv>=1.5:x.rv>.8&&x.rv<1.5);report.entryContext[role][band]={all:summary(w),closeNear:summary(w.filter(x=>x.clv!=null&&(role==='S'?x.clv>=.75:x.clv<=.25))),closeFar:summary(w.filter(x=>x.clv!=null&&(role==='S'?x.clv<=.25:x.clv>=.75)))};}}
 return {aggregate:report,events}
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
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const root=process.argv[2],out=process.argv[3];
 if(!root||!out)throw Error('Usage: node method.mjs <pinned dataset root> <local output dir>');
 const input=Object.entries(pinned).map(([ticker,m])=>{const raw=readFileSync(join(root,m.path)),sha=createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');if(sha!==m.sha)throw Error('SHA '+ticker);const lines=raw.toString('utf8').trim().split(/\r?\n/);return {ticker,sha,allRows:lines.length-1,rows:lines.slice(1).filter(x=>x.slice(0,10)>=WARM&&x.slice(0,10)<=END)}});
 const r=pilot(input);mkdirSync(out,{recursive:true});writeFileSync(join(out,'aggregate.json'),JSON.stringify(r.aggregate,null,2)+'\n');writeFileSync(join(out,'private-events.json'),JSON.stringify(r.events)+'\n');console.log(JSON.stringify(r.aggregate.checks));
}
