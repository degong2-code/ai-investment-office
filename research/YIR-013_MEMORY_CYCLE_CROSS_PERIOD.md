# YIR-013 — 과거 메모리 사이클 재검증: 실적 변화, 주가 선반영, 자금 운용

2026-12-31 | 탐색적 실증 완료 | 전략 채택 없음

## 1. 질문과 주요 판단

YIR-012 2023~24 AI/HBM 회복 사례에만 의존하지 않도록 이전 호황·침체/회복(2017~19 회계 분기 및 2020년 초 마지막 발표)을 추가했다. 단순 실적 개선과 실적 변화 속도, 가격 추세, 두 정보의 결합을 비교하고 매번 독립적인 63일 거래를 가정하는 문제를 실제 연속 자산 경로로 보완했다. 별개 업종 조사기관 전망의 시점별 반례도 추가했다.

- 매출 및 이익 동시 증가 자체는 이전 사이클에서 이후 수익률을 구분하지 못했다. 이전 사이클 공통 표본에서 평균 63일 +3.26% vs 기타 +5.04%.
- 동시 개선과 직전 63거래일 양의 주가 추세를 결합하면 두 표본에서 조건 충족 사건의 63일 성과가 상대적으로 좋았다(이전 6건 +14.91%, 기타 16건 +0.12%; 최근 9건 +15.41%, 기타 3건 -11.96%). 다만 사건 간 상관, 소표본, 사후 구성, 종목·기간 편향 및 다중 후보 탐색이므로 통계적 우위나 독립 OOS가 아니다.
- 연속 분기 자산 운용에서는 결합 후보가 MU에서 유망하나 SK에서는 이전 사이클 보유 수익률보다 낮다. MU 이전 기간 비교 우위도 마지막 코로나19 충격 포함 여부에 민감하다. 단순히 좋은 63일 사건을 반복하는 수익률을 전체 자산 수익률로 승격할 수 없다.
- TrendForce의 2018-09 하락 전망 이후 두 주식이 하락했으나 2019-08 가격 하락 지속 전망 이후에도 상승. 2020-02 업황 가격 회복 확인 뒤 급락. 2023-07 가격 하락폭 둔화 및 10월 상승 전망 뒤 상승. 업황 전망은 기회 탐색 후보이지 그 방향과 동일한 매매 규칙이 아니다.
- 결합 가설을 독립 기업·업종/다른 사이클에서 검증할 가치가 있다. 메모리에서 기간/조건 최적화를 계속하기보다 조선/은행/에너지 등 이익 발생 구조가 다른 업종의 실제 선행 정보 검증으로 전환한다.

## 2. 입력·발표 시점·가격 품질

- 이전 블록: MU (2017-03~2019-12 발표 12건), SK하이닉스 (2017-04~2020-01 12건). 최근 블록: YIR-012의 각 7건(2023~24). 합계 분석 사건 38건, 직전 분기 비교용 4건 별도. 각각 모든 연속 분기를 사용. 최초/최종 기간·기업 선택은 사후적이며 2020~22 전체는 포함하지 않음.
- 매출·이익: 최초 보도자료에 나온 수치(반올림). MU USD 십억, GAAP 모회사 귀속 순이익, SK KRW 조, K-IFRS 영업이익. 이익 변화 방향만 같은 기업 내 비교. MU 사례 날짜 19개 모두 SEC submissions의 유일 8-K Item 2.02 보고일 및 해당 거래일 장마감 후 접수와 일치(최근/과거 2 JSON). 최신 SEC companyfacts 별도 확인에서 21개 MU 행 중 calendar quarter frame 존재 19개 매출·순이익 38개 수치가 각 0.005 십억 이내(반올림 오차), FY23Q4/FY24Q4 해당 frame 없음; 이 둘은 원 발표 수치 사용. 이후 제출 자료를 발표 당시 입력으로 쓰지 않았으며 위는 사후 교차검산.
- Yahoo chart 실제 HTTP 200 6 JSON, 2016-01-01~2025-06-01 exclusive: MU/SPY/SMH 2,366개, SK/삼성전자/KODEX200 2,305개 날짜. 거래소 현지 날짜, 주식·ETF adjusted close. 날짜 정렬 및 중복 검사, 나머지 5종 결측 없음, KODEX200 27개 비가용 종가. KODEX 동일 진입·청산 날짜 결측 시 NA. 공식 거래소 데이터/수정주가 완전성 검증 아님. YIR-012의 마지막 SK 126거래일 결측은 이번 연장 원본으로 -6.86% 확인.
- 별도 Naver fchart 3 XML(각 3000행, 2014-10-13~2026-12-30) 직접 수신. Yahoo 비수정 close와 Naver 값 비교: SK 2,305 공통 중 22 불일치, 삼성 25 불일치. KODEX200은 2,278 공통 전체 수치 불일치(조정 방법 차이 가능, 확인되지 않음). **SK의 19 사건 진입/+63 거래일 종료 38개 원시 종가 값은 모두 두 공급원 일치**, Yahoo adjusted close 수익은 배당 등으로 비수정 수익과 다를 수 있음. 원시 전 기간 일치나 총수익 교차검증을 주장하지 않음. Naver는 공급원 독립성/공식 거래소와 일치 미검증.
- 원본은 권리/사용조건 미확인으로 배포하지 않는다. 공개 사실(공식 발표 수치), 자체 계산 요약, 재현 코드·해시만 보존. 가격·공시 원천 실전 운용 권리, 세금·FX·실제 체결 미확정.

### 발표 원문 링크

MU 이전: [기준 2016-12-21](https://stage-investors.micron.com/news/press-release/2016/Micron-Technology-Inc--Reports-Results-for-the-First-Quarter-of-Fiscal-2017-12-21-2016/default.aspx), [2017-03-23](https://investors.micron.com/news/press-release/2017/Micron-Technology-Inc--Reports-Results-for-the-Second-Quarter-of-Fiscal-2017-03-23-2017/default.aspx), [06-29](https://investors.micron.com/index.php/static-files/3de2025d-6ca1-4cd2-939a-9f7ea94d55f2), [09-26](https://investors.micron.com/news/press-release/2017/Micron-Technology-Inc--Reports-Results-for-The-Fourth-Quarter-and-Full-Year-of-2017-09-26-2017/default.aspx), [12-19](https://investors.micron.com/news/press-release/2017/Micron-Technology-Inc--Reports-Results-for-the-First-Quarter-of-Fiscal-2018-12-19-2017/default.aspx), [2018-03-22](https://investors.micron.com/news/press-release/2018/Micron-Technology-Inc--Reports-Results-for-the-Second-Quarter-of-Fiscal-2018-03-22-2018/default.aspx), [06-20 SEC](https://www.sec.gov/Archives/edgar/data/723125/000072312518000061/a2018q3exhibit991-pressrel.htm), [09-20 SEC](https://www.sec.gov/Archives/edgar/data/723125/000072312518000085/a2018q4exhibit991-pressrel.htm), [12-18](https://investors.micron.com/news-releases/news-release-details/micron-technology-inc-reports-results-first-quarter-fiscal-2019), [2019-03-20 SEC](https://www.sec.gov/Archives/edgar/data/723125/000072312519000012/a2019q2exhibit991-pressrel.htm), [06-25](https://investors.micron.com/news/press-release/2019/Micron-Technology-Inc--Reports-Results-for-the-Third-Quarter-of-Fiscal-2019-06-25-2019/default.aspx), [09-26](https://investors.micron.com/news/press-release/2019/Micron-Technology-Inc--Reports-Results-for-the-Fourth-Quarter-and-Full-Year-of-Fiscal-2019-09-26-2019/default.aspx), [12-18](https://investors.micron.com/news/press-release/2019/Micron-Technology-Inc--Reports-Results-for-the-First-Quarter-of-Fiscal-2020-12-18-2019/default.aspx).

SK 이전: [기준 2017-01-26](https://news.skhynix.com/en/sk-hynix-inc-reports-fiscal-year-2016-and-fourth-quarter-results/), [2017-04-25](https://news.skhynix.com/en/sk-hynix-inc-reports-first-quarter-2017-results/), [07-25](https://news.skhynix.com/en/sk-hynix-inc-reports-second-quarter-2017-results/), [10-26](https://news.skhynix.com/en/sk-hynix-inc-reports-third-quarter-2017-results/), [2018-01-25](https://news.skhynix.com/en/sk-hynix-inc-reports-fiscal-year-2017-and-fourth-quarter-results/), [04-24](https://news.skhynix.com/en/sk-hynix-inc-reports-first-quarter-2018-results/), [07-26](https://news.skhynix.com/en/sk-hynix-inc-reports-second-quarter-2018-results/), [10-25](https://news.skhynix.com/en/sk-hynix-inc-reports-third-quarter-2018-results/), [2019-01-24](https://news.skhynix.com/en/sk-hynix-inc-reports-fiscal-year-2018-and-fourth-quarter-results/), [04-25](https://news.skhynix.com/en/sk-hynix-inc-reports-first-quarter-2019-results-2/), [07-25](https://news.skhynix.com/en/sk-hynix-inc-reports-second-quarter-2019-results/), [10-24](https://news.skhynix.com/en/sk-hynix-inc-reports-third-quarter-2019-results/), [2020-01-31](https://news.skhynix.com/en/sk-hynix-inc-reports-fiscal-year-2019-and-fourth-quarter-results/).

최근: [YIR-012 공식 발표 14건](YIR-012_MEMORY_CYCLE_INVESTMENT_CASE.md#2-실제-공개-당시-확인-가능한-실적), 비교 직전 [MU 2022-12-21](https://investors.micron.com/news/press-release/2022/Micron-Technology-Inc--Reports-Results-for-the-First-Quarter-of-Fiscal-2023-12-21-2022/default.aspx), [SK 2023-02-01](https://news.skhynix.com/en/sk-hynix-reports-2022-and-fourth-quarter-financial-results/). SEC: [submissions](https://data.sec.gov/submissions/CIK0000723125.json), [older](https://data.sec.gov/submissions/CIK0000723125-submissions-001.json), [companyfacts](https://data.sec.gov/api/xbrl/companyfacts/CIK0000723125.json).

## 3. 후보 규칙과 사건 결과

주가를 계산하기 전에 조건 정의: 매출 QoQ 증가 grow, 매출과 이익 QoQ 동시 개선 both, 이번 매출 QoQ 증가율이 전 분기 증가율보다 높음 accel(음수라도 하락폭 축소 포함), 발표일 전 마지막 거래일 대비 직전 63거래일 주가 수익률 양수 mom, both&mom 및 accel&mom. 분기 당일의 가격 반응은 사용하지 않았다. 임의 최적 임계값/기간 탐색은 수행하지 않음. 다만 최근 표본은 YIR-012에서 이미 관찰되었으며 과거 시기를 추가한 탐색으로, 진정한 사전등록/OOS 아님.

YIR-012와 동일하게 공개 날짜보다 엄격히 뒤인 첫 현지 거래일 종가 진입; 그 뒤 21/63/126 거래일 종가 수익, gross. 이전 24건·최근 14건. accel 첫 회 값은 직전 QoQ 미입력이라 각 블록 1건씩 총 4건 제외하여 모든 조건의 비교 표본 공통 34건(이전 22, 최근 12). 대조는 양 끝 날짜 동일한 벤치마크: MU SPY/SMH, SK KODEX200/삼성전자. 각 시장별 수익률을 원화로 합산한 펀드 성과가 아님.

| 조건 | 이전 충족 n | 이전 충족 63일 평균 | 이전 미충족 평균 | 최근 충족 n | 최근 충족 63일 평균 | 최근 미충족 평균 |
|---|---:|---:|---:|---:|---:|---:|
|전부|22|4.15%|NA|12|8.57%|NA|
|매출 증가|15|2.49%|7.71%|12|8.57%|NA|
|매출·이익 개선|11|3.26%|5.04%|11|10.88%|-16.83%|
|매출 성장률 개선|10|4.20%|4.11%|7|16.96%|-3.18%|
|가격 추세 양|13|5.45%|2.28%|10|12.19%|-9.53%|
|매출·이익 개선+가격 양|6|14.91%|0.12%|9|15.41%|-11.96%|
|성장률 개선+가격 양|6|9.88%|2.00%|7|16.96%|-3.18%|

both_mom 충족의 시장 대조 평균 차 이전 +10.93%p(6건), 최근 +12.65%p(시장 가격 가용 8/9건), SMH/삼성 대조 +8.51/+8.88%p. SMH 보유종목 중 MU 포함 가능, 삼성은 업종 지수 아님. 피어/시장 대조와 수익률 평균은 독립적인 전략 승률/자산 경로에 해당하지 않음.

## 4. 비중첩 실제 자금 경로

각 기업/시기 독립, 첫 번째 공개 사건을 제외해 accel 포함 규칙 공통 시작(두 번째 사건 이후 종가). 다음 공개 뒤 종가까지 보유 상태 유지; 신호가 없으면 현금(수익 0), 있으면 주식 100%, 마지막 +63일 종가 강제 청산. 실제 거래일 AP 종가 기준으로 일별 평가, 전환 시에만 편도 10bp 및 25bp(모형 가정) 차감, 최종 청산 비용 포함. 종가 정확한 체결 보장 아님. 비교용 주식 보유에도 편도 비용, 시장/경쟁사 대조는 gross. 기간 수익률(연환산 아님); MDD는 일별 종가. 정적 비교는 사후 동일 평균 노출 및 매일 무비용 리밸런싱(실행 전략 아님). 독립적으로 각 구간 두 끝점 곱과 전환 횟수로 재계산한 4블록×7규칙=28개 terminal 수치 0.01%p 표시 단위 일치. 마지막 청산 변형(0/21/63/126일) 별도.

|회사·시기|보유 net|가격 추세 net|동시 개선+가격 net|결합 MDD|결합 노출|결합 동일노출 정적 gross|
|---|---:|---:|---:|---:|---:|---:|
|MU 이전|27.84%|47.48%|98.66%|-24.96%|35.8%|17.90%|
|SK 이전|29.35%|21.13%|14.34%|-19.11%|17.8%|7.76%|
|MU 최근|40.44%|71.62%|106.34%|-16.59%|66.5%|29.96%|
|SK 최근|61.82%|63.28%|63.28%|-36.60%|82.7%|52.58%|

보유 MDD -53.66/-38.51/-43.73/-36.60%. 이전 MU 결합은 실적과 가격 추세 동시 개선 구간만 보유해 2회 편도 거래(1회 매수/청산). SK 이전도 2회; 최근 두 기업 결합도 2회. 거래 빈도 낮고 소수 구간 성과에 크게 의존. 25bp 민감도 결합 +98.07/+14.00/+105.72/+62.79%. 성장률+가격 후보는 이전 MU +29.51/SK +12.25, 최근 MU +106.34/SK +31.58%; 최선 후보 하나로 고정하지 않음.

**종료시점 반례**(10bp, 보유/동시 개선+가격): 이전 MU 마지막 발표 다음 거래일 종료(2019-12-19)는 +82.25/+98.66%, +21일(2020-01-22)은 +97.76/+98.66%, +63일(2020-03-23)은 +27.84/+98.66%, +126일(2020-06-22)은 +70.96/+98.66%. 코로나19 충격 포함으로 보유 대비 차이가 크게 확대됨. 이전 SK는 종료일 0/21/63/126일 모두 보유 우위. 최근 SK 결합과 가격 단독은 동일 진입·청산으로 실적 추가 효과 없음. 현금에 이자/대체 기회/다른 전략 수익을 부여하면 결과가 다를 수 있다. 여러 기업/통화 포트폴리오 및 실제 매매 비용·세금·유동성 미검증.

## 5. 외부 업황 전망이 주가보다 선행했는가? 선택된 시점의 반례

당시 공개된 조사기관 발표를 기업 IR과 분리한다. 기사 전체 시계열이 아닌 탐색용 7개 시점. 다음 거래일 종가→63/126 거래일 gross, 발표일 엄격 적용. 2018-12-04 미국은 12/05 휴장으로 12/06 진입. 2020-02 코로나19 시기, 인과 해석하지 않음.

| 공표일 | 당시 TrendForce 판단(요약) | MU 63일 / 126일 | SK 63일 / 126일 |
|---|---|---:|---:|
|[2018-09-26](https://www.trendforce.com/presscenter/news/20180926-10055.html)|DRAM 4Q18 -5% QoQ 전망, 이전 -1~-3%보다 악화|-29.83 / -6.09%|-17.27 / +7.21%|
|[2018-12-04](https://www.trendforce.com/presscenter/news/20181204-10078.html)|4Q18 약 -8%, 1Q19 하락 가속 전망|+3.61 / -7.25%|+0.45 / -4.51%|
|[2019-08-08](https://www.trendforce.com/presscenter/news/20190808-10172.html)|2Q 산업 매출 -9.1% QoQ, 3Q 가격 하락 지속 전망|+16.57 / +38.08%|+13.78 / +44.77%|
|[2020-02-18](https://www.trendforce.com/presscenter/news/20200218-10224.html)|1Q20 계약가격 상승 보고, OEM 재고 정상화|-24.79 / -25.99%|-21.45 / -30.63%|
|[2023-07-05](https://www.trendforce.com/presscenter/news/20230705-11743.html)|3Q23 DRAM ASP 하락폭 0~5% 전망, 감산 효과|+11.45 / +35.74%|+5.01 / +20.07%|
|[2023-10-13](https://www.trendforce.com/presscenter/news/20231013-11880.html)|4Q23 계약가격 3~8% 상승 전망|+20.72 / +68.79%|+6.67 / +47.46%|
|[2023-12-30](https://www.trendforce.com/news/2023/12/30/tech-recap-and-glimpse-5-3-can-memory-prices-sustain-the-upward-trend-next-year/)|4Q23 DRAM 반등 확인(사후가 아닌 당시 공개)|+55.62 / +66.33%|+26.05 / +64.45%|

2018-09-20 MU 최고 매출 8.44/NI 4.33십억 USD 발표 뒤 63일 -32.23%, 당시 직전 63일 주가 -23.56%. 2018-09-26 TrendForce 악화 전망은 회사 실적보다 산업 전환 신호를 앞서 제공한 사례(다음 악화 실적 발표 12/18 이전). 하지만 그 발표 전에 이미 주가 하락 진행. 2019-06-25 MU 매출 -18% QoQ/순이익 감소, 경영진 수요 개선 초기 징후와 다음 회계연도 투자 축소를 공개했으며 다음 63일 +33.56%, SK 2019-07-25 감산 발표 뒤 63일 +2.13%/126일 +19.94%. 반면 2019-08-08의 산업 가격 하락 지속 전망에도 두 기업 모두 상승. 2019년 실적은 매출 반등과 이익 감소가 공존해, 둘 다 증가할 때만 매수하면 회복 기회 누락. 2020-02의 양호한 업황에도 급락(시장 대조 MU SPY -13.20%, SK KODEX -12.69%). 전망 변동과 가격 기대, 시장 환경을 함께 검토해야 한다.

실제 산업 지표의 완전한 발표 빈티지/예측 오차/공개 시간·시장 기대 빈티지를 얻지 못했으므로, 산업 전망이 주가 선행 지표라는 정량/인과 주장을 하지 않는다. 공표일이 같지 않아 기간/보유 직접 비교도 제한된다. 시장 공표 이전 추세와 실제 실행 판단의 비교를 후속 후보로 보존.

## 6. 다음 연구 선택

- 의미 있는 후보: 기업의 실적 변화와 직전 가격 흐름을 결합하는 간단한 분류. 관찰된 차이는 추가 검증 필요 수준이며 2017–19/2023–24 사례 외에는 미입증. 같은 주식에서 가격 기반 단독 대비 개선이 없거나 실적 회복 전에 상승하는 기회를 놓치는 경우도 있다. 산업 데이터 전체 빈티지와 독립된 기대, 가격·정보의 증분을 비교.
- 개선 방향: 실적 수준뿐 아니라 수주·선가·공정·인도 등 산업별 미래 수익에 영향을 주는 이미 공개된 선행 정보의 경제적 경로가 다른 업종을 연구. 사례 하나에서 최적화하지 말고 주가 선반영, 기업 노출 및 자금 운용을 공통 비교. 실제 종목 후보로 이어지지 않으면 연구 자원을 다른 기회로 전환. 조선을 다음 우선 후보로 두되 시장이나 정보 접근의 실현 가능성에 따라 바꾼다.
- 매수·매도 기준, 특정 거래, 자동매매 채택 없음.

## 7. 재현

원자료 다운로드: Yahoo chart v8 query1.finance.yahoo.com, 기간 Unix 초 2016-01-01~2025-06-01 UTC, interval=1d, events=history, includeAdjustedClose=true, 각각 price_{ticker}.json. Naver fchart.stock.naver.com/sise.nhn?symbol={ticker}&timeframe=day&count=3000&requestType=0 (naver_{ticker}.xml). 재다운로드 시 조정 계열/날짜 범위 변경 가능. 아래 스크립트는 동일 폴더 자료 필요. 자료 권리 미확정.

### events.csv
```csv
ticker,cycle,date,revenue,profit,base
MU,old,2016-12-21,3.97,0.180,1
MU,old,2017-03-23,4.65,0.894,0
MU,old,2017-06-29,5.57,1.65,0
MU,old,2017-09-26,6.14,2.37,0
MU,old,2017-12-19,6.80,2.68,0
MU,old,2018-03-22,7.35,3.31,0
MU,old,2018-06-20,7.80,3.82,0
MU,old,2018-09-20,8.44,4.33,0
MU,old,2018-12-18,7.91,3.29,0
MU,old,2019-03-20,5.84,1.62,0
MU,old,2019-06-25,4.79,0.840,0
MU,old,2019-09-26,4.87,0.561,0
MU,old,2019-12-18,5.14,0.491,0
000660.KS,old,2017-01-26,5.4,1.54,1
000660.KS,old,2017-04-25,6.29,2.47,0
000660.KS,old,2017-07-25,6.69,3.05,0
000660.KS,old,2017-10-26,8.10,3.74,0
000660.KS,old,2018-01-25,9.03,4.47,0
000660.KS,old,2018-04-24,8.72,4.37,0
000660.KS,old,2018-07-26,10.37,5.57,0
000660.KS,old,2018-10-25,11.42,6.47,0
000660.KS,old,2019-01-24,9.94,4.43,0
000660.KS,old,2019-04-25,6.77,1.37,0
000660.KS,old,2019-07-25,6.45,0.638,0
000660.KS,old,2019-10-24,6.84,0.473,0
000660.KS,old,2020-01-31,6.93,0.236,0
MU,new,2022-12-21,4.09,-0.195,1
MU,new,2023-03-28,3.69,-2.31,0
MU,new,2023-06-28,3.75,-1.90,0
MU,new,2023-09-27,4.01,-1.43,0
MU,new,2023-12-20,4.73,-1.23,0
MU,new,2024-03-20,5.82,0.793,0
MU,new,2024-06-26,6.81,0.332,0
MU,new,2024-09-25,7.75,0.887,0
000660.KS,new,2023-02-01,7.672,-1.912,1
000660.KS,new,2023-04-26,5.088,-3.402,0
000660.KS,new,2023-07-26,7.306,-2.882,0
000660.KS,new,2023-10-26,9.066,-1.792,0
000660.KS,new,2024-01-25,11.306,0.346,0
000660.KS,new,2024-04-25,12.430,2.886,0
000660.KS,new,2024-07-25,16.423,5.469,0
000660.KS,new,2024-10-24,17.573,7.030,0
```

### study.py
```python
import csv,json,bisect,statistics,math
from collections import defaultdict
from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path

BENCH={'MU':('SPY','SMH'),'000660.KS':('069500.KS','005930.KS')}
def load(t):
 j=json.loads(Path('price_'+t+'.json').read_text())['chart']['result'][0]
 tz=ZoneInfo(j['meta']['exchangeTimezoneName'])
 dates=[datetime.fromtimestamp(x,tz).date().isoformat() for x in j['timestamp']]
 assert dates==sorted(set(dates)) and j['meta']['symbol']==t
 vals=j['indicators']['adjclose'][0]['adjclose']
 return {d:v for d,v in zip(dates,vals) if v is not None and v>0}
P={t:load(t) for t in set(BENCH)|{b for v in BENCH.values() for b in v}}
def r(p,a,b):
 return p[b]/p[a]-1 if a in p and b in p else math.nan
def dd(ps):
 high=ps[0]; m=0.
 for v in ps:
  high=max(high,v); m=min(m,v/high-1)
 return m
def fmt(v):
 return 'NA' if math.isnan(v) else f'{100*v:+.2f}'
S=defaultdict(list)
for row in csv.DictReader(open('events.csv')):
 t=row['ticker'];c=row['cycle'];row.update(revenue=float(row['revenue']),profit=float(row['profit']),base=int(row['base']))
 S[t,c].append(row)
RULES=['all','grow','both','accel','mom','both_mom','accel_mom']
rows=[]
for (t,c),es in S.items():
 p=P[t];d=list(p);gprev=None
 for k,e in enumerate(es):
  if k==0: continue
  b=es[k-1]
  i=bisect.bisect_right(d,e['date']); pre=bisect.bisect_left(d,e['date'])-1; start=d[i]
  g=e['revenue']/b['revenue']-1
  mom=r(p,d[pre-63],d[pre])
  e.update(i=i,entry=start,rev_growth=g,profit_change=e['profit']-b['profit'],mom_value=mom,
    all=True,grow=g>0,both=g>0 and e['profit']>b['profit'],accel=None if gprev is None else g>gprev,mom=mom>0)
  e['both_mom']=e['both'] and e['mom'];e['accel_mom']=None if e['accel'] is None else e['accel'] and e['mom']
  gprev=g
  e['r21'],e['r63'],e['r126']=[r(p,start,d[i+n]) for n in (21,63,126)]
  e['b1'],e['b2']=[r(P[b],start,d[i+63]) for b in BENCH[t]]
  e['dd63']=dd([p[x] for x in d[i:i+64]])
  rows.append(e)
print('EVENTS date ticker cycle rev profit qoq mom accel both r21 r63 r126 b1 b2 dd63')
for e in rows:print(e['date'],e['ticker'],e['cycle'],e['revenue'],e['profit'],fmt(e['rev_growth']),fmt(e['mom_value']),e['accel'],e['both'],*[fmt(e[k]) for k in ['r21','r63','r126','b1','b2','dd63']])
print('\nGROUPS (all rules common eligible events; old/new and across firms local returns)')
for c in ['old','new']:
 for rule in RULES:
  cohort=[e for e in rows if e['cycle']==c and e['accel'] is not None]
  yes=[e for e in cohort if e[rule]];no=[e for e in cohort if not e[rule]]
  def avg(es,k):
   vs=[e[k] for e in es if not math.isnan(e[k])];return fmt(statistics.mean(vs)) if vs else 'NA'
  def diff(es,k):
   vs=[e['r63']-e[k] for e in es if not math.isnan(e[k])];return (fmt(statistics.mean(vs)) if vs else 'NA',len(vs))
  print(c,rule,len(yes),len(no),avg(yes,'r63'),avg(no,'r63'),diff(yes,'b1'),diff(yes,'b2'))
print('\nPORTFOLIO nonoverlap active vs 0 yield cash; all start second event, end +63 after last; 10/25bp per side, liquidation')
for (t,c),es in S.items():
 p=P[t];d=list(p);eligible=es[2:];a=eligible[0]['i'];z=eligible[-1]['i']+63
 changes={e['i']:e for e in eligible}
 for rule in RULES:
  out=[]
  for cost in (.001,.0025):
   w=1.; prev=False; path=[1.];active=0;tr=0
   for i in range(a,z+1):
    if i>a and prev:
     w*=p[d[i]]/p[d[i-1]];active+=1
    target=False if i==z else changes[i][rule] if i in changes else prev
    if target!=prev:
     w*=1-cost;tr+=1
    path.append(w);prev=target
   out.extend([fmt(w-1),fmt(dd(path)),f'{active/(z-a):.3f}',str(tr)])
  print(t,c,rule,*out)
 print('BENCH',t,c,d[a],d[z],*[fmt(r(P[b],d[a],d[z])) for b in BENCH[t]])
print('\nINDEPENDENT TradeForce dated reports; entry first session strictly after date; forward returns 63/126')
for event in ['2018-09-26','2018-12-04','2019-08-08','2020-02-18','2023-07-05','2023-10-13','2023-12-30']:
 for t in BENCH:
  p=P[t];d=list(p);i=bisect.bisect_right(d,event)
  print(event,t,d[i],fmt(r(p,d[i],d[i+63])),fmt(r(p,d[i],d[i+126])),fmt(r(P[BENCH[t][0]],d[i],d[i+63])))
```

### audit.py
```python
import contextlib,io,math,re,xml.etree.ElementTree as E,json
with contextlib.redirect_stdout(io.StringIO()): import study as s
from datetime import datetime
from zoneinfo import ZoneInfo
def nav(t):
 raw=open('naver_'+t+'.xml','rb').read().decode('cp949'); raw=re.sub(r'<\?xml[^>]+\?>','',raw).strip()
 return {datetime.strptime(x.get('data').split('|')[0],'%Y%m%d').date().isoformat():float(x.get('data').split('|')[4]) for x in E.fromstring(raw).findall('.//item')}
def raw(t):
 j=json.load(open('price_'+t+'.KS.json'))['chart']['result'][0]; return {datetime.fromtimestamp(d,ZoneInfo(j['meta']['exchangeTimezoneName'])).date().isoformat():p for d,p in zip(j['timestamp'],j['indicators']['quote'][0]['close']) if p}
p=raw('000660');n=nav('000660');d=list(s.P['000660.KS']);diff=0;endpt=0
for e in s.rows:
 if e['ticker']!='000660.KS':continue
 i=e['i'];a,b=d[i],d[i+63]; vals=[s.r(p,a,b),s.r(n,a,b),e['r63']]
 changed=[v for v in (a,b) if p[v]!=n[v]]
 endpt+=len(changed);diff+=int(bool(changed))
 print(e['date'],a,b,*(s.fmt(v) for v in vals),changed)
print('SK event raw divergences',diff,endpt)
# independent wealth via product of contiguous entry-to-entry returns, transaction charges
print('INDEPENDENT PORTFOLIO / equal-average-exposure daily rebalance costless (comparison, practical cost excluded)')
for (t,c),es in s.S.items():
 p=s.P[t];d=list(p);es=es[2:];a=es[0]['i'];z=es[-1]['i']+63
 for rule in s.RULES:
  w=1.;tr=0;prev=False;active=0
  for i,e in enumerate(es):
   end=es[i+1]['i'] if i+1<len(es) else z
   if e[rule]!=prev:tr+=1
   prev=e[rule]
   if prev:
    w*=p[d[end]]/p[d[e['i']]];active+=end-e['i']
  tr+=int(prev);w*=.999**tr
  expo=active/(z-a)
  pstatic=math.prod(1+expo*(p[d[i]]/p[d[i-1]]-1) for i in range(a+1,z+1))
  print(t,c,rule,s.fmt(w-1),s.fmt(pstatic-1),tr)
```

### sensitivity.py
```python
import contextlib,io,math
with contextlib.redirect_stdout(io.StringIO()): import study as s
for (t,c),es in s.S.items():
 p=s.P[t];d=list(p);es=es[2:]
 for h in (0,21,63,126):
  z=es[-1]['i']+h;a=es[0]['i']
  if z>=len(d):continue
  results=[]
  for rule in ('all','mom','both_mom','accel_mom'):
   w=1.;prev=False;active=0;tr=0
   for i,e in enumerate(es):
    end=es[i+1]['i'] if i+1<len(es) else z
    if e['i']>=z: break
    target=e[rule]
    if target!=prev:tr+=1
    if target:w*=p[d[end]]/p[d[e['i']]];active+=end-e['i']
    prev=target
   tr+=int(prev);w*=.999**tr
   results.append(s.fmt(w-1))
  print(t,c,h,d[z],*results)
```

### 실제 출력 (비용 단위 및 정의는 본문; 'TradeForce' 출력 라벨 오기=TrendForce)
```text
EVENTS date ticker cycle rev profit qoq mom accel both r21 r63 r126 b1 b2 dd63
2017-03-23 MU old 4.65 0.894 +17.13 +28.06 None True -5.07 +11.61 +26.87 +4.47 +8.26 -8.28
2017-06-29 MU old 5.57 1.65 +19.78 +13.12 True True -5.09 +31.71 +37.71 +4.42 +14.00 -14.12
2017-09-26 MU old 6.14 2.37 +10.23 +7.29 False True +9.46 +14.53 +40.58 +7.45 +8.59 -19.69
2017-12-19 MU old 6.8 2.68 +10.75 +21.59 True True -3.93 +18.49 +24.81 -2.98 +3.91 -15.96
2018-03-22 MU old 7.35 3.31 +8.09 +39.72 False True -13.10 +5.33 -17.47 +6.95 +2.39 -17.40
2018-06-20 MU old 7.8 3.82 +6.12 -3.11 False True -8.66 -22.51 -47.38 +7.05 +0.62 -29.78
2018-09-20 MU old 8.44 4.33 +8.21 -23.56 True True -11.13 -32.23 -9.88 -17.08 -20.87 -33.74
2018-12-18 MU old 7.91 3.29 -6.28 -22.26 False False +7.83 +32.51 +5.86 +12.28 +25.14 -11.94
2019-03-20 MU old 5.84 1.62 -26.17 +18.04 False False -1.34 -22.37 +13.25 +3.91 -2.03 -26.28
2019-06-25 MU old 4.79 0.84 -17.98 -18.15 True False +28.21 +33.56 +49.62 +2.93 +10.68 -13.48
2019-09-26 MU old 4.87 0.561 +1.67 +33.56 True False +12.68 +25.04 +3.03 +9.83 +22.61 -8.79
2019-12-18 MU old 5.14 0.491 +5.54 +4.99 True False +8.51 -29.86 -6.20 -29.77 -25.15 -42.54
2017-04-25 000660.KS old 6.29 2.47 +16.48 +6.61 None True +6.15 +22.91 +53.45 +10.23 +12.95 -11.51
2017-07-25 000660.KS old 6.69 3.05 +6.36 +46.44 False True +2.40 +24.85 +6.53 +5.80 +14.80 -12.01
2017-10-26 000660.KS old 8.1 3.74 +21.08 +15.40 True True +5.99 -5.48 +7.19 +2.23 -5.33 -16.97
2018-01-25 000660.KS old 9.03 4.47 +11.48 -13.35 False True +1.72 +11.92 +10.20 -3.27 +5.14 -11.47
2018-04-24 000660.KS old 8.72 4.37 -3.43 +15.14 False False +15.05 +4.25 -11.89 -5.02 -7.05 -15.53
2018-07-26 000660.KS old 10.37 5.57 +18.92 -4.62 True True -4.30 -20.67 -9.59 -11.65 -9.45 -25.03
2018-10-25 000660.KS old 11.42 6.47 +10.13 -26.14 False True +5.82 +9.91 +23.53 +8.61 +10.90 -21.34
2019-01-24 000660.KS old 9.94 4.43 -12.96 -0.85 False False -6.17 +5.90 +3.08 +1.33 +3.26 -13.95
2019-04-25 000660.KS old 6.77 1.37 -31.89 +17.16 False False -15.90 -2.04 +4.33 -4.20 +3.59 -21.81
2019-07-25 000660.KS old 6.45 0.638 -4.73 -4.20 True False -8.52 +2.13 +19.94 +1.43 +7.67 -10.03
2019-10-24 000660.KS old 6.84 0.473 +6.05 +1.17 True False -1.45 +19.35 +1.68 +7.45 +16.86 -9.12
2020-01-31 000660.KS old 6.93 0.236 +1.32 +14.60 False False -2.01 -12.99 -13.62 -10.28 -13.35 -34.29
2023-03-28 MU new 3.69 -2.31 -9.78 +21.23 None False +1.50 +1.45 +3.01 +9.56 +16.36 -12.99
2023-06-28 MU new 3.75 -1.9 +1.63 +11.93 True True +11.18 +1.54 +34.16 -1.84 -3.76 -11.18
2023-09-27 MU new 4.01 -1.43 +6.93 +1.91 True True +0.86 +32.12 +91.40 +11.69 +22.59 -8.09
2023-12-20 MU new 4.73 -1.23 +17.96 +18.12 True True +3.18 +37.21 +65.47 +10.30 +31.06 -10.91
2024-03-20 MU new 5.82 0.793 +23.04 +15.62 True True -0.57 +27.15 -17.10 +4.61 +17.05 -16.59
2024-06-26 MU new 6.81 0.332 +17.01 +20.60 False False -18.37 -16.83 -31.94 +5.07 -2.41 -36.89
2024-09-25 MU new 7.75 0.887 +13.80 -33.33 False True -1.68 -18.16 -20.63 +5.43 -0.23 -23.21
2023-04-26 000660.KS new 5.088 -3.402 -33.68 -6.13 None False +22.30 +39.33 +42.40 NA +8.59 -7.46
2023-07-26 000660.KS new 7.306 -2.882 +43.59 +27.61 True True -6.53 -2.73 +7.52 NA -3.82 -11.17
2023-10-26 000660.KS new 9.066 -1.792 +24.09 +9.35 False True +9.74 +13.59 +46.31 +10.32 +11.07 -8.01
2024-01-25 000660.KS new 11.306 0.346 +24.71 +11.83 True True +16.18 +28.30 +42.55 +10.22 +6.07 -9.45
2024-04-25 000660.KS new 12.43 2.886 +9.94 +26.30 False True +10.07 +6.38 +8.98 +4.31 +6.08 -21.62
2024-07-25 000660.KS new 16.423 5.469 +32.12 +21.66 True True -8.76 -4.85 +6.02 -9.39 -27.53 -23.49
2024-10-24 000660.KS new 17.573 7.03 +7.00 -10.96 False True -11.94 -0.90 -6.86 -2.66 -5.62 -21.00

GROUPS (all rules common eligible events; old/new and across firms local returns)
old all 22 0 +4.15 NA ('+4.27', 22) ('+1.11', 22)
old grow 15 7 +2.49 +7.71 ('+3.51', 15) ('+0.78', 15)
old both 11 11 +3.26 +5.04 ('+2.57', 11) ('+1.01', 11)
old accel 10 12 +4.20 +4.11 ('+7.52', 10) ('+2.71', 10)
old mom 13 9 +5.45 +2.28 ('+5.77', 13) ('+2.85', 13)
old both_mom 6 16 +14.91 +0.12 ('+10.93', 6) ('+8.51', 6)
old accel_mom 6 16 +9.88 +2.00 ('+11.35', 6) ('+5.40', 6)
new all 12 0 +8.57 NA ('+5.23', 11) ('+4.36', 12)
new grow 12 0 +8.57 NA ('+5.23', 11) ('+4.36', 12)
new both 11 1 +10.88 -16.83 ('+7.94', 10) ('+6.06', 11)
new accel 7 5 +16.96 -3.18 ('+15.98', 6) ('+11.01', 7)
new mom 10 2 +12.19 -9.53 ('+8.82', 9) ('+6.55', 10)
new both_mom 9 3 +15.41 -11.96 ('+12.65', 8) ('+8.88', 9)
new accel_mom 7 5 +16.96 -3.18 ('+15.98', 6) ('+11.01', 7)

PORTFOLIO nonoverlap active vs 0 yield cash; all start second event, end +63 after last; 10/25bp per side, liquidation
MU old all +27.84 -53.66 1.000 2 +27.46 -53.66 1.000 2
MU old grow -7.26 -60.07 0.717 4 -7.81 -60.19 0.717 4
MU old both +4.98 -49.89 0.540 2 +4.67 -49.97 0.540 2
MU old accel +5.86 -42.54 0.542 8 +4.59 -42.66 0.542 8
MU old mom +47.48 -42.54 0.632 6 +46.16 -42.54 0.632 6
MU old both_mom +98.66 -24.96 0.358 2 +98.07 -24.96 0.358 2
MU old accel_mom +29.51 -42.54 0.358 6 +28.35 -42.54 0.358 6
BENCH MU old 2017-06-30 2020-03-23 -2.73 +34.34
000660.KS old all +29.35 -38.51 1.000 2 +28.96 -38.51 1.000 2
000660.KS old grow +10.95 -38.29 0.637 6 +9.96 -38.48 0.637 6
000660.KS old both +10.67 -38.29 0.446 4 +10.01 -38.48 0.446 4
000660.KS old accel -9.44 -38.51 0.364 6 -10.25 -38.88 0.364 6
000660.KS old mom +21.13 -34.29 0.553 8 +19.68 -34.29 0.553 8
000660.KS old both_mom +14.34 -19.11 0.178 2 +14.00 -19.11 0.178 2
000660.KS old accel_mom +12.25 -17.52 0.188 4 +11.58 -17.77 0.188 4
BENCH 000660.KS old 2017-07-26 2020-05-06 -15.34 +6.91
MU new all +40.44 -43.73 1.000 2 +40.02 -43.73 1.000 2
MU new grow +40.44 -43.73 1.000 2 +40.02 -43.73 1.000 2
MU new both +68.52 -31.76 0.832 4 +67.51 -31.97 0.832 4
MU new accel +106.34 -16.59 0.665 2 +105.72 -16.59 0.665 2
MU new mom +71.62 -43.73 0.832 2 +71.10 -43.73 0.832 2
MU new both_mom +106.34 -16.59 0.665 2 +105.72 -16.59 0.665 2
MU new accel_mom +106.34 -16.59 0.665 2 +105.72 -16.59 0.665 2
BENCH MU new 2023-06-29 2024-12-26 +40.07 +69.13
000660.KS new all +61.82 -36.60 1.000 2 +61.33 -36.60 1.000 2
000660.KS new grow +61.82 -36.60 1.000 2 +61.33 -36.60 1.000 2
000660.KS new both +61.82 -36.60 1.000 2 +61.33 -36.60 1.000 2
000660.KS new accel +31.58 -24.97 0.490 6 +30.40 -25.19 0.490 6
000660.KS new mom +63.28 -36.60 0.827 2 +62.79 -36.60 0.827 2
000660.KS new both_mom +63.28 -36.60 0.827 2 +62.79 -36.60 0.827 2
000660.KS new accel_mom +31.58 -24.97 0.490 6 +30.40 -25.19 0.490 6
BENCH 000660.KS new 2023-07-27 2025-01-31 NA -24.59

INDEPENDENT TradeForce dated reports; entry first session strictly after date; forward returns 63/126
2018-09-26 MU 2018-09-27 -29.83 -6.09 -14.27
2018-09-26 000660.KS 2018-09-27 -17.27 +7.21 -12.05
2018-12-04 MU 2018-12-06 +3.61 -7.25 +3.79
2018-12-04 000660.KS 2018-12-05 +0.45 -4.51 +3.15
2019-08-08 MU 2019-08-09 +16.57 +38.08 +6.17
2019-08-08 000660.KS 2019-08-09 +13.78 +44.77 +10.48
2020-02-18 MU 2020-02-19 -24.79 -25.99 -13.20
2020-02-18 000660.KS 2020-02-19 -21.45 -30.63 -12.69
2023-07-05 MU 2023-07-06 +11.45 +35.74 -3.07
2023-07-05 000660.KS 2023-07-06 +5.01 +20.07 NA
2023-10-13 MU 2023-10-16 +20.72 +68.79 +8.75
2023-10-13 000660.KS 2023-10-16 +6.67 +47.46 +4.10
2023-12-30 MU 2024-01-02 +55.62 +66.33 +10.23
2023-12-30 000660.KS 2024-01-02 +26.05 +64.45 +3.35
```

### 원본 해시
```text
707b2665e72098ddc5153c413ada461f613456a67efd8183abb569c8855e7d29  price_000660.KS.json
efa74d3842d27656d6e785602d8eea5414be6cbf8dedbe0bd9f1a8016aca074c  price_005930.KS.json
b09933e13729e6bc72a20edf336819d0642f65907ae2544ce66d23197692d9ba  price_069500.KS.json
8574ac378e962463fe279a6817975ee98ff9a4f380ff2a9f0e81a6726c2bbd83  price_MU.json
9f3686f76db5d31ee621cc94f9ed7ce9820d8c21b6a84eb68c016a218b30a28c  price_SMH.json
8edf2f98eb90082d7955d432f7416958e54438426d3c64be759101642fe91a7e  price_SPY.json
85f6009881f4f1088e9a05e16ddb2703006895090bf92ac69af21ba9f6f2f246  naver_000660.xml
5685aef3c45314862f7a209cf28c85bb1c7340d87f7e4b9f9ba99d0924128fd4  naver_005930.xml
caec90d247a5d61293c3d6af961a236e7d184d1ce0ea6c6302a0ae3de939bf80  naver_069500.xml
b1f6dfbd58e99afc1fb844c4183ad1da648e9e22f88c907f2fb0d99e32caaa09  mu_subs.json
a698823fd0270dc197924afba1cc09d15dcb13dbf09d45dd0fb93c0f429ee2e5  mu_subs_old.json
3fa636e9b2d1c3bc9f8df30000a7423cd418b7b4d55e0dd3e6d563fda8869680  mu_facts.json
```
