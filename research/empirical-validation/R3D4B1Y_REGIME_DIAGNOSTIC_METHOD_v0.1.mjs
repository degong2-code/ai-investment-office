// Independent diagnostic arithmetic, NOT production or trading signal. No third-party source copied.
// Input b chronological {o,h,l,c}; caller must validate price basis/session/time. NaN denotes unavailable.
export function barsFeatures(b){
  const c=b.map(x=>x.c), h=b.map(x=>x.h), l=b.map(x=>x.l), o=b.map(x=>x.o), N=b.length;
  const F=Number.isFinite, sum=a=>a.reduce((s,x)=>s+x,0), mean=a=>sum(a)/a.length, sd=a=>Math.sqrt(mean(a.map(x=>(x-mean(a))**2)));
  const div=(a,z)=>F(a)&&F(z)&&z!==0?a/z:NaN, map=f=>c.map((_,i)=>f(i)), diff=map(i=>i?c[i]-c[i-1]:NaN);
  const roll=(a,n,fn)=>a.map((_,i)=>{const w=a.slice(i-n+1,i+1);return i>=n-1&&w.every(F)?fn(w):NaN;});
  function smoother(a,n,k){let s=NaN,buf=[];return a.map(v=>{if(!F(v)){s=NaN;buf=[];return NaN;}if(!F(s)){buf.push(v);if(buf.length<n)return NaN;s=mean(buf);}else s+=k*(v-s);return s;});}
  const sma=(a,n)=>roll(a,n,mean), ema=(a,n)=>smoother(a,n,2/(n+1)), wilder=(a,n)=>smoother(a,n,1/n);
  const tr=map(i=>i?Math.max(h[i]-l[i],Math.abs(h[i]-c[i-1]),Math.abs(l[i]-c[i-1])):NaN);
  const dmP=map(i=>i?Math.max(0,h[i]-h[i-1]>l[i-1]-l[i]?h[i]-h[i-1]:0):NaN);
  const dmM=map(i=>i?Math.max(0,l[i-1]-l[i]>h[i]-h[i-1]?l[i-1]-l[i]:0):NaN);
  const a14=wilder(tr,14),a26=wilder(tr,26),p=wilder(dmP,14),m=wilder(dmM,14);
  const di=map(i=>100*div(p[i]-m[i],a14[i]));
  const dx=map(i=>100*div(Math.abs(p[i]-m[i]),p[i]+m[i])),adx=wilder(dx,14);
  const path=roll(diff.map(Math.abs),14,sum),hi=roll(h,14,x=>Math.max(...x)),lo=roll(l,14,x=>Math.min(...x)),ch=roll(c,14,x=>Math.max(...x)),cl=roll(c,14,x=>Math.min(...x));
  const er=map(i=>div(Math.abs(c[i]-c[i-14]),path[i])),vhf=map(i=>div(ch[i]-cl[i],path[i])),trsum=roll(tr,14,sum),chop=map(i=>100*Math.log(div(trsum[i],hi[i]-lo[i]))/Math.log(14));
  const aro=map(i=>{if(i<14)return NaN;const hh=h.slice(i-14,i+1),ll=l.slice(i-14,i+1);return 100*(hh.lastIndexOf(Math.max(...hh))-ll.lastIndexOf(Math.min(...ll)))/14});
  const lr=roll(c,14,x=>{let mid=6.5,y=mean(x),cov=sum(x.map((v,j)=>(j-mid)*(v-y))),vv=sum(x.map(v=>(v-y)**2));return div(cov,Math.sqrt(227.5*vv));});
  const r2=lr.map(v=>v*v),lrSlope=roll(c,14,x=>100*div(sum(x.map((v,j)=>(j-6.5)*(v-mean(x)))),227.5*mean(x)));
  const k=map(i=>100*div(c[i]-lo[i],hi[i]-lo[i]));
  const gain=wilder(diff.map(x=>F(x)?Math.max(x,0):NaN),14),loss=wilder(diff.map(x=>F(x)?Math.max(-x,0):NaN),14);
  const rsi=map(i=>100*div(gain[i],gain[i]+loss[i]));
  const roc=map(i=>i>=14?100*(c[i]/c[i-14]-1):NaN);
  const e12=ema(c,12),e26=ema(c,26),macd=map(i=>e12[i]-e26[i]),macdv=map(i=>100*div(macd[i],a26[i])),ppo=map(i=>100*div(macd[i],e26[i])),sig=ema(macdv,9),macdvHist=map(i=>macdv[i]-sig[i]);
  const atrp=map(i=>100*div(a14[i],c[i]));
  const bbmid=sma(c,20),bbsd=roll(c,20,sd),bbw=map(i=>400*div(bbsd[i],bbmid[i])),bbp=map(i=>div(c[i]-(bbmid[i]-2*bbsd[i]),4*bbsd[i]));
  const kcm=ema(c,20),kcr=ema(tr,20),kcs=sma(tr,20);
  const squeezeA=map(i=>F(bbsd[i])&&F(kcr[i])?Number(bbmid[i]+2*bbsd[i]<kcm[i]+1.5*kcr[i]&&bbmid[i]-2*bbsd[i]>kcm[i]-1.5*kcr[i]):NaN);
  const squeezeB=map(i=>F(bbsd[i])&&F(kcs[i])?Number(2*bbsd[i]<1.5*kcs[i]):NaN);
  const lrret=map(i=>i?Math.log(c[i]/c[i-1]):NaN),vol=roll(lrret,20,x=>100*sd(x)),park=roll(map(i=>Math.log(h[i]/l[i])**2),20,x=>100*Math.sqrt(mean(x)/(4*Math.log(2))));
  const gap=map(i=>i?100*Math.abs(Math.log(o[i]/c[i-1])):NaN),gapMean=sma(gap,20),dhi=roll(h,20,x=>Math.max(...x)),dlo=roll(l,20,x=>Math.min(...x)),dpos=map(i=>i?div(c[i]-dlo[i-1],dhi[i-1]-dlo[i-1]):NaN);
  const kama=Array(N).fill(NaN);for(let i=14;i<N;i++){if(!F(er[i]))continue;let prev=F(kama[i-1])?kama[i-1]:c[i-1];kama[i]=prev+(er[i]*(2/3-2/31)+2/31)**2*(c[i]-prev);}
  const kdist=map(i=>100*div(c[i]-kama[i],a14[i]));
  const atr10=wilder(tr,10),st=Array(N).fill(NaN),stline=Array(N).fill(NaN);let u=NaN,d=NaN,dir=0;for(let i=0;i<N;i++){if(!F(atr10[i]))continue;const bu=(h[i]+l[i])/2+3*atr10[i],bl=(h[i]+l[i])/2-3*atr10[i];if(!F(u)){u=bu;d=bl;dir=-1;}else{u=bu<u||c[i-1]>u?bu:u;d=bl>d||c[i-1]<d?bl:d;if(dir<0&&c[i]>u)dir=1;else if(dir>0&&c[i]<d)dir=-1;}st[i]=dir;stline[i]=div(c[i]-(dir>0?d:u),atr10[i]);}
  const sma20=sma(c,20),maDist=map(i=>100*div(c[i]-sma20[i],sma20[i]));
  const tp=map(i=>(h[i]+l[i]+c[i])/3),tpmean=sma(tp,20),mad=roll(tp,20,x=>mean(x.map(v=>Math.abs(v-mean(x))))),cci=map(i=>div(tp[i]-tpmean[i],.015*mad[i]));
  return {adx,di,er,vhf,chop,aro,lr,r2,lrSlope,rsi,k,roc,macdv,ppo,macdvHist,atrp,bbw,bbp,squeezeA,squeezeB,vol,park,gapMean,dpos,kdist,st,stline,maDist,cci};
}

export function makeSynthetic(){const items={};function add(name,fn){let c=100;items[name]=Array.from({length:240},(_,i)=>{let prev=c;const p=fn(i,c);c=p.c;let o=p.o??prev,range=p.range??.3;return {o,h:Math.max(o,c)+range,l:Math.min(o,c)-range,c};});}
add("steady_up",(i,c)=>({c:c*1.003,range:c*.003}));
add("steady_down",(i,c)=>({c:c*.997,range:c*.003}));
add("wide_oscillation",(i,c)=>({c:100+5*Math.sin(i*Math.PI/3),range:0.6}));
add("tight_oscillation",(i,c)=>({c:100+.2*Math.sin(i*Math.PI/3),range:.15}));
add("noisy_up",(i,c)=>({c:100+i*.25+3*Math.sin(i*Math.PI/3),range:.6}));
add("gap_then_flat",(i,c)=>({c:i<120?100:130,o:i===120?130:undefined,range:.2}));
add("v_reversal",(i,c)=>({c:c*(i<120?.997:1.003),range:c*.003}));
add("compression_expansion",(i,c)=>({c:100+(i<120?.2:5)*Math.sin(i*Math.PI/3),range:i<120?.15:.6}));
add("flat_zero",(i,c)=>({c:100,range:0}));
add("flat_wide_intrabar",(i,c)=>({c:100,range:5}));
add("one_spike",(i,c)=>({c:100,o:100,range:i===120?15:.2}));
add("split_unadjusted",(i,c)=>({c:i<120?100:50,o:i===120?50:undefined,range:.2}));
return items;}

// Reproduce candidate summary after filtering each blob to 2022-01-01..2025-12-31. Full-sample quartiles descriptive only.
export function diagnosticSummary(b,startDate="2023-01-01"){const a=barsFeatures(b),keys=Object.keys(a),ids=b.map((x,i)=>x.date>=startDate?i:-1).filter(i=>i>=0),finite=Number.isFinite,count=fn=>ids.filter(fn).length;const quant=(v,p)=>{let s=ids.map(i=>v[i]).filter(finite).sort((a,b)=>a-b);return s[Math.floor((s.length-1)*p)]};let qB=quant(a.bbw,.75),qV=quant(a.vol,.25),qP=quant(a.park,.75);return {n:ids.length,warmup:b.length-ids.length,invalidOHLC:b.filter(x=>!(x.l>0&&x.h>=Math.max(x.o,x.c,x.l)&&x.l<=Math.min(x.o,x.c))).length,eligible:count(i=>finite(a.adx[i])&&finite(a.er[i])&&finite(a.chop[i])&&finite(a.di[i])),adxHigh:count(i=>a.adx[i]>=25),adxHighErLow:count(i=>a.adx[i]>=25&&a.er[i]<.2),adxLowErHigh:count(i=>a.adx[i]<20&&a.er[i]>.5),adxHighChopHigh:count(i=>a.adx[i]>=25&&a.chop[i]>=61.8),adxHighContraSlope:count(i=>a.adx[i]>=25&&a.di[i]*a.lrSlope[i]<0),squeezeA:count(i=>a.squeezeA[i]===1),squeezeB:count(i=>a.squeezeB[i]===1),squeezeDisagree:count(i=>finite(a.squeezeA[i])&&finite(a.squeezeB[i])&&a.squeezeA[i]!==a.squeezeB[i]),highBBWLowReturnVol:count(i=>a.bbw[i]>=qB&&a.vol[i]<=qV),highParkLowReturnVol:count(i=>a.park[i]>=qP&&a.vol[i]<=qV),rsiHigh:count(i=>a.rsi[i]>=70),rsiHighADXUp:count(i=>a.rsi[i]>=70&&a.adx[i]>=25&&a.di[i]>0),rsiLow:count(i=>a.rsi[i]<=30),rsiLowADXDown:count(i=>a.rsi[i]<=30&&a.adx[i]>=25&&a.di[i]<0),q:{BBW75:qB,vol25:qV,park75:qP},valid:Object.fromEntries(keys.map(k=>[k,count(i=>finite(a[k][i]))]))};}

// synthetic ns=[120,140,180], historical ns=[350,650,900]
export function checkPrefixesAndScale(b,ns){const full=barsFeatures(b),keys=Object.keys(full),finite=Number.isFinite,same=(x,y)=>(!finite(x)&&!finite(y))||(finite(x)&&finite(y)&&Math.abs(x-y)<=1e-7*Math.max(1,Math.abs(x),Math.abs(y)));let n=0,err=[];for(let k of ns){let pre=barsFeatures(b.slice(0,k));for(let f of keys)for(let i=0;i<k;i++){n++;if(!same(pre[f][i],full[f][i]))err.push([f,i,k]);}}let mult=barsFeatures(b.map(x=>({...x,o:x.o*10,h:x.h*10,l:x.l*10,c:x.c*10}))),sn=0,se={};for(let f of keys)for(let i=0;i<b.length;i++){sn++;if(!same(mult[f][i],full[f][i]))se[f]=(se[f]||0)+1;}return {prefix:{n,err},scale:{n:sn,err:se}}}
