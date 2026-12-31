"""Independent scalar cross-check of event alignment output and derived returns."""
import json, pathlib, sys, datetime as dt, statistics as st
from zoneinfo import ZoneInfo
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir008_local')
r=json.loads((P/'results.json').read_text()); panel=r['panel']
sector={'AAPL':'XLK','MSFT':'XLK','NVDA':'SMH','JPM':'XLF','XOM':'XLE','WMT':'XLP','JNJ':'XLV'}
series={}
for t in (*sector,*set(sector.values()),'SPY'):
 d=json.load((P/f'price_{t}.json').open())['chart']['result'][0]
 ts=[str(dt.datetime.fromtimestamp(x,ZoneInfo('America/New_York')).date()) for x in d['timestamp']]
 raw=d['indicators']['quote'][0]
 series[t]={date:(o,c,a) for date,o,c,a in zip(ts,raw['open'],raw['close'],d['indicators']['adjclose'][0]['adjclose'])}
cal=list(series['SPY'])
checked=0
for e in panel:
 d=e['date']; today=cal.index(d)
 assert e['moment'] in ('pre','post')
 b=today-(e['moment']=='pre'); z=b+1
 assert (e['base'],e['d0'],e['early'],e['delayed'])==(cal[b],cal[z],cal[today+1],cal[z+1])
 def get(t,i,j,close=False):
  o,c,a=series[t][cal[i]]; _,end_c,end_a=series[t][cal[j]]
  return end_c/(c if close else o)*(end_a/end_c)/(a/c)-1
 for key,i,j,close in [('reaction',b,z,True)]+[(f'{label}{n}',start,start+n-1,False) for label,start in [('early',today+1),('delayed',z+1)] for n in (1,5,20)]:
  a=get(e['ticker'],i,j,close); m=get('SPY',i,j,close); s=get(sector[e['ticker']],i,j,close)
  for k,v in [(key,a),(key+'_m',a-m),(key+'_s',a-s)]:
   assert abs(e[k]-v)<1e-10; checked+=1
  if not close:
   assert abs(e[key+'_net']-((1+a)*.999/1.001-1))<1e-10;checked+=1
print('independent scalar assertions:',checked,'events',len(panel))
pos=[x for x in panel if x['reaction_m']>0]; neg=[x for x in panel if x['reaction_m']<=0]
for name,rs in [('all',panel),('positive',pos),('nonpositive',neg),('positive except AAPL 2020-07-30',[x for x in pos if (x['ticker'],x['date'])!=('AAPL','2020-07-30')])]:
 print(name,len(rs))
 for key in ['delayed5','delayed20']:
  v=[x[key] for x in rs]; n=[x[key+'_net'] for x in rs]
  print(key,'mean',round(st.mean(v)*100,3),'net',round(st.mean(n)*100,3),'win',sum(x>0 for x in n),'PF',round(sum(x for x in n if x>0)/-sum(x for x in n if x<0),3),'worst',round(min(n)*100,3),'market',round(st.mean(x[key+'_m'] for x in rs)*100,3),'sector',round(st.mean(x[key+'_s'] for x in rs)*100,3))
print('cost sensitivity: positive delayed5')
for bps in [0,10,25,50]:
 k=bps/10000
 print(bps,round(st.mean((1+x['delayed5'])*(1-k)/(1+k)-1 for x in pos)*100,3))
