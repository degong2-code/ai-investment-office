"""YIR-003 descriptive research, no execution/trading. Use publisher ZIP CSV files.
Requires Python 3.10+, numpy and pandas. Do not redistribute raw JKP data.
"""
from pathlib import Path
import argparse, json, math
import pandas as pd
import numpy as np

CODES = {
    'be_me': 1, 'gp_at': 1, 'f_score': 1, 'sale_gr1': -1,
    'niq_at_chg1': 1, 'niq_su': 1, 'ret_12_1': 1, 'ret_1_0': -1
}
COUNTRIES=['kor','usa']
WEIGHTS=['vw_cap','vw','ew']
CORE=['be_me','gp_at','f_score','sale_gr1','ret_12_1','ret_1_0']
def read(data,cat,country,selector,weight):
    path=data/f'{cat}_{country}_{selector}_monthly_{weight}.zip'
    d=pd.read_csv(path,na_values=['na','NaN','Inf','-Inf'])
    d['date']=pd.to_datetime(d['date'])
    assert d['date'].dt.is_month_end.all(),path
    assert set(d.location)=={country} and set(d.freq)=={'monthly'} and set(d.weighting)=={weight}, path
    assert np.isfinite(d.ret.dropna()).all(),path
    assert not d.duplicated(['name','date']+(['pf'] if cat=='portfolios' else [])).any(), path
    return d
def panel(data,weight):
    result={}; qa=[]
    for c in COUNTRIES:
        f=read(data,'factors',c,'all_factors',weight)
        m=read(data,'factors',c,'mkt',weight).set_index('date')
        assert set(m.name)=={'mkt'}
        assert not m.ret.isna().any()
        for s,direction in CODES.items():
            x=f[f.name==s].set_index('date').sort_index()
            assert len(x)>0 and set(x.direction.dropna())=={direction}, (c,s,weight)
            p=read(data,'portfolios',c,s,weight)
            assert set(p.name)=={s} and set(p.pf)=={1,2,3}
            t=p.pivot(index='date',columns='pf',values='ret').rename(columns={1:'low',2:'mid',3:'high'})
            n=p.pivot(index='date',columns='pf',values='n').rename(columns={1:'n_low',2:'n_mid',3:'n_high'})
            a=t.join(n).join(x[['ret','direction','n_stocks_min']].rename(columns={'ret':'spread_published'}),how='inner')
            legs=a[['low','high','spread_published']].notna().all(axis=1)
            e=((a.high-a.low)*direction-a.spread_published).abs().loc[legs]
            assert len(e) and e.max()<1e-8,(c,s,weight,e.max())
            a=a.join(m[['ret']].rename(columns={'ret':'market'}),how='inner')
            # All three ranks must exist and contain >= 5 stocks. Published portfolios
            # in sparse early observations need not meet this stricter local screen.
            a=a.dropna()
            nvalid=(a[['n_low','n_mid','n_high']]>=5).all(axis=1)
            a=a[nvalid].sort_index()
            a['long']=a.high if direction==1 else a.low
            a['short']=a.low if direction==1 else a.high
            a['spread']=a.long-a.short
            a['active']=a.long-a.market
            a['high_active']=a.high-a.market
            a['low_active']=a.low-a.market
            a['middle_active']=a.mid-a.market
            qa.append(dict(country=c,code=s,weight=weight,rows_factor=len(x),rows_portfolio=len(t),
                           both_legs_checked=len(e),max_abs_spread_error=float(e.max()),
                           accepted=len(a),excluded=len(x)-len(a),
                           first=str(a.index.min().date()),last=str(a.index.max().date()),
                           min_count=int(a[['n_low','n_mid','n_high']].min().min())))
            result[c,s]=a
    return result,qa
def intersection(p,signals):
    candidates=[p[c,s].index for c in COUNTRIES for s in signals]
    idx=candidates[0]
    for other in candidates[1:]: idx=idx.intersection(other)
    return idx.sort_values()
def nw_ci(x, lag=6):
    # Calendar-contiguous series only for this simple HAC; otherwise withhold.
    n=len(x)
    if n<=lag+2 or len(pd.period_range(x.index.min(),x.index.max(),freq='M'))!=n:
        return [None,None]
    v=x.to_numpy()-x.mean()
    omega=np.dot(v,v)/n
    for k in range(1,lag+1):
        omega+=2*(1-k/(lag+1))*np.dot(v[k:],v[:-k])/n
    se=math.sqrt(max(omega,0)/n)
    return [float((x.mean()-1.96*se)*1200),float((x.mean()+1.96*se)*1200)]
def metrics(a):
    # Returns are USD excess returns as supplied, not total returns.
    annual=lambda x: float(x.mean()*1200)
    market=a.market
    long=a.long
    active=a.active
    assert len(a)>1
    return dict(n=len(a),date_start=str(a.index.min().date()),date_end=str(a.index.max().date()),
                missing_months=len(pd.period_range(a.index.min(),a.index.max(),freq='M'))-len(a),
                market_excess=annual(market),
                long_excess=annual(long), low_excess=annual(a.low),mid_excess=annual(a.mid),high_excess=annual(a.high),
                short_leg_excess=annual(a.short), active=annual(active), high_active=annual(a.high_active),
                middle_active=annual(a.middle_active), low_active=annual(a.low_active),
                spread=annual(a.spread), market_vol=float(market.std(ddof=1)*np.sqrt(12)*100),
                long_vol=float(long.std(ddof=1)*np.sqrt(12)*100), long_sharpe=float(long.mean()/long.std(ddof=1)*np.sqrt(12)),
                market_sharpe=float(market.mean()/market.std(ddof=1)*np.sqrt(12)),
                active_vol=float(active.std(ddof=1)*np.sqrt(12)*100),
                active_IR=float(active.mean()/active.std(ddof=1)*np.sqrt(12)),
                month_beat_market=100*float((active>0).mean()),
                month_beat_cash=100*float((long>0).mean()),
                active_break_even_bps_per_month=float(active.mean()*10000),
                active_ci95_NW6=nw_ci(active),
                spread_ci95_NW6=nw_ci(a.spread),
                worst_long_excess_month=float(long.min()*100),
                n_min=int(a[['n_low','n_mid','n_high']].min().min()),
                n_median_long=float((a.n_high if (a.direction==1).all() else a.n_low).median()))
def evaluate(p, weight):
    results=[]
    idx8=intersection(p,list(CODES))
    idx6=intersection(p,CORE)
    def append(window, signals, idx):
        if len(idx)<2: return
        for c in COUNTRIES:
            for s in signals:
                results.append(dict(weight=weight,window=window,country=c,code=s,
                                    direction=CODES[s],**metrics(p[c,s].loc[idx])))
    append('common8',list(CODES),idx8)
    append('common8_pre2020',list(CODES),idx8[idx8<'2020-01-01'])
    append('common8_2020plus',list(CODES),idx8[idx8>='2020-01-01'])
    append('common6',CORE,idx6)
    append('common6_2000_2012',CORE,idx6[(idx6>='2000-01-01')&(idx6<'2013-01-01')])
    # Each signal on exact dates shared by both countries, maximizes available evidence.
    for s in CODES:
        append('pairwise_max',[s],intersection(p,[s]))
    return results
def independent_primary_check(data, records):
    # Separate CSV reader and standard-library statistics, without pandas transforms.
    # The observed primary common period is 2013-02 through 2025-12, all 155 months.
    import csv, io, statistics, zipfile
    def rows(filename):
        with zipfile.ZipFile(data/filename) as z:
            return list(csv.DictReader(io.TextIOWrapper(z.open(z.namelist()[0]),encoding='utf-8-sig')))
    targets=[r for r in records if r['weight']=='vw_cap' and r['window']=='common8']
    # The fixed-vintage check is applicable when the dates still match the study.
    if not targets or any((q['date_start'],q['date_end'],q['n'])!=('2013-02-28','2025-12-31',155) for q in targets):
        print('Fixed-vintage independent check skipped: dates differ or vw_cap not requested.')
        return
    for q in targets:
        c,s=q['country'],q['code']
        m={r['date']:float(r['ret']) for r in rows(f'factors_{c}_mkt_monthly_vw_cap.zip')}
        leg=3 if CODES[s]==1 else 1
        p={r['date']:float(r['ret']) for r in rows(f'portfolios_{c}_{s}_monthly_vw_cap.zip')
           if int(float(r['pf']))==leg}
        ds=sorted(k for k in m.keys()&p.keys() if '2013-02-01'<=k<='2025-12-31')
        assert len(ds)==155
        active=1200*statistics.mean(p[k]-m[k] for k in ds)
        long=1200*statistics.mean(p[k] for k in ds)
        vol=100*math.sqrt(12)*statistics.stdev(p[k] for k in ds)
        assert max(abs(active-q['active']),abs(long-q['long_excess']),abs(vol-q['long_vol']))<1e-10
    print(f'Independent CSV/statistics reconciliation: {len(targets)} primary observations matched.')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--data-dir',type=Path,required=True,help='External research data directory')
    parser.add_argument('--weights',nargs='+',choices=WEIGHTS,default=WEIGHTS)
    args=parser.parse_args()
    records=[]; audit=[]
    for w in args.weights:
        p,q=panel(args.data_dir,w)
        records+=evaluate(p,w); audit+=q
    independent_primary_check(args.data_dir,records)
    out={'method':'Arithmetic annualized USD excess, no costs. 8 preselected signals; 6 long-history signals. No total return reconstruction.',
         'numpy':np.__version__,'pandas':pd.__version__,'records':records,'audit':audit}
    (args.data_dir/'results.json').write_text(json.dumps(out,indent=2,allow_nan=False))
    print('verified factor-country-weight pairs',len(audit),'computed aggregate rows',len(records))
    print('maximum absolute spread reconciliation (decimal):',max(q['max_abs_spread_error'] for q in audit))
    for w in args.weights:
        d=pd.DataFrame(records)
        for window in ['common8','common6','common8_pre2020','common8_2020plus','common6_2000_2012']:
            a=d[(d.weight==w)&(d.window==window)]
            print('\n',w,window,a.n.unique(),a.date_start.unique(),a.date_end.unique(),a.missing_months.unique())
            print(a[['country','code','market_excess','long_excess','active','spread','long_sharpe','month_beat_market','high_active']].round(2).to_string(index=False))
