# AI IV — R3-D4c-3A 과거 시장자료 대입 실증 v0.1

기준 2026-12-28 KST / 시작 HEAD e7cd68ace72b42e9947c0dfd7f560c01bf82864e / UDRP-alpha.4 전문·운영표준 적용. **사용자 확정: 과거 실자료를 넓게 대입하여 전략별 결과를 검증하고 누적한다.** 기존 합성 테스트는 오류/회귀 검사용이며 실제 시장에서 경제적 성과를 입증하지 못한다. 본 회차에서 실제 과거 가격 자료로 제한적 실증을 실시했다. 재현 가능한 계산/비교는 deterministic 코드, Claude Pro는 해석 기본 가정(실 계정 시험 별도). 이 보고서는 역사적 조건부 연구이며 현재 투자 추천·우수 전략 확정이 아니다.

## 1. 이번 회차 실제 실행 범위

B 축: 동일한 투자 대상에 대해 매매 시점 및 보유/청산 정책의 조건부 수익/위험을 비교. 사용자 요구에 따라 합성만 하는 단계를 넘어 **17 ETF + 12개 미국 개별주식, 2006-01-03~2017-11-10**의 관측 역사 데이터에 11개 고정 전략과 2개 대조 정책(단순 보유, 현금), 4 비용, 3 부분기간+전체기간을 대입했다. 회차 내 계산 실행 전 고정한 코호트/전략을 데이터 성과에 맞춰 변경하지 않았다(독립 timestamp 등록기관에 등록한 것은 아님). 원천 일부의 초반 날짜를 확인한 뒤 전략 목록을 등록한 retrospective pilot이며, 진정한 blind holdout은 아님.
- 29개 데이터 파일, 원천 전체 행 189,165개, 공통 warm-up 포함 기간 대상 행 92,841개. 공통 유효 관측일 3,199, 29×3,199=92,771 행. 평가기간 2,983 open-to-open 관측 간격 × 29=86,507 자산-관측간격(같은 날짜 상관, 독립 표본 86,507개라는 뜻 아님). 부분기간 분석은 전체와 겹친다.
- 29×13×4×4=**6,032** asset-policy-period-cost 평가; 코호트 집계 416건. 10bps/편도 전체 기간의 11개 B 규칙 15,149 round trips 합계(동일 자산·시점 여러 전략 중복, 독립 거래·실제 주문 아님). 116 prefix checks, 6,032 거래/원장 산술 대조, 928 cash/buyhold 독립 확인, 4,524 비용 monotonic 확인 모두 통과. Native observation sensitivity 377개; ex-post exposure counterfactual 104개.
- A 축(기업/업종 투자 유인)·A+B 결합은 이 price-only 자료로 평가하지 않았다. 기업 당시 가용 재무/실적·거시/산업·PIT universe를 별도로 확보한 후 동일 execution을 고정하여 비교한다.
- P0: 출처/표본 날짜·결측·수정 여부·다음 관측 시점/거래비용·baseline·재현성. P1: cost sensitivity, 하방, coverage/현금·보유기간, 승률/순기대와 하방, regime 변화. P2: 더 많은 파라미터 및 복잡한 모델. 중요 P0 원주가/실시간/완전 달력·survivorship gate 미통과이므로 결과는 **수정 OHLC proxy 제한적 실증**이다.

## 2. 실제 자료 확보·출처 감사

- 원천: [Boris Marjanovic, Huge Stock Market Dataset](https://www.kaggle.com/borismarjanovic/price-volume-data-for-all-us-stocks-etfs/). 제공자 2017-11-10 마지막 업데이트, Date/Open/High/Low/Close/Volume/OpenInt, 배당·분할 수정가격 및 CC0 표기, 본인 데이터라고 명시. 공급자 소유/원천 거래소 권리 독립 법적 확인 없음. 과거 고정 파일의 제한적 내부 연구에만 이용했다. 공개 repo에는 raw OHLCV/가격 일렬/거래별 가격 기록 없음. 라이선스 표기 ≠ 거래소 권리 완전 검증.
- 실제 다운로드/조회: [masaok mirror @3397c3f](https://github.com/masaok/kaggle-boris-huge-stock-market-dataset/tree/3397c3fddd868ddf3d6539c302771dba2ccc788d) ETFs/ 및 Stocks/의 29개 원문 CSV 텍스트 전체 조회, SHA 기록. README/LICENSE 조회 실패. [neo-zhao mirror @8c717d3](https://github.com/neo-zhao/CMSC320_Final_Tutorial_Huge_Stock_Market_Dataset/tree/8c717d3e937d247f7c64918880b7e2cf49df280a)에서 SPY/AAPL/XLF 동일 Git blob SHA 검증. 이는 전송/자료 동일성 확인이며 원천 market truth의 독립 검증 아님. [scienclick/stocks](https://github.com/scienclick/stocks/tree/73aa4bfd85b35310ec7001afd45ae1648af77d37) README에서 동일 Kaggle 출처/Stocks·ETF 경로 확인.
- 추가 후보: [datasets/s-and-p-500](https://github.com/datasets/s-and-p-500/tree/397ffa818ccd9aa0fc50094b624488d04f0a31a7) README/datapackage ODC-PDDL, Shiller 월평균 1871~; 장기 가치/국면 연구용이지 월말 실제 체결가격이나 PIT 재무 빈티지가 아님. [French industry daily portfolios](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library/det_10_ind_port.html) 1926~ 공식 SIC 구성 및 산업수익률; 포트폴리오 연구 reference, 개별 OHLCV/체결 데이터 아님. 실제 개별 raw 및 라이선스 확인은 별도.
- [Johnbrick123/sp500-data @581cba1](https://github.com/Johnbrick123/sp500-data/tree/581cba13dd68e3aaa2f742123ab54b0eafed9e8c) README의 1970~ PIT membership, 1996~ OHLCV와 vendor/CRSP 비교·파케이 manifest는 유력 방법 참조. CRSP·Yahoo·Tiingo 등 원천 혼용 및 허용 범위, 정지 forward carry, 일부 시기 가격 basis/거래가능성 미검증. 재사용/다운로드 확정 금지. [WIKI PRICES 종료 안내 Zipline #2145](https://github.com/quantopian/zipline/issues/2145) 2018 이후 추가 갱신 중단/신뢰도 경고, old dataset을 실시간 데이터로 사용 못함.
- 검색: web 20 질의(데이터 12, 달력/결측 4, API 4), GitHub repo 5(2 zero), code 1; 5 repo pin 성공. 외부 file calls 39/37 success, 32 data blobs(29 primary + 3 mirror), 5 README/datapackage, README/LICENSE 2 failure. 프로젝트 14 path 조회 중 DL2 경로 오류 1 (정확한 investment-strategies 경로 복구; 14 성공 총), 추가 이전 HEAD 확인. 소스 코드 실행이나 라이브 API 호출 및 유료/인증 없음. 독립 자체 JS 계산을 실제 입력에 2회 실행(두 번째에 현금 비교 진단 추가).

### 2.1 데이터 품질: 다량 자료에도 결측이 있었다

29개 전체 시계열 정렬/중복 확인, 2005-02-25~2017-11-10 OHLC bounds/finite/positive price·nonnegative volume invalid 0. 공통 관측 union 3,202일, 3일 불합격:
| 날짜 | 확인된 결측/이상 |
|---|---|
| 2010-04-26 | 고정 12 개별주 전체 volume=0, ETF 자료 존재 |
| 2010-11-19 | CVX bar 없음; 시장 개장 확인 ([당시 시장 집계](https://www.advisor.ca/investments/market-insights/p-m-market-data-for-november-19-2010/)) |
| 2011-02-17 | 17 ETF 중 16개 bar 없음, QQQ 및 12 stock에는 존재; [당시 NASDAQ holiday schedule](https://www.nasdaqtrader.com/TraderNews.aspx?id=dn2010-030), [SPY 별도 historical table](https://finance.yahoo.com/quote/SPY/history/?filter=history&frequency=1d&interval=1d&period1=0&period2=1900000000) 정상 거래 근거 |

공통 표본에서 3일 제외, 그 직후 관측일 2010-04-27/2010-11-22/2011-02-18에는 전일 완료봉 불완전이므로 신규 판단/거래 금지(기존 노출 유지). 누락 가격/수익률 임의 보충 금지. 남은 구간은 '다음 관측 시가'이며 완전 거래일 달력의 next open이 아니라는 한계. 일부 interval이 복수 실제 session 포함; 샤프 단순 252 scaling은 근사. 가격 변동은 관측 가능한 endpoint로 이어지지만 누락 장중 손실/체결 기회를 알 수 없다. 공통 union도 공식 완전 달력으로 검증되지 않았으므로 정식 실행 gate 아님.
- asset별 valid native calendar(0 volume 제거, 해당 자체 gap 직후 trade block) vs 공통 calendar: 377 asset-policy 중 137개 CAGR 비영 차이, 129개가 >0.01pp, 최대 EEM ROC63 +0.910pp. 누락 몇 일도 지표·회전·성과를 바꾸므로 무시 금지. 3개 날짜 복구 및 실제 전체 달력·권리 조사 전 main validation 승격 금지.

## 3. 방법 사전 지정 및 구현

- 고정 미국 ETF(광범위 지수·9 sector·bond/gold): SPY, DIA, QQQ, IWM, EFA, EEM, XLB, XLE, XLF, XLI, XLK, XLP, XLU, XLV, XLY, TLT, GLD. 고정 12 개별주: AAPL, MSFT, IBM, JPM, BAC, XOM, CVX, WMT, KO, PFE, JNJ, GE. 대표성 위한 편의 선택이며 과거 당시 선정 기록/상폐 종목 없음; survivorship 및 사후 universe 편향 인정. 두 코호트 별도 보고, 미국 자산군 한정. 2005-02-25 이후 공통 데이터로 초기화하여 시점별 계산(>=200 bars); 구간 start에서 cash reset, 과거 warm-up만 사용. 부분기간 종료일의 관측 시가에 청산(그날 종가 미보유). 연수는 calendar elapsed days/365.2425. 단순 hold+cash 비교, 각 자산 initial capital 동일한 독립 sleeve, 코호트 전체 equity 평균 (초기 동일비중, 이후 포트폴리오 daily rebalance 없음).
- 결정: 완료된 앞 관측일 close/OHLC만 사용, 해당 지표가 null이면 현 포지션 유지. 다음 유효 관측 시가 proxy에 long 또는 cash로 변경, gap 직후 차단. 매수 비용 wealth/(1+c), 매도 wealth×(1−c), 보유 구간 adjusted open ratio. 편도 0/10/25/50bp 단일 합성 비용 all-in (실증 수수료/세금/spread 추정 아님), 현금 이자 0, 레버리지/공매/세금/환전/수량호가/limit/queue/일중 SL/TP 없음. 동일 수익 basis로 비교; 실제 수정주가로 주문할 수 없음. 수정주가 기준 자료의 corporate-action provenance 미확인. 소스 데이터가 배당·분할 조정이라고 기술하나 exact dividend/cash ledger는 아님. P0 원주가·행위·실제 venue/시점 확보 뒤 별도 실행 검증.
- 고정 규칙: BuyHold / Cash; SMA200(close>200SMA), SMA20_50(20>50), SMA50_200(50>200); RSI14 Wilder seed 첫14 변화, flat 50, 30 미만 진입·55 이상 종료 / 40 미만 진입·60 이상 종료; MACD(12/26 EMA SMA seed 및 9 signal SMA seed, MACD>signal); Donchian(완료 close>선행20봉 HIGH 진입, close<선행10봉 LOW 종료), Ichimoku(9/26/52, 현재 시점 기준 cloud는 26 전 계산값, close>upper 및 Tenkan>Kijun 진입, close<lower 또는 Tenkan<Kijun 종료), Bollinger(20 population SD 2σ lower 이탈 진입, mid 회복 청산), ROC63(close63봉전 초과), SMA200_RSI14(close>MA200 및 RSI<40 진입, RSI>=60 또는 close<=MA200 종료). 규칙 이름이 같은 모든 가능한 전략을 대표하지 않는다. 손실 최소/이익 최대 목표에 정해진 위험 한도 없음; 이 결과로 보편 가중치 채택 안 함.
- 비교는 **순 CAGR(연복리, %)·MDD(관측 시가 equity 최대낙폭, 양의 %)·round-trip 순승률·손익/보유기간·노출·회전·샤프**. 거래 승률은 완료 건별이며 BuyHold는 자산당 한 번으로 횟수 차이 큼. 거래당 산술수익/시간비용과 portfolio compounded 성과 구분. 기간 겹침 및 종목 상관 때문에 trade count=유효 독립 표본 아님.
- 독립 계산 [R3D4C3A_HISTORICAL_REPLAY_METHOD_v0.1.mjs](R3D4C3A_HISTORICAL_REPLAY_METHOD_v0.1.mjs), [R3D4C3A_HISTORICAL_REPLAY_AGGREGATES_v0.1.json](R3D4C3A_HISTORICAL_REPLAY_AGGREGATES_v0.1.json), [ETF 전체 평가](R3D4C3A_HISTORICAL_REPLAY_ETF_v0.1.csv), [stock 전체 평가](R3D4C3A_HISTORICAL_REPLAY_STOCK_v0.1.csv). SHA provenance로 동일 29개 파일 제공 시 독립 재현. raw를 커밋하지 않는다. 세부 결과 CSV는 6자리 반올림(코드는 전체 정밀도). 외부 패키지 설치·실행하지 않고 내부 JS. 

## 4. 실증 결과 — 전체 기간, 편도 10bp 비용

위 정의의 각 열 단위 %; MDD는 작을수록 하방 작음(관측 시가 기준). **과거 수정 주가 모형 결과이며 투자 추천이 아님.**

| 전략 | ETF CAGR | ETF MDD | ETF 승률 | 개별주 CAGR | 개별주 MDD | 개별주 승률 |
|---|---:|---:|---:|---:|---:|---:|
| BuyHold | 7.60 | 46.78 | 100.00 | 11.43 | 46.56 | 83.33 |
| Cash | 0.00 | 0.00 | — | 0.00 | 0.00 | — |
| SMA200 | 5.16 | 16.50 | 25.69 | 9.45 | 20.68 | 22.95 |
| SMA20_50 | 3.80 | 20.86 | 51.36 | 5.66 | 21.76 | 43.91 |
| SMA50_200 | 6.58 | 17.00 | 61.43 | 7.75 | 19.80 | 50.44 |
| RSI14_30_55 | 1.33 | 26.12 | 73.44 | 4.45 | 18.02 | 78.92 |
| RSI14_40_60 | 2.78 | 40.25 | 76.66 | 4.29 | 38.61 | 75.89 |
| MACD12_26_9 | 0.17 | 27.51 | 40.76 | 3.31 | 34.86 | 39.29 |
| Donchian20_10 | 1.70 | 18.08 | 44.48 | 5.96 | 19.10 | 43.28 |
| Ichimoku9_26_52 | 3.59 | 14.06 | 46.29 | 4.12 | 21.95 | 41.69 |
| Bollinger20_2_meanrev | 2.48 | 30.55 | 72.68 | 3.91 | 16.27 | 69.39 |
| ROC63 | 3.97 | 21.35 | 39.27 | 5.01 | 28.13 | 32.89 |
| SMA200_RSI14 | 2.06 | 6.17 | 58.78 | 1.90 | 6.28 | 53.33 |

- 11개 규칙 중 전체 기간 두 코호트에서 BuyHold CAGR 초과 0/22. 그러나 모든 11 rules가 두 코호트에서 해당 full-period MDD를 낮춤(22/22), 노출도 달라 진정한 risk-adjusted 우월성 확정 불가.
- ETF RSI14_40_60 승률 76.66%, CAGR 2.78%, MDD 40.25%, 557회, 노출 38.49%. SMA200 승률 25.69%, CAGR 5.16%, MDD 16.50%, 802회, 노출 72.28%. 승률만으로 판단하면 순위 반전. Stock SMA200 승률 22.95%·CAGR 9.45%·MDD 20.68%, RSI30/55 승률 78.92%·CAGR 4.45%·MDD 18.02%·노출 15.0%. 평균 이익/손실 크기와 누적·위험·노출·표본수 동반.
- 코호트 단순 보유 MDD ETF 46.78%, stock 46.56%. 기술정책들 MDD 차이는 노출이 낮은 데서도 나옴. ex-post exposure matched counterfactual(각 sleeve의 실제 시간 노출 비율만큼 처음부터 buyhold, 나머지는 cash, 거래비용 동일, 10bp) 진단: ETF SMA50/200 6.58% vs 6.15%, MDD 17.00 vs 36.71%; ETF Ichimoku 3.59 vs 4.94%, MDD 14.06 vs 29.36%; Stock RSI30/55 4.45 vs 2.61%, MDD 18.02 vs 9.41%; Stock SMA200+RSI 1.90 vs 2.98%, MDD 6.28 vs 8.87%. ex post weights를 사용했으므로 **실행 가능한 ex-ante benchmark 또는 동일 volatility/자본 노출 비교가 아니다**. 위험을 줄이는 방향과 수익을 높이는 방향의 차이 파악. 이후 ex-ante 위험 목표 및 cash/rebalance 정책 미리 고정, exposure/turnover를 맞춘 random timing/block bootstrap, OOS 확인.

### 4.1 시장 구간 격차

기간마다 독립 reset 후 10bp CAGR (%). 전체기간 결과와 부분기간 재투자 연결이 아니고, 범위·중첩에 주의.

| 코호트/기간 | BuyHold | SMA50/200 | SMA200 | RSI40/60 | Ichimoku | MACD |
|---|---:|---:|---:|---:|---:|---:|
| ETF 2006-09 | 1.56 | 6.69 | 5.03 | -3.85 | 5.09 | -3.35 |
| ETF 2010-13 | 12.78 | 7.44 | 5.86 | 7.32 | 3.93 | 3.02 |
| ETF 2014-17 | 9.58 | 6.02 | 4.82 | 5.83 | 2.10 | 0.92 |
| Stock 2006-09 | 4.88 | 3.76 | 4.64 | -0.99 | 0.53 | -1.38 |
| Stock 2010-13 | 13.48 | 9.04 | 7.65 | 7.27 | 7.48 | 5.53 |
| Stock 2014-17 | 10.76 | 6.59 | 5.15 | 6.76 | 2.92 | 2.76 |

- ETF 2006–09에서 11개 중 6개가 buyhold CAGR 초과; 이후 두 구간 0/22, 개별주 각 부분구간 0/33. 전체 66 코호트-policy-부분기간 중 6개 초과(동일 관측 상관, 유의성 아님). 2006–09를 금융위기를 포함하는 고정 시기라 부르며 사후 국면 변수로 매수하지 않는다.
- 테스트 당시 아닌 사후 선정된 역사 구간고정의 비교이며 2020 코로나/2022 인플레이션·금리/2025–26 및 한국 시장은 데이터 미포함. 다음 표본에서 전략 파라미터 재최적화 없이 재현해야 한다.

### 4.2 비용 민감도 — 동일 ETF MACD 정책

| 편도 가정 비용(bp) | CAGR % | 관측 MDD % |
|---:|---:|---:|
| 0 | 2.25 | 25.69 |
| 10 | 0.17 | 27.51 |
| 25 | -2.87 | 34.09 |
| 50 | -7.73 | 62.10 |

동일 2,095 round trips, 0bp +2.25% → 25bp −2.87%; 50bp −7.73%. 개별주 MACD +5.33%→−4.36% (0→50bp). 단순 cross vs 다른 MACD 전략 전체의 결론이 아님. ETF SMA50/200 140회, +6.73→+6.00%. 회전/비용·세금 vintage·실제 스프레드·슬리피지의 우선 정확도를 높인다.

## 5. 실제 역사자료 연구를 지속 개선하는 구조 (사용자 요구)

**각 연구 꼭지가 실제 자료를 만나야 한다.** data → 명세/calculation test → 실제 point-in-time historical cohort replay → 시간순 검증 → 표본/국면·비용/실행 stress → 실제 업무별 제한 실증 → 변화 관리. 단순 수식 검산으로 종료 금지. 무수한 데이터가 존재한다는 것과 모든 과거 시점의 데이터가 현재 접근 가능·당시 가용·권리 충족이라는 것은 구별한다. 
- A 후보 선정 검증: 날짜별 종목/업종 및 상폐·분할, 그 당시 공시·가이던스/실적·원천 filing ID와 실제 공개 시각, 금리/FX·수정 발표/expectations 별도 사건, 재무·가치 위험·가격 변동의 target 및 미래 기간 고정. C00 vs A-only 동일 B, 종목선택 성과; 비정상 거래/결측 제외 기록, 금융/비금융 별도.
- B 거래 판단 검증: fixed universe/setup별 chart-family(추세·모멘텀·평균회귀·변동성·가격구간·수급/선물)의 각 독립/조합 vs fixed entry/exit, 가격/수급/실제 orderbook available-as-of, entry/hold/exit 시간과 비용. 이번 price-only 11개는 초기 기준선이지 지표 17계열 전체 성능의 대리변수 아님.
- A+B: C00/A-only/B-only/A+B, 동일 역사기간·경제목표/실행/자본·위험 baseline; 공통 및 정책별 coverage, 투자기회·현금/미체결, 가중치 효과·상호작용. 날짜/기업별 correlated outcomes 및 multiple-screen PBO/DSR 별도. 초기 탐색 구간과 진정한 forward/OOS를 분리하고, OOS를 열어 반복 선택하면 그 구간도 연구 입력으로 지위 변경. 선택/기각 전체 trial ledger.
- 사용자 강조 최초 발표와 수정 발표: 같은 관측기간의 독립 publication event 각각, 실제 당시 기대치/공개 availability·거래가능 당시 raw 가격; 동시 발표 component는 동일 price response 한 번 집계; revised final data 이전 시점에 소급 금지. M2b는 별도 실제 사건 자료→시장 반응 및 exposure 검증 유지.
- 최근 시장 및 대규모 자료확보 API (실제 응답/credentials 별도 gate):
  - [KRX Open API](https://openapi.krx.co.kr/contents/OPP/INFO/service/OPPINFO004.cmd) 일부 지수/유가증권 일별 정보 2010-01-04부터 제공, 시장별 정책/권리 및 실제 응답 확인; [KRX historical](https://data.krx.co.kr/contents/RDC/DATAINFO/sub/historical.jsp) 일별·장중/호가/체결/투자자/시장조치와 구매·구독 범위; [license](https://openapi.krx.co.kr/contents/OPP/DATA/OPPDATA004.jsp). KRX actual data는 raw/수급/상폐/기업행위·session version P0; KIS period raw/adjusted REST 및 실시간 WS [공식 API](https://apiportal.koreainvestment.com/apiservice-category) 호출 분할/응답 검산(공식 code는 직전 D4c2). 
  - [Alpaca V2 historical bar](https://docs.alpaca.markets/us/v1.4.2/reference/stockbarsingle-1) raw/split/dividend/spin-off adjustment 선택/페이지, use feed provenance/plan, V3 별도 raw [문서](https://docs.alpaca.markets/us/reference/stockv3bars), 당시 권리·안정성·범위·호가/체결 대조, 실제 호출 전 승인. 
  - A [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) CompanyFacts/Submissions night bulk, 원 filing accession/acceptance timestamp·revisions/units/contexts로 PIT 복원, 한국 DART, ECOS/FRED vintages (선행 R2·M1a) 추가. 데이터 bulk 확보 후 raw price PIT join, 공시·시장·권리 수용 조건. no credential, no fee, no actual order, no external package installation.
- 다음 R3-D4c-3B: 공식/적법한 2018~현재까지 새 시장표본과 KRX/KOSDAQ PIT·상폐·기업행위 포함, 실제 원주가/거래일·비용·quote trace 확보 후 검증. 승인 및 권리 gate 막히면 공개 역사 자료로 허용 범위의 추가 데이터 audit/모형 검증만; 현행 실거래 수익성을 과장하지 않는다. M2b는 A exposure와 B 최초/정정 event impact 독립 실증 동급 우선. R3-D5 결합/모의운용, R1-B Claude Pro 및 R2-B2 API actual gate 유지.
