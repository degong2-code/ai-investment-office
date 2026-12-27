// Independent arithmetic, no network or trading. Input cftcRows (TFF futures-only), vixNear/vixNext text, pcrRows.
// TFF position order: four groups long, short, spread; nonreportable long, short.
export function diagnose({cftcRows,vixNear,vixNext,pcrRows}){
 const closure=cftcRows.map(({code,oi,pos:p})=>{if(p.length!==14)throw Error("TFF field count");let L=p[12],S=p[13];for(let i=0;i<12;i+=3){L+=p[i]+p[i+2];S+=p[i+1]+p[i+2];}return {code,oi,Lerr:L-oi,Serr:S-oi,net:L-S,netGroups:[0,3,6,9].map(i=>p[i]-p[i+1]).concat(p[12]-p[13])}});
 const by=Object.fromEntries(closure.map(x=>[x.code,x]));
 const combine=(f,m,c)=>({f,m,c,expected:by[f].oi+by[m].oi/10,reported:by[c].oi,residual:by[c].oi-by[f].oi-by[m].oi/10});
 const total=pcrRows.find(x=>x.name==="total"),groups=pcrRows.filter(x=>x.name!=="total"),div=(a,b)=>b>0?a/b:null;
 function variance(raw,minutes,rate){
 const rows=raw.trim().split(/\r?\n/).map(l=>l.trim().split(/\s+/).map(Number)).sort((a,b)=>a[0]-b[0]);
 if(rows.some((x,i)=>x.length!==5||x.some(y=>!Number.isFinite(y)||y<0)||x[1]>x[2]||x[3]>x[4]||(i&&x[0]===rows[i-1][0])))throw Error("quote schema");
 const T=minutes/525600,cp=x=>(x[1]+x[2]-x[3]-x[4])/2,center=rows.reduce((a,b)=>Math.abs(cp(b))<Math.abs(cp(a))?b:a),F=center[0]+Math.exp(rate*T)*cp(center),k0=rows.findLastIndex(x=>x[0]<=F);
 if(k0<0)throw Error("forward outside");
 const wings=[];for(const [step,bid,ask] of [[-1,3,4],[1,1,2]]){const w=[];let zero=0;for(let i=k0+step;i>=0&&i<rows.length;i+=step){const x=rows[i];if(x[bid]===0){if(++zero===2)break;continue}zero=0;w.push([x[0],(x[bid]+x[ask])/2])}wings.push(w)}
 const x=rows[k0],q=[...wings[0].reverse(),[x[0],(x[1]+x[2]+x[3]+x[4])/4],...wings[1]];
 const integral=q.reduce((a,[k,v],i)=>{const d=i===0?q[1][0]-k:i===q.length-1?k-q[i-1][0]:(q[i+1][0]-q[i-1][0])/2;return a+d*v*Math.exp(rate*T)/k**2},0);
 return {rows:rows.length,selected:q.length,F,K0:x[0],T,minutes,rate,variance:2*integral/T-(F/x[0]-1)**2/T};
 }
 const near=variance(vixNear,35924,.000305),next=variance(vixNext,46394,.000286),vix=100*Math.sqrt((near.T*near.variance*(next.minutes-43200)/(next.minutes-near.minutes)+next.T*next.variance*(43200-near.minutes)/(next.minutes-near.minutes))*525600/43200);
 // European BSM sanity fixture only (approx CDF, bisection).
 const S=100,K=105,T=.25,r=.04,q=.01;
 function cdf(z){const a=Math.abs(z),t=1/(1+.2316419*a),v=1-Math.exp(-a*a/2)/Math.sqrt(2*Math.PI)*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>=0?v:1-v}
 function price(s,c){const d=(Math.log(S/K)+(r-q+s*s/2)*T)/(s*Math.sqrt(T)),e=d-s*Math.sqrt(T),C=S*Math.exp(-q*T)*cdf(d)-K*Math.exp(-r*T)*cdf(e);return c?C:C-S*Math.exp(-q*T)+K*Math.exp(-r*T)}
 function iv(p){if(!(p>Math.max(0,S*Math.exp(-q*T)-K*Math.exp(-r*T))&&p<S*Math.exp(-q*T))||p>price(8,true))return null;let l=.0000001,h=8;for(let i=0;i<80;i++){const m=(l+h)/2;if(price(m,true)>p)h=m;else l=m}return(l+h)/2}
 const c=price(.3,true),p=price(.3,false),g=.02*1000*100*100**2*.01;
 return {cftc:{n:closure.length,exact:closure.filter(x=>x.Lerr===0&&x.Serr===0).length,nonzero:closure.filter(x=>x.Lerr||x.Serr),netZero:closure.filter(x=>x.net===0).length,selected:["13874A","13874U","13874+","209742","209747","20974+"].map(k=>by[k]),contractAggregation:[combine("13874A","13874U","13874+"),combine("209742","209747","20974+")]},pcr:{ratios:pcrRows.map(x=>({name:x.name,volume:div(x.puts,x.calls),oi:div(x.putOI,x.callOI)})),residuals:Object.fromEntries(["calls","puts","callOI","putOI"].map(k=>[k,total[k]-groups.reduce((a,x)=>a+x[k],0)])),zeroDenominator:div(5,0)},vix:{near,next,value:vix,forwardTie:{F:100,strikes:[90,100,110],strict:90,inclusive:100}},synthetic:{fairF:100*Math.exp(.03*.25),staleBasis:102-100,synchronousBasis:102-102,rawRollReturn:105/100-1,constantContractReturn:0,OIIdentifiability:[{bothOpen:40,bothClose:40,transfer:20,volume:100,deltaOI:0},{bothOpen:0,bothClose:0,transfer:100,volume:100,deltaOI:0}],GEX:{gamma:.02,oi:1000,mult:100,spot:100,scenarioLong:g,scenarioShort:-g},iv:{call:c,put:p,parityResidual:c-p-(S*Math.exp(-q*T)-K*Math.exp(-r*T)),solved:iv(c),bidIV:iv(price(.28,true)),askIV:iv(price(.32,true)),invalidNegative:iv(-1),invalidAboveBound:iv(101)}}};
}
