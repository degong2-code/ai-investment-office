"""Long history of fixed original nine US sector ETF instruments, local only."""
import pathlib,sys,urllib.request,concurrent.futures,json,datetime as dt
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir011_local');P.mkdir(exist_ok=True,parents=True)
ts=['XLB','XLE','XLF','XLI','XLK','XLP','XLU','XLV','XLY']
a=int(dt.datetime(2006,1,1,tzinfo=dt.timezone.utc).timestamp());b=int(dt.datetime(2026,1,6,tzinfo=dt.timezone.utc).timestamp())
def get(t):
 url=f'https://query1.finance.yahoo.com/v8/finance/chart/{t}?period1={a}&period2={b}&interval=1d&events=div%2Csplits'
 try:
  with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=20) as r:
   data=r.read();assert json.loads(data)['chart']['result'];(P/f'price_{t}.json').write_bytes(data);print(t,r.status,len(data),flush=True)
 except Exception as e:print(t,'FAILED',repr(e),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:list(ex.map(get,ts))
