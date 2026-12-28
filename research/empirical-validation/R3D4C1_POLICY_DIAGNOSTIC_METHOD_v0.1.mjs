function diagnostics(){
  const eq=(a,b)=>Math.abs(a-b)<1e-9;
  const results=[];
  const add=(id,x,passed)=>{if(!passed)throw new Error(id);results.push({id,...x,passed});};
  const fee=0.001;
  const net=(buy,sell)=>100*(sell*(1-fee)-buy*(1+fee))/buy;
  function first(path,lower,upper){
    if(path[0]<=lower)return {reason:"stop_gap",px:path[0]};
    if(path[0]>=upper)return {reason:"target_at_open_assumption",px:path[0]};
    for(let i=1;i<path.length;i++){
      if(path[i]<path[i-1]&&path[i]<=lower)return {reason:"stop",px:lower};
      if(path[i]>path[i-1]&&path[i]>=upper)return {reason:"target",px:upper};
    }
    return {reason:"hold",px:path.at(-1)};
  }
  const p1=[100,110,90,102],p2=[100,90,110,102],u=first(p1,95,105),l=first(p2,95,105);
  add("dual_hit",{paths:[p1,p2],outcomes:[{...u,net_pct:net(100,u.px)},{...l,net_pct:net(100,l.px)}],ambiguity_span_pp:net(100,u.px)-net(100,l.px)},u.px===105&&l.px===95&&eq(net(100,u.px),4.795)&&eq(net(100,l.px),-5.195));
  const g=first([88,93,85,90],95,105),limit=94; 
  add("gap_and_stop_limit",{stop:95,open:88,high:93,market_simplified_px:g.px,gross_pct:g.px-100,net_pct:net(100,g.px),stop_limit_px:limit,stop_limit_filled:93>=limit},g.px===88&&93<limit);
  function trail(path){
    let peak=path[0],stop=peak*.95;for(let i=1;i<path.length;i++){let px=path[i];if(px<=stop)return {exit:stop,peak};peak=Math.max(peak,px);stop=peak*.95;}return {exit:null,peak,mark:path.at(-1),stop};
  }
  const t1=trail([100,110,96,108]),t2=trail([100,96,110,108]);
  add("trailing_path",{high_first:t1,low_first:t2},eq(t1.exit,104.5)&&t2.exit===null);
  function pendingLimit(path){
    let inPosition=false;
    for(let i=1;i<path.length;i++){
      if(!inPosition&&path[i-1]>99&&path[i]<=99){inPosition=true;continue;}
      if(inPosition&&path[i-1]<105&&path[i]>=105)return {filled:99,exited:105};
    }return {filled:inPosition?99:null,exited:null};
  }
  const e1=pendingLimit([100,110,98,101]),e2=pendingLimit([100,98,110,101]);
  add("target_before_entry",{high_first:e1,low_first:e2},e1.filled===99&&e1.exited===null&&e2.exited===105);
  const fill=(available,ahead,order)=>Math.min(order,Math.max(0,available-ahead));
  add("queue_partial",{assumed_fifo_ahead:120,own_qty:100,available:[100,200],filled_qty:[fill(100,120,100),fill(200,120,100)]},fill(100,120,100)===0&&fill(200,120,100)===80);
  add("close_signal_causality",{close:100,next_open:110,exit:112,naive_gross_pct:12,causal_gross_pct:100*(112/110-1),causal_net_pct:net(110,112)},eq(net(110,112),1.61636363636363));
  const expect=(p,w,l,c)=>p*w+(1-p)*l-c;
  add("win_vs_expectancy",{fixed_roundtrip_cost_pp:.2,A:{p:.8,w:1,l:-5,net_pct:expect(.8,1,-5,.2)},B:{p:.45,w:3,l:-1,net_pct:expect(.45,3,-1,.2)}},eq(expect(.8,1,-5,.2),-.4)&&eq(expect(.45,3,-1,.2),.6));
  const wilson=(s,n)=>{let p=s/n,z=1.95996398454,d=1+z*z/n,m=(p+z*z/(2*n))/d,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return [m-h,m+h];};
  const ci10=wilson(8,10),ci100=wilson(80,100);
  add("sample_uncertainty",{iid_only:true,wilson_95_8_of_10:ci10,wilson_95_80_of_100:ci100},ci10[1]-ci10[0]>ci100[1]-ci100[0]);
  function equity(seq){let v=1,peak=1,mdd=0;for(let r of seq){v*=1+r;peak=Math.max(peak,v);mdd=Math.max(mdd,1-v/peak);}return {terminal:v,mdd};}
  const c=equity([-.05,-.05,-.05,-.05,.04,.04,.04,.04]),a=equity([-.05,.04,-.05,.04,-.05,.04,-.05,.04]);
  add("loss_cluster",{clustered:c,alternating:a},eq(c.terminal,a.terminal)&&c.mdd>a.mdd);
  const totalBuy=100*100,totalSell=40*105+60*95,tradeNet=100*(totalSell*(1-fee)-totalBuy*(1+fee))/totalBuy;
  add("partial_exit_trade",{entry:{qty:100,px:100},exits:[{qty:40,px:105},{qty:60,px:95}],first_leg_pnl:200,gross_pnl:totalSell-totalBuy,net_pct:tradeNet,sibling_remaining_qty:60},totalSell-totalBuy===-100&&eq(tradeNet,-1.199));
  const race=100-100-100;
  add("oco_race",{initial_qty:100,two_unreconciled_exits_qty:[100,100],accidental_position:race,policy:"cancel/replace reconciliation; no optimistic OCO guarantee"},race===-100);
  return {scope:"independent synthetic arithmetic, not engine execution, not strategy profitability",fee_per_side:fee,return_denominator:"entry notional",synthetic_tests:results,passed:results.length};
}
function kisDiagnostics(){
const results=[];const add=(id,x,passed)=>{if(!passed)throw Error(id);results.push({id,...x,passed});};
const old=p=>p<1000?1:p<5000?5:p<10000?10:p<50000?50:p<100000?100:p<500000?500:1000;
const current=p=>p<2000?1:p<5000?5:p<20000?10:p<50000?50:p<200000?100:p<500000?500:1000;
// This synthetic model deliberately has no tick-boundary crossings.
const prices=[1501,15010,150100], slippage=.001;
const rows=prices.map(p=>{const raw=Math.round(p*slippage);return {p,raw,code_tick:old(p),krx_table_tick:current(p),code_buy_px:Math.ceil((p+raw)/old(p))*old(p),table_buy_px:Math.ceil((p+raw)/current(p))*current(p)};});
add("kis_tick_table_mismatch",{slippage,rows},rows.every(x=>x.code_tick!==x.krx_table_tick&&x.code_buy_px!==x.table_buy_px));
const bar={open:100,high:104,low:90,close:102},entry=100,stop=95;
add("kis_daily_close_monitor",{bar,entry,stop,close_rule_exit:bar.close<=stop,intrabar_stop_touch:bar.low<=stop},bar.close>stop&&bar.low<=stop);
return results;
}
const report=diagnostics(); report.synthetic_tests.push(...kisDiagnostics()); report.passed=report.synthetic_tests.length; console.log(JSON.stringify(report,null,2));
