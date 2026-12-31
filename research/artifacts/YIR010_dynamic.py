"""Monthly volatility-target research and equal-average-exposure diagnostics.
Fixed 60 observed returns; 10%/15% annualized equity vol targets; no leverage.
At each first monthly observed close execute target from prior close data.
"""
import pathlib,sys,csv,math,datetime as dt
import numpy as np
try:
 import YIR010_analyze as a
except ModuleNotFoundError:
 import analyze as a
P=a.P
def weights(m,dates,target):
 # Need only previous observations, including warm-up from original series.
 ts=a.ASSETS[m]
 common=sorted(d for d in a.raw[ts[0]] if all(a.raw[t].get(d) is not None for t in ts) and d<=dates[-1])
 ix={d:i for i,d in enumerate(common)}
 p=np.array([a.raw[ts[0]][d] for d in common])
 r=p[1:]/p[:-1]-1
 w=[]
 for d in dates:
  i=ix[d]
  assert i>=61
  # returns ending at preceding common close (index i-1)
  vol=float(np.std(r[i-61:i-1],ddof=1)*math.sqrt(252))
  assert vol>0
  x=min(1.,target/vol)
  w.append((x,1-x,0.,0.))
 return w
def dyn(d,p,ws,bps):
 c=bps/10000; v,_=a.settle([0.,0.,0.,1.],ws[0],c); V=[sum(v)]; e=[]; count=0; to=0.
 for i in range(1,len(d)):
  e.append(v[0]/sum(v));v=[x*y for x,y in zip(v,p[i]/p[i-1])]
  if d[i][:7]!=d[i-1][:7]:
   v,t=a.settle(v,ws[i],c)
   if t>1e-10:count+=1;to+=t
  V.append(sum(v))
 years=(dt.date.fromisoformat(d[-1])-dt.date.fromisoformat(d[0])).days/365.2425
 arr=np.array(V); dd=arr/np.maximum.accumulate(np.r_[1.,arr])[1:]-1; r=arr[1:]/arr[:-1]-1
 return dict(cagr=float(arr[-1]**(1/years)-1),mdd=float(min(dd)),multiple=float(arr[-1]),vol=float(np.std(r,ddof=1)*math.sqrt(len(r)/years)),avg_equity=float(np.mean(e)),rebalance_count=count,annual_turnover=to/years)
def fixed_match(d,p,bps,e):
 # Post-hoc constant target solving actual mean exposure, not deployable rule.
 lo=0.;hi=1.
 for _ in range(24):
  x=(lo+hi)/2
  r=a.simulate(d,p,(x,1-x,0.,0.),'monthly',bps)
  if r['avg_equity']<e:lo=x
  else:hi=x
 x=(lo+hi)/2;r=a.simulate(d,p,(x,1-x,0.,0.),'monthly',bps)
 assert abs(r['avg_equity']-e)<1e-6
 return x,r
def main():
 rows=[]
 for market,periods in a.SAMPLES.items():
  for start,end in periods:
   d,p,missing=a.series(market,start,end)
   for target in (.10,.15):
    ws=weights(market,d,target)
    # Prefix test: adding observations cannot alter prior computed targets.
    mid=len(d)//2; assert ws[:mid]==weights(market,d[:mid],target)
    for bps in (0,10,25):
     r=dyn(d,p,ws,bps);x,match=fixed_match(d,p,bps,r['avg_equity'])
     rows.append(dict(market=market,start=start,end=end,target=target,bps=bps,**r,match_weight=x,match_cagr=match['cagr'],match_mdd=match['mdd'],match_vol=match['vol'],match_equity=match['avg_equity'],match_turnover=match['annual_turnover']))
 with (P/'dynamic_aggregate.csv').open('w',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
 for r in rows:
  if r['bps']==10:
   print(r['market'],r['start'],r['end'],r['target'],*[round(r[k]*100,3) for k in ['avg_equity','cagr','mdd','vol','match_cagr','match_mdd','match_vol','annual_turnover','match_turnover']],flush=True)
 print('rows',len(rows))
if __name__=='__main__':main()
