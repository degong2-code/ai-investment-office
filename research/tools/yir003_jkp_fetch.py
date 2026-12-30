"""YIR-003 research-only JKP download helper.
Original code; public JKP data are CC BY-NC 4.0, not covered by script rights.
Use only where permitted; keep downloaded material out of the Git repository.
Requires Python 3.10+ and curl. No credentials or paid service.
"""
import argparse
import concurrent.futures
import hashlib
import json
from pathlib import Path
import subprocess
import zipfile

SIGNALS = ['be_me', 'gp_at', 'f_score', 'sale_gr1', 'niq_at_chg1', 'niq_su', 'ret_12_1', 'ret_1_0']
COUNTRIES = ['kor', 'usa']
WEIGHTS = ['vw_cap', 'vw', 'ew']
BASE = 'https://data.jkpfactors.com/public/'

def download(url, dest):
    # Cache the local snapshot; choose a new external directory for a new vintage.
    if not dest.exists():
        tmp=dest.with_suffix(dest.suffix+'.part')
        subprocess.run(['curl','-fsSL','--retry','1','--max-time','60',url,'-o',str(tmp)],check=True)
        tmp.replace(dest)

def main(root, weights):
    root.mkdir(parents=True, exist_ok=True)
    avail=root/'availability.json'
    download(BASE+'availability.json',avail)
    manifest=json.loads(avail.read_text())
    jobs=[]
    for country in COUNTRIES:
        for weight in weights:
            for cat,selector in [('factors','all_factors'),('factors','mkt')]+[('portfolios',s) for s in SIGNALS]:
                assert selector in manifest[cat][country], (cat,country,selector)
                name=f'{cat}_{country}_{selector}_monthly_{weight}.zip'
                url=BASE+('portfolios/' if cat=='portfolios' else '')+'_'.join(
                    '%5B'+x+'%5D' for x in (country,selector,'monthly',weight)
                )+'.zip'
                jobs.append((name,url))
    def get(job):
        name,url=job
        dest=root/name
        download(url,dest)
        with zipfile.ZipFile(dest) as z:
            members=[n for n in z.namelist() if n.endswith('.csv')]
            assert len(members)==1 and z.testzip() is None, name
        return dict(name=name,url=url,bytes=dest.stat().st_size,
                    sha256=hashlib.sha256(dest.read_bytes()).hexdigest(),member=members[0])
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        records=list(pool.map(get,jobs))
    (root/'downloads.json').write_text(json.dumps(records,indent=2))
    print('ZIP files checked:',len(records),'bytes:',sum(r['bytes'] for r in records))
    print('availability SHA256:',hashlib.sha256(avail.read_bytes()).hexdigest())

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--data-dir',type=Path,required=True,help='External scratch directory, not public Git checkout')
    ap.add_argument('--weights',nargs='+',choices=WEIGHTS,default=WEIGHTS)
    a=ap.parse_args()
    main(a.data_dir,a.weights)
