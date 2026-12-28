# R3-D4c-3B.1 — 복수 신호 결합과 완결 매매정책: 실제 역사자료 1차

기준일 2026-12-28 KST | UDRP-alpha.4 및 투자 연구 운영 표준 적용 | D2 소스 검사 + D3 제한 실제 수정 OHLCV 자체 대입(독립 재현/실거래 검증 아님).

상위: [D4c-3A](AI_INVESTMENT_OFFICE_HISTORICAL_REPLAY_R3D4C3A_v0.1_20261228.md), D4c-1/2, D4b-1X/1Y, DL2. 사용자 확정 변경: **단일 기술지표 전략을 실전 전략으로 취급하지 않는다. 서로 다른 역할의 여러 신호가 동일한 매매 가설을 지지하는지, 어떤 요소가 필수인지, 조건·수치·청산·보유기간의 조합을 연구한다.** 단일 신호는 대조군이다. A(종목/업종 선택·매수/매도/보유 유인)와 B(거래 시점·가격·기간·수량/위험) 독립, 이후 A+B 증분 비교 유지.

## 1. 판단 구조 및 우선순위
- P0: 유효한 시간/가격/거래가능성·data quality, 비용, 주문 및 위험 제한, 진입/청산/최대 보유기간의 완결 정책. 유효 거래량>0과 상대거래량 문턱값을 구별. actual turnover/spread/market capacity를 측정하지 못하면 체결 가능 판정 보류.
- P1: 전략 상태/시장 국면, fresh trigger(실제 행동 사건), 독립적인 확인/반증(거래활동/가격구조/수급 등), 위험 거리와 손익/보유 정책. 예: 상승추세 중 조정 회복 vs 추세 돌파 vs 횡보 평균회귀. 두 가격 기반 지표가 같다고 독립 증거 2개로 세지 않는다.
- P1/P2: 거래량과 VWAP/VP, 상대강도/시장폭, RSI/ROC/Stoch/CCI/MACD, EMA/ADX/Donchian/일목, BB/Keltner/ATR, OBV/MFI/CMF/누적 delta/order flow, 외인/기관/선물/OI/옵션, 다중 시간대 등 D4b 계열 연구 전체 활용. 전략별 역할 재정의. 본 회차는 OHLCV 사용 가능한 한정 부분; VWAP/수급/시장 지수/선물/매크로 등은 미포함.
- Guard(허용 조건), Trigger(진입 발생 사건), Confirmation(추가 정보), Veto(거부/보류), Risk and size, Exit and reentry를 분리. AND, k-of-n, 대안 조건, 조건부 순차, regime routing 비교; 같은 계열 중복 투표 및 무차별 전수 탐색 방지. 고정 임계값과 종목별/시장별 rolling percentile 및 분포의 안정성 비교.

## 2. 외부 근거 및 실제 확인
GitHub repository 4 query(2 zero), code 3 query(3 success); 공개 구현 5개 pinned, 18/18 원문 파일 접근, 데이터 blob 24/24. 웹 7 질의. 이전 연구 16개 문서 재확인(UDRP 전문 포함), 별도 자료 접근 기록. Github 코드 확인은 실행/검증이 아니다.
- [freqtrade](https://github.com/freqtrade/freqtrade/tree/f4941aaaa996008e721d07fa2319a82e1a92ee60): docs/hyperopt.md(guards/triggers 분리, 지속 신호 문제), docs/strategy-customization.md(RSI30 상향 교차·TEMA와 BB·TEMA 상승·volume>0 예는 RVOL 확인 아님), docs/backtesting.md(ROI/손절/장중 순서 가정), docs/lookahead-analysis.md, docs/stoploss.md. 설계·검증 개념 참고, crypto 성과를 주식에 대입하지 않음.
- [vectorbt](https://github.com/polakowo/vectorbt/tree/10651f528223db7f843ffeb3040730846972d0c7): vectorbt/indicators/factory.py run_combs, param_product; portfolio/base.py stops/TP. 다변수 탐색 및 장벽 후보 비교 참고. Apache2+Commons Clause 제약 및 별도 라이선스 확인 후 재사용 검토.
- [freqtrade-strategies](https://github.com/freqtrade/freqtrade-strategies/tree/0e5ccccd543c2b1311b6efe829f419237cb5a26f): LICENSE GPL3, user_data/strategies/multi_tf.py(RSI 시간대와 volume>0), hlhb.py(RSI50 교차와 EMA5/10 교차 등 동시 사건), Strategy005.py(현재봉 포함 rolling volume 4배·가격/RSI/fisher/Stoch 및 exit 후보, default type 불일치 의심; 실행 미검증). 동시 교차의 과도한 희소성 및 변수 정의 비교.
- [Multi-Strategy-Trading](https://github.com/dhruvvv-sh/Multi-Strategy-Trading/tree/3451967816a67eb7ac2aaaee572508b7259613cf): README, strategy_explainer.md, features_module.py, LICENSE Apache2. ADX EWM span14(고전 Wilder alpha1/14 아님), ATR SMA, BB sample std, volume 평균 현재봉 포함, typical price×volume rolling VWAP proxy(실제 거래체결 VWAP 아님). 같은 이름 지표의 산술을 독립 검증할 이유. 실행 미검증.
- [NostalgiaForInfinity](https://github.com/iterativv/NostalgiaForInfinity/tree/cb0d610d9cd8b2d9b7615b77a796ecb50ae8c0da): docs/nostalgia-for-infinity-x8-architecture.md, docs/trading-modes/trading-modes.md(시장/전략 유형별 진입·청산·position management). GPL3, docs-level 관찰, 실구현/성능 확증 아님.
- Lee & Swaminathan, *Price Momentum and Trading Volume* (2000): 거래량-모멘텀의 시간축별 조건 관계. Gervais/Kaniel/Mingelgrin, *The High-Volume Return Premium* (2001): 비정상 거래활동과 후속 성과의 학술 근거; 어느 것도 1.5×가 모든 전략의 필수 threshold라는 근거가 아님.
- Lo/Mamaysky/Wang (2000), *Foundations of Technical Analysis* 조건부 분포 차이와 거래 수익성 구분; Sullivan/Timmermann/White (1999) *Data-Snooping, Technical Trading Rule Performance, and the Bootstrap*; Bajgrowicz/Scaillet (2012) *Technical Trading Revisited: False Discoveries, Persistence Tests, and Transaction Costs*. 데이터 탐색·순비용·지속성 통제가 필수. 검색/문헌 결과를 자체 수익성 증명으로 사용하지 않는다.

## 3. 사전 명세와 실제 범위
24개 미국 개별주, 기존 12 AAPL/MSFT/IBM/JPM/BAC/XOM/CVX/WMT/KO/PFE/JNJ/GE vs 추가 12 PG/CAT/DIS/MCD/HD/INTC/CSCO/MRK/WFC/UNH/BA/UPS. [데이터 mirror 고정](https://github.com/masaok/kaggle-boris-huge-stock-market-dataset/tree/3397c3fddd868ddf3d6539c302771dba2ccc788d/Stocks), 253,142 전체 행, 준비 2005-02-25~2017-11-10 범위 76,847행. 3,202 union/3,200 intersection 날짜, 2010-04-26 전 24 종목 zero-volume, 2010-11-19 CVX 누락 → 두 날짜 격리; 다음 관측 개장일 2010-04-27, 2010-11-22 진입 차단; 보유 중 누락일 intraday touch 미확정. 2011-02-17은 24개 모두 존재. 2006-01-03~2017-11-10(2,984 open intervals ×24 =71,616), 2006~09/2010~13/2014~17 3부분+전체(겹침). 과거 미국 대형주 편향, 표본 사후 선택, 수정 OHLCV·원주가/기업행위·delist 미확증. 공개 열람과 재배포 구분, raw 저장 금지.

| 축 | 선택 |
|---|---|
| Fresh trigger 6 | 전 20/55봉 최고 고가 상향 돌파; Wilder RSI14 30/40 상향 교차; lower Bollinger20 k1.5/2(population SD) 재진입 |
| 종목 추세/강도 guard 3 | 돌파/RSI: 없음, 종가>SMA200, SMA50>SMA200; 횡보: 없음, ADX14 Wilder<20/<25 |
| 상대거래량 4 | 없음, ≥1, ≥1.5, ≤0.8; 이전 20 관측봉 평균 대비(현재 제외) |
| 가격 위치 확인 2 | 없음, CLV≥.65 (C−L)/(H−L); flat range 미가용 |
| 청산 4 | 20 관측봉 보유; 고정 SL5%/TP10%+max20; 직전 종가 ATR14×1.5/3+max20; ATR14×2/4+max20 |

144 진입 ×4 = 576 완결 정책(단순 대조 포함). 별도 10/25bp 한쪽 비용 가정. 완성된 전일 close 신호→유효 다음 open; 장벽 entry price 기준, 진입일 open 이후 활성, gap open 체결 proxy, intrabar touch, 동시 touch stop-first 및 target-first sensitivity. i+20/기간말 open 청산, 당일 재진입 없음. 자산별 같은 초기 금액 12 sleeve 전액 long 또는 cash, ATR에 따른 규모 조정/이자/레버리지 없음. 매수가 capital/(1+fee)·매도대금*(1-fee), 일별 close MDD 및 종료 open 처리; 주문장/스프레드/실제 세금/risk size 미포함.
 
실제 실행 관측: 주요 자산×정책×기간×비용 110,592건(24×576×4×2), cohort 9,216건; 고정 5관측일 event 진단 1,152건, 장벽 순서 민감도 864건, 짝지은 ablation 12,288건. full 10bp에서 1,096/1,152는 ≥20 completed & ≥8 active descriptive count gate 충족. 모든 행은 반복/상관된 계산이지 독립 실험 수가 아니다. 체크: 96 prefix, 55,296 cost monotonic, 120,960 roundtrip/ledger, 866,935 clock, 8 boundary fixture, 24 schema; 실시간 관측/외부 엔진 검산 아님. 24 group cells에서는 거래 0. 15/864 장벽 순서 민감, max 차이 +.072786pp. 장중 결측 미해결.
**세션 상태 중단으로 전 행 ledger 및 최초 실행 코드의 영속 저장이 되지 않았다.** [관측 집계·완결 조건·데이터 blob pin](R3D4C3B_COMBINATION_OBSERVATIONS_v0.1.json)은 보존한 실제 출력의 일부이며 원 실행 전체를 재현 실행한 것은 아니다. 독립 replay와 전 행 기록 보존이 다음 P0, 미검증 결과를 승격하지 않는다.

## 4. 관측 결과
full period, 10bps/side. 동일 trigger/guard/CLV/exit로 volume만 바꾼 paired comparisons. 한 코호트·유형·threshold마다 48쌍, 양쪽 모두 거래≥20 & active≥8/12 충족한 쌍에서 비교. Δ는 CAGR %p, 개선 count이지 p-value나 최적화 성공률 아님.

| 유형/상대거래량 | 기존 12 개선/비교; median Δ | 추가 12 개선/비교; median Δ |
|---|---:|---:|
| breakout >=1 | 2/48; -0.831 | 5/48; -0.398 |
| breakout >=1.5 | 0/48; -2.270 | 0/48; -1.104 |
| breakout <=0.8 | 0/48; -1.565 | 0/48; -1.488 |
| pullback >=1 | 23/48; -0.012 | 15/48; -0.099 |
| pullback >=1.5 | 23/40; 0.102 | 7/40; -0.462 |
| pullback <=0.8 | 15/28; 0.085 | 5/33; -0.570 |
| range >=1 | 18/48; -0.117 | 1/48; -0.891 |
| range >=1.5 | 18/48; -0.267 | 4/47; -0.893 |
| range <=0.8 | 13/44; -0.315 | 5/48; -0.781 |
돌파 ≥1.5의 CAGR 개선 0/96; MDD magnitude median 변화 −1.178/−5.310%p지만 노출 −16.114/−15.615%p. 위험 완화가 추가 정보 때문인지 현금 비중 때문인지 구분 불가. RSI 회복 ≥1.5는 기존 +.102%p, 추가 −.462%p; 고정 필수 조건 채택하지 않는다. 낮은 거래량의 의미 역시 가설별 검증, 거래량 데이터 자체 및 거래가능성은 별도 P0.

동일 예시(연구용): RSI14 40 상향 교차 + 종가>SMA200, no CLV, SL5%/TP10%/max20.
|표본|RVOL|CAGR %|MDD %|승률 %|거래 수|평균 순거래 %|노출 %|
|---|---|---:|---:|---:|---:|---:|---:|
|prior|none|0.262|11.578|48.864|352|0.141|15.214|
|prior|>=1|0.336|7.839|47.391|230|0.195|9.989|
|prior|>=1.5|0.234|3.134|45.455|55|0.538|2.416|
|prior|<=0.8|0.101|3.484|53.750|80|0.218|3.762|
|expansion|none|0.977|7.597|52.199|341|0.451|14.879|
|expansion|>=1|1.144|7.203|53.097|226|0.661|9.674|
|expansion|>=1.5|0.235|2.603|48.387|62|0.612|2.904|
|expansion|<=0.8|0.423|3.531|56.044|91|0.623|4.206|
RVOL≥1 고정 시 청산만 바꾼 결과:
|청산|기존 12 CAGR/MDD %|추가 12 CAGR/MDD %|
|---|---:|---:|
|time20|0.626 / 9.696|0.669 / 10.121|
|fixed5/10|0.336 / 7.839|1.144 / 7.203|
|ATR1.5/3|-0.200 / 10.066|0.566 / 6.169|
|ATR2/4|0.241 / 9.326|0.588 / 7.469|
고정 SL 5%는 갭으로 인해 실제 최대손실 5% 보장 아님. 신호 사건 5일 net 평균도 별도: RSI40+SMA200 기존 none −.074%(585), ≥1 −.109%(305), ≥1.5 +.179%(62); 추가 +.319%(544), +.419%(281), +.239%(64). 돌파20+SMA200 none/≥1.5 기존 +.051/−.123%, 추가 −.146/−.186%. event 중첩, 작은 표본, 청산정책 성과와 구분.
전체 10bp CAGR buyhold(기존 11.427%, MDD46.748%; 추가 10.449%, MDD53.553%)를 넘은 0/1152. 투자노출 차이와 목표 차이, survivor 및 수정가격 제한 때문에 실전 불가능/전략 일반 기각으로 확대하지 않는다. 단기 스윙·전체 포트폴리오 목표의 risk, capital availability, 상대수익·현금 비교 필요.

## 5. 판단의 변경 및 다음 연구
- P0 사용자 방향을 정본에 규정: 다중 역할 완결 정책, 단일 기술지표는 대조; 거래량 자체 유효성·체결 가능성과 거래량 특징의 전략별 증분구별. UDRP 원문 변경 없음. 증거는 1차 후보 연구, 임계값 확정 0.
- P0 전 행 ledger/replay, raw/adjustment vendor reconciliation, 상폐·종목선정 as-of, 세션/기업행위, 거래권리 및 최신 데이터, 새로운 독립 기간(2018+ 후보)·한국 시장. KIS/Kiwoom/Alpaca/FSC 등의 기존 registry 유지; 실응답/권리 승인 후. 기존 결과 기반 재시험은 독립 OOS 아님.
- P1 비교설계: 동일 기준선/노출 또는 risk matched, 거래당 손익/기회당 순기대/MFE/MAE 및 turnover cost; 조건 AND vs 순차 vs 역할별 점수, 확인 누락 ablation·조합 상호작용; correlation/conditional mutual information 등 후보를 train-only 평가. 단일 threshold보다 안정 구간, 국면별·종목별 조건부, PBO/DSR·purged walk-forward·block uncertainty·실패 누적. 탐색 표본의 가장 높은 승률만 선택 금지.
- P1 실제 거래량/거래대금/스프레드+수급・시장폭/종목 시장 relative strength・MTF・일목/ADX/추세･다른 모멘텀/변동성・VWAP/volume profile・외인/기관/선물/옵션/사건 신호를 역할별 추가. trigger/guard/confirm/veto 다양성, 손절/익절/추적/신호 무효화/부분 청산·최대 보유기간과 risk-normalized sizing 공동 검증. intraday data 없으면 intraday 전략 실증하지 않음.
- M2b A 기업·업종 노출 및 최초/수정 event-time 영향 동급 우선, A-only/B-only/A+B 통합 D5 유지. 실제 계좌·주문·유료 API 계약·프로그램 설치/제품 구현 및 실제 권한 변경 없음. Claude Pro 운용 기본 후보 유지.
