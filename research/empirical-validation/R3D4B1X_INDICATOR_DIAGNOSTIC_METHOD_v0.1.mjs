// Independent causal OHLC feature diagnostics (research only), input chronological rows 2022-2025 {date,o,h,l,c}.
// Returns 43 indicators/feature variants on eligible observations, no P&L. Do not persist raw data.
export function features(rows){
 const n=rows.length,O=rows.map(r=>r.o),H=rows.map(r=>r.h),L=rows.map(r=>r.l),C=rows.map(r=>r.c),nan=NaN,mean=a=>a.reduce((s,x)=>s+x,0)/a.length,sum=a=>a.reduce((s,x)=>s+x,0), sd=a=>Math.sqrt(mean(a.map(v=>(v-mean(a))**2))), roll=(a,i,k)=>a.slice(i-k+1,i+1), saf=(a,b)=>b!==0?a/b:nan;
 const ema=(a,k,alpha=2/(k+1))=>{let o=Array(n).fill(nan);let i=a.findIndex(Number.isFinite);if(i<0||i+k>n)return o;let j=i+k-1; if(!a.slice(i,j+1).every(Number.isFinite))return o;o[j]=mean(a.slice(i,j+1));for(let t=j+1;t<n;t++)o[t]=Number.isFinite(a[t])?(1-alpha)*o[t-1]+alpha*a[t]:nan;return o};
 const delta=C.map((v,i)=>i?v-C[i-1]:nan), up=delta.map(v=>Math.max(0,v)),dn=delta.map(v=>Math.max(0,-v)), g=ema(up,14,1/14),b=ema(dn,14,1/14);
 const tr=C.map((v,i)=>i?Math.max(H[i]-L[i],Math.abs(H[i]-C[i-1]),Math.abs(L[i]-C[i-1])):H[i]-L[i]),atr=ema(tr,14,1/14);
 const pd=H.map((h,i)=>i?((h-H[i-1]>L[i-1]-L[i]&&h>H[i-1])?h-H[i-1]:0):nan),md=L.map((l,i)=>i?((L[i-1]-l>H[i]-H[i-1]&&l<L[i-1])?L[i-1]-l:0):nan),atrD=ema(tr.map((v,i)=>i?v:nan),14,1/14),pde=ema(pd,14,1/14),mde=ema(md,14,1/14);
 const dip=pde.map((v,i)=>100*saf(v,atrD[i])),dim=mde.map((v,i)=>100*saf(v,atrD[i])),dx=dip.map((v,i)=>100*saf(Math.abs(v-dim[i]),v+dim[i])),adx=ema(dx,14,1/14);
 const rsi=g.map((v,i)=>v+b[i]===0?50:100*saf(v,v+b[i]));
 const e12=ema(C,12),e20=ema(C,20),e26=ema(C,26),macd=e12.map((v,i)=>v-e26[i]),sig=ema(macd,9);
 const ret=C.map((v,i)=>i?Math.log(v/C[i-1]):nan),par=C.map((_,i)=>Math.log(H[i]/L[i])**2/(4*Math.log(2))),gk=C.map((v,i)=>0.5*Math.log(H[i]/L[i])**2-(2*Math.log(2)-1)*Math.log(v/O[i])**2),rs=C.map((v,i)=>Math.log(H[i]/O[i])*Math.log(H[i]/v)+Math.log(L[i]/O[i])*Math.log(L[i]/v));
 const stoch=C.map((v,i)=>i<13?nan:100*saf(v-Math.min(...roll(L,i,14)),Math.max(...roll(H,i,14))-Math.min(...roll(L,i,14))));
 let result=[];
 for(let i=60;i<n;i++){if(rows[i].date<"2023-01-01")continue;
 const c=C[i],s10=mean(roll(C,i,10)),s20=mean(roll(C,i,20)),s50=mean(roll(C,i,50)),sdev=sd(roll(C,i,20)),hi=Math.max(...H.slice(i-20,i)),lo=Math.min(...L.slice(i-20,i)),tp=roll(C,i,20).map((v,j)=>(v+H[i-19+j]+L[i-19+j])/3),m=mean(tp),cm=mean(tp.map(v=>Math.abs(v-m)));
 const wins=roll(H,i,25),lows=roll(L,i,25),mh=wins.lastIndexOf(Math.max(...wins)),ml=lows.lastIndexOf(Math.min(...lows));
 const er=saf(Math.abs(c-C[i-10]),sum(roll(delta,i,10).map(Math.abs))),chop=100*saf(Math.log10(saf(sum(roll(tr,i,14)),Math.max(...roll(H,i,14))-Math.min(...roll(L,i,14)))),Math.log10(14));
 const c28=roll(C,i,28),vhf=saf(Math.max(...c28)-Math.min(...c28),sum(roll(delta,i,28).map(Math.abs)));
 const cutup=sum(roll(up,i,14)),cutdn=sum(roll(dn,i,14)),cmo=100*saf(cutup-cutdn,cutup+cutdn),cutrsi=100*saf(cutup,cutup+cutdn);
 const rsi14=roll(rsi,i,14),wma=roll(C,i,20).reduce((s,v,j)=>s+(j+1)*v,0)/210;
 let f={SMA10_distance:c/s10-1,SMA20_distance:c/s20-1,SMA50_distance:c/s50-1,EMA20_distance:c/e20[i]-1,WMA20_distance:c/wma-1,EMA12_26_spread:e12[i]/e26[i]-1,MACD_close_normalized:macd[i]/c,PPO:100*macd[i]/e26[i],MACD_hist_close_normalized:(macd[i]-sig[i])/c,ROC5:c/C[i-5]-1,ROC10:c/C[i-10]-1,ROC20:c/C[i-20]-1,ROCR20:c/C[i-20],LOGROC20:Math.log(c/C[i-20]),RSI14:rsi[i],Cutler_RSI14:cutrsi,CMO_simple14:cmo,STOCHK14:stoch[i],WILLR14:stoch[i]-100,STOCHD3:mean(roll(stoch,i,3)),STOCHRSI14:100*saf(rsi[i]-Math.min(...rsi14),Math.max(...rsi14)-Math.min(...rsi14)),CCI20:saf(tp.at(-1)-m,.015*cm),BB_percentB20:saf(c-(s20-2*sdev),4*sdev),Price_z20:saf(c-s20,sdev),BB_width20:4*sdev/s20,Donchian_prior20_location:saf(c-lo,hi-lo),IBS:saf(c-L[i],H[i]-L[i]),Aroon_osc25_index25:100*(mh-ml)/24,Kaufman_ER10:er,CHOP14:chop,VHF28:vhf,ADX14:adx[i],DMI_spread14:dip[i]-dim[i],ATR_pct14:atr[i]/c,NATR14:100*atr[i]/c,TR_pct:tr[i]/c,Parkinson20:Math.sqrt(mean(roll(par,i,20))),GarmanKlass20:Math.sqrt(Math.max(0,mean(roll(gk,i,20)))),RogersSatchell20:Math.sqrt(Math.max(0,mean(roll(rs,i,20)))),Close_return_sd20:sd(roll(ret,i,20)),Prior20_drawdown:c/Math.max(...C.slice(i-20,i))-1,Gap_return:O[i]/C[i-1]-1,Intraday_return:c/O[i]-1};
 result.push(f)
 }return result;
}
