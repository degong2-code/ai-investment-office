import urllib.request, urllib.parse, concurrent.futures, json, pathlib,time,sys,os
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir008_local')
P.mkdir(parents=True,exist_ok=True)
SEC_UA=os.environ.get('SEC_USER_AGENT')
if not SEC_UA: raise SystemExit('Set SEC_USER_AGENT to a descriptive organization/contact, per SEC access guidance.')
SYMS=['AAPL','MSFT','NVDA','JPM','XOM','WMT','JNJ','SPY','XLK','SMH','XLF','XLE','XLP','XLV','005930.KS','005380.KS','069500.KS','^KS11']
CIKS={'AAPL':320193,'MSFT':789019,'NVDA':1045810,'JPM':19617,'XOM':34088,'WMT':104169,'JNJ':200406}
def get(path,url):
 try:
  if path.exists():return
  with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent': SEC_UA if 'data.sec.gov' in url else 'Mozilla/5.0'}),timeout=25) as r:
   b=r.read();path.write_bytes(b); print(path.name,r.status,len(b),flush=True)
 except Exception as e:print(path.name,'FAILED',str(e),flush=True)
def sec(item):
 t,c=item; p=P/('sec_'+t+'.json');get(p,f'https://data.sec.gov/submissions/CIK{c:010d}.json')
 if not p.exists():return
 for f in json.loads(p.read_bytes())['filings']['files']:
  if f['filingTo']>='2019-01-01' and f['filingFrom']<='2025-12-31':
   time.sleep(.2);get(P/f['name'],'https://data.sec.gov/submissions/'+f['name'])
def yahoo(t):
 get(P/('price_'+t+'.json'),f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(t)}?period1=1514764800&period2=1774915200&interval=1d&events=div%2Csplits')
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:list(ex.map(yahoo,SYMS))
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:list(ex.map(sec,CIKS.items()))
for sym in ('005930','005380','KOSPI','069500'):
 get(P/('naver_'+sym+'.xml'),f'https://fchart.stock.naver.com/sise.nhn?symbol={sym}&timeframe=day&count=1000&requestType=0')
