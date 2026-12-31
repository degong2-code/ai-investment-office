"""YIR-009: same-day relative reaction vs matched non-2.02 days.
Requires YIR-008 local results + prices/SEC archives and YIR-009 local data.
No raw data redistribution. Python + numpy. Fixed 5-session delayed horizon.
"""
import json,datetime as dt,pathlib,sys,collections,math,bisect,statistics as st
from zoneinfo import ZoneInfo
import numpy as np
OLD=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir008_local')
NEW=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else pathlib.Path('yir009_local')
A={'AAPL':'XLK','MSFT':'XLK','NVDA':'SMH','JPM':'XLF','XOM':'XLE','WMT':'XLP','JNJ':'XLV'}
B={'PG':'XLP','KO':'XLP','UNH':'XLV','HD':'XLY','CAT':'XLI','AMZN':'XLY','GOOGL':'XLC'}
SEC={**A,**B}
def read(t):
 f=NEW/f'price_{t}.json'
 if not f.exists():f=OLD/f.name
 d=json.loads(f.read_bytes())['chart']['result'][0]
 tz=ZoneInfo(d['meta']['exchangeTimezoneName'])
 q=d['indicators']['quote'][0]; a=d['indicators']['adjclose'][0]['adjclose']
 return {dt.datetime.fromtimestamp(ts,tz).date().isoformat():(o*ac/c,ac,v) if all(x is not None and x>0 for x in (o,c,ac,v)) else (np.nan,)*3 for ts,o,c,ac,v in zip(d['timestamp'],q['open'],q['close'],a,q['volume'])}
raw={t:read(t) for t in sorted(set(SEC)|set(SEC.values())|{'SPY'})}
cal=sorted(raw['SPY']); ix={d:i for i,d in enumerate(cal)}
px={t:np.array([p.get(d,(np.nan,)*3) for d in cal]) for t,p in raw.items()}
def filings(t):
 path=OLD if t in A else NEW
 f=json.loads((path/f'sec_{t}.json').read_bytes())['filings']
 def records(d):return (dict(zip(d,r)) for r in zip(*(d[k] for k in d)))
 rs=list(records(f['recent']))
 for a in f['files']:
  if a['filingTo']>='2019-01-01' and a['filingFrom']<='2025-12-31':
   rs+=list(records(json.loads((path/a['name']).read_bytes())))
 return {r['accessionNumber']:r for r in rs}.values()
def filings_events(t):
 events=[]; skipped=collections.Counter()
 for r in filings(t):
  if r['form'] not in ('8-K','8-K/A') or '2.02' not in [x.strip() for x in r['items'].split(',')]:continue
  if not r['acceptanceDateTime']:skipped['missing_time']+=1;continue
  stamp=dt.datetime.fromisoformat(r['acceptanceDateTime'].replace('Z','+00:00')).astimezone(ZoneInfo('America/New_York'))
  d=stamp.date().isoformat()
  if not '2018-12-01'<=d<='2026-01-31':continue
  i=bisect.bisect_left(cal,d)
  pre=stamp.time()<dt.time(9,30)
  post=dt.time(16)<=stamp.time()<dt.time(17,30)
  j=i if d in ix and stamp.time()<dt.time(16) else bisect.bisect_right(cal,d)
  events.append(dict(ticker=t,date=d,d0=cal[j],i=j,accn=r['accessionNumber'],eligible=(d in ix and (pre or post) and r['form']=='8-K' and r['filingDate']==d),form=r['form'],filingDate=r['filingDate']))
 return events,skipped
allf={t:filings_events(t)[0] for t in SEC}
# Exclude filing calendar date and all known 2.02 reaction days + following 5
# sessions, including amendments and non-primary events. Broad "non-2.02"
# comparator, not truly no-news. Past/current exclusion only for outcomes.
blocked={}
for t,ev in allf.items():
 blocked[t]=set()
 for e in ev:
  blocked[t].update(range(e['i'],e['i']+6))
  if e['date'] in ix:blocked[t].add(ix[e['date']])
# Input features are known by signal close (prior 20 excludes reaction day).
# Return endpoints must exist; membership is not conditioned on forward outcomes
# when matching (missing outcome checked after).
close={t:a[:,1] for t,a in px.items()}
day={t:np.r_[np.nan, a[1:]/a[:-1]-1] for t,a in close.items()}
features={}
for t,s in SEC.items():
 rel=day[t]-day['SPY']; fs=np.full((len(cal),5),np.nan)
 for i in range(21,len(cal)):
  v=np.std(rel[i-20:i],ddof=1); prior=close[t][i-1]/close[t][i-21]-close['SPY'][i-1]/close['SPY'][i-21]
  vol=px[t][i,2]/np.median(px[t][i-20:i,2])
  if v>0 and vol>0:fs[i]=[rel[i],day['SPY'][i],math.log(v),prior,math.log(vol)]
 features[t]=fs
def returns(t,i,n=5):
 # next trading session open -> nth session close
 if i+n>=len(cal):return (np.nan,)*4
 a,b,c=[px[x][i+n,1]/px[x][i+1,0]-1 for x in [t,'SPY',SEC[t]]]
 return a,(1+a)*.999/1.001-1,a-b,a-c
old=json.loads((OLD/'results.json').read_text())['panel']
# Ensure exact original event alignment and return replication.
rep=0
for e in old:
 t,i=e['ticker'],ix[e['d0']]
 for x,y in zip(returns(t,i),[e['delayed5'],e['delayed5_net'],e['delayed5_m'],e['delayed5_s']]):
  assert abs(x-y)<1e-10;rep+=1
 assert abs(features[t][i,0]-e['reaction_m'])<1e-10;rep+=1
print('YIR008 reproduction',len(old),rep)
evA=[(e['ticker'],ix[e['d0']]) for e in old]
evB=[]; exclusions=collections.Counter()
for t in B:
 ef=[e for e in allf[t] if '2019'<=e['d0']<'2026']
 counts=collections.Counter(e['i'] for e in ef)
 for e in ef:
  if counts[e['i']]!=1:exclusions['nonunique reaction session']+=1;continue
  if not e['eligible']:exclusions['timing/form/date']+=1;continue
  if not np.isfinite(features[t][e['i']]).all():exclusions['feature missing']+=1;continue
  evB.append((t,e['i']))
print('B candidates',sum(1 for t in B for e in allf[t] if '2019'<=e['d0']<'2026'),'included',len(evB),'excluded',dict(exclusions),'ticker',dict(collections.Counter(t for t,i in evB)))
# Harmonized sensitivity: replicate YIR-008 10-Q interval for new companies
# using submissions reportDate and filingDate (not a companyfacts NI filter).
evBq=[]; qcounts=collections.Counter()
for t in B:
 qs=[r for r in filings(t) if r['form']=='10-Q' and '2019'<=r['reportDate']<'2026']
 for q in qs:
  ca=[e for e in allf[t] if e['form']=='8-K' and q['reportDate']<e['date']<=q['filingDate']]
  if len(ca)!=1:qcounts['zero_or_multiple']+=1;continue
  e=ca[0]
  if (t,e['i']) in evB:evBq.append((t,e['i']))
  else:qcounts['not_eligible']+=1
evBq=list(sorted(set(evBq)))
print('B nonQ4 alignment',len(evBq),qcounts)
evAfull=[]
for t in A:
 ef=[e for e in allf[t] if '2019'<=e['d0']<'2026']
 counts=collections.Counter(e['i'] for e in ef)
 evAfull.extend((t,e['i']) for e in ef if counts[e['i']]==1 and e['eligible'] and np.isfinite(features[t][e['i']]).all())
print('A full comparable eligibility',len(evAfull))
print('raw series' ,len(raw),'range',cal[0],cal[-1],len(cal),'stock nonfinite',[(t,int(np.sum(~np.isfinite(px[t][:,1])))) for t in SEC])
def mean(a):return np.mean(a,axis=0) if len(a) else np.full(4,np.nan)
def fmt(a):return ' '.join(f'{100*x:.3f}' for x in a)
def stats(rs):
 r=np.array([returns(t,i) for t,i in rs]); ok=np.isfinite(r).all(axis=1); r=r[ok]
 if not len(r):return 'none'
 net=r[:,1]; pf=net[net>0].sum()/-net[net<0].sum()
 return f'N={len(r)}/{len(rs)} gross/net/market/sector {fmt(mean(r))} netwin={sum(net>0)} PF={pf:.3f} worst={min(net)*100:.3f}'
def matched(rs,caliper=.01,volmatch=False,future=False,k=3,sign=1):
 pairs=[]; no=collections.Counter()
 for t,i in rs:
  f=features[t][i]
  if not np.isfinite(f).all():no['feature missing']+=1;continue
  if not (f[0]>0 if sign==1 else f[0]<=0):continue
  # Same ticker and year; matching may select dates after event, so diagnostic,
  # not a prospective trading rule. No outcome used to rank.
  candidates=[]; scales=np.array([.01,.01,math.log(2),.05,math.log(2)])
  for j,d in enumerate(cal):
   if d[:4]!=cal[i][:4] or j in blocked[t]:continue
   if future and any(0<e['i']-j<=5 for e in allf[t]):continue
   g=features[t][j]
   if not np.isfinite(g).all() or not (g[0]>0 if sign==1 else g[0]<=0):continue
   if abs(g[0]-f[0])>caliper or abs(g[2]-f[2])>math.log(2):continue
   if volmatch and abs(g[4]-f[4])>math.log(2):continue
   distance=np.sum(((g[:5 if volmatch else 4]-f[:5 if volmatch else 4])/scales[:5 if volmatch else 4])**2)
   candidates.append((float(distance),j))
  if len(candidates)<k:no['insufficient controls']+=1;continue
  js=[j for _,j in sorted(candidates)[:k]]
  y=np.array(returns(t,i)); ys=np.array([returns(t,j) for j in js])
  if not np.isfinite(y).all() or not np.isfinite(ys).all():no['outcome missing']+=1;continue
  pairs.append((t,i,js,y,ys.mean(axis=0),f,np.mean(features[t][js],axis=0)))
 return pairs,no
def report(pairs,no):
 if not pairs:print('no pairs',no);return
 E=np.array([p[3] for p in pairs]); C=np.array([p[4] for p in pairs]); D=E-C
 print('pairs',len(pairs),'exclusion',dict(no),'distinct controls',len(set((p[0],j) for p in pairs for j in p[2])))
 print('event',fmt(E.mean(axis=0)),'control',fmt(C.mean(axis=0)),'delta',fmt(D.mean(axis=0)),'median delta',fmt(np.median(D,axis=0)))
 F=np.array([p[5] for p in pairs]); G=np.array([p[6] for p in pairs])
 print('balance means reaction,SPY,logvol,prior,logvolume',np.round(F.mean(0),5),np.round(G.mean(0),5),'abs reaction pair gap pp',round(np.abs(F[:,0]-G[:,0]).mean()*100,3))
 print('ticker sector delta',[(t,len(dd),round(100*np.mean(dd),3)) for t in sorted(set(p[0] for p in pairs)) if (dd:=[p[3][3]-p[4][3] for p in pairs if p[0]==t])])
 print('period sector delta',[(a,b,len(dd),round(100*np.mean(dd),3)) for a,b in [('2019','2023'),('2023','2026')] if (dd:=[p[3][3]-p[4][3] for p in pairs if a<=cal[p[1]]<b])])
 return
results={}
for name,es in [('A',evA),('B',evB),('B_q',evBq),('A_full',evAfull)]:
 print('\nGROUP',name,'all',stats(es))
 pos=[(t,i) for t,i in es if features[t][i,0]>0]; neg=[(t,i) for t,i in es if features[t][i,0]<=0]
 print('positive',stats(pos),'negative',stats(neg))
 # Broad price-only positive ordinary days, not matched; weighting is by day.
 ordinary=[(t,i) for t in sorted(set(t for t,i in es)) for i,d in enumerate(cal) if '2019'<=d<'2026' and i not in blocked[t] and np.isfinite(features[t][i]).all() and features[t][i,0]>0]
 print('ordinary positive',stats(ordinary))
 for label,kwargs in [('primary',{}),('tight',{'caliper':.005}),('volume',{'volmatch':True}),('future_clear',{'future':True}),('one',{'k':1}),('negative',{'sign':-1})]:
  if name in ('B_q','A_full') and label!='primary':continue
  pairs,no=matched(es,**kwargs);print(label);report(pairs,no)
  results[name+'_'+label]={'pairs':[{'t':t,'d0':cal[i],'controls':[cal[j] for j in js],'event':y.tolist(),'control':c.tolist(),'event_features':f.tolist(),'control_features':g.tolist()} for t,i,js,y,c,f,g in pairs],'exclusions':dict(no)}
(NEW/'results.json').write_text(json.dumps(results,indent=2))
