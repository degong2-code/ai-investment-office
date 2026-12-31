"""Independent scalar check of match constraints, timing and return outcomes.
Uses same local source files, not an independent price provider."""
import pathlib,sys,json,datetime as dt,math,statistics as st
from zoneinfo import ZoneInfo
OLD=pathlib.Path(sys.argv[1]); NEW=pathlib.Path(sys.argv[2])
sector={'AAPL':'XLK','MSFT':'XLK','NVDA':'SMH','JPM':'XLF','XOM':'XLE','WMT':'XLP','JNJ':'XLV','PG':'XLP','KO':'XLP','UNH':'XLV','HD':'XLY','CAT':'XLI','AMZN':'XLY','GOOGL':'XLC'}
raw={}
for t in set(sector)|set(sector.values())|{'SPY'}:
 f=NEW/f'price_{t}.json'
 if not f.exists():f=OLD/f.name
 d=json.loads(f.read_text())['chart']['result'][0]
 q=d['indicators']['quote'][0]
 dates=[dt.datetime.fromtimestamp(x,ZoneInfo(d['meta']['exchangeTimezoneName'])).date().isoformat() for x in d['timestamp']]
 raw[t]={d:(o,c,a,v) for d,o,c,a,v in zip(dates,q['open'],q['close'],d['indicators']['adjclose'][0]['adjclose'],q['volume'])}
days=sorted(raw['SPY']); ix={d:i for i,d in enumerate(days)}
def r(t,i):
 o,c,a,v=raw[t][days[i+1]]; O,C,A,V=raw[t][days[i+5]]
 return C/o*(A/C)/(a/c)-1
def outcome(t,i):
 a,b,s=r(t,i),r('SPY',i),r(sector[t],i)
 return a,(1+a)*.999/1.001-1,a-b,a-s
def rr(t,i):
 return raw[t][days[i]][2]/raw[t][days[i-1]][2]-1
def features(t,i):
 rel=rr(t,i)-rr('SPY',i)
 v=st.stdev(rr(t,j)-rr('SPY',j) for j in range(i-20,i))
 p=raw[t][days[i-1]][2]/raw[t][days[i-21]][2]-raw['SPY'][days[i-1]][2]/raw['SPY'][days[i-21]][2]
 vol=raw[t][days[i]][3]/st.median(raw[t][days[j]][3] for j in range(i-20,i))
 return rel,rr('SPY',i),math.log(v),p,math.log(vol)
n=0; pairs=0
for name,group in json.loads((NEW/'results.json').read_text()).items():
 mode=next(x for x in ['future_clear','primary','tight','volume','negative','one'] if name.endswith('_'+x))
 seen=set()
 for p in group['pairs']:
  t,d=p['t'],p['d0']; i=ix[d]; assert (t,d) not in seen;seen.add((t,d))
  js=[ix[x] for x in p['controls']]
  assert len(set(js))==len(js)==(1 if mode=='one' else 3)
  assert all(days[j][:4]==d[:4] and j!=i for j in js)
  f=features(t,i); fs=[features(t,j) for j in js]; a=outcome(t,i); aa=[outcome(t,j) for j in js]
  assert all((g[0]<=0 if mode=='negative' else g[0]>0) for g in [f,*fs])
  for g in fs:
   assert abs(g[0]-f[0])<=(.005 if mode=='tight' else .01)+1e-10
   assert abs(g[2]-f[2])<=math.log(2)+1e-10
   if mode=='volume':assert abs(g[4]-f[4])<=math.log(2)+1e-10
  for k,x,y in [('event',a,p['event']),('control',list(map(st.mean,zip(*aa))),p['control']),('event_features',f,p['event_features']),('control_features',list(map(st.mean,zip(*fs))),p['control_features'])]:
   for u,v in zip(x,y):assert abs(u-v)<1e-10,(k,u,v);n+=1
  pairs+=1
print('matched rows across all variants',pairs,'independent scalar numeric assertions',n,'pass')
# Descriptive leave-one-company-out robustness (no IID test).
r=json.loads((NEW/'results.json').read_text())
for key in ['A_primary','B_primary','B_q_primary','A_full_primary']:
 ps=r[key]['pairs']; deltas=[st.mean(p['event'][3]-p['control'][3] for p in ps if p['t']!=t)*100 for t in set(p['t'] for p in ps)]
 print(key,'sector delta excluding one ticker:',min(deltas),max(deltas))
