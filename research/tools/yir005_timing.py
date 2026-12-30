"""YIR-005: daily aggregate-market timing diagnostic (research only).
Inputs: official FF daily ZIP plus JKP daily market VW ZIP for kor/usa.
JKP returns are USD excess, not exact total returns; no JKP CAGR/drawdown/PF.
Source files MUST stay outside the public Git repo. No real execution.
"""
import argparse, csv, hashlib, io, json, math, zipfile
from pathlib import Path
import numpy as np
import pandas as pd

URLS = {
 "ff_daily.zip":"https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp/F-F_Research_Data_Factors_daily_CSV.zip",
 "jkp_kor_day.zip":"https://data.jkpfactors.com/public/%5Bkor%5D_%5Bmkt%5D_%5Bdaily%5D_%5Bvw%5D.zip",
 "jkp_usa_day.zip":"https://data.jkpfactors.com/public/%5Busa%5D_%5Bmkt%5D_%5Bdaily%5D_%5Bvw%5D.zip",
}
PERIODS={"2000-25":("2000-01-01","2025-12-31"),"2000-12":("2000-01-01","2012-12-31"),
         "2013-19":("2013-01-01","2019-12-31"),"2020-25":("2020-01-01","2025-12-31")}
COST_BPS=(0,10,25,50)
LAGS=(2,3)
DAYS=252
def load(root, fn):
    path=root/fn
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None
        names=[s for s in z.namelist() if s.endswith(".csv")]
        assert len(names)==1
        raw=z.read(names[0]).decode("utf-8-sig")
    info=dict(url=URLS[fn],sha256=hashlib.sha256(path.read_bytes()).hexdigest(),bytes=path.stat().st_size,member=names[0])
    if fn.startswith("ff"):
        rows=[line for line in raw.splitlines() if line.split(",")[0].strip().isdigit() and len(line.split(",")[0].strip())==8]
        df=pd.read_csv(io.StringIO("\n".join(rows)),names=["date","exc","smb","hml","rf"])
        df["date"]=pd.to_datetime(df.date.astype(str),format="%Y%m%d")
        df[["exc","rf"]]/=100
        df["market"]=df.exc+df.rf
        info["header"]=raw.splitlines()[0]
        has_total=True
    else:
        df=pd.read_csv(io.StringIO(raw))
        c=fn.split("_")[1]
        assert set(df.location)=={c} and set(df.freq)=={"daily"} and set(df.name)=={"mkt"} and set(df.weighting)=={"vw"}
        df["date"]=pd.to_datetime(df.date)
        df.rename(columns={"ret":"exc"},inplace=True)
        has_total=False
    df=df.set_index("date").sort_index()
    assert df.index.is_unique and np.isfinite(df.exc).all() and (df.exc>-1).all()
    if has_total:
        assert np.isfinite(df[["market","rf"]]).all().all() and (df.market>-1).all() and (df.rf>-1).all()
    info.update(rows=len(df),start=str(df.index.min().date()),end=str(df.index.max().date()))
    main=df.loc["2000":"2025"]
    info.update(main_rows=len(main),main_max_gap_days=int(main.index.to_series().diff().dt.days.max()),main_weekend_rows=int((main.index.dayofweek>=5).sum()))
    if not has_total:
        info["main_min_stocks"]=int(main.n_stocks.min())
    return df,has_total,info
def wilder_rsi(price,period=14):
    d=np.diff(np.asarray(price))
    out=np.full(len(price),np.nan)
    if len(d)<period:return pd.Series(out,index=price.index)
    gain=np.maximum(d,0); loss=np.maximum(-d,0)
    g=gain[:period].mean(); l=loss[:period].mean()
    for i in range(period,len(price)):
        if i>period:
            g=(g*(period-1)+gain[i-1])/period
            l=(l*(period-1)+loss[i-1])/period
        out[i]=50. if g==0 and l==0 else 100. if l==0 else 100.*g/(g+l)
    return pd.Series(out,index=price.index)
def state_rule(entry,exit):
    pos=0; out=[]
    for en,ex in zip(entry,exit):
        if pos and ex:pos=0
        elif not pos and en:pos=1
        out.append(pos)
    return pd.Series(out,index=entry.index)
def signals(df,total):
    # FF: total-return index, not price-only index. Relative momentum uses realized cash.
    # JKP: synthetic compounding of excess return (not cash-relative wealth exactly).
    p=(1+(df.market if total else df.exc)).cumprod()
    rel=((1+df.market)/(1+df.rf)).cumprod() if total else p
    sma=p>p.rolling(200).mean()
    cross=p.rolling(50).mean()>p.rolling(200).mean()
    momentum=rel>rel.shift(252)
    high=p.shift(1).rolling(20).max()
    low=p.shift(1).rolling(20).min()
    rsi=wilder_rsi(p)
    r=state_rule(rsi<30,rsi>=55)
    gate=state_rule((rsi<30)&sma,(rsi>=55)|~sma)
    return pd.DataFrame({"buy_hold":1,"sma200":sma,"sma50_200":cross,"mom252":momentum,
        "breakout20":state_rule(p>high,p<low),"rsi30_55":r,"rsi_sma":gate},index=df.index).astype(int)
def hac_ci(series,lag=20):
    x=np.asarray(series,float); n=len(x); y=x-x.mean()
    lr=np.dot(y,y)/n
    for k in range(1,min(lag,n-1)+1):
        lr+=2*(1-k/(lag+1))*np.dot(y[k:],y[:-k])/n
    se=math.sqrt(max(lr,0)/n)*DAYS*100
    mu=x.mean()*DAYS*100
    return mu-1.96*se,mu+1.96*se
def closed_trades(w,m,c):
    # Equal initial notional per completed long spell; exclude terminal open spell.
    trades=[];mult=1.
    old=0
    for pos,r in zip(w,m):
        if old==1 and pos==0:
            trades.append(mult*(1-c)-1)
            mult=1.
        if pos==1:
            if old==0:mult=1-c
            mult*=1+r
        old=pos
    gains=sum(v for v in trades if v>0); losses=-sum(v for v in trades if v<0)
    return len(trades),sum(v>0 for v in trades)/len(trades)*100 if trades else None,gains/losses if losses>0 else None,int(old==1)
def evaluate(df,w,total,bps):
    w=np.asarray(w,int); e=np.asarray(df.exc,float); c=bps/10000
    change=np.abs(np.diff(w,prepend=0))
    exposure=w.mean()
    if total:
        m=np.asarray(df.market,float); rf=np.asarray(df.rf,float)
        gross=w*m+(1-w)*rf
        net=(1-c*change)*(1+gross)-1
        ex=net-rf
        curve=np.r_[1.,np.cumprod(1+net)]
        dd=curve/np.maximum.accumulate(curve)-1
        # Actual elapsed calendar time -- first close-to-close obs starts before index[0].
        years=(df.index[-1]-df.index[0]).days/365.2425+1/DAYS
        cagr=(curve[-1]**(1/years)-1)*100
        mdd=-dd.min()*100
        ntr,win,pf,open_=closed_trades(w,m,c)
        # Ex-post reference: frictionless rebalanced daily at realized average exposure.
        # Not a deployable strategy or equal-volatility control.
        ref_curve=np.r_[1.,np.cumprod(1+exposure*m+(1-exposure)*rf)]
        matched_cagr=(ref_curve[-1]**(1/years)-1)*100
        matched_mdd=-(ref_curve/np.maximum.accumulate(ref_curve)-1).min()*100
        # Independent scalar wealth check, rounded tolerance admits floating error.
        wealth=1.; peak=1.; worst=0.; old=0
        for wt,mt,rt in zip(w,m,rf):
            wealth*= (1-c*abs(wt-old))*(1+(mt if wt else rt))
            peak=max(peak,wealth);worst=min(worst,wealth/peak-1);old=wt
        assert math.isclose(wealth,curve[-1],rel_tol=1e-11) and math.isclose(-worst*100,mdd,abs_tol=1e-9)
    else:
        # Linear first-order cost deduction; RF unavailable. Do NOT compound net excess as total wealth.
        ex=w*e-c*change
        cagr=mdd=ntr=win=pf=open_=matched_cagr=matched_mdd=None
        scalar=sum((wi*ei-c*abs(wi-prev)) for wi,ei,prev in zip(w,e,np.r_[0,w[:-1]]))
        assert math.isclose(scalar,ex.sum(),abs_tol=1e-10)
    matched=ex-exposure*e
    lo,hi=hac_ci(matched-e.mean()*(w-exposure)) # influence adjustment for estimated mean exposure
    vol=ex.std(ddof=1)*math.sqrt(DAYS)
    return dict(n=len(df),exposure_pct=exposure*100,one_way_switches=int(change.sum()),
                annual_excess_pct=ex.mean()*DAYS*100,excess_vol_pct=vol*100,
                sharpe_excess=ex.mean()*DAYS/vol if vol>0 else None,
                vs_frictionless_equal_exposure_pp=matched.mean()*DAYS*100,
                matched_hac20_lo_pp=lo,matched_hac20_hi_pp=hi,
                total_CAGR_pct=cagr,max_drawdown_pct=mdd,matched_total_CAGR_pct=matched_cagr,
                matched_max_drawdown_pct=matched_mdd,closed_spells=ntr,
                closed_spell_win_pct=win,equal_notional_spell_PF=pf,open_end=open_)
def main(root,out):
    out.mkdir(parents=True,exist_ok=True)
    summary={}; rows=[]; audit={}
    for label,fn in [("JKP_KOR","jkp_kor_day.zip"),("JKP_USA","jkp_usa_day.zip"),("FF_USA","ff_daily.zip")]:
        df,total,info=load(root,fn)
        # Warmup full history; limit FF and JKP common end to 2025.
        d=df.loc[:"2025-12-31"].copy()
        tar=signals(d,total)
        # Test temporal causality on truncated input. A close observation at t
        # cannot produce position for t-close return or same-close execution.
        for cutoff in ("2004-12-31","2019-12-31","2020-03-31"):
            assert signals(d.loc[:cutoff],total).equals(tar.loc[:cutoff])
        sel=tar.loc["2000":"2025"].drop(columns="buy_hold")
        audit[label]={"signal_phi":sel.corr().round(6).to_dict()}
        for lag in LAGS:
            held=tar.shift(lag)
            for period,(start,end) in PERIODS.items():
                x=d.loc[start:end]
                for rule in tar:
                    w=held[rule].loc[start:end]
                    assert not w.isna().any()
                    for bps in COST_BPS:
                        metrics=evaluate(x,w,total,bps)
                        rows.append(dict(dataset=label,period=period,lag=lag,rule=rule,cost_bps=bps,**metrics))
        summary[label]=info
    with (out/"YIR005_TIMING_AGGREGATE.csv").open("w",newline="") as f:
        cw=csv.DictWriter(f,fieldnames=list(rows[0]));cw.writeheader();cw.writerows([{k:round(v,8) if isinstance(v,(float,np.floating)) else v for k,v in row.items()} for row in rows])
    (out/"YIR005_TIMING_SNAPSHOT.json").write_text(json.dumps({"inputs":summary,"audits":audit,
         "rows":len(rows),"cost_bps":COST_BPS,"lags":LAGS,"periods":PERIODS,"annualizer":252,
         "numpy":np.__version__,"pandas":pd.__version__},indent=2)+"\n")
    print("computed",len(rows),"rows; prefix test and scalar checks passed")
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--data-dir",type=Path,required=True);p.add_argument("--out-dir",type=Path,required=True)
    a=p.parse_args();main(a.data_dir,a.out_dir)
