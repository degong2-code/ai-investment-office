// Usage: node R3XR2_DECISION_DIAGNOSTICS_v0.1.mjs <D4C3A historical aggregate JSON>
// Descriptive reaggregation; NOT a new price replay or strategy evaluation.
import {readFileSync} from 'node:fs';
function analyze(groups){
  const cap={KRX:3848568.99,NasdaqUS:42710693.50,NYSE:33220308.62};
  const round=(n)=>Number(n.toFixed(8));
  const selected=groups.filter(x=>x.period==="full"&&x.bps===10&&!["BuyHold","Cash"].includes(x.policy));
  const rs=(a,b)=>{let r=(x)=>x.map(v=>1+x.filter(z=>z<v).length+(x.filter(z=>z===v).length-1)/2);let x=r(a),y=r(b),mx=x.reduce((a,b)=>a+b)/x.length,my=y.reduce((a,b)=>a+b)/y.length;return round(x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0)/Math.sqrt(x.reduce((s,v)=>s+(v-mx)**2,0)*y.reduce((s,v)=>s+(v-my)**2,0)))};
  const cohorts=["ETF","Stock"].map(cohort=>{
    const a=selected.filter(x=>x.cohort===cohort);const top=(field)=>[...a].sort((x,y)=>y[field]-x[field])[0].policy;
    const pareto=a.filter(x=>!a.some(y=>y.cagr_pct>=x.cagr_pct&&y.mdd_pct<=x.mdd_pct&&(y.cagr_pct>x.cagr_pct||y.mdd_pct<x.mdd_pct))).map(x=>x.policy);
    let discordant=0,pairs=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){pairs++;if((a[i].pooled_win_pct-a[j].pooled_win_pct)*(a[i].cagr_pct-a[j].cagr_pct)<0)discordant++;}
    return {cohort,n:a.length,win_vs_cagr_spearman:rs(a.map(x=>x.pooled_win_pct),a.map(x=>x.cagr_pct)),discordant_pairs:discordant,total_pairs:pairs,highest_win:top("pooled_win_pct"),highest_cagr:top("cagr_pct"),cagr_mdd_pareto:pareto}
  });
  const cases=[{p:.7,w:.4,l:1,c:.04},{p:.4,w:2,l:1,c:.04},{p:.55,w:1,l:1,c:.1}].map(x=>({...x,expectancy_R:round(x.p*x.w-(1-x.p)*x.l-x.c),break_even_p:round((x.l+x.c)/(x.w+x.l))}));
  const outcomes=[.1,-.1/1.1];const etf=[1,2,-1,-2].map(m=>({daily_multiple:m,total_return:round(outcomes.reduce((a,v)=>a*(1+m*v),1)-1)}));
  const gap={entry:100,stop:96,stress_fill:90,illustrative_loss_budget:.01,position_weight:.01/.04,stress_portfolio_loss:.01/.04*.1};
  return {market_cap_usd_millions_2026_10:cap,us_two_exchange_sum:round(cap.NasdaqUS+cap.NYSE),ratio_to_krx:round((cap.NasdaqUS+cap.NYSE)/cap.KRX),cohorts,illustrative_cases:cases,ideal_daily_reset_no_cost:etf,illustrative_gap:gap}
}
if (!process.argv[2]) throw new Error('input aggregate path required');
console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2],'utf8')).groups),null,2));
