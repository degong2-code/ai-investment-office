"""Independent unit-based portfolio ledger and scalar ranking check.
Reuses retrieved prices and event schedule, not the primary allocation engine."""
import json,math,statistics as st
try:import YIR011_portfolio as p;import YIR011_tactical as t
except ModuleNotFoundError:import portfolio as p;import tactical as t
P=p.P
def solve(hold,prices,weights,c):
 V=sum(h*x for h,x in zip(hold,prices));lo=0;hi=V
 for _ in range(50):
  z=(lo+hi)/2
  fees=c*sum(abs(z*w-h*x) for w,h,x in zip(weights,hold,prices))
  if z+fees>V:hi=z
  else:lo=z
 z=(lo+hi)/2
 return [z*w/x for w,x in zip(weights,prices)]
def independent_rank(tickers,d,i,mode,exp):
 n=len(tickers);w=[0.]*(n+2);w[-1]=1-exp
 if mode=='SPY':w[-2]=exp
 elif mode=='EW':w[:n]=[exp/n]*n
 else:
  def lr(k):return p.RAW[tickers[k]][d[i-22]][0]/p.RAW[tickers[k]][d[i-253]][0]
  def mr(k):return p.RAW[tickers[k]][d[i-1]][0]/p.RAW[tickers[k]][d[i-64]][0]
  long=sorted(range(n),key=lambda k:(-lr(k),tickers[k]))
  mid=sorted(range(n),key=lambda k:(-mr(k),tickers[k]))
  if mode=='L1':w[long[0]]=exp
  elif mode in ('L3','M3'):
   for k in (long if mode=='L3' else mid)[:3]:w[k]=exp/3
  elif mode=='BLEND':
   for k in long[:3]+mid[:3]:w[k]+=exp/6
  elif mode=='L3_GROUP':
   seen=set()
   for k in long:
    g=p.GROUP[tickers[k]]
    if g not in seen:seen.add(g);w[k]=exp/3
    if len(seen)==3:break
 return w
checks=0;weight_checks=0;path_count=0
for key,x in json.loads((P/'paths_local.json').read_text()).items():
 u,start,end,*tail=key.split('_');mode='_'.join(tail[:-1]);exp=float(tail[-1]);tickers=p.UNIV[u];symbols=tickers+('SPY','BIL')
 d=sorted(set.intersection(*(set(p.RAW[t]) for t in tickers)));chosen=[i for i,day in enumerate(d) if start<=day[:7]<=end]
 assert x['date']==[d[i] for i in chosen]
 reference=sorted(day for day in p.RAW['SPY'] if x['date'][0]<=day<=x['date'][-1]);assert reference==x['date']
 ps=[p.RAW[t][d[chosen[0]]][0] for t in symbols];h=[0.]*(len(symbols)-1)+[1/ps[-1]]
 h=solve(h,ps,independent_rank(tickers,d,chosen[0],mode,exp),.001);V=[sum(a*b for a,b in zip(h,ps))]
 monthly=dict(x['monthly_targets'])
 for i in chosen[1:]:
  ps=[p.RAW[t][d[i]][0] for t in symbols]
  if d[i][:7]!=d[i-1][:7]:
   w=independent_rank(tickers,d,i,mode,exp)
   assert all(abs(a-b)<1e-12 for a,b in zip(w,monthly[d[i]]));weight_checks+=len(w)
   h=solve(h,ps,w,.001)
  V.append(sum(a*b for a,b in zip(h,ps)))
 for a,b in zip(V,x['wealth']):assert abs(a-b)<1e-10*max(1,b),(key,a,b);checks+=1
 path_count+=1
print('monthly path-count',path_count,'wealth checks',checks,'independent target checks',weight_checks)
# Tactical direct alternative ledger: price ratio returns, BIL sleeve in dollar
# balances, deduct buy expense and sale expense independently.
n=0
for name,ev in [('A',t.a),('B',t.b),('AB',t.a+t.b)]:
 orders,skip=t.schedule(ev); byopen={}
 for j,k,s in orders:byopen.setdefault(j,[]).append((k,s))
 allpaths=json.loads((P/'tactical_paths_local.json').read_text())
 for kind in ('stock','market','sector','cash'):
  C=1/1.001;active=[];V=[C];prev=t.cal[t.begin]
  for j in range(t.begin+1,t.end+1):
   d=t.cal[j];B0=t.raw['BIL'][prev][0];Bo=t.raw['BIL'][d][1];Bc=t.raw['BIL'][d][0]
   C*=Bo/B0
   # Positions carry marked dollar values from previous close.
   active=[(s,k,value*t.raw[s][d][1]/t.raw[s][prev][0]) for s,k,value in active]
   if kind!='cash':
    for k,s in byopen.get(j,[]):
     s=s if kind=='stock' else 'SPY' if kind=='market' else t.GROUP[s]
     amt=min(C,.5*(C+sum(x[2] for x in active)))
     C-=amt;stock_value=(amt-.001*amt)/1.001
     active.append((s,k,stock_value))
   assert len(active)<=2 and C>=-1e-8
   C*=Bc/Bo;new=[]
   for s,k,val in active:
    val*=t.raw[s][d][0]/t.raw[s][d][1]
    if k==j:C+=(val-.001*val)/1.001
    else:new.append((s,k,val))
   active=new;V.append(C+sum(x[2] for x in active));prev=d
  assert not active
  exp=allpaths[f'{name}_{kind}']
  for a,b,d in zip(V,exp['v'],exp['dates']):
   core=t.raw['SPY'][d][0]/t.raw['SPY'][exp['dates'][0]][0]/1.001
   assert abs(a-b)<1e-10*max(1,b)
   n+=1
  for a,b,d in zip(V,exp['combined'],exp['dates']):
   core=t.raw['SPY'][d][0]/t.raw['SPY'][exp['dates'][0]][0]/1.001
   assert abs(.9*core+.1*a-b)<1e-10*max(1,b);n+=1
print('tactical paths',12,'sleeve/combined values',n,'pass')
