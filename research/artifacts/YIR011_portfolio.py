"""YIR-011 fixed cross-sectional ranking, capital allocation and concentration.
Raw local adjusted close data; no raw publication, no live trading.
"""
import sys,pathlib,json,datetime as dt,math,csv,collections
from zoneinfo import ZoneInfo
import numpy as np
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir011_local')
P8=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else pathlib.Path('yir008_local')
P9=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else pathlib.Path('yir009_local')
P10=pathlib.Path(sys.argv[4]) if len(sys.argv)>4 else pathlib.Path('yir010_local')
SECT=('XLB','XLE','XLF','XLI','XLK','XLP','XLU','XLV','XLY')
STOCK=tuple(sorted(('AAPL','MSFT','NVDA','JPM','XOM','WMT','JNJ','PG','KO','UNH','HD','CAT','AMZN','GOOGL')))
GROUP={'AAPL':'tech','MSFT':'tech','NVDA':'tech','JPM':'financial','XOM':'energy','WMT':'staples','JNJ':'health','PG':'staples','KO':'staples','UNH':'health','HD':'discretionary','CAT':'industrial','AMZN':'discretionary','GOOGL':'communication'}
UNIV={'sector':SECT,'stock':STOCK}
SAMPLES={'sector':[('2008-01','2025-12'),('2008-01','2015-12'),('2016-01','2025-12'),('2019-02','2025-12'),('2019-02','2022-12'),('2023-01','2025-12'),('2022-01','2022-12')],'stock':[('2019-02','2025-12'),('2019-02','2022-12'),('2023-01','2025-12'),('2022-01','2022-12')]}
def read(t):
 p=next(p/f'price_{t}.json' for p in (P,P10,P9,P8) if (p/f'price_{t}.json').exists())
 d=json.loads(p.read_bytes())['chart']['result'][0];tz=ZoneInfo(d['meta']['exchangeTimezoneName'])
 q=d['indicators']['quote'][0];a=d['indicators']['adjclose'][0]['adjclose']
 return {dt.datetime.fromtimestamp(ts,tz).date().isoformat():(ac,o*ac/c) for ts,o,c,ac in zip(d['timestamp'],q['open'],q['close'],a) if all(x is not None and x>0 for x in (o,c,ac))}
RAW={t:read(t) for t in (*SECT,*STOCK,'SPY','BIL')}
def panel(universe):
 t=UNIV[universe]; symbols=t+('SPY','BIL')
 # Preserve pre-2007 sector history for ranking, work on universe calendar.
 dates=sorted(set.intersection(*(set(RAW[x]) for x in t)))
 p=np.array([[RAW[x][d][0] for x in t]+[RAW[x].get(d,(np.nan,))[0] for x in ('SPY','BIL')] for d in dates])
 return symbols,dates,p
def rank(p,j,kind,tickers):
 n=len(tickers)
 if kind=='long':r=p[j-21,:n]/p[j-252,:n]-1
 else:r=p[j,:n]/p[j-63,:n]-1
 return sorted(range(n),key=lambda k:(-r[k],tickers[k]))
def target(p,i,mode,tickers,exp):
 n=len(tickers);w=np.zeros(n+2); w[-1]=1-exp
 if mode=='SPY':w[-2]=exp
 elif mode=='EW':w[:n]=exp/n
 else:
  j=i-1; assert j>=252
  l=rank(p,j,'long',tickers);m=rank(p,j,'mid',tickers)
  if mode=='L1':w[l[0]]=exp
  elif mode=='L3':w[l[:3]]=exp/3
  elif mode=='M3':w[m[:3]]=exp/3
  elif mode=='BLEND':
   w[l[:3]]+=exp/6;w[m[:3]]+=exp/6
  elif mode=='L3_GROUP':
   picked=[];seen=set()
   for k in l:
    g=GROUP[tickers[k]]
    if g not in seen:picked.append(k);seen.add(g)
    if len(picked)==3:break
   assert len(picked)==3;w[picked]=exp/3
  else:raise ValueError(mode)
 return w
def settle(v,w,c):
 V=float(sum(v));u=V
 for _ in range(30):
  z=V-c*float(np.sum(np.abs(w*u-v)))
  if abs(z-u)<1e-13*max(1,V):u=z;break
  u=z
 assert abs(u+c*np.sum(np.abs(w*u-v))-V)<1e-10*max(1,V) and u>0
 return w*u,float(np.sum(np.abs(w*u-v))/V)
def metrics(V,d):
 years=(dt.date.fromisoformat(d[-1])-dt.date.fromisoformat(d[0])).days/365.2425;v=np.array(V);dd=v/np.maximum.accumulate(np.r_[1.,v])[1:]-1
 run=dur=0
 for x in dd: run=run+1 if x< -1e-12 else 0;dur=max(run,dur)
 r=v[1:]/v[:-1]-1;obs=len(r)/years
 return dict(cagr=float(v[-1]**(1/years)-1),mdd=float(min(dd)),multiple=float(v[-1]),vol=float(np.std(r,ddof=1)*math.sqrt(obs)),underwater=dur)
def simulate(universe,start,end,mode,exp,bps,return_path=False):
 symbols,d,p=panel(universe);n=len(symbols)-2
 ix=[i for i,date in enumerate(d) if start<=date[:7]<=end];i0=ix[0];i1=ix[-1]
 assert i0>=253 and np.isfinite(p[i0:i1+1]).all()
 # First available close, rankings using strictly previous session.
 v,to=settle(np.r_[np.zeros(n+1),1.],target(p,i0,mode,symbols[:n],exp),bps/10000)
 V=[float(sum(v))];turn=0;count=0; exposures=[];hhi=[];largest=[];groupmax=[];overlaps=[];weights=[]
 for i in range(i0+1,i1+1):
  prev=v/sum(v);exposures.append(float(sum(prev[:-1])))
  if mode!='SPY':
   q=prev[:n]/sum(prev[:n]);hhi.append(float(np.sum(q*q)));largest.append(float(max(prev[:n])))
   if universe=='stock':groupmax.append(max(sum(prev[k] for k in range(n) if GROUP[symbols[k]]==g) for g in set(GROUP.values())))
  v=v*(p[i]/p[i-1])
  if d[i][:7]!=d[i-1][:7]:
   w=target(p,i,mode,symbols[:n],exp)
   l=rank(p,i-1,'long',symbols[:n])[:3];m=rank(p,i-1,'mid',symbols[:n])[:3]
   if mode=='BLEND':overlaps.append(len(set(l)&set(m)))
   weights.append([d[i],w.tolist()])
   v,to=settle(v,w,bps/10000)
   if to>1e-10:count+=1;turn+=to
  V.append(float(sum(v)))
 dates=d[i0:i1+1];r=metrics(V,dates);years=(dt.date.fromisoformat(dates[-1])-dt.date.fromisoformat(dates[0])).days/365.2425
 r.update(first=dates[0],last=dates[-1],observations=len(dates),equity_mean=float(np.mean(exposures)),effective_n=float(1/np.mean(hhi)) if hhi else None,mean_max_position=float(np.mean(largest)) if largest else None,mean_largest_group=float(np.mean(groupmax)) if groupmax else None,mean_overlap=float(np.mean(overlaps)) if overlaps else None,annual_turnover=turn/years,rebalances=count)
 return (r,dates,V,weights) if return_path else r
def main():
 rows=[];paths={}
 for u,periods in SAMPLES.items():
  symbols,d,p=panel(u)
  modes=['SPY','EW','L1','L3','M3','BLEND']+(['L3_GROUP'] if u=='stock' else [])
  for start,end in periods:
   for mode in modes:
    for exp in (1.,.6):
     for bps in (0,10,25):
      r,date,v,w=simulate(u,start,end,mode,exp,bps,True)
      rows.append(dict(universe=u,start=start,end=end,mode=mode,equity=exp,bps=bps,**r))
      if bps==10 and (u,start,end) in [('sector','2008-01','2025-12'),('sector','2019-02','2025-12'),('stock','2019-02','2025-12')]:paths[f'{u}_{start}_{end}_{mode}_{exp}']={'date':date,'wealth':v,'monthly_targets':w}
   print('period',u,start,end,rows[-1]['first'],rows[-1]['last'],rows[-1]['observations'],flush=True)
 with (P/'aggregate.csv').open('w',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
 (P/'paths_local.json').write_text(json.dumps(paths))
 for u,start,end in [('sector','2008-01','2025-12'),('sector','2019-02','2025-12'),('stock','2019-02','2025-12'),('sector','2008-01','2015-12'),('sector','2016-01','2025-12'),('stock','2019-02','2022-12'),('stock','2023-01','2025-12')]:
  print('\n',u,start,end)
  for x in rows:
   if (x['universe'],x['start'],x['end'],x['bps'])==(u,start,end,10) and (x['equity']==1 or (u,start,end) in [('sector','2008-01','2025-12'),('stock','2019-02','2025-12')]):
    print(x['mode'],x['equity'],*[round(x[k]*100,3) if x[k] is not None else None for k in ['cagr','mdd','vol','annual_turnover','mean_max_position','mean_largest_group']],round(x['effective_n'],2) if x['effective_n'] else None,x['mean_overlap'],flush=True)
 print('rows',len(rows))
if __name__=='__main__':main()
