"""YIR-010 local-only data fetch. Source rights and dates may vary."""
import pathlib,sys,urllib.request,urllib.parse,concurrent.futures,json,datetime
P=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('yir010_local'); P.mkdir(exist_ok=True,parents=True)
a=int(datetime.datetime(2007,1,1,tzinfo=datetime.timezone.utc).timestamp())
b=int(datetime.datetime(2026,1,6,tzinfo=datetime.timezone.utc).timestamp())
def get(t):
 url=f'https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(t)}?period1={a}&period2={b}&interval=1d&events=div%2Csplits'
 try:
  with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25) as r:
   data=r.read(); d=json.loads(data); assert d['chart']['result']; (P/f'price_{t}.json').write_bytes(data);print(t,r.status,len(data),flush=True)
 except Exception as e:print(t,'FAILED',repr(e),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:list(ex.map(get,['SPY','BIL','IEF','069500.KS','130730.KS','114260.KS','^KS11']))
