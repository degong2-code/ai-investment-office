"""YIR-004: offline SEC Companyfacts/submissions PIT diagnostic, not a trading engine.
Get companyfacts and submissions from data.sec.gov per SEC fair-access policy.
Usage: python yir004_sec_pit_probe.py facts.json submissions.json
Recent submission list only. Acceptance is not proof of actual dissemination.
"""
import argparse
import hashlib
import json
from collections import defaultdict
from datetime import datetime
from pathlib import Path

FORMS = {"10-K", "10-K/A", "10-Q", "10-Q/A"}

def parse_time(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00"))

def file_read(path):
    b = Path(path).read_bytes()
    return json.loads(b), hashlib.sha256(b).hexdigest()

def collect(facts, submissions):
    recent = submissions["filings"]["recent"]
    accepted = dict(zip(recent["accessionNumber"], recent["acceptanceDateTime"]))
    groups = defaultdict(list)
    for tag, fact in facts["facts"]["us-gaap"].items():
        for unit, rows in fact["units"].items():
            for row in rows:
                t = accepted.get(row.get("accn"))
                if row.get("form") not in FORMS or not t or not row.get("end"):
                    continue
                key = (tag, unit, row.get("start"), row["end"])
                groups[key].append({"filed": row["filed"], "accepted": t,
                                    "accn": row["accn"], "val": row["val"]})
    return groups

def asof(rows, cutoff):
    # Exclude later receipts, including comparative figures. Never choose
    # arbitrarily between conflicting facts with the same acceptance time.
    usable = [r for r in rows if parse_time(r["accepted"]) <= parse_time(cutoff)]
    if not usable:
        return None
    latest = max(parse_time(r["accepted"]) for r in usable)
    ties = [r for r in usable if parse_time(r["accepted"]) == latest]
    if len({r["val"] for r in ties}) != 1:
        return {"ambiguous": True}
    return sorted(ties, key=lambda r: r["accn"])[-1]

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("facts")
    p.add_argument("submissions")
    args = p.parse_args()
    f, fhash = file_read(args.facts)
    s, shash = file_read(args.submissions)
    if int(f["cik"]) != int(s["cik"]):
        raise ValueError("CIK mismatch")
    g = collect(f,s)
    groups_changed = []
    for k, rows in g.items():
        if k[3] < "2022-01-01":
            continue
        ordered = sorted(rows, key=lambda r: (parse_time(r["accepted"]), r["accn"]))
        first = asof(rows, ordered[0]["accepted"])
        last = asof(rows, ordered[-1]["accepted"])
        if first and last and "val" in first and "val" in last and first["filed"] != last["filed"] and first["val"] != last["val"]:
            groups_changed.append(k)
    k=("ContractWithCustomerLiabilityRevenueRecognized","USD","2022-09-25","2023-09-30")
    q=("NetIncomeLoss","USD","2024-09-29","2025-09-27")
    if int(f["cik"]) != 320193:
        raise ValueError("The examples below are specific to Apple CIK 320193")
    examples={
        "deferred_revenue_recognized_early":asof(g[k],"2024-01-01T00:00:00Z"),
        "deferred_revenue_recognized_later":asof(g[k],"2026-12-30T00:00:00Z"),
        "FY2025_income_before":asof(g[q],"2025-10-30T23:59:59Z"),
        "FY2025_income_after":asof(g[q],"2025-11-01T00:00:00Z"),
        "FY2025_income_later":asof(g[q],"2026-12-30T00:00:00Z"),
    }
    assert examples["deferred_revenue_recognized_early"]["val"] != examples["deferred_revenue_recognized_later"]["val"]
    assert examples["FY2025_income_before"] is None
    assert examples["FY2025_income_after"]["val"] == 112010000000
    print(json.dumps({"cik":f["cik"],"us_gaap_tags":len(f["facts"]["us-gaap"]),
        "recent_submission_count":len(s["filings"]["recent"]["accessionNumber"]),
        "changed_groups_since_2022":len(groups_changed),
        "facts_sha256":fhash, "submissions_sha256":shash,
        "examples":examples}, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
