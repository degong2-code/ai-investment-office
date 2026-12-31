"""Small SEC companyfacts forecasting diagnostic; not a backtest or a point-in-time vendor feed."""
import argparse, collections, csv, datetime as dt, hashlib, json, pathlib, statistics as st, time, urllib.request
FIRMS={"AAPL":320193,"MSFT":789019,"NVDA":1045810,"JPM":19617,"CAT":18230,"XOM":34088,"WMT":104169,"JNJ":200406}
LABEL_START="2019-01-01"
LABEL_END="2025-10-31"
LABEL_CUTOFF="2025-12-31"
LATEST_CUTOFF="2026-12-31"
FORMS={"10-Q","10-Q/A","10-K","10-K/A"}
def days(a,b):return (dt.date.fromisoformat(a)-dt.date.fromisoformat(b)).days
def source(c):return f"https://data.sec.gov/api/xbrl/companyfacts/CIK{c:010d}.json"
def fetch(path,c,ua):
    if not path.exists():
        req=urllib.request.Request(source(c),headers={"User-Agent":ua})
        with urllib.request.urlopen(req,timeout=60) as r:
            assert r.status==200
            path.write_bytes(r.read())
        time.sleep(1)
    b=path.read_bytes()
    return json.loads(b), {"url":source(c),"bytes":len(b),"sha256":hashlib.sha256(b).hexdigest()}
def groups(facts,tag,quarter=False):
    o=collections.defaultdict(list)
    for r in facts.get(tag,{}).get("units",{}).get("USD",[]):
        if r.get("form") not in FORMS or not r.get("filed") or not r.get("end") or r["filed"]>LATEST_CUTOFF or r["filed"]<r["end"]:continue
        if quarter:
            if r.get("form") not in {"10-Q","10-Q/A"} or not r.get("start") or not 75<=days(r["end"],r["start"])<=105:continue
        elif r.get("start"):continue
        o[(r.get("start",""),r["end"])].append(r)
    return dict(o)
def pick(rows,cut,first=False):
    if not rows:return None
    eligible=[r for r in rows if r["filed"]<=cut]
    if not eligible:return None
    stamp=(min if first else max)(r["filed"] for r in eligible)
    same=[r for r in eligible if r["filed"]==stamp]
    if len({r["val"] for r in same})!=1:raise ValueError(f"ambiguous values same filing date {stamp} {same}")
    return min(same,key=lambda r:r["accn"])
def known(g,cut):
    return {k:r for k,rows in g.items() if k[1]<cut and (r:=pick(rows,cut)) is not None}
def year_ago(kg,k):
    candidates=[(abs(days(k[1],p[1])-365)+abs(days(k[0],p[0])-365),p,r) for p,r in kg.items() if 350<=days(k[1],p[1])<=380 and 350<=days(k[0],p[0])<=380]
    if not candidates:return None
    candidates.sort(key=lambda x:x[0])
    if len(candidates)>1 and candidates[0][0]==candidates[1][0]:raise ValueError("ambiguous year match")
    return candidates[0][2]
def forecast(g,assets,k,origin):
    kg=known(g,origin); ag=known(assets,origin)
    y=year_ago(kg,k)
    if not y or not kg or not ag:return None
    lastk=max(kg,key=lambda x:x[1]); last=kg[lastk]
    lasty=year_ago(kg,lastk); asset=ag[max(ag,key=lambda x:x[1])]
    if not lasty or not 60<=days(k[1],lastk[1])<=200 or not 0<asset["val"] or not 0<days(k[1],asset["end"])<=200:return None
    delta=last["val"]-lasty["val"]
    for r in (y,last,lasty,asset):assert r["filed"]<=origin and r["end"]<origin
    return y,last,lasty,asset,delta
def stats(rows):
    if not rows:return {"n":0}
    o={"n":len(rows),"label_changes":sum(r["actual_usd"]!=r["latest_usd"] for r in rows),"prior_vintage_changes":sum(r["prior_usd"]!=r["prior_latest_usd"] for r in rows),"median_last_age_days":st.median(r["last_age_days"] for r in rows),"median_filing_lag_days":st.median(r["filing_lag_days"] for r in rows)}
    for k in ("seasonal","persistence","half"):
        err=[abs(r[k+"_usd"]-r["actual_usd"]) for r in rows]
        o[k]={"mae_usd":st.mean(err),"mae_asset_bp":st.mean(e/r["asset_usd"]*10000 for e,r in zip(err,rows)), "median_ae_asset_bp":st.median(e/r["asset_usd"]*10000 for e,r in zip(err,rows)), "better_than_seasonal":sum(e<abs(r["seasonal_usd"]-r["actual_usd"]) for e,r in zip(err,rows)), "worse_than_seasonal":sum(e>abs(r["seasonal_usd"]-r["actual_usd"]) for e,r in zip(err,rows))}
    return o
def run(root,out,ua):
    root.mkdir(parents=True,exist_ok=True);out.mkdir(parents=True,exist_ok=True)
    rows=[]; meta={}; excluded=[]
    for ticker,cik in FIRMS.items():
        d, m=fetch(root/(ticker+".json"),cik,ua);f=d["facts"]["us-gaap"]
        g=groups(f,"NetIncomeLoss",True);a=groups(f,"Assets")
        m.update({"entity":d["entityName"],"ni_periods":len(g),"assets_periods":len(a),"labels":0,"rows":0,"excluded_ambiguous":0,"missing_inputs":0})
        if ticker=="CAT":
            m["alternative_tag_10Q_rows_2019_to_label_end"]={tag:sum(r.get("form")=="10-Q" and r.get("start","")>=LABEL_START and r["end"]<=LABEL_END for r in f.get(tag,{}).get("units",{}).get("USD",[])) for tag in ["NetIncomeLoss","NetIncomeLossAvailableToCommonStockholdersBasic","ProfitLoss"]}
        meta[ticker]=m
        for k,rr in sorted(g.items(),key=lambda z:z[0][1]):
            end=k[1]
            if not LABEL_START<=end<=LABEL_END:continue
            # Label is earliest 10-Q(/A) fact disclosed within 90 days of the period, not first public earnings release.
            try:
                target=pick(rr,LABEL_CUTOFF,True)
                if not target or not 0<days(target["filed"],end)<=90:continue
                m["labels"]+=1
                res=forecast(g,a,k,end)
                if not res:
                    m["missing_inputs"]+=1;excluded.append([ticker,end,"missing inputs"]);continue
                y,last,lasty,asset,delta=res
                latest=pick(rr,LATEST_CUTOFF)
                py_new=year_ago(known(g,LATEST_CUTOFF),k)
                # Verify same forecast after deleting every record filed after the forecast origin.
                gc={p:[r for r in v if r["filed"]<=end] for p,v in g.items()}
                ac={p:[r for r in v if r["filed"]<=end] for p,v in a.items()}
                assert forecast(gc,ac,k,end)==res
                # Label and audit use future disclosures; these are not forecast inputs.
                assert target["filed"]>end and py_new
                assert py_new["start"]==y["start"] and py_new["end"]==y["end"]
                row={"ticker":ticker,"start":k[0],"end":end,"origin":end,"actual_filed":target["filed"],"actual_accn":target["accn"],"actual_usd":target["val"],"latest_filed":latest["filed"],"latest_accn":latest["accn"],"latest_usd":latest["val"],"prior_end":y["end"],"prior_filed":y["filed"],"prior_accn":y["accn"],"prior_usd":y["val"],"prior_latest_usd":py_new["val"],"prior_latest_filed":py_new["filed"],"prior_latest_accn":py_new["accn"],"last_end":last["end"],"last_filed":last["filed"],"last_accn":last["accn"],"last_usd":last["val"],"last_prior_end":lasty["end"],"last_prior_filed":lasty["filed"],"last_prior_accn":lasty["accn"],"last_prior_usd":lasty["val"],"asset_end":asset["end"],"asset_filed":asset["filed"],"asset_accn":asset["accn"],"asset_usd":asset["val"],"last_age_days":days(end,last["end"]),"filing_lag_days":days(target["filed"],end),"seasonal_usd":y["val"],"persistence_usd":y["val"]+delta,"half_usd":y["val"]+.5*delta}
                rows.append(row);m["rows"]+=1
            except ValueError as e:
                m["excluded_ambiguous"]+=1;excluded.append([ticker,end,str(e)])
        print(ticker, m["labels"],m["rows"],m["missing_inputs"],m["excluded_ambiguous"],flush=True)
    with (out/"YIR007_SEC_EVENTS.csv").open("w",newline="") as fo:
        w=csv.DictWriter(fo,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
    # Independently re-read CSV; verify formulas plus all input dates. No statistics fitted.
    with (out/"YIR007_SEC_EVENTS.csv").open() as fi:
        for r in csv.DictReader(fi):
            base=int(r["prior_usd"]); diff=int(r["last_usd"])-int(r["last_prior_usd"])
            assert float(r["seasonal_usd"])==base and float(r["persistence_usd"])==base+diff and float(r["half_usd"])==base+diff/2
            assert max(r[k] for k in ["prior_filed","last_filed","last_prior_filed","asset_filed"])<=r["origin"]<r["actual_filed"]
    # Manual transcription of three previously reviewed primary press releases / original filing;
    # separately compare the API-derived labels. Not a general tag or source audit.
    anchors=[
       ("2024-07-28",16599000000,"https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2025/"),
       ("2024-10-27",19309000000,"https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/R2.htm"),
       ("2025-04-27",18775000000,"https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2026/")]
    for end,value,url in anchors:
        assert next(r["actual_usd"] for r in rows if r["ticker"]=="NVDA" and r["end"]==end)==value
    summary={"study":"nonrepresentative selected issuer disclosure diagnostic","labels":[LABEL_START,LABEL_END,LABEL_CUTOFF],"latest_audit_cutoff":LATEST_CUTOFF,"inputs":meta,"excluded":excluded,"all":stats(rows),"by_issuer":{t:stats([r for r in rows if r["ticker"]==t]) for t in FIRMS},"subperiod":{"2019-22":stats([r for r in rows if r["end"]<"2023-01-01"]),"2023-25":stats([r for r in rows if r["end"]>="2023-01-01"]),"ex_NVDA":stats([r for r in rows if r["ticker"]!="NVDA"]),"ex_JPM":stats([r for r in rows if r["ticker"]!="JPM"])}, "checks":{"prefix_unchanged":len(rows),"csv_formula_and_date":len(rows),"primary_release_or_filing_anchors":anchors}}
    (out/"YIR007_SEC_SNAPSHOT.json").write_text(json.dumps(summary,indent=2),encoding="utf8")
    print(json.dumps({k:summary[k] for k in ["all","by_issuer","subperiod"]},indent=2))
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--data-dir",type=pathlib.Path,required=True);p.add_argument("--out-dir",type=pathlib.Path,required=True);p.add_argument("--user-agent",default="AI Investment Office public filings research");args=p.parse_args();run(args.data_dir,args.out_dir,args.user_agent)
