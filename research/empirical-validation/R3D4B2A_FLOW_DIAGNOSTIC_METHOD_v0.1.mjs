// Independent arithmetic; no live API, third-party code, raw rows or economic tests.
const sum=a=>a.reduce((s,x)=>s+x,0), sgn=Math.sign;
export function ofiStep(p,c){return (c.b>=p.b?c.bq:0)-(c.b<=p.b?p.bq:0)-(c.a<=p.a?c.aq:0)+(c.a>=p.a?p.aq:0)}
export function ofiPath(arr){const steps=arr.slice(1).map((c,i)=>ofiStep(arr[i],c));const l=arr.at(-1);return {steps,sum:sum(steps),queue:(l.bq-l.aq)/(l.bq+l.aq),endpointsOnly:ofiStep(arr[0],l)}}
export function cumulativeAsOf(records,t){let m=new Map();for(let r of records.filter(x=>x.available<=t)){if(!m.has(r.effective)||r.ver>m.get(r.effective).ver)m.set(r.effective,r)}const x=[...m.values()].sort((a,b)=>a.effective-b.effective);return {asof:t,latest:x.at(-1)?.n??null,intervalChanges:x.slice(1).map((r,i)=>r.n-x[i].n)}}
const INST=["pension_net","trust_net","privateequity_net","insurance_net","bank_net","financial_net","other_finance_net"];
const LEAF=["individual_net","foreign_net","other_foreign_net","other_corp_net",...INST];
export function auditCandidateRows(rows,startDate="2023-01-01"){
 const ids=rows.map((r,i)=>r.date>=startDate?i:-1).filter(i=>i>=0),cnt=f=>ids.filter(i=>f(rows[i],i)).length;
 const roll=(x,k,f)=>x.map((_,i)=>i<k-1?null:f(x.slice(i-k+1,i+1)));
 const tp=rows.map(r=>(r.high+r.low+r.close)/3);
 const mf=rows.map((r,i)=>[i===0?0:tp[i]>tp[i-1]?tp[i]*r.volume:0,i===0?0:tp[i]<tp[i-1]?tp[i]*r.volume:0]);
 const mfi=roll(mf,14,w=>{let p=sum(w.map(x=>x[0])),n=sum(w.map(x=>x[1]));return p+n===0?null:100*p/(p+n)});
 const clv=rows.map(r=>r.high===r.low?0:(2*r.close-r.high-r.low)/(r.high-r.low));
 const cmf=roll(rows.map((r,i)=>[r.volume*clv[i],r.volume]),20,w=>{let v=sum(w.map(x=>x[1]));return v?sum(w.map(x=>x[0]))/v:null});
 const signFlow=(kind,i)=>sgn(sum(rows.slice(i-4,i+1).map(r=>kind==="foreign"?r.foreign_net+r.other_foreign_net:r.institution_net)));
 const signs=ids.map(i=>({obv:sgn(rows[i].close-rows[i-1].close),foreign:sgn(rows[i].foreign_net+rows[i].other_foreign_net),inst:sgn(rows[i].institution_net),mfi:mfi[i]===null?null:sgn(mfi[i]-50),cmf:cmf[i]===null?null:sgn(cmf[i]),foreign5:signFlow("foreign",i),inst5:signFlow("inst",i)}));
 const opp=(x,y)=>[signs.filter(r=>r[x]&&r[y]).length,signs.filter(r=>r[x]*r[y]<0).length];
 const scope=r=>r.individual_net+r.foreign_net+r.institution_net+r.other_corp_net, leafScope=r=>scope(r)+r.other_foreign_net;
 return {n:ids.length,warmup:rows.length-ids.length,instClosure:cnt(r=>r.institution_net===sum(INST.map(k=>r[k]))),leafClosure:cnt(r=>sum(LEAF.map(k=>r[k]))===0),aggregatedForeignClosure:cnt(r=>scope(r)===0),leafOnlyClosure:cnt(r=>leafScope(r)===0&&scope(r)!==0),both:cnt(r=>leafScope(r)===0&&scope(r)===0),allFlowZero:cnt(r=>LEAF.every(k=>r[k]===0)&&r.institution_net===0),neither:cnt(r=>leafScope(r)!==0&&scope(r)!==0),aggregateOnlyClosure:cnt(r=>leafScope(r)!==0&&scope(r)===0),tradingValueProxy:cnt(r=>r.trading_value===r.close*r.volume),sumNetPositiveGreaterThanVolume:cnt(r=>sum(LEAF.map(k=>Math.max(r[k],0)))>r.volume),individualAbsGreaterThanVolume:cnt(r=>Math.abs(r.individual_net)>r.volume),obvForeign:opp("obv","foreign"),obvInst:opp("obv","inst"),mfiForeign5:opp("mfi","foreign5"),cmfForeign5:opp("cmf","foreign5"),cmfInst5:opp("cmf","inst5"),foreignInst:opp("foreign","inst")};
}
export function auditKRXFixtureOutput(output){
 const keys=["ASK_TRDVOL","BID_TRDVOL","NETBID_TRDVOL","ASK_TRDVAL","BID_TRDVAL","NETBID_TRDVAL"],n=(x,k)=>Number(x[k].replace(/,/g,""));
 const total=output.find(x=>x.CONV_OBJ_TP_CD==="TS"),inst=output.find(x=>x.CONV_OBJ_TP_CD==="SS"),leaf=output.filter(x=>!x.CONV_OBJ_TP_CD);
 const leavesInst=leaf.filter(x=>["금융투자","보험","투신","사모","은행","기타금융","연기금 등"].includes(x.INVST_TP_NM));
 const delta=(a,b)=>keys.map(k=>sum(a.map(r=>n(r,k)))-n(b,k));
 return {rows:output.length,rowVolumeIdentityPass:output.filter(r=>n(r,"BID_TRDVOL")-n(r,"ASK_TRDVOL")===n(r,"NETBID_TRDVOL")).length,rowAmountIdentityPass:output.filter(r=>n(r,"BID_TRDVAL")-n(r,"ASK_TRDVAL")===n(r,"NETBID_TRDVAL")).length,leafTotalIdentityPass:delta(leaf,total).filter(x=>x===0).length,institutionTotalIdentityPass:delta(leavesInst,inst).filter(x=>x===0).length,incorrectSubtotalIncludedNonzero:delta(output.filter(x=>x.CONV_OBJ_TP_CD!=="TS"),total).some(x=>x!==0)};
}
