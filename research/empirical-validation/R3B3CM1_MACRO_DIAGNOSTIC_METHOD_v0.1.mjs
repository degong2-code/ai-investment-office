// R3-B3c/M1 independently authored arithmetic, no network/API/third-party execution.
// input: manually extracted official release facts and clearly labelled vendor-doc fixture. No market performance test.
export function diagnose(input){
 const {us,kr,q3,te,customs}=input;
 const round=(x,n=8)=>x===null?null:+x.toFixed(n);
 const delta=(a,b)=>a===null||b===null?null:round(b-a);
 const toQ=(r)=>round(((1+r/100)**.25-1)*100);
 const toAnnual=(r)=>round(((1+r/100)**4-1)*100);
 const dayDiff=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000);
 const fields=Object.keys(us[0].values);
 const revision=fields.map(k=>({field:k,first:us[0].values[k],second:us[1].values[k],third:us[2].values[k],firstToThird:delta(us[0].values[k],us[2].values[k]),secondToThird:delta(us[1].values[k],us[2].values[k])}));
 // source-announced embargo times, not actually measured API arrival. Date-only Korean publications gated to next KST midnight in historical replay.
 function asof(records,t){const x=records.filter(r=>Date.parse(r.eligibleAt)<=Date.parse(t)).sort((a,b)=>Date.parse(a.eligibleAt)-Date.parse(b.eligibleAt)).at(-1);return x?.values??null;}
 const checks=[["US pre initial","2025-07-30T12:29:59Z",null],["US initial","2025-07-30T12:30:00Z",3],["US pre second","2025-08-28T12:29:59Z",3],["US second","2025-08-28T12:30:00Z",3.3],["US pre third","2025-09-25T12:29:59Z",3.3],["US third","2025-09-25T12:30:00Z",3.8]].map(([label,t,expected])=>({label,t,expected,actual:asof(us,t)?.gdp??null,ok:(asof(us,t)?.gdp??null)===expected}));
 const krchecks=[["KR day-only same-date abstain","2025-10-28T14:59:59Z",null],["KR next midnight","2025-10-28T15:00:00Z",1.2],["KR prior on provisional release day","2025-12-03T14:59:59Z",1.2],["KR next midnight","2025-12-03T15:00:00Z",1.3]].map(([label,t,expected])=>({label,t,expected,actual:asof(kr,t)?.gdp??null,ok:(asof(kr,t)?.gdp??null)===expected}));
 const customsArithmetic=customs.map(r=>({span:r.span,releaseDate:r.releaseDate,rawExportYoY:round((r.exportCurrent/r.exportPrevious-1)*100),workingDayAdjustedYoY:round(((r.exportCurrent/r.daysCurrent)/(r.exportPrevious/r.daysPrevious)-1)*100),balanceCurrent:r.exportCurrent-r.importCurrent,balancePrevious:r.exportPrevious-r.importPrevious,reportedBalancePrevious:r.balancePrevious,residualPrevious:r.exportPrevious-r.importPrevious-r.balancePrevious}));
 const teArithmetic=te.map(r=>({calendarId:r.id,surpriseK:r.actual-r.forecast,vsModelK:round(r.actual-r.model),changeVsPreviousK:r.actual-r.previous,updateLagSeconds:(Date.parse(r.update)-Date.parse(r.release))/1000,preReleaseForecastTimestampVerified:false,usableForBacktest:false}));
 // Constructed market factor confound. True response y=1.2*m-0.5*x.
 const x=[-3,-2,-1,0,1,2,3],m=[-2,-3,0,0,0,3,2],y=m.map((v,i)=>1.2*v-.5*x[i]);
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);const xx=dot(x,x),mm=dot(m,m),xm=dot(x,m),xy=dot(x,y),my=dot(m,y),det=xx*mm-xm*xm;
 const coef={naiveFx:round(xy/xx),controlledFx:round((mm*xy-xm*my)/det),controlledMarket:round((xx*my-xm*xy)/det)};
 // Same price change, different business exposure; fixed volumes, no tax/hedge/pass-through, all synthetic.
 const fx0=1300,fx1=1400;const fx=(rev,cost)=>({usdRevenue:rev,usdCost:cost,krwOperatingDifference:(rev-cost)*(fx1-fx0)});
 // Given the same initially published record, an estimate captured AFTER release is never a valid pre-release expectation.
 const release=Date.parse("2025-07-30T12:30:00Z");
 const forecasts=[{value:2.8,ts:"2025-07-30T12:29:00Z"},{value:3.5,ts:"2025-07-30T12:31:00Z"}];
 const before=forecasts.filter(f=>Date.parse(f.ts)<release).at(-1);
 // Prefix invariance: bfill/interpolation sees the future.
 const gap={prefixOnly:[100,null],full:[100,null,120],linearFullCenter:110,prefixCenter:null,forwardFillProxy:100};
 return {releaseFacts:{revision,nonNullFirst:revision.filter(r=>r.first!==null).length,changedFirstToThird:revision.filter(r=>r.firstToThird!==null&&r.firstToThird!==0).length,initiallyUnavailable:revision.filter(r=>r.first===null&&r.third!==null).length,quarterlyEquivalentUS:[...us.map(r=>toQ(r.values.gdp))],annualEquivalentKR:kr.map(r=>toAnnual(r.values.gdp)),gdpKRRevision:delta(kr[0].values.gdp,kr[1].values.gdp),q3DelayFromAdvanceDays:dayDiff(q3.advance,q3.actualDate),q3DelayFromSecondDays:dayDiff(q3.second,q3.actualDate),q3Initial:q3.value,checkUS:checks,checkKR:krchecks,profitRevisionUsdB:delta(65.5,6.8),q1AverageGdpGdiRevision:{before:-.1,after:.2,delta:.3}},customsOfficialArithmetic:customsArithmetic,vendorDocumentationFixture:teArithmetic,synthetic:{confounding:{x,m,y,coef},fxExposure:[fx(100,70),fx(100,10)],forecastLeak:{firstActual:3,validPreRelease:before.value,validSurprise:round(3-before.value),incorrectPostReleaseSurprise:round(3-forecasts[1].value)},gap,regimeThreshold:{arbitraryGrowthThreshold:3.5,first:3>=3.5,second:3.3>=3.5,third:3.8>=3.5}}};
}

