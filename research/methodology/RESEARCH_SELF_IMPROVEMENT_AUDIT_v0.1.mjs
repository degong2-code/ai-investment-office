function archiveHealth(source, minimumCoverage=.95) {
 let calendar=source.calendar, audit=source.audit, by=new Map(), malformed=[];
 for(let x of audit){if(!/^\d{4}-\d\d-\d\d$/.test(x.asof??"")||!x.sha||!Number.isInteger(x.rows)||!Number.isInteger(x.bad)||!Number.isInteger(x.dups)||x.rows<=0||x.bad<0||x.bad>x.rows||x.dups<0||x.dups>x.rows){malformed.push(x.date);continue;}if(!by.has(x.asof))by.set(x.asof,[]);by.get(x.asof).push(x);}
 let missing=calendar.filter(d=>!by.has(d)),unexpected=[...by.keys()].filter(d=>!calendar.includes(d));let duplicateGroups=[...by].filter(([,v])=>v.length>1).map(([asof,v])=>({asof,folders:v.map(x=>x.date),distinctSHA:new Set(v.map(x=>x.sha)).size}));
 let conflicts=duplicateGroups.filter(x=>x.distinctSHA>1).map(x=>x.asof), identical=duplicateGroups.filter(x=>x.distinctSHA===1).map(x=>x.asof);
 let lowCoverage=[...by].filter(([d,v])=>!conflicts.includes(d)&&v[0].rows&&((v[0].rows-v[0].bad)/v[0].rows<minimumCoverage||v[0].dups>0)).map(([d,v])=>({date:d,rows:v[0].rows,bad:v[0].bad,dups:v[0].dups}));
 let probes=[0,.25,.5,.75,1].map(x=>Math.round(x*(audit.length-1))).filter((x,i,a)=>i===0||x!==a[i-1]).map(i=>audit[i]).filter(Boolean).map(x=>({folder:x.date,asof:x.asof,headerMatch:x.date===x.asof,validFraction:(x.rows-x.bad)/x.rows}));
 let mismatch=audit.filter(x=>x.date!==x.asof).length;
 let totalRows=audit.reduce((s,x)=>s+x.rows,0), badRows=audit.reduce((s,x)=>s+x.bad,0);
 let manifest=new Map((source.files??[]).map(x=>[x.path.split("/")[1],x.sha]));
 let manifestMismatches=audit.filter(x=>manifest.get(x.date)!==x.sha).map(x=>x.date);
 let completeArchive=calendar.length===new Set(calendar).size&&!malformed.length&&!missing.length&&!unexpected.length&&!conflicts.length&&!mismatch&&!lowCoverage.length&&!manifestMismatches.length;
 return {files:audit.length,totalRows,badRows,calendarLength:calendar.length,uniqueAsOf:by.size,mismatch,missing,unexpected,conflicts,identical,lowCoverage,malformed,manifestMismatches,probes,completeArchive};
}

function lineage(prev,cur,prevPeriod,curPeriod){
 let pm=new Set(prev.filter(x=>x.sha).map(x=>x.sha)),cm=new Set(cur.filter(x=>x.sha).map(x=>x.sha));
 let pn=new Set(prev.map(x=>x.ticker??x.s).filter(Boolean)),cn=new Set(cur.filter(x=>x.sha).map(x=>x.ticker??x.s).filter(Boolean));
 let common=[...cm].filter(x=>pm.has(x)).length,newNames=[...cn].filter(x=>!pn.has(x)).length;
 let known=prevPeriod?.start&&prevPeriod?.end&&curPeriod?.start&&curPeriod?.end;
 let overlappingDates=known?prevPeriod.start<=curPeriod.end&&curPeriod.start<=prevPeriod.end:null;
 return {previousSHA:pm.size,currentSHA:cm.size,identicalSHA:common,newSHA:cm.size-common,newTickerNames:newNames,overlappingDates,temporalExtension:known&&curPeriod.end>prevPeriod.end,independentFutureCandidate:!!known&&curPeriod.start>prevPeriod.end,confirmationCertified:false};
}

function coverageHealth(trace,coverageCut=.9){
 let days=trace.dates, ordered=days.map(x=>x.prior).filter(x=>x>0).sort((a,b)=>a-b);
 let median=ordered.length?(ordered[(ordered.length-1)>>1]+ordered[ordered.length>>1])/2:null;
 let narrow=days.filter(x=>median!==null&&x.prior<median*coverageCut).map(x=>({date:x.date,prior:x.prior,valid:x.valid,ratio:x.valid/x.prior}));
 let narrowHighRatio=narrow.filter(x=>x.ratio>=coverageCut);
 return {medianSignalCandidateCount:median,signalDays:days.length,narrow,narrowHighRatio,qualified:trace.qualifiedAtSignal,futureMissing:trace.futureMissing,outcomeAvailable:trace.valid,attrition:trace.futureMissing/trace.qualifiedAtSignal,reconciles:trace.qualifiedAtSignal===trace.valid+trace.futureMissing&&days.reduce((s,x)=>s+x.valid,0)===trace.valid};
}

function trialHealth(s){return {preregistered:s.preregistered_replays,exploratory:s.exploratory_replays,total:s.replays,countsReconcile:s.preregistered_replays+s.exploratory_replays===s.replays,repeatTradeRows:s.tradeEventRowsAcrossRepeatedPolicies,independentTradeCount:null};}

function actionHealth(a){
 let z={records:0,initial:0,actions:0,positiveQuantity:0,zeroQuantity:0,noTrade:0,buySell:0,failures:[]};
 for(let x of a){let n=x.counts.buy+x.counts.sell+x.counts.no_trade;z.records+=x.rows;z.initial+=x.rows-n;z.actions+=n;z.noTrade+=x.counts.no_trade;z.buySell+=x.counts.buy+x.counts.sell;z.positiveQuantity+=x.positive_quantity_trades;z.zeroQuantity+=x.zero_quantity;if(n!==x.rows-1||x.counts.buy+x.counts.sell!==x.positive_quantity_trades+x.zero_quantity)z.failures.push(x.path);}
 return {...z,reconciles:!z.failures.length&&z.actions===z.noTrade+z.positiveQuantity+z.zeroQuantity};
}

function classifyScope(request, facts){
 const required=["pinnedInputs","rightsScope","causalTiming","independentOutcomeWindow","frozenPolicy","completeExecution","costAndRisk","allAttempts"];
 if(request==="source_audit")return {allowed:"source_audit",missing:[]};
 if(request==="historical_diagnostic")return {allowed:facts.pinnedInputs===true&&facts.rightsScope===true?"historical_diagnostic":"source_audit",missing:required.filter(k=>facts[k]!==true)};
 if(request!=="confirmed_execution")return {allowed:"source_audit",missing:["unknown_scope"]};
 let missing=required.filter(k=>facts[k]!==true);return {allowed:missing.length?(facts.pinnedInputs===true&&facts.rightsScope===true?"historical_diagnostic":"source_audit"):"confirmed_execution_candidate",missing};
}

function revisionEvents(events, cutoff){
 const by=new Map(),valid=[],conflicts=[];
 for(let x of events){if(!x.publicAt||x.publicAt>cutoff)continue;let k=JSON.stringify([x.releaseGroup,x.observation,x.stage]);if(by.has(k)){let y=by.get(k);if(x.value!==y.value||x.publicAt!==y.publicAt)conflicts.push(k);continue;}by.set(k,x);valid.push(x);}
 return {events:valid.length,groups:new Set(valid.map(x=>x.releaseGroup)).size,conflicts:conflicts.length};
}

function auditExisting(s2,s3,s4,s5,r1){
 const period={start:s4.source.evaluation_start,end:s4.source.end};
 const archive=archiveHealth(s5.source),l23=lineage(s2.manifest,s3.manifest,period,period),l34=lineage(s3.manifest,s4.manifest,period,period),coverage=coverageHealth(s5.result.trace),trials=trialHealth(s4.summary),actions=actionHealth(r1.third_party_position_ledger.aggregate);
 const files=[...s2.manifest,...s3.manifest,...s4.manifest].filter(x=>x.sha);
 const actualChecks=[["archive rows",archive.totalRows===254664],["misdated",archive.mismatch===53],["missing dates",JSON.stringify(archive.missing)===JSON.stringify(s5.source.missing)],["conflicts",JSON.stringify(archive.conflicts)===JSON.stringify(s5.source.conflicts)],["identical duplicate days",archive.identical.length===7],["sparse dates",archive.lowCoverage.length===5],["raw file sha manifest",archive.manifestMismatches.length===0],["reject complete archive",!archive.completeArchive],["probe detects mismatch",archive.probes.some(x=>!x.headerMatch)],["S2/S3 identical",l23.identicalSHA===24&&l23.newSHA===0&&!l23.independentFutureCandidate],["S3/S4 cohort extension",l34.identicalSHA===24&&l34.newSHA===39&&!l34.independentFutureCandidate],["coverage arithmetic",coverage.reconciles],["relative-only false pass",coverage.narrowHighRatio.length>0],["trial arithmetic",trials.countsReconcile&&trials.exploratory===132],["action arithmetic",actions.reconciles&&actions.actions===r1.counts.third_party_actions&&actions.positiveQuantity===r1.counts.positive_quantity_actions&&actions.zeroQuantity===r1.counts.zero_quantity_actions&&actions.noTrade===r1.counts.no_trade]];
 return {archive,l23,l34,coverage,trials,actions,uniqueAcrossAllThree:new Set(files.map(x=>x.sha)).size,totalFileReferences:files.length,actualChecks,actualPass:actualChecks.filter(x=>x[1]).length};
}
// Synthetic regressions, not investment or market validation.
// revisionEvents expects normalized comparable UTC ISO strings and externally verified publication times.
function auditFixtures(){
 const goodSource={calendar:["2026-01-02"],audit:[{date:"2026-01-02",asof:"2026-01-02",sha:"a",rows:100,bad:0,dups:0}],files:[{path:"archive/2026-01-02/f.csv",sha:"a"}]};
 const mutate=(obj,fn)=>{let x=JSON.parse(JSON.stringify(obj));fn(x);return x};
 const goodFacts=Object.fromEntries(["pinnedInputs","rightsScope","causalTiming","independentOutcomeWindow","frozenPolicy","completeExecution","costAndRisk","allAttempts"].map(k=>[k,true]));
 const ev=[{releaseGroup:"g1",observation:"GDP-Q1",stage:"initial",publicAt:"2026-04-01T09:00:00Z",value:1},{releaseGroup:"g2",observation:"GDP-Q1",stage:"revision",publicAt:"2026-05-01T09:00:00Z",value:2}];
 const fixtures=[
 ["complete archive accepted",archiveHealth(goodSource).completeArchive],
 ["wrong folder rejected",!archiveHealth(mutate(goodSource,x=>{x.audit[0].asof="2026-01-05"})).completeArchive],
 ["missing coverage rejected",!archiveHealth(mutate(goodSource,x=>{x.audit[0].bad=10})).completeArchive],
 ["wrong manifest rejected",!archiveHealth(mutate(goodSource,x=>{x.audit[0].sha="z"})).completeArchive],
 ["new era candidate not certified",lineage([{sha:"a",s:"X"}],[{sha:"b",s:"X"}],{start:"2020",end:"2023"},{start:"2024",end:"2025"}).independentFutureCandidate&&!lineage([],[],{start:"2020",end:"2023"},{start:"2024",end:"2025"}).confirmationCertified],
 ["same era other ticker not temporal independence",!lineage([{sha:"a",s:"X"}],[{sha:"b",s:"Y"}],{start:"2020",end:"2023"},{start:"2020",end:"2023"}).independentFutureCandidate],
 ["confirmation candidate possible on fully declared gates",classifyScope("confirmed_execution",goodFacts).allowed==="confirmed_execution_candidate"],
 ["unknown time limits scope",classifyScope("confirmed_execution",{...goodFacts,causalTiming:null}).allowed==="historical_diagnostic"],
 ["unknown rights only source audit",classifyScope("confirmed_execution",{...goodFacts,rightsScope:null}).allowed==="source_audit"],
 ["diagnostic without independent future allowed",classifyScope("historical_diagnostic",{pinnedInputs:true,rightsScope:true}).allowed==="historical_diagnostic"],
 ["revision not collapsed",revisionEvents(ev,"2026-05-01T09:00:00Z").events===2],
 ["future revision excluded",revisionEvents(ev,"2026-04-01T09:00:00Z").events===1],
 ["retransmission dedup",revisionEvents([...ev,ev[0]],"2026-05-01T09:00:00Z").events===2],
 ["same component conflicting revision flagged",revisionEvents([...ev,{...ev[0],value:9}],"2026-05-01T09:00:00Z").conflicts===1]
 ];
 return {fixtures,fixturePass:fixtures.filter(x=>x[1]).length};
}

export {archiveHealth,lineage,coverageHealth,trialHealth,actionHealth,classifyScope,revisionEvents,auditExisting,auditFixtures};
