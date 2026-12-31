"""Portfolio opportunity-cost diagnostic for already-rejected YIR-009 signal.
No parameter search; fixed 10% initial sleeve, maximum two lots, five sessions.
"""
import sys,json,datetime as dt,bisect,collections,csv
from zoneinfo import ZoneInfo
try: import YIR011_portfolio as p
except ModuleNotFoundError: import portfolio as p
P=p.P; P8=p.P8; P9=p.P9
A={'AAPL':'XLK','MSFT':'XLK','NVDA':'SMH','JPM':'XLF','XOM':'XLE','WMT':'XLP','JNJ':'XLV'}
B={'PG':'XLP','KO':'XLP','UNH':'XLV','HD':'XLY','CAT':'XLI','AMZN':'XLY','GOOGL':'XLC'}
GROUP={**A,**B}
def read_local(t,dirs):
 f=next(x/f'price_{t}.json' for x in dirs if (x/f'price_{t}.json').exists())
 d=json.loads(f.read_bytes())['chart']['result'][0];tz=ZoneInfo(d['meta']['exchangeTimezoneName']);q=d['indicators']['quote'][0];a=d['indicators']['adjclose'][0]['adjclose']
 return {dt.datetime.fromtimestamp(ts,tz).date().isoformat():(ac,o*ac/c) for ts,o,c,ac in zip(d['timestamp'],q['open'],q['close'],a) if all(x is not None and x>0 for x in (o,c,ac))}
raw={t:read_local(t,(P9,P8,p.P10,P)) for t in set(GROUP)|set(GROUP.values())|{'SPY','BIL'}}
cal=sorted(raw['SPY']);ix={d:i for i,d in enumerate(cal)}
def new_events(t):
 f=json.loads((P9/f'sec_{t}.json').read_bytes())['filings']
 def records(d):return (dict(zip(d,r)) for r in zip(*(d[k] for k in d)))
 r=list(records(f['recent']))
 for a in f['files']:
  if a['filingTo']>='2019-01-01' and a['filingFrom']<='2025-12-31':r+=list(records(json.loads((P9/a['name']).read_bytes())))
 ans=[]
 for x in {z['accessionNumber']:z for z in r}.values():
  if x['form'] not in ('8-K','8-K/A') or '2.02' not in [z.strip() for z in x['items'].split(',')] or not x['acceptanceDateTime']:continue
  stamp=dt.datetime.fromisoformat(x['acceptanceDateTime'].replace('Z','+00:00')).astimezone(ZoneInfo('America/New_York'));d=stamp.date().isoformat()
  if not '2018-12-01'<=d<='2026-01-31':continue
  i=ix[d] if d in ix and stamp.time()<dt.time(16) else bisect.bisect_right(cal,d)
  if not '2019'<=cal[i]<'2026':continue
  ok=(d in ix and (stamp.time()<dt.time(9,30) or dt.time(16)<=stamp.time()<dt.time(17,30)) and x['form']=='8-K' and x['filingDate']==d)
  ans.append((i,ok))
 counts=collections.Counter(i for i,ok in ans)
 return [i for i,ok in ans if ok and counts[i]==1]
def relative(t,i):
 d,prev=cal[i],cal[i-1]
 return raw[t][d][0]/raw[t][prev][0]-raw['SPY'][d][0]/raw['SPY'][prev][0]
old=json.loads((P8/'results.json').read_text())['panel']
a=[(ix[e['d0']],e['ticker']) for e in old if e['reaction_m']>0]
be=[(i,t) for t in B for i in new_events(t)];b=[(i,t) for i,t in be if relative(t,i)>0]
assert (len(a),len(be),len(b))==(71,195,106),(len(a),len(be),len(b))
# Use 2018 final close as starting value. No positions before it.
begin=max(i for i,d in enumerate(cal) if d.startswith('2018-12'))
end=max(i for i,d in enumerate(cal) if d.startswith('2025-12'))
def schedule(ev):
 # Admission determined by the signal and capacity alone, same schedule for all instruments.
 active=[];orders=[];skip=collections.Counter()
 for i,t in sorted(ev,key=lambda x:(x[0],x[1])):
  j,k=i+1,i+5
  if j<=begin or k>end:skip['period boundary']+=1;continue
  active=[x for x in active if x[0]>=j] # exits are AFTER today's open
  if any(t==x[1] for x in active):skip['same ticker occupied']+=1;continue
  if len(active)>=2:skip['two lots occupied']+=1;continue
  active.append((k,t));orders.append((j,k,t))
 return orders,skip
def simulate(orders,kind,bps):
 c=bps/10000; d0=cal[begin]; u=(1/(1+c))/raw['BIL'][d0][0];lots=[];V=[u*raw['BIL'][d0][0]];e=[];no=0;fill=[]
 starts=collections.defaultdict(list)
 for j,k,t in orders:starts[j].append((k,t))
 for j in range(begin+1,end+1):
  day=cal[j]
  # Open valuation, then transfer BIL->chosen equity; both legs pay fee.
  for k,t in starts[j]:
   instrument=t if kind=='stock' else 'SPY' if kind=='market' else GROUP[t]
   cash=u*raw['BIL'][day][1]; wealth=cash+sum(l[2]*raw[l[0]][day][1] for l in lots)
   spend=min(cash,.5*wealth)
   assert spend>0
   u-=spend/raw['BIL'][day][1];assert u>=-1e-9
   units=spend*(1-c)/(1+c)/raw[instrument][day][1]
   lots.append((instrument,k,units));fill.append((day,t,spend/wealth))
  assert len(lots)<=2
  # After-open exposure measured using close pre-exit valuation; exits at fifth close.
  equity=sum(l[2]*raw[l[0]][day][0] for l in lots);cash=u*raw['BIL'][day][0];e.append(equity/(equity+cash))
  rem=[]
  for instrument,k,units in lots:
   if k==j:
    proceeds=units*raw[instrument][day][0]*(1-c)/(1+c);u+=proceeds/raw['BIL'][day][0];no+=1
   else:rem.append((instrument,k,units))
  lots=rem
  V.append(u*raw['BIL'][day][0]+sum(l[2]*raw[l[0]][day][0] for l in lots))
 assert not lots and no==len(orders)
 return V,e,fill
def main():
 rows=[];d=cal[begin:end+1]; paths={}
 for name,ev in [('A',a),('B',b),('AB',a+b)]:
  orders,skip=schedule(ev);print(name,'signals',len(ev),'admitted',len(orders),dict(skip))
  for bps in (0,10,25):
   c=bps/10000
   core=[raw['SPY'][x][0]/raw['SPY'][d[0]][0]/(1+c) for x in d]
   cash=[raw['BIL'][x][0]/raw['BIL'][d[0]][0]/(1+c) for x in d]
   for kind in ('stock','market','sector','cash'):
    if kind=='cash':v=cash;e=[0]*(len(d)-1);fill=[]
    else:v,e,fill=simulate(orders,kind,bps)
    combined=[.9*x+.1*y for x,y in zip(core,v)]
    rec=dict(group=name,kind=kind,bps=bps,signals=len(ev),admitted=0 if kind=='cash' else len(orders),mean_exposure=sum(e)/len(e),**p.metrics(v,d))
    rec.update({f'combined_{k}':x for k,x in p.metrics(combined,d).items()});rows.append(rec)
    if bps==10:paths[f'{name}_{kind}']={'dates':d,'v':v,'combined':combined};print(kind,*[round(rec[k]*100,3) for k in ('mean_exposure','cagr','mdd','combined_cagr','combined_mdd')])
 with (P/'tactical_aggregate.csv').open('w',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
 (P/'tactical_paths_local.json').write_text(json.dumps(paths))
if __name__=='__main__':main()
