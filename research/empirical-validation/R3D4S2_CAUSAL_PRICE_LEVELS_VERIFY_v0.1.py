"""Independent aggregate check from an authorized local Node output (not independent signal generation).
Usage: python R3D4S2_CAUSAL_PRICE_LEVELS_VERIFY_v0.1.py <node output dir>
"""
import sys
import json
from pathlib import Path
from collections import Counter

root = Path(sys.argv[1])
x = json.loads((root / 'aggregate.json').read_text())
e = json.loads((root / 'private-events.json').read_text())
assert len(e) == x['rawEvents']
assert all(r['pub'] < r['entry'] and r['confirm'] <= r['pub'] and r['entry'] <= r['end'] for r in e)
for cfg, w in x['methods'].items():
    a = [r for r in e if r['cfg'] == cfg and r['primary'] and not r['openFar'] and not r['flip'] and r['date'] >= '2006-01-03']
    c = Counter(r['outcome'] for r in a)
    assert len(a) == w['n'] and all(c[k] == w[k] for k in ('bounce', 'break', 'timeout', 'censor'))
    assert abs(100 * c['bounce'] / (c['bounce'] + c['break']) - w['bouncePctResolved']) < 1e-6
    n = [r['net'] for r in a if r['net'] is not None]
    assert abs(sum(n) / len(n) - w['longNetMeanPct']) < 1e-6
    assert len(set((r['ticker'], r['date']) for r in a)) == w['uniqueTickerDates']
print(f'Python independent ledger reaggregation {len(x["methods"])}/{len(x["methods"])}, event clock {len(e)}/{len(e)}')
