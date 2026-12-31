"""Fixed leave-one-company-out diagnostic, not new model selection."""
import csv
try:import YIR011_portfolio as p
except ModuleNotFoundError:import portfolio as p
original=p.UNIV['stock'];rows=[]
for removed in [None,*original]:
 p.UNIV['stock']=tuple(t for t in original if t!=removed)
 for mode in ('EW','L3','M3','BLEND'):
  r=p.simulate('stock','2019-02','2025-12',mode,1.,10)
  rows.append(dict(removed=removed or 'none',mode=mode,**r))
p.UNIV['stock']=original
with (p.P/'leave_one_aggregate.csv').open('w',newline='') as f:
 w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
for mode in ('EW','L3','M3','BLEND'):
 a=[x for x in rows if x['mode']==mode and x['removed']!='none'];lo=min(a,key=lambda x:x['cagr']);hi=max(a,key=lambda x:x['cagr']);nv=next(x for x in a if x['removed']=='NVDA')
 print(mode,'range',lo['removed'],lo['cagr'],hi['removed'],hi['cagr'],'without NVDA',nv['cagr'],nv['mdd'])
print('rows',len(rows))
