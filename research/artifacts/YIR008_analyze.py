"""YIR-008: local-only research; source JSON not redistributed."""
import csv,json,statistics as st,datetime as dt,pathlib,sys,bisect,collections,re
from zoneinfo import ZoneInfo
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir008_local')
INPUT=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else pathlib.Path('research/artifacts/YIR007_SEC_EVENTS.csv')
US={'AAPL':'XLK','MSFT':'XLK','NVDA':'SMH','JPM':'XLF','XOM':'XLE','WMT':'XLP','JNJ':'XLV'}
def rows(d):
 return [dict(zip(d,vals)) for vals in zip(*(d[k] for k in d))]
def filings(t):
 d=json.loads((P/f'sec_{t}.json').read_bytes())['filings']
 rec=rows(d['recent'])
 for f in d['files']:
  if f['filingTo']>='2019-01-01' and f['filingFrom']<='2025-12-31':
   rec+=rows(json.loads((P/f['name']).read_bytes()))
 return {r['accessionNumber']:r for r in rec}.values()
def local(r):return dt.datetime.fromisoformat(r['acceptanceDateTime'].replace('Z','+00:00')).astimezone(ZoneInfo('America/New_York'))
def prices(t):
 d=json.loads((P/f'price_{t}.json').read_bytes())['chart']['result'][0]
 q=d['indicators']['quote'][0]; a=d['indicators']['adjclose'][0]['adjclose']; tz=ZoneInfo(d['meta']['exchangeTimezoneName'])
 return {dt.datetime.fromtimestamp(ts,tz).date().isoformat():(o*ac/c,ac,c) if all(x is not None and x>0 for x in (o,c,ac)) else None for ts,o,c,ac in zip(d['timestamp'],q['open'],q['close'],a)}
PX={t:prices(t) for t in list(US)+list(set(US.values()))+['SPY','005930.KS','005380.KS','069500.KS','^KS11']}
CAL={x:sorted(PX[x]) for x in ['SPY','^KS11']}
def ret(t,start,end,field=0):
 a,b=PX[t].get(start),PX[t].get(end)
 return b[1]/a[field]-1 if a and b else None
def measure(t,b,s,date,moment):
 cal=CAL[b]; i=bisect.bisect_left(cal,date); j=bisect.bisect_right(cal,date)
 if i==0 or j+21>=len(cal):raise ValueError('calendar boundary')
 if moment=='post' and i<j:base,d0=cal[i],cal[j]
 elif moment=='pre' and i<j:base,d0=cal[i-1],cal[i]
 else:base,d0=cal[i-1],cal[j]
 k=bisect.bisect_right(cal,d0)
 out={'base':base,'d0':d0,'early':cal[j],'delayed':cal[k]}
 for label,x,y,f in [('reaction',base,d0,1)]+[(f'{label}{n}',cal[idx],cal[idx+n-1],0) for label,idx in [('early',j),('delayed',k)] for n in [1,5,20]]:
  a=ret(t,x,y,f); m=ret(b,x,y,f); sec=ret(s,x,y,f)
  out[label]=a;out[label+'_m']=a-m if a is not None and m is not None else None;out[label+'_s']=a-sec if a is not None and sec is not None else None
  if label!='reaction':out[label+'_net']=(1+a)*.999/1.001-1 if a is not None else None
 return out
FS={t:list(filings(t)) for t in US}
def moment(ts):
 if ts.time()<dt.time(9,30):return 'pre'
 if ts.time()>=dt.time(16):return 'post'
 return 'date-only/intraday'
def case(t,r,**extra):
 ts=local(r); return {'ticker':t,'date':ts.date().isoformat(),'ts':str(ts),'accn':r['accessionNumber'],'moment':moment(ts),**extra,**measure(t,'SPY',US[t],ts.date().isoformat(),moment(ts))}
panel=[]; misses=[]
for r in csv.DictReader(INPUT.open()):
 t=r['ticker']
 cand=[f for f in FS[t] if f['form']=='8-K' and '2.02' in [x.strip() for x in f['items'].split(',')] and f['acceptanceDateTime'] and r['end']<local(f).date().isoformat()<=r['actual_filed']]
 if len(cand)!=1:misses.append((t,r['end'],len(cand)));continue
 panel.append(case(t,cand[0],period_end=r['end']))
print('panel',len(panel),'misses',misses,'moment',collections.Counter(r['moment'] for r in panel),'ticker',collections.Counter(r['ticker'] for r in panel))
def summary(rs):
 print('N',len(rs))
 for x in ['reaction','early1','early5','early20','delayed1','delayed5','delayed20']:
  v=[r[x] for r in rs if r[x] is not None]; m=[r[x+'_m'] for r in rs if r[x+'_m'] is not None]; s=[r[x+'_s'] for r in rs if r[x+'_s'] is not None]; ne=[r[x+'_net'] for r in rs if r.get(x+'_net') is not None]
  print(x,len(v),*(round(100*z,3) for z in [st.mean(v),st.median(v),sum(x>0 for x in v)/len(v),st.mean(m),st.mean(s)]),round(100*st.mean(ne),3) if ne else '-')
print('ALL');summary(panel)
for name,rs in [('POS',[r for r in panel if r['reaction_m']>0]),('NEG',[r for r in panel if r['reaction_m']<=0]),('2019-22',[r for r in panel if r['date']<'2023']),('2023-25',[r for r in panel if r['date']>='2023'])]:
 print(name);summary(rs)
print('CASES')
# Korean Yahoo data contain a material missing/mismatched record. Compare all
# fixed Korean cases using Naver as a separate price series, never splice.
def naver(sym):
 xml=(P/f'naver_{sym}.xml').read_bytes()
 result={}
 for row in re.findall(rb'<item data="([^"]+)"',xml):
  day,o,h,l,c,v=row.decode('ascii').split('|')
  date=day[:4]+'-'+day[4:6]+'-'+day[6:]
  result[date]=(float(o),float(c),float(c)) if float(o)>0 and float(c)>0 else None
 return result

cases=[]
for date in ['2024-08-28','2024-11-20','2025-02-26','2025-04-15','2025-05-28']:
 c=[r for r in FS['NVDA'] if r['form']=='8-K' and local(r).date().isoformat()==date and ('2.02' in [x.strip() for x in r['items'].split(',')] or date=='2025-04-15' and '8.01' in [x.strip() for x in r['items'].split(',')])]
 print(date,[(r['items'],r['accessionNumber']) for r in c])
 if len(c)==1:cases.append(case('NVDA',c[0]))
kr_yahoo=dict(PX)
for t,date,label in [('005930.KS','2025-01-08','preliminary'),('005930.KS','2025-01-31','detailed'),('005380.KS','2025-01-23','original'),('005380.KS','2025-09-18','revision'),('005380.KS','2026-01-29','result')]:
 yahoo=measure(t,'^KS11','069500.KS',date,'date-only')
 for sym,n in [('005930.KS','005930'),('005380.KS','005380'),('^KS11','KOSPI'),('069500.KS','069500')]:PX[sym]=naver(n)
 CAL['^KS11']=sorted(PX['^KS11'])
 cases.append({'ticker':t,'date':date,'label':label,'source':'Naver price series','yahoo':yahoo,**measure(t,'^KS11','069500.KS',date,'date-only')})
 PX.update(kr_yahoo); CAL['^KS11']=sorted(PX['^KS11'])
for c in cases:
 print(c['ticker'],c['date'],c.get('ts','date-only'),c['base'],c['d0'],c['early'],c['delayed'],*[round(c[k]*100,2) if c[k] is not None else None for k in ('reaction','reaction_m','early5','early5_m','early20','early20_m','delayed5','delayed20','early5_s')])
(P/'results.json').write_text(json.dumps({'panel':panel,'misses':misses,'cases':cases},indent=2))
