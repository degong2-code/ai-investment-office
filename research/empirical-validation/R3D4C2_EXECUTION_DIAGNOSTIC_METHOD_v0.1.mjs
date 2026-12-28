function verify(){
  const tests=[];const near=(a,b,tol=1e-9)=>Math.abs(a-b)<tol;
  function check(id,detail,ok){if(!ok)throw new Error("failed "+id);tests.push({id,...detail,passed:true});}
  const tickCurrent=p=>p<2000?1:p<5000?5:p<20000?10:p<50000?50:p<200000?100:p<500000?500:1000;
  const tickOldKospi=p=>p<1000?1:p<5000?5:p<10000?10:p<50000?50:p<100000?100:p<500000?500:1000;
  const tick=(date,board,p)=>date>="2023-01-25"&&["KOSPI","KOSDAQ","KONEX"].includes(board)?tickCurrent(p):date<"2023-01-25"&&board==="KOSPI"?tickOldKospi(p):null;
  const rows=[1500,15000,150000].map(p=>({p,before:tick("2023-01-20","KOSPI",p),after:tick("2023-01-25","KOSPI",p)}));
  check("effective_tick_schedule",{rows,old_kosdaq_blocked:tick("2023-01-20","KOSDAQ",150000)===null},rows.every(x=>x.before===x.after*5)&&tick("2023-01-20","KOSDAQ",150000)===null);
  function grid(target,side,rule){for(let p=side==="buy"?Math.ceil(target):Math.floor(target);p>0;p+=side==="buy"?1:-1){if(p%rule(p)===0)return p;}throw Error("invalid");}
  let crossing=[{p:1999,raw:2,side:"buy"},{p:2000,raw:1,side:"sell"},{p:19990,raw:11,side:"buy"},{p:20000,raw:1,side:"sell"},{p:199900,raw:101,side:"buy"},{p:200000,raw:1,side:"sell"}].map(x=>{let target=x.p+(x.side==="buy"?x.raw:-x.raw),t=tickCurrent(x.p);let wrong=(x.side==="buy"?Math.ceil(target/t):Math.floor(target/t))*t;return {...x,target,reference_tick_round:wrong,reference_round_valid:wrong%tickCurrent(wrong)===0,price_grid: grid(target,x.side,tickCurrent)};});
  check("tick_boundary",{rows:crossing},crossing.filter(x=>!x.reference_round_valid).length===3&&crossing[0].price_grid===2005&&crossing[1].price_grid===1999&&crossing[2].price_grid===20050);
  const sourceSlip=grid(1500+2,"buy",tickCurrent)-1500, modelFill=2000+sourceSlip;
  check("slippage_reference_mismatch",{cached_px:1500,actual_candidate_base:2000,additive_slip:sourceSlip,apply_at_new_price:modelFill,valid:modelFill%tickCurrent(modelFill)===0,grid_rounded:grid(modelFill,"buy",tickCurrent)},modelFill===2002&&modelFill%tickCurrent(modelFill)!==0);
  const taxByYear={2022:.0023,2023:.0020,2024:.0018,2025:.0015,2026:.0020};
  function net(buy,sell,c=.00015,t=.002){return (sell*(1-c-t)-buy*(1+c))/buy;}
  const costRows=Object.entries(taxByYear).map(([year,tax])=>({year,tax,buy:10000,sell:10020,net_pct:100*net(10000,10020,.00015,tax)}));
  check("cost_sign_reversal_by_year",{assumed_commission_per_side:.00015,actual_regulatory_sell_tax_table:taxByYear,rows:costRows},costRows.find(x=>x.year==="2025").net_pct>0&&costRows.find(x=>x.year==="2026").net_pct<0);
  const cost25=net(10000,10020,.00015,.0015),cost26=net(10000,10020,.00015,.002);
  check("turnover_amplification",{repeated_equal_notional_hypothetical_roundtrips:100,compound_on_entry_notional_approx_2025:100*((1+cost25)**100-1),compound_on_entry_notional_approx_2026:100*((1+cost26)**100-1)},cost25>0&&cost26<0);
  const sec31=(chargeDate,notional)=>chargeDate<"2026-04-04"?0:notional*20.60/1e6;
  const taf=(date,qty)=>date>="2026-10-01"&&date<="2026-12-31"?0:Math.min(qty*.000195,9.79);
  check("us_regulatory_fee_intervals",{hypothetical_sale_notional:10000,shares:1000,membership_fee_only_not_broker_pass_through:[{date:"2026-04-03",sec:sec31("2026-04-03",10000),taf:taf("2026-04-03",1000)},{date:"2026-04-04",sec:sec31("2026-04-04",10000),taf:taf("2026-04-04",1000)},{date:"2026-12-28",sec:sec31("2026-12-28",10000),taf:taf("2026-12-28",1000)}],taf_cap:taf("2026-09-30",100000)},near(sec31("2026-04-04",10000),.206)&&taf("2026-12-28",1000)===0&&taf("2026-09-30",100000)===9.79);
  // Static scenario for naive datetime under default timezone; no actual engine execution.
  const early=[{zone:"EDT",ny_offset_hours:-4,kst_hour:14},{zone:"EST",ny_offset_hours:-5,kst_hour:15}].map(x=>({...x,krx_reg_close_hour:15.5,available_early_minutes:(15.5-x.kst_hour)*60}));
  check("custom_data_endtime",{reader_date_stamp:"00:00 NY",python_data_end_defaults_to_time:true,conditional_on_default_zone:early,us_regular_session_stamp_early_hours:16},early[0].available_early_minutes===90&&early[1].available_early_minutes===30);
  const trades=[{signal_close:100,next_open:104,exit:105},{signal_close:100,next_open:97,exit:99},{signal_close:100,next_open:103,exit:102},{signal_close:100,next_open:110,exit:105}];
  let execRows=trades.map(x=>({...x,same_close_net_pct:100*net(x.signal_close,x.exit),next_open_net_pct:100*net(x.next_open,x.exit)}));const avg=v=>v.reduce((a,b)=>a+b,0)/v.length;
  let same=avg(execRows.map(x=>x.same_close_net_pct)),next=avg(execRows.map(x=>x.next_open_net_pct));
  check("execution_timing_flips_policy",{rows:execRows,same_close_mean:same,next_open_mean:next,same_close_wins:execRows.filter(x=>x.same_close_net_pct>0).length,next_open_wins:execRows.filter(x=>x.next_open_net_pct>0).length,interpretation:"synthetic convention proxies, not actual KIS or engines run"},same>0&&next<0);
  const adjust={raw_entry_price:5000,post_split_raw_price:1000,split_ratio:5,raw_qty:10};
  check("raw_vs_adjusted_inventory",{...adjust,naive_unadjusted_return_pct:100*(adjust.post_split_raw_price/adjust.raw_entry_price-1),adjusted_qty:adjust.raw_qty*adjust.split_ratio,wealth_return_pct:100*((adjust.raw_qty*adjust.split_ratio*adjust.post_split_raw_price)/(adjust.raw_qty*adjust.raw_entry_price)-1),adjusted_price_not_valid_historical_order_price:true},adjust.raw_qty*adjust.split_ratio*adjust.post_split_raw_price===adjust.raw_qty*adjust.raw_entry_price);
  const intentA=[1,1,1,-1],intentB=[2,null,null,null],metric=x=>({completed:x.filter(v=>v!==null).length,conditional_win_pct:100*x.filter(v=>v>0).length/x.filter(v=>v!==null).length,mean_per_filled:avg(x.filter(v=>v!==null)),mean_per_opportunity:avg(x.map(v=>v??0))});
  const A=metric(intentA),B=metric(intentB);
  check("denominator_reversal",{A,B,unfilled_positions_assumed_cash:true},A.conditional_win_pct<B.conditional_win_pct&&A.mean_per_filled<B.mean_per_filled&&near(A.mean_per_opportunity,B.mean_per_opportunity));
  const fewer=[1.5,null,null,null],C=metric(fewer);
  check("opportunity_rank_reversal",{A,C},A.conditional_win_pct<C.conditional_win_pct&&A.mean_per_filled<C.mean_per_filled&&A.mean_per_opportunity>C.mean_per_opportunity);
  const train=Array.from({length:6},(_,t)=>({t,eval:t+3})),testStart=6;const purged=train.filter(x=>x.eval<testStart);const allowEqual=train.filter(x=>x.eval<=testStart);
  check("chronological_purge",{training_starts:train.map(x=>x.t),test_starts:[6,7,8],assumed_label_duration:3,strict_known_before_test:purged.map(x=>x.t),if_ordered_at_equal_timestamp:allowEqual.map(x=>x.t),removed:train.filter(x=>!purged.includes(x)).map(x=>x.t)},purged.length===3&&allowEqual.length===4);
  const intervals=[[2,4],[8,10]],candidates=[[0,2],[2,3],[4,8],[7,9],[10,11]],overlap=(a,b)=>Math.max(a[0],b[0])<Math.min(a[1],b[1]);const local=candidates.map(x=>!intervals.some(y=>overlap(x,y))),hull=candidates.map(x=>!overlap(x,[2,10]));
  check("disjoint_purge_vs_hull",{intervals,candidates,half_open_local_keep:local,convex_hull_keep:hull},local[2]&&!hull[2]&&!local[3]);
  function combos(n,k){let a=[];function rec(st,x){if(x.length===k){a.push(x);return;}for(let i=st;i<n;i++)rec(i+1,[...x,i]);}rec(0,[]);return a;}
  function pboBlocks(m){let n=m[0].length,sets=combos(m.length,m.length/2);let detail=sets.map(is=>{let oos=m.map((_,i)=>i).filter(i=>!is.includes(i));let perf=ids=>Array.from({length:n},(_,j)=>avg(ids.map(i=>m[i][j])));let ins=perf(is),outs=perf(oos);let best=ins.indexOf(Math.max(...ins));let bestTies=ins.filter(x=>x===ins[best]).length;let less=outs.filter(x=>x<outs[best]).length,equal=outs.filter(x=>x===outs[best]).length,avgRank=less+(equal+1)/2,maxRank=less+equal;let w=avgRank/(n+1),wMax=maxRank/(n+1);return {is,oos,best,bestTies,ins,outs,avgRank,maxRank,logit:Math.log(w/(1-w)),maxLogit:Math.log(wMax/(1-wMax))};});let n0=detail.filter(x=>x.logit===0).length;return {metric:"block mean (synthetic, not Sharpe)",m,combos:detail.length,strict:detail.filter(x=>x.logit<0).length/detail.length,inclusive:detail.filter(x=>x.logit<=0).length/detail.length,median: n0/detail.length,maxrank_inclusive:detail.filter(x=>x.maxLogit<=0).length/detail.length,is_tie_rate:detail.filter(x=>x.bestTies>1).length/detail.length,detail};}
  const tie=pboBlocks([[1,1,1],[2,2,2],[-1,-1,-1],[0,0,0]]);
  check("PBO_tie_definition",{...tie,all_trials_identical_uninformative:true},tie.strict===0&&tie.inclusive===1&&tie.maxrank_inclusive===0&&tie.median===1);
  const regime=pboBlocks([[4,1,0],[3,1,0],[0,1,4],[0,1,3]]);
  check("PBO_nontrivial_regime",{...regime},regime.combos===6&&regime.strict>0);
  // Numerical normal approximation using an independently written approximation and inversion.
  function cdf(x){let s=x<0?-1:1,z=Math.abs(x)/Math.SQRT2,t=1/(1+.3275911*z);let erf=s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z));return (1+erf)/2;}
  function inv(p){let lo=-9,hi=9;for(let i=0;i<75;i++){let m=(lo+hi)/2;if(cdf(m)<p)lo=m;else hi=m;}return (lo+hi)/2;}
  function dsr(n,sr=.12,T=252,skew=0,kurt=3,trialSD=.05){let gamma=.5772156649;let benchmark=n===1?0:trialSD*((1-gamma)*inv(1-1/n)+gamma*inv(1-1/(n*Math.E)));let z=(sr-benchmark)*Math.sqrt(T-1)/Math.sqrt(1-skew*sr+(kurt-1)*sr*sr/4);return {n,benchmark,z,score:cdf(z)};}
  const dsrs=[1,10,100,1000].map(n=>dsr(n));
  check("DSR_multiple_trials",{per_period_sharpe:.12,T:252,skew:0,kurtosis:3,trialSD:.05,rows:dsrs},dsrs[0].score>.95&&dsrs[2].score<.5&&dsrs.every((x,i)=>!i||x.score<dsrs[i-1].score));
  // Fixed-seed independent normal returns; no financial data, no actual model.
  let seed=20261228>>>0;const uniform=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed+.5)/4294967296;};const gaussian=()=>Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform());
  const N=[1,10,100],reps=240,periods=60,acc=N.map(n=>({n,isSum:0,oosSum:0,isPos:0,oosPos:0}));function sharpeSample(){let v=Array.from({length:periods},()=>gaussian());let mean=avg(v);let sd=Math.sqrt(v.reduce((s,r)=>s+(r-mean)**2,0)/(periods-1));return mean/sd;}
  for(let r=0;r<reps;r++){let X=[],Y=[];for(let j=0;j<100;j++){X.push(sharpeSample());Y.push(sharpeSample());}N.forEach((n,k)=>{let b=0;for(let j=1;j<n;j++)if(X[j]>X[b])b=j;let a=acc[k];a.isSum+=X[b];a.oosSum+=Y[b];a.isPos+=X[b]>0?1:0;a.oosPos+=Y[b]>0?1:0;});}
  const sim=acc.map(a=>({n:a.n,mean_is_sharpe:a.isSum/reps,mean_oos_sharpe:a.oosSum/reps,positive_is_pct:100*a.isPos/reps,positive_oos_pct:100*a.oosPos/reps}));
  check("multiple_search_null_simulation",{seed:20261228,reps,observations_per_split:periods,assumption:"iid standard Gaussian, synthetic zero true edge; sample Sharpe per period",rows:sim},sim[2].mean_is_sharpe>sim[1].mean_is_sharpe&&sim[1].mean_is_sharpe>sim[0].mean_is_sharpe&&Math.abs(sim[2].mean_oos_sharpe)<.04);
  const opportunities=[{a:true,fixed:1,policy:.8},{a:false,fixed:-2,policy:0},{a:true,fixed:3,policy:2},{a:false,fixed:-4,policy:0}];
  const vals={C00:avg(opportunities.map(x=>x.fixed)),Aonly:avg(opportunities.map(x=>x.a?x.fixed:0)),Bonly:avg(opportunities.map(x=>x.policy)),AB:avg(opportunities.map(x=>x.a?x.policy:0))};let effects={B_without_A:vals.Bonly-vals.C00,B_with_A:vals.AB-vals.Aonly,A_without_B:vals.Aonly-vals.C00,A_with_B:vals.AB-vals.Bonly,interaction:vals.AB-vals.Aonly-vals.Bonly+vals.C00};
  check("AB_factorial_common_opportunities",{opportunities,vals,effects,all_slots_equal_notional_cash_zero:true},effects.B_without_A>0&&effects.B_with_A<0&&near(effects.interaction,effects.B_with_A-effects.B_without_A));
  return {scope:"independent synthetic arithmetic and simulation; source-derived hypotheses only; no external engine execution or real market performance",tests,passed:tests.length};
}
console.log(JSON.stringify(verify(),null,2));
