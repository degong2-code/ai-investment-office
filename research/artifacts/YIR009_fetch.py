"""Local source download for research. Do not redistribute raw files."""
import sys,os,pathlib,json,time,urllib.request,urllib.parse,concurrent.futures
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir009_local')
P.mkdir(exist_ok=True,parents=True)
CIKS={'PG':80424,'KO':21344,'UNH':731766,'HD':354950,'CAT':18230,'AMZN':1018724,'GOOGL':1652044}
UA=os.environ.get('SEC_USER_AGENT','Research analysis')
def get(name,url):
 p=P/name
 if p.exists():return
 try:
  with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':UA if 'data.sec.gov' in url else 'Mozilla/5.0'}),timeout=20) as r:
   b=r.read(); json.loads(b); p.write_bytes(b); print(name,r.status,len(b),flush=True)
 except Exception as e:print(name,'FAILED',repr(e),flush=True)
def sec(x):
 t,c=x; p=P/f'sec_{t}.json'
 get(p.name,f'https://data.sec.gov/submissions/CIK{c:010d}.json')
 if not p.exists():return
 for f in json.loads(p.read_bytes())['filings']['files']:
  if f['filingTo']>='2018-12-01' and f['filingFrom']<='2026-02-01':
   time.sleep(.3);get(f['name'],'https://data.sec.gov/submissions/'+f['name'])
def price(t):
 get('price_'+t+'.json',f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(t)}?period1=1514764800&period2=1774915200&interval=1d&events=div%2Csplits')
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:list(ex.map(price,list(CIKS)+['XLY','XLI','XLC']))
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:list(ex.map(sec,CIKS.items()))
