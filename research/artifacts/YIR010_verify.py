"""Independent units-based scalar portfolio path verification."""
import pathlib,sys,json,datetime as dt,math,statistics as st,csv
from zoneinfo import ZoneInfo
P=pathlib.Path(sys.argv[1])
A={'US':('SPY','BIL','IEF'),'KR':('069500.KS','130730.KS','114260.KS')}
W={'E100':(1,0,0,0),'E80_S20':(.8,.2,0,0),'E60_S40':(.6,.4,0,0),'E40_S60':(.4,.6,0,0),'S100':(0,1,0,0),'E80_B20':(.8,0,.2,0),'E60_B40':(.6,0,.4,0),'E60_S20_B20':(.6,.2,.2,0),'E60_Z40':(.6,0,0,.4),'B100':(0,0,1,0)}
raw={}
for t in (*A['US'],*A['KR']):
 d=json.loads((P/f'price_{t}.json').read_text())['chart']['result'][0];tz=ZoneInfo(d['meta']['exchangeTimezoneName'])
 raw[t]={dt.datetime.fromtimestamp(ts,tz).date().isoformat():ac for ts,ac,c in zip(d['timestamp'],d['indicators']['adjclose'][0]['adjclose'],d['indicators']['quote'][0]['close']) if ac and c and ac>0 and c>0}
def vector(m,d):return [raw[t][d] for t in A[m]]+[1.]
def costsolve(h,p,w,c):
 V=sum(u*x for u,x in zip(h,p));low=0.;high=V
 for _ in range(52):
  z=(low+high)/2
  fee=c*sum(abs(w[j]*z-h[j]*p[j]) for j in range(3))
  if z+fee>V:high=z
  else:low=z
 z=(low+high)/2
 return [w[j]*z/p[j] for j in range(4)]
def independently(d,m,w,rule,bps,targets=None):
 c=bps/10000;p=vector(m,d[0]);s=costsolve([0.,0.,0.,1.],p,w,c);V=[sum(u*x for u,x in zip(s,p))];e=[]
 for i in range(1,len(d)):
  prev=[u*x for u,x in zip(s,p)];before=[v/sum(prev) for v in prev];e.append(before[0]);p=vector(m,d[i])
  check=(rule=='monthly' and d[i][:7]!=d[i-1][:7]) or (rule=='annual' and d[i][:4]!=d[i-1][:4]) or (rule=='band5' and max(abs(x-y) for x,y in zip(before,w))>.05)
  if check:s=costsolve(s,p,targets[i] if targets else w,c)
  V.append(sum(u*x for u,x in zip(s,p)))
 return V,st.mean(e)
def metrics(V,d):
 years=(dt.date.fromisoformat(d[-1])-dt.date.fromisoformat(d[0])).days/365.2425
 peak=1.;dd=0.
 for v in V:peak=max(peak,v);dd=min(dd,v/peak-1)
 return V[-1]**(1/years)-1,dd,V[-1]
N=0;PTH=0
for key,val in json.loads((P/'paths_local.json').read_text()).items():
 m,start,end,*r=key.split('_');rule=r[-1];name='_'.join(r[:-1]);d=val['dates']
 common=sorted(set(raw[A[m][0]])&set(raw[A[m][1]])&set(raw[A[m][2]]))
 assert d==[x for x in common if d[0]<=x<=d[-1]]
 V,e=independently(d,m,W[name],rule,10)
 for x,y in zip(V,val['wealth']):
  assert abs(x-y)<1e-10*max(1.,y),(key,x,y)
  N+=1
 PTH+=1
print('verified static paths',PTH,'wealth observations',N)
# Dynamic main period: independently recompute prior 60 returns with stdlib and units.
dyn=list(csv.DictReader((P/'dynamic_aggregate.csv').open()))
n=0
for row in dyn:
 m=row['market'];a=int(row['start']);b=int(row['end'])
 if int(row['bps'])!=10 or (m,a,b) not in [('US',2008,2025),('US',2011,2025),('KR',2011,2025)]:continue
 common=sorted(set(raw[A[m][0]])&set(raw[A[m][1]])&set(raw[A[m][2]]))
 start=max(x for x in common if x.startswith(f'{a-1}-12'));d=[x for x in common if start<=x<=f'{b}-12-31'];ix={x:i for i,x in enumerate(common)};t=A[m][0];targets=[]
 for date in d:
  j=ix[date];rr=[raw[t][common[k]]/raw[t][common[k-1]]-1 for k in range(j-60,j)];vol=st.stdev(rr)*math.sqrt(252);w=min(1.,float(row['target'])/vol);targets.append((w,1-w,0,0))
 V,e=independently(d,m,targets[0],'monthly',10,targets)
 for k,v in zip(('cagr','mdd','multiple','avg_equity'),(*metrics(V,d),e)):
  assert abs(v-float(row[k]))<1e-10,(m,k,v,row[k]);n+=1
print('verified dynamic metric assertions',n)
