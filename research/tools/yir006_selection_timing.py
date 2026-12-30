"""YIR-006: selection x market timing, AGGREGATE historical research only.
Public JKP data CC BY-NC 4.0; do not redistribute raw inputs or treat as live strategy.
Known upstream nonmissing NEXT-month return filter, fixed formation-month weights,
unknown exact risk-free series, turnover and availability. Arithmetic excess only.
Use yir005_timing.signals() unchanged for the six pre-existing timing rules.
"""
import argparse,csv,hashlib,json,math,zipfile
from pathlib import Path
import numpy as np
import pandas as pd
from yir005_timing import signals

CODES={"be_me":1,"gp_at":1,"f_score":1,"sale_gr1":-1,"niq_at_chg1":1,"niq_su":1,"ret_12_1":1,"ret_1_0":-1}
CORE=[k for k in CODES if k not in ("niq_at_chg1","niq_su")]
PERIODS={"2013-25":("2013-02-01","2025-12-31"),"2013-19":("2013-02-01","2019-12-31"),"2020-25":("2020-01-01","2025-12-31"),"2000-12":("2000-01-01","2012-12-31")}
ANN=252
BASE=(10,10)
# Timing fee per target-one-way exposure change; selection drag per continued
# full-invested month. Neither is measured turnover or actual trading cost.
COSTS=[(0,0),(10,0),(10,25),(25,50),(50,50)]
GATES=["sma200","sma50_200","mom252","breakout20","rsi30_55","rsi_sma"]

def read(root,fn,c,k,w,kind):
    p=root/fn
    with zipfile.ZipFile(p) as z:
        assert len(z.namelist())==1 and z.testzip() is None
    d=pd.read_csv(p,parse_dates=["date"])
    assert set(d.location)=={c} and set(d.freq)=={"daily"} and set(d.weighting)=={w} and set(d.name)=={k}
    assert not d.duplicated(["date"]+(["pf"] if kind=="portfolio" else [])).any()
    assert np.isfinite(d.ret.dropna()).all(),fn
    return d.sort_values("date")

def ann(x):return float(np.mean(x)*ANN*100)
def vol(x):return float(np.std(x,ddof=1)*math.sqrt(ANN)*100)
def ratio(x,y):return float(x/y) if y>0 else None
def infer(x,months):
    # HAC on month-aggregated centered influence scores (6 monthly lags).
    # For unequal month lengths, keep denominator in daily observations.
    x=np.asarray(x,float); score=np.bincount(months,weights=x-x.mean())
    z=float(score@score)
    for k in range(1,min(6,len(score)-1)+1):
        z+=2*(1-k/7)*float(score[k:]@score[:-k])
    se=math.sqrt(max(z,0))/len(x)*ANN*100
    a=ann(x);p=math.erfc(abs(a/se)/math.sqrt(2)) if se>0 else None
    return a-1.96*se,a+1.96*se,p
def costs(w,selection,first,switch,drag):
    sm=w*selection; mm=w*(1-selection)
    sm_prev=np.r_[0.,sm[:-1]]; mm_prev=np.r_[0.,mm[:-1]]
    turnover=np.abs(sm-sm_prev)+np.abs(mm-mm_prev)
    rebalance=np.minimum(sm,sm_prev)*first
    return turnover*switch/10000+rebalance*drag/10000,turnover,rebalance

def evaluate(m,s,w,sel,first,months,switch,drag,independent):
    n=len(m); assert n==len(s)==len(w) and np.isfinite(s).all()
    ones=np.ones(n); zeros=np.zeros(n)
    # A: selected sleeve without timing, B: market with timing, C: selected with timing.
    # sel=0 uses market instead of current month's sorted selection during bridge.
    u=m+(s-m)*sel
    ca,ta,ra=costs(ones,sel,first,switch,drag)
    cb,tb,rb=costs(w,zeros,first,switch,0)
    cc,tc,rc=costs(w,sel,first,switch,drag)
    cm,_,_=costs(ones,zeros,first,switch,0)
    A=u-ca; B=w*m-cb; C=w*u-cc; M=m-cm
    exposure=w.mean(); fixed=exposure*A
    incr=C-fixed
    # Matched-exposure decomposition: market covariance, selection-spread
    # covariance, net difference in MODELLED costs. Exact sample identity.
    d=u-m
    cov_market=(w-exposure)*m
    cov_sel=(w-exposure)*d
    excess_cost=cc-exposure*ca
    assert math.isclose(ann(incr),ann(cov_market)+ann(cov_sel)-ann(excess_cost),abs_tol=1e-10)
    # Influence terms for estimated mean of w and for selection interaction.
    lo,hi,p=infer(incr-A.mean()*(w-exposure),months)
    il,ih,ip=infer((w-exposure)*(d-d.mean()),months)
    sl,sh,sp=infer(C-B,months)
    if independent:
        # verify key means and cost accounting independently with scalar iteration
        suma=sumb=sumc=summ=summatched=0.; olda_s=olda_m=oldb=oldc_s=oldc_m=oldm=0.
        for mi,si,wi,qi,fi in zip(m,s,w,sel,first):
            ai_s,ai_m=qi,1-qi; ci_s,ci_m=wi*qi,wi*(1-qi)
            ak=(abs(ai_s-olda_s)+abs(ai_m-olda_m))*switch/10000+min(ai_s,olda_s)*fi*drag/10000
            bk=abs(wi-oldb)*switch/10000
            ck=(abs(ci_s-oldc_s)+abs(ci_m-oldc_m))*switch/10000+min(ci_s,oldc_s)*fi*drag/10000
            mk=abs(1-oldm)*switch/10000
            suma+=qi*si+(1-qi)*mi-ak; sumb+=wi*mi-bk
            sumc+=ci_s*si+ci_m*mi-ck; summ+=mi-mk
            olda_s,olda_m,oldb,oldc_s,oldc_m,oldm=ai_s,ai_m,wi,ci_s,ci_m,1.
        for val,arr in [(suma,A),(sumb,B),(sumc,C),(summ,M)]:
            assert math.isclose(val,float(arr.sum()),abs_tol=1e-10)
    break_even=((w*d).sum()-(tc-tb).sum()*switch/10000)*10000/rc.sum() if rc.sum()>0 else None
    cv=vol(C); fv=vol(fixed)
    return dict(n=n,exposure_pct=100*exposure,market_pct=ann(M),selection_pct=ann(A),timing_pct=ann(B),combined_pct=ann(C),
      selection_vs_market_pp=ann(A-M),combined_vs_market_pp=ann(C-M),combined_vs_selection_pp=ann(C-A),
      combined_vs_timing_pp=ann(C-B),selection_given_gate_lo=sl,selection_given_gate_hi=sh,selection_given_gate_p=sp,
      fixed_selection_pct=ann(fixed),combined_vs_fixed_pp=ann(incr),matched_lo=lo,matched_hi=hi,matched_p=p,
      market_cov_pp=ann(cov_market),selection_cov_pp=ann(cov_sel),interaction_lo=il,interaction_hi=ih,interaction_p=ip,
      extra_cost_pp=ann(excess_cost),combined_vol_pct=cv,selection_vol_pct=vol(A),fixed_vol_pct=fv,
      matched_vol_ratio=ratio(cv,fv),combined_sharpe=ratio(ann(C),cv),selection_sharpe=ratio(ann(A),vol(A)),
      exposure_turnover_sum=float(tc.sum()),monthly_drag_exposure_sum=float(rc.sum()),
      break_even_month_drag_bps=float(break_even) if break_even is not None else None)

def write_csv(path,rows):
    with path.open("w",newline="") as f:
        wr=csv.DictWriter(f,fieldnames=list(rows[0]));wr.writeheader()
        wr.writerows([{k:round(v,7) if isinstance(v,(float,np.floating)) else v for k,v in row.items()} for row in rows])
def holm(rows,key,newkey):
    order=sorted((r[key],i) for i,r in enumerate(rows) if r[key] is not None)
    prev=0.; length=len(order)
    for p,i in order:
        prev=min(1,max(prev,(length)*p));rows[i][newkey]=prev;length-=1
def main(root,out):
    out.mkdir(parents=True,exist_ok=True)
    qa=[]; rows=[]; pchecks=[]
    downloads=json.loads((root/"downloads.json").read_text())
    for f in downloads:
        p=root/f["name"]; assert hashlib.sha256(p.read_bytes()).hexdigest()==f["sha256"]
    for country in ("kor","usa"):
        for weight in ("vw","vw_cap"):
            md=read(root,f"{country}_mkt_{weight}_day.zip",country,"mkt",weight,"factor").set_index("date")
            assert md.ret.notna().all() and (md.ret>-1).all()
            full=md.loc[:"2025-12-31"].rename(columns={"ret":"exc"})
            t=signals(full,False)[GATES]
            for cutoff in ("2004-12-31","2019-12-31","2020-03-31"):
                assert signals(full.loc[:cutoff],False)[GATES].equals(t.loc[:cutoff])
            target={lag:t.shift(lag) for lag in (2,3)}
            for code,sign in CODES.items():
                d=read(root,f"{country}_{code}_{weight}_day.zip",country,code,weight,"portfolio")
                assert set(d.pf)=={1,2,3}
                p=d.pivot(index="date",columns="pf",values="ret")
                count=d.pivot(index="date",columns="pf",values="n")
                valid=p.notna().all(axis=1)&(count>=5).all(axis=1)
                s=p.loc[valid,3 if sign==1 else 1]
                checks=dict(country=country,weight=weight,code=code,all_rows=len(d),valid_dates=len(s),
                  outside_market_dates=int(len(s.index.difference(full.index))))
                if weight=="vw":
                    f=read(root,f"{country}_{code}_{weight}_factor.zip",country,code,weight,"factor").set_index("date")
                    assert set(f.direction)=={sign}
                    a=f.join(p,how="inner").dropna(subset=[1.,3.,"ret"])
                    err=((a[3]-a[1])*sign-a.ret).abs()
                    assert len(err)>0 and err.max()<1e-8
                    pchecks.append(dict(country=country,code=code,rows=len(err),max_abs_error=float(err.max())))
                for period,(start,end) in PERIODS.items():
                    if period=="2000-12" and code not in CORE:continue
                    x=full.loc[start:end]
                    dates=x.index
                    missing=dates.difference(s.index)
                    checks[period+"_market_days"]=len(dates);checks[period+"_missing"]=len(missing)
                    # Do not pretend actual market dates with missing selected returns are cash/zero.
                    if len(missing):
                        checks[period+"_not_evaluated"]=True
                        continue
                    month=dates.to_period("M")
                    first=np.r_[True,np.asarray(month[1:]!=month[:-1])]
                    midx=pd.factorize(month)[0]
                    obs_in_month=pd.Series(np.ones(len(x)),index=dates).groupby(month).cumcount().to_numpy()
                    m=x.exc.to_numpy(); a=s.reindex(dates).to_numpy()
                    # Base across weights/subperiods; extra sensitivity for all primary VW hypotheses.
                    scenarios=[("base",2,0.0,False,*BASE)]
                    if weight=="vw" and period=="2013-25":
                        scenarios += [(f"cost_{b}_{g}",2,0.,False,b,g) for b,g in COSTS]
                        scenarios += [("lag3",3,0.,False,*BASE),("half_floor",2,0.5,False,*BASE),
                                      ("bridge2",2,0.,True,*BASE),("bridge2_zero",2,0.,True,0,0)]
                    for gate in GATES:
                        for case,lag,floor,bridge,sw,dr in scenarios:
                            w=floor+(1-floor)*target[lag][gate].reindex(dates).to_numpy()
                            assert np.isfinite(w).all() and np.all((w>=0)&(w<=1))
                            sel=(obs_in_month>=2).astype(float) if bridge else np.ones(len(x))
                            primary=weight=="vw" and period=="2013-25" and case=="base"
                            results=evaluate(m,a,w,sel,first,midx,sw,dr,primary)
                            rows.append(dict(country=country,weight=weight,signal=code,period=period,gate=gate,
                                  case=case,lag=lag,floor=floor,bridge_days=2 if bridge else 0,
                                  switch_bps=sw,month_drag_bps=dr,**results))
                qa.append(checks)
    core=[r for r in rows if r["weight"]=="vw" and r["period"]=="2013-25" and r["case"]=="base"]
    assert len(core)==96,len(core)
    # Separate families; no claim of confirmatory inference (public historical data).
    for key in ("matched_p","selection_given_gate_p","interaction_p"):
        holm(core,key,key+"_holm")
    mainkeys=list(core[0])
    for r in rows:
        for k in mainkeys:
            if k not in r:r[k]=None
    write_csv(out/"YIR006_MAIN.csv",core)
    sens=[r for r in rows if not (r["weight"]=="vw" and r["period"]=="2013-25" and r["case"]=="base")]
    # Split text artifacts to keep them manageable; no raw price/return series.
    for country in ("kor","usa"):
        for part in ("base","cost","other"):
            partrows=[r for r in sens if r["country"]==country and
                ("base" if r["case"]=="base" else "cost" if r["case"].startswith("cost_") else "other")==part]
            write_csv(out/f"YIR006_SENS_{country.upper()}_{part.upper()}.csv",partrows)
    (out/"YIR006_SNAPSHOT.json").write_text(json.dumps(dict(inputs=downloads,manifest_sha256=hashlib.sha256((root/"availability.json").read_bytes()).hexdigest(),
        source_aux_blob_sha="1946bebc80a88f6809cc75d28e29b4ddbbe5c0db",source_code="https://github.com/bkelly-lab/jkp-data/blob/5795c66cb9296da342b1910a8a972808375be196/src/jkp/data/aux_functions.py",
        qa=qa,spread_checks=pchecks,rows=len(rows),primary=len(core),periods=PERIODS,cost_base=BASE,cost_sens=COSTS,
        numpy=np.__version__,pandas=pd.__version__,
        note="Outputs are arithmetic excess diagnostics, not executable returns. No original data published."),indent=2)+"\n")
    print("primary",len(core),"all",len(rows),"spread checks",sum(i["rows"] for i in pchecks),"max error",max(i["max_abs_error"] for i in pchecks))
    print("missing sample periods",[{k:v for k,v in i.items() if 'missing' in k and v} for i in qa if any('missing' in k and v for k,v in i.items())])
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--data-dir",type=Path,required=True);p.add_argument("--out-dir",type=Path,required=True)
    a=p.parse_args();main(a.data_dir,a.out_dir)
