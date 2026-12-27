// D4b-1 independent arithmetic diagnostic, not trading code.
// Input: chronological rows 2022-2025 {date: YYYY-MM-DD,o,h,l,c}; requires warm-up; do not distribute raw prices.
// Output differences arrays for quantile aggregation; no returns or trade advice.
export function diagnostics(rows){
 const c=rows.map(x=>x.c), h=rows.map(x=>x.h), l=rows.map(x=>x.l), n=14,d=26, N=rows.length;
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
 const rsi=(g,b)=>g+b===0?50:100*g/(g+b);
 function wilder(a){let out=Array(a.length).fill(null), g=0,b=0;for(let i=1;i<a.length;i++){let dx=a[i]-a[i-1],up=Math.max(dx,0),dn=Math.max(-dx,0);if(i<=n){g+=up/n;b+=dn/n}else{g=(g*(n-1)+up)/n;b=(b*(n-1)+dn)/n}if(i>=n)out[i]=rsi(g,b)}return out}
 function ewm(a){let out=Array(a.length).fill(null),g=0,b=0;for(let i=1;i<a.length;i++){let dx=a[i]-a[i-1];g=(g*(n-1)+Math.max(dx,0))/n;b=(b*(n-1)+Math.max(-dx,0))/n;if(i>=n-1)out[i]=b===0?100:rsi(g,b)}return out}
 function cutler(i){const ds=c.slice(i-n,i+1).slice(1).map((v,j)=>v-c[i-n+j]);return rsi(mean(ds.map(v=>Math.max(v,0))),mean(ds.map(v=>Math.max(-v,0))))}
 const rs=wilder(c), er=ewm(c), state=x=>x<=30?"low":x>=70?"high":"mid";
 const mid=(i,k)=>i<k-1?null:(Math.max(...h.slice(i-k+1,i+1))+Math.min(...l.slice(i-k+1,i+1)))/2;
 const A=c.map((_,i)=>i<25?null:(mid(i,9)+mid(i,26))/2), B=c.map((_,i)=>mid(i,52));
 const cloud=(i,j)=> c[i]>Math.max(A[j],B[j])?"above":c[i]<Math.min(A[j],B[j])?"below":"inside";
 const ph=i=>i>=2&&i+2<N&&[i-2,i-1,i+1,i+2].every(j=>h[i]>h[j]); const pl=i=>i>=2&&i+2<N&&[i-2,i-1,i+1,i+2].every(j=>l[i]<l[j]);
 const out={warmup:0,days:0,invalidOHLC:0,duplicateDates:rows.length-new Set(rows.map(x=>x.date)).size,ichimokuCurrentVsForward:0,ichimokuDisplacement25vs26:0,ichimokuPrevStateVsCurrent:0,chikouFuturePopulated:0,prior20Up:0,prior20Down:0,inclusive20Up:0,inclusive20Down:0,retrospectivePivotHigh:0,retrospectivePivotLow:0,confirmedPivotHigh:0,confirmedPivotLow:0,rsiCrosstab:{},diffs:{ewm:[],trailing30:[],trailing60:[],cutler:[]},statesDifferent:{ewm:0,trailing30:0,trailing60:0,cutler:0,prior:0},prefix:{sampled:0,wilderMismatch:0,cloudMismatch:0,chikouLeak:0,pivotUnconfirmable:0}};
 for(let i=0;i<N;i++){
   const x=rows[i];if(![x.o,x.h,x.l,x.c].every(Number.isFinite)||x.l>Math.min(x.o,x.c)||x.h<Math.max(x.o,x.c)||x.l<=0)out.invalidOHLC++;
   if(x.date<'2023-01-01'){out.warmup++;continue}out.days++;
   const w=rs[i], e=er[i], r30=wilder(c.slice(i-29,i+1)).at(-1),r60=wilder(c.slice(i-59,i+1)).at(-1), cu=cutler(i);
   for(const [key,v] of Object.entries({ewm:e,trailing30:r30,trailing60:r60,cutler:cu})){out.diffs[key].push(Math.abs(w-v));if(state(w)!==state(v))out.statesDifferent[key]++}
   if(state(w)!==state(rs[i-1]))out.statesDifferent.prior++;
   const cur=cloud(i,i-d), fut=cloud(i,i),p25=cloud(i,i-25);if(cur!==fut)out.ichimokuCurrentVsForward++;if(cur!==p25)out.ichimokuDisplacement25vs26++;if(cur!==cloud(i-1,i-d-1))out.ichimokuPrevStateVsCurrent++;
   if(i+d<N)out.chikouFuturePopulated++;
   const ck=state(w)+"/"+cur;out.rsiCrosstab[ck]=(out.rsiCrosstab[ck]||0)+1;
   if(c[i]>Math.max(...h.slice(i-20,i)))out.prior20Up++;if(c[i]<Math.min(...l.slice(i-20,i)))out.prior20Down++;
   if(c[i]>Math.max(...h.slice(i-19,i+1)))out.inclusive20Up++;if(c[i]<Math.min(...l.slice(i-19,i+1)))out.inclusive20Down++;
   if(ph(i))out.retrospectivePivotHigh++;if(pl(i))out.retrospectivePivotLow++;if(ph(i-2))out.confirmedPivotHigh++;if(pl(i-2))out.confirmedPivotLow++;
   if(out.days%31===1){out.prefix.sampled++; const cp=c.slice(0,i+1),hp=h.slice(0,i+1),lp=l.slice(0,i+1);if(Math.abs(wilder(cp).at(-1)-w)>1e-10)out.prefix.wilderMismatch++;const pm=(j,k)=>(Math.max(...hp.slice(j-k+1,j+1))+Math.min(...lp.slice(j-k+1,j+1)))/2,j=i-d, pa=(pm(j,9)+pm(j,26))/2,pb=pm(j,52),pc=cp[i]>Math.max(pa,pb)?"above":cp[i]<Math.min(pa,pb)?"below":"inside";if(pc!==cur)out.prefix.cloudMismatch++;if(i+d<N&&cp[i+d]===undefined)out.prefix.chikouLeak++;if(ph(i)||pl(i))out.prefix.pivotUnconfirmable++}
 }
 return out
}
