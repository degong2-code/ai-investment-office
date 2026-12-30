from pathlib import Path
import argparse,hashlib,json,zipfile,subprocess,concurrent.futures
parser=argparse.ArgumentParser();parser.add_argument("--data-dir",type=Path,required=True);root=parser.parse_args().data_dir;root.mkdir(parents=True,exist_ok=True); base="https://data.jkpfactors.com/public/"
codes=("be_me","gp_at","f_score","sale_gr1","niq_at_chg1","niq_su","ret_12_1","ret_1_0")
if not (root/"availability.json").exists():
    subprocess.run(["curl","-fsSL","--max-time","40",base+"availability.json","-o",str(root/"availability.json")],check=True)
manifest=json.loads((root/"availability.json").read_bytes())
jobs=[]
for c in ("kor","usa"):
    for w in ("vw","vw_cap"):
        for code in ("mkt",*codes):
            kind="factor" if code=="mkt" else "portfolio"
            assert code in manifest["factors" if kind=="factor" else "portfolios"][c], (code,c)
            name=f"{c}_{code}_{w}_day.zip"
            url=base+("portfolios/" if kind=="portfolio" else "")+"_".join("%5B"+v+"%5D" for v in (c,code,"daily",w))+".zip"
            jobs.append((name,url))
        if w=="vw":
            for code in codes:
                url=base+"_".join("%5B"+v+"%5D" for v in (c,code,"daily",w))+".zip"
                jobs.append((f"{c}_{code}_{w}_factor.zip",url))
def download(job):
    name,url=job;p=root/name
    if not p.exists():
        tmp=p.with_suffix(".part")
        subprocess.run(["curl","-fsSL","--retry","1","--max-time","40",url,"-o",str(tmp)],check=True)
        tmp.replace(p)
    with zipfile.ZipFile(p) as z:
        assert z.testzip() is None and len(z.namelist())==1
        member=z.namelist()[0]; assert member.endswith(".csv")
    return dict(name=name,url=url,bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest(),member=member)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
    records=[]
    for item in ex.map(download,jobs):
        records.append(item)
        if len(records)%8==0: print("validated",len(records),"/",len(jobs),flush=True)
(root/"downloads.json").write_text(json.dumps(records,indent=2))
print("completed",len(records),sum(x["bytes"] for x in records),flush=True)
