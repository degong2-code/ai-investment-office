"""YIR-010: portfolio-level allocation/rebalancing research, no live orders.
Uses local Yahoo adjusted-close series; no fill-in of missing observations."""
import pathlib,sys,json,datetime as dt,math,csv,statistics as st
from zoneinfo import ZoneInfo
import numpy as np
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir010_local')
ASSETS={'US':('SPY','BIL','IEF'),'KR':('069500.KS','130730.KS','114260.KS')}
TARGETS={'E100':(1,0,0,0),'E80_S20':(.8,.2,0,0),'E60_S40':(.6,.4,0,0),'E40_S60':(.4,.6,0,0),'S100':(0,1,0,0),'E80_B20':(.8,0,.2,0),'E60_B40':(.6,0,.4,0),'E60_S20_B20':(.6,.2,.2,0),'E60_Z40':(.6,0,0,.4),'B100':(0,0,1,0)}
POLICIES=['hold','annual','monthly','band5']
SAMPLES={'US':[(2008,2025),(2011,2025),(2008,2015),(2016,2025),(2011,2019),(2020,2025),(2022,2022)],'KR':[(2011,2025),(2011,2019),(2020,2025),(2022,2022)]}
def read(t):
 d=json.loads((P/f'price_{t}.json').read_bytes())['chart']['result'][0]
 tz=ZoneInfo(d['meta']['exchangeTimezoneName']); a=d['indicators']['adjclose'][0]['adjclose']; c=d['indicators']['quote'][0]['close']
 return {dt.datetime.fromtimestamp(ts,tz).date().isoformat(): (float(ac) if ac and close and ac>0 and close>0 else None) for ts,ac,close in zip(d['timestamp'],a,c)}
raw={t:read(t) for t in (*ASSETS['US'],*ASSETS['KR'],'^KS11')}
def series(m,start,end):
 ts=ASSETS[m]
 # Reference sessions from SPY/KOSPI plus actual valid quotes on all ETF series.
 ref='SPY' if m=='US' else '^KS11'
 expected=sorted(set(d for d,x in raw[ref].items() if x is not None)|set(d for d in raw[ts[0]] if all(raw[t].get(d) is not None for t in ts)))
 # First close is the final COMMON observed close in previous December.
 prev=[d for d in expected if d.startswith(str(start-1)+'-12') and all(raw[t].get(d) is not None for t in ts)]
 assert prev
 begin=prev[-1]; dates=[d for d in expected if begin<=d<=f'{end}-12-31' and all(raw[t].get(d) is not None for t in ts)]
 missing=[d for d in expected if begin<=d<=f'{end}-12-31' and not all(raw[t].get(d) is not None for t in ts)]
 assert dates[0]==begin and dates[-1].startswith(str(end)+'-12')
 prices=np.array([[raw[t][d] for t in ts]+[1.] for d in dates])
 return dates,prices,missing
def settle(v,w,c):
 # after-cost wealth u satisfies u + c * sum(traded ETF notional) = sum(v).
 # literal zero-rate cash not subject to trading fee.
 V=sum(v);u=V
 for _ in range(20):
  z=V-c*sum(abs(w[j]*u-v[j]) for j in range(3))
  if abs(z-u)<1e-13*max(1.,V):u=z;break
  u=z
 assert u>0 and abs(u+c*sum(abs(w[j]*u-v[j]) for j in range(3))-V)<1e-10*max(1.,V)
 return [k*u for k in w],sum(abs(w[j]*u-v[j]) for j in range(3))/V
def simulate(dates,price,w,policy,bps,keep=False):
 c=bps/10000; vals,_=settle([0.,0.,0.,1.],w,c)
 V=[sum(vals)]; trades=0;turnover=0.; ee=[]; costs=1-V[0]
 rr=(price[1:]/price[:-1]).tolist()
 prev=dates[0]
 for i,(date,factors) in enumerate(zip(dates[1:],rr),1):
  pv=sum(vals); before=[v/pv for v in vals]; ee.append(before[0])
  trig=(policy=='monthly' and date[:7]!=prev[:7]) or (policy=='annual' and date[:4]!=prev[:4]) or (policy=='band5' and max(abs(a-b) for a,b in zip(before,w))>.05)
  vals=[v*r for v,r in zip(vals,factors)]
  if trig:
   old=sum(vals); new,to=settle(vals,w,c)
   if to>1e-10:trades+=1;turnover+=to;costs+=old-sum(new)
   vals=new
  V.append(sum(vals));prev=date
 v=np.array(V); years=(dt.date.fromisoformat(dates[-1])-dt.date.fromisoformat(dates[0])).days/365.2425
 peak=np.maximum.accumulate(np.r_[1.,v])[1:]; dd=v/peak-1
 dur=run=0
 for x in dd:
  run=run+1 if x < -1e-12 else 0;dur=max(dur,run)
 r=v[1:]/v[:-1]-1; cash=price[1:,1]/price[:-1,1]-1; excess=r-cash
 # Approximate annualizing by observed returns per calendar year; KR has gaps.
 annual_obs=len(r)/years; vol=float(np.std(r,ddof=1)*math.sqrt(annual_obs)) if len(r)>1 else None
 s=float(np.std(excess,ddof=1)) if len(r)>1 else 0.; sharpe=float(np.mean(excess)/s*math.sqrt(annual_obs)) if s>1e-12 else None
 # Calendar month-end means final observed common close per month, not necessarily monthend session.
 monthends={d[:7]:i for i,d in enumerate(dates)}
 monthv=np.array([v[i] for i in monthends.values()])
 rolling={}
 for n in (12,36):
  q=monthv[n:]/monthv[:-n]-1 if len(monthv)>n else np.array([])
  rolling[f'worst{n}m']=float(min(q)) if len(q) else None
  rolling[f'neg{n}m']=float(np.mean(q<0)) if len(q) else None
  rolling[f'n{n}m']=len(q)
 out=dict(cagr=float(v[-1]**(1/years)-1),multiple=float(v[-1]),mdd=float(min(dd)),underwater_observations=dur,vol=vol,sharpe_vs_short=sharpe,avg_equity=float(np.mean(ee)),rebalance_count=trades,annual_turnover=turnover/years,realized_fee_units=costs,**rolling)
 if keep:return out,v
 return out
def main():
 out=[]; paths={}
 for market,periods in SAMPLES.items():
  for start,end in periods:
   d,p,missing=series(market,start,end)
   print('DATA',market,start,end,d[0],d[-1],len(d),'miss',len(missing),missing[:5],flush=True)
   for name,w in TARGETS.items():
    for rule in POLICIES:
     for bps in (0,10,25):
      x,v=simulate(d,p,w,rule,bps,True)
      out.append(dict(market=market,start=start,end=end,first=d[0],last=d[-1],observations=len(d),missing_reference=len(missing),allocation=name,policy=rule,bps=bps,**x))
      if (market,start,end) in [('US',2008,2025),('US',2011,2025),('KR',2011,2025)] and bps==10:paths[f'{market}_{start}_{end}_{name}_{rule}']={'dates':d,'wealth':v.tolist()}
 with (P/'aggregate.csv').open('w',newline='') as f:
  wr=csv.DictWriter(f,fieldnames=list(out[0]));wr.writeheader();wr.writerows(out)
 (P/'paths_local.json').write_text(json.dumps(paths))
 print('rows',len(out))
 # Print selected tables.
 for m,a,b in [('US',2008,2025),('US',2011,2025),('KR',2011,2025),('US',2022,2022),('KR',2022,2022)]:
  print('\n',m,a,b,'annual 10bp')
  for r in out:
   if (r['market'],r['start'],r['end'],r['policy'],r['bps'])==(m,a,b,'annual',10):
    print(r['allocation'],*[round(r[k]*100,3) if r[k] is not None else None for k in ['cagr','mdd','vol','worst12m','worst36m','neg12m','neg36m']],round(r['multiple'],3),r['underwater_observations'],r['rebalance_count'],round(r['avg_equity']*100,2))
 for m,a,b in [('US',2008,2025),('KR',2011,2025)]:
  print('\nPOLICIES',m,a,b)
  for r in out:
   if (r['market'],r['start'],r['end'],r['bps'])==(m,a,b,10) and r['allocation'] in ('E60_S40','E60_B40'):
    print(r['allocation'],r['policy'],round(r['cagr']*100,3),round(r['mdd']*100,3),r['rebalance_count'],round(r['annual_turnover']*100,3),round(r['avg_equity']*100,3))
if __name__=='__main__':main()
