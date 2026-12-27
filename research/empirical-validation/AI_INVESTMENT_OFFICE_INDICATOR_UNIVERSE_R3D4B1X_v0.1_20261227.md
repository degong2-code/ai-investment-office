# R3-D4b-1X — 기술적 분석·거래 판단 범용 지표 연구 지도 v0.1
2026-12-27 KST | UDRP-alpha.4, 운영표준 v0.3, 사용자 명시: 일목/RSI는 예시일 뿐, 수많은 지표·방법론을 보편적으로 조사. **A(대상 선택·가치/위험)와 B(실제 거래·타이밍·청산)는 독립 핵심.** 본 연구는 B를 확장하며 A 축을 축소하지 않는다. CLAUDE PRO 운영 기본 가정, 외부 프로그램 설치·실행, 실계좌/인증/비용/실거래 없음. 실제 데이터 권리/경제적 증분/PIT gate 유지.
## 1. 결정
한두 지표 먼저 채택 → **전체 지표 인벤토리 → 질문/데이터/시간/독립정보/위험/검증 우선순위로 분류 → 필요한 조합만 시험**으로 전환. 가격 기반 지표만 늘리지 말고 다른 정보 원천(시장 폭, 상대강도, 거래량·가격 분포, 수급, 주문흐름, 파생, 위험·보유 수명)을 추가한다. 17개 연구 계열·367개 이름/방법 표기, 9개 소스별 1,271개 목록 레코드를 작성. 숫자는 이름·변형·수학유틸·문서·소스파일·export·중복을 모두 포함한 실제 인벤토리이지 1,271개의 독립적인 지표나 모두 검증된 성과를 뜻하지 않는다. 367도 중복·기본 변환·전략/사후 평가 포함한 연구 카탈로그이며 모든 항목 개별 검증 아님. 초기 개별 검증에는 43개 OHLC 피처의 계산/상관 진단(아래)만 수행. 전체 universe를 지속적으로 업데이트하고 실제 중요 질문을 푸는 계열에 검증 자원 집중.
## 2. 기존 생태계의 실제 확인 범위
[기계 판독 카탈로그](R3D4B1X_INDICATOR_CATALOG_v0.1.json) — 고정 SHA / 경로, 원명, 원천 분류, 카운트 종류. 동일 raw identifier라도 라이브러리별 파라미터/seed/출력 정렬/variant가 다르면 독립 기록. 알고리즘 같은지 수학 확인 후 canonical family/variant/output에 연결. 레지스트리 수를 성과/독립 피처 수로 미승격.
| 원천 | 이번 관측 수 | 정확한 카운트 유형 |
|---|---:|---|
| TA-Lib | 259 | Cycle Indicators 9 / Math Operators 12 / Math Transform 15 / Momentum Indicators 69 / Overlap Studies 41 / Pattern Recognition 61 / Price Transform 6 / Statistic Functions 17 / Volatility Indicators 15 / Volume Indicators 14 |
| pandas-ta-classic | 305 | candles 65 / cycles 11 / math 31 / momentum 63 / overlap 49 / performance 3 / statistics 15 / trend 27 / volatility 20 / volume 21 |
| Tulip | 104 | SIMPLE 24 / INDICATOR 48 / OVERLAY 20 / MATH 12 |
| talipp | 57 | documented_indicator 57 |
| LEAN | 233 | root_source_file 169 / candle_source_file 64 |
| stock-indicators-dotnet | 95 | doc_page 95 |
| finta | 92 | uppercase_method 92 |
| technicalindicators-js | 121 | export 121 |
| bukosabino-ta | 5 | wrapper_group 5 |
pandas-ta-classic pinned _meta.py 동적 Category 스캔과 트리 대조: 305 public/noninternal module stems, 245 public top-level(5 candle top-level 포함), 60 하위 candle modules. README는 245+62 및 305 total unique라고 설명하나 중복 하위 포함 구분. TA-Lib pinned main website index 259, 61 candle pattern, 27 math; **259 모두 실행·release Python wrapper 지원 검증 아님**. Tulip C registry 104 중 math/simple 36, indicator/overlay 68; talipp catalogue 57 문서 항목; LEAN root C# 169+candle C#64에는 base/helper/enum 등이 포함되어 233 "지표"로 부르면 안 됨. stock-indicators-dotnet md 95에는 index/category page 등 포함. Finta uppercase methods 92, JS export 121(클래스/함수 중복), ta wrapper groups 5. 이 카운트의 합 1,271은 의도적으로 이질적인 source records. Qlib/Vectorbt/Claude Skill/KIS API는 별도 구현 연구로 catalog 레코드 수에 합산하지 않음.
### 2.1 코드/기능·재사용
- **TA-Lib** BSD-style(직전 회차 라이선스 직접 확인), C codegen/공식 함수 목록 read; MACD-V = EMA spread/ATR ×100 (raw MACD의 cross-price comparability 한계), Fractal 문서는 확인봉에 출력하고 display shift만 과거로 설정, CPR, SqueezeMomentum 원문까지 확인. pinned main 새 함수의 안정 release/wrapper 검증 필요. C library와 Python wrapper의 actual installed symbols/versions 별도.
- **pandas-ta-classic** MIT(직전 회차), _meta 자동 catalog 및 lookahead contract. DPO centered, Ichimoku chikou, VP(전체 구간 집계, causal mode 없음), stddevall 등 위험. VP default chronological slices(가격 bin 아님), sort_close=True closing-price bins이며 close 변화 방향으로 pos/neg 분류, 첫/변화없는 close volume 미집계. Value Area 미제공. 이 구현은 진짜 가격별 체결분포나 실제 buy initiated volume이 아님. Group registry 및 native deterministic baseline 후보, 함수별 표본 prefix/revision 테스트.
- **talipp** MIT: 57개 catalogue, add/update/remove/purge incl incremental architecture. 라이브 스트림 corrections로 마지막 봉 update 가능, 과거 수정은 replay/복원 별도; batch vs stream parity/seed/warmup test 우선. 기존 계산 코드 전면 재개발보다 pandas/TA-Lib 대조 및 talipp incremental 후보 병행.
- **LEAN** Apache-2.0: root/candle C# 목록, VolumeProfile/MarketProfile(rounded close bucket+bar volume, POC/VA 계산), IntradayVwap(실제 Trade Tick LastPrice×Quantity vs TradeBar HLC3×volume, fill-forward 제외, end-date reset), RelativeDailyVolume(현재 intraday cumulative/projected historical same clock), AdvanceDecline 및 McClellan(adv-decline fast/slow EMA; constituent coverage), ZigZag/ImpliedVolatility source inspection. 가격 bin 및 session reset은 explicit contract. 미국 stock만 아니라 multi-symbol/옵션/호가가 필요한 영역에서 좋은 참고; 전체 엔진·broker 연동 채택 이전 rights/운영 비용·실행 검증.
- **Stock Indicators .NET** Apache-2.0: 95 docs 중 색인 포함. zig-zag 문서 자체가 last line repaint 때문에 buffer/stream 미지원 경고, VWAP/price characteristics catalog. chart-only repaint와 confirmation event 별도.
- **Tulip, Finta** LGPL3(직접 LICENSE), 각각 C registry 및 Python method index. 라이선스 요구와 대조 계산에 유용하나 실제 실행 없음. **technicalindicators-js** MIT, 121 export(함수/클래스/패턴), **bukosabino/ta** MIT(직전 회차), wrapper groups. JS/브라우저 차트에서 참고, backend 표준 산식 및 vendor parity 필요.
- **Vectorbt** pinned LICENSE Apache2+Commons Clause (판매 제한), IndicatorFactory wrappers/parameters and named index, 연구 방법만 참고, 상업/호스팅 조건 해석 필요. **Qlib** MIT Alpha158/360 loader 직접 확인: 360 = 가격/거래량 계열의 60 lag×6, Alpha158 config kbar/normalized price/5 time windows rolling expressions. 'ROC'이 Ref(close,d)/close로 convention이 일반 ROC와 방향/척도 다름. 이름이 피처 정의가 아님. 대량 후보 생성만 참고; 대량 grid/snooping 방지.
- **Claude Trading Skills** (MIT 직전 회차): market-breadth-analyzer/relative-strength-ranker/market-top-detector/exit-manager SKILL 4개 및 실제 5 스크립트. Breadth scorer 6 component/고정 weights + missing component reweight; provenance no-future/stale check는 재사용 후보, 결측으로 가중치 바뀐 composite의 시계열 비교 금지. Rank RS 코드 as-of cut, declared universe/point_in_time/percentile tie midrank 및 current membership≠PIT 경고, 3/6/9/12m weights heuristic; FMP key/권리 미확증. Market top historical comparator는 historical component estimated values와 weighted RMS tolerance, probability calibration이 아님. Exit_manager highest_price, fixed stop, target/trailing/timeout/regime/cooldown은 상태 관리 참고; 결측 highest falls to entry, stop trigger 순서·실제 fill/비용 검증 필요. Claude Pro에 read-only 검증된 계산 결과 및 허용 필드 전달; 이들 기존 skill 가중치/threshold/투자 액션을 그대로 채택하지 않음.
## 3. 질문/기능별 지표 지도 (17 계열, 367 항목 표기)
P0 = 데이터 정의·시간·권리·인과성·실행/위험의 하드 게이트, P1 = 의사결정에 직접 유관한 정보 계열 증분 시험 우선, P2 = 복잡/사후/통계 모델 추가 연구. T 단기에서 B의 order-flow/execution이 P0가 될 수 있고 L 장기에서도 B 가격/위험 관리 독립. P1은 성능 입증/투자 추천이 아니라 이번 연구 순서. 모든 계열 공통 품질 기준. 일부 복수 이름/변형·derived features, 정책·평가 지표·변환 포함. 고유 개념 수 확정하지 않음. 각 항목은 후속 공식/소스/산식/데이터 게이트의 개별 검증 대상.
### F01 추세 방향·이동평균·평활 (25 항목 표기)
- 질문: 가격의 중심·방향과 추세 지속?
- 입력: 완료 가격봉; 연구 우선순위: P1
- 후보: SMA · EMA · WMA · VWMA · RMA/Wilder · DEMA · TEMA · T3 · TRIMA · HMA · KAMA · ALMA · MAMA/FAMA · FRAMA · VIDYA · ZLEMA · McGinley Dynamic · JMA · LSMA · Super Smoother · Ichimoku · Alligator · HiLo Activator · Rainbow MA · moving-average slope/cross
- 유의: 기간·seed·offset·adaptive 정의; 동시 MA 여러 개 중복

### F02 추세 강도·시장 국면 (17 항목 표기)
- 질문: 방향성 있는 추세인가 횡보인가?
- 입력: 완료 OHLC; 연구 우선순위: P1
- 후보: ADX · ADXR · DMI/+DI/-DI · DX · Aroon · Aroon Oscillator · Vortex · CHOP · Choppiness True Range Box · Kaufman Efficiency Ratio · VHF · regression R² · CTI · Hurst exponent · Momersion · Gator Oscillator · Hilbert trend mode
- 유의: ADX는 강도, +/-DI 방향; 추세/반전 전략별 조건부 평가

### F03 가격 모멘텀·추세 가속 (28 항목 표기)
- 질문: 상승·하락 속도·가속 및 지속성?
- 입력: 완료 가격봉; 연구 우선순위: P1
- 후보: ROC · ROCP · ROCR · Momentum · Log return · MACD · MACDEXT · MACDFIX · MACD-V · PPO · APO · TSI · TRIX · KST · Coppock · AO · AC · Schaff Trend Cycle · WaveTrend · PMO · SMI · BOP · Qstick · Derivative Oscillator · Inertia · Fisher Transform · Relative Vigor Index · Wilder Swing Index/ASI
- 유의: MACD/ROC 동족 변형 별도; 단위 정규화; 추세 강도와 모멘텀 구분

### F04 과열·침체·상대 가격 위치 (23 항목 표기)
- 질문: 현재 가격은 최근 범위에서 얼마나 치우쳤는가?
- 입력: 완료 OHLC; 연구 우선순위: P1
- 후보: RSI · Cutler RSI · Connors RSI · Laguerre RSI · RSX · StochRSI · Stochastic fast/slow/full · Williams %R · KDJ · CCI · CMO · Ultimate Oscillator · IBS · Disparity Index/BIAS · Z-score · percent rank · Bollinger %B · Elder Ray · DeMarker · Intraday Momentum Index · Psychological Line · QQE · RVI
- 유의: 과열/침체와 반전 확률은 다른 주장; %R/K, %B/z의 항등

### F05 가격 구조·지지저항·돌파 (17 항목 표기)
- 질문: 거래 구조상 기준 가격·돌파/이탈/무효화 후보?
- 입력: OHLC 및 확인시각; 연구 우선순위: P1
- 후보: Donchian Channel · previous high/low · 52-week high/low distance · Pivot Points (Classic/Fibonacci/Camarilla/Woodie/DeMark) · Central Pivot Range · Williams Fractal · Pivots High Low · ZigZag · Fibonacci retracement/extension · linear regression channel · trend lines · Price Channel · Highest/Lowest · SMC sweep · support/resistance zones · gap levels · prior session OHLC
- 유의: pivot 확정 지연, ZigZag repaint, 미래에 확정된 anchor 금지; 사후 이벤트 vs 현재 정보

### F06 변동성·밴드·압축·확장 (27 항목 표기)
- 질문: 움직임의 크기, 압축 후 확장, 변동 위험?
- 입력: OHLC/PIT; 연구 우선순위: P1
- 후보: True Range · ATR · NATR · ADR · historical volatility · realized return std · Parkinson · Garman-Klass · Rogers-Satchell · Yang-Zhang · Bollinger Bands · Bandwidth · Keltner Channels · TTM Squeeze/Squeeze Momentum · Squeeze Pro · STARC · Acceleration Bands · Mass Index · Chaikin Volatility · Relative Volatility Index · Ulcer Index · price range · gap risk · percentile volatility · HWC · Thermo · Aberration
- 유의: 변동성 ≠ 방향; 봉 변동/야간 gap·연율화/표준편차 정의; risk target

### F07 가격 기반 거래량·거래대금 (22 항목 표기)
- 질문: 거래 참여·추세 확인 또는 피로?
- 입력: 권리·시장·세션·실거래량/거래대금 확인된 OHLCV; 연구 우선순위: P1-데이터 게이트
- 후보: Relative Volume · Relative Daily Volume · Volume SMA/EMA · Volume Oscillator/PVO · OBV · Smoothed OBV · Chaikin A/D Line · Chaikin Money Flow · Chaikin Oscillator · MFI · Elder Force Index · Ease of Movement · Klinger Volume Oscillator · Price Volume Trend · Positive/Negative Volume Index · Volume Flow Indicator · Market Facilitation Index · turnover · value traded · volume dry-up · volume climax · up/down volume
- 유의: signed-price proxy는 매수/매도 주체나 aggressor 실측 아님; 장중 동일 시각·분할 대응

### F08 거래 가격 분포·체결 기준 가격 (16 항목 표기)
- 질문: 실제 거래가 집중된 가격·평균 체결가격·경매 구조?
- 입력: 거래별 price×size, tick/분봉 proxy 별도, 세션/anchor; 연구 우선순위: P1-데이터 게이트
- 후보: VWAP · Anchored VWAP · rolling VWAP · VWAP bands · Volume Profile · POC · VAH · VAL · HVN · LVN · TPO/Market Profile · Initial Balance · session range · Volume at Price · liquidity void · auction imbalance
- 유의: VWAP/VP proxy와 exact 구분·POC bin/tie/anchor; OHLCV만으로 실제 분포 불가능

### F09 호가·체결·주문흐름/시장 미시구조 (21 항목 표기)
- 질문: 즉시 거래 가능한 가격과 압력·체결 위험?
- 입력: tick trade/quote, aggressor or proxy, L1/L2 depth, sequence; 연구 우선순위: P0(T)/P1(S)-데이터 게이트
- 후보: Bid-ask spread · midpoint · microprice · depth imbalance · order flow imbalance · trade imbalance · volume delta · cumulative volume delta · volume footprint · bid/ask volume · stacked imbalance · buy/sell initiated volume · trade count · effective spread · realized spread · quote/trade intensity · VPIN · Amihud illiquidity · price impact · Kyle lambda · orderbook depth/slope
- 유의: source feed coverage, quote staleness, order-book sequence/gap/cancel, trade side provenance; 실제 매수자/매도자 주체 불명

### F10 시장 폭·참여도 (18 항목 표기)
- 질문: 상승/하락이 일부 대형주인가 시장 전반인가?
- 입력: PIT 지수/시장 구성원+가격/거래량, 공통 세션/분모; 연구 우선순위: P1-데이터 게이트
- 후보: Advance-Decline Line · Advance-Decline Difference · A/D ratio · Advance-Decline Volume Line · Advance-Decline Volume Ratio · McClellan Oscillator · McClellan Summation Index · TRIN/Arms Index · New Highs/New Lows · Net New Highs · percent above 20/50/200-day MA · Breadth Thrust · Zweig Breadth Thrust · Bullish Percent Index · equal-weight vs cap-weight spread · participation rate · Hindenburg Omen · distribution days
- 유의: exchange와 index universe 차이, 상폐/편입 PIT·coverage; 인과적 구성원

### F11 상대강도·횡단면·시장/업종 연결 (14 항목 표기)
- 질문: 종목이 시장/업종 대비 강한가, 상위 리더인가?
- 입력: 동일 시점 benchmark/peer universe, PIT 구성원, 수익률 정의; 연구 우선순위: P1-데이터 게이트
- 후보: Price Relative/RS Ratio · benchmark excess return · sector-relative momentum · cross-sectional momentum percentile · relative strength rank · RRG RS-Ratio/RS-Momentum · rolling beta · correlation · residual momentum · rolling alpha · relative volume vs industry · dispersion · cross-sectional IC · rolling rank
- 유의: RS ≠ RSI, IBD proprietary score를 임의 재현하지 않음, 비교군·weights·시차; A와 B 양축 연결

### F12 투자자 수급·시장 심리 (18 항목 표기)
- 질문: 주체별 수급, 심리·포지셔닝이 가격 경로에 영향을 주는가?
- 입력: 공식 투자자/프로그램 거래·신용·공매도·포지션·설문/데이터; 연구 우선순위: P1-데이터 게이트
- 후보: 외국인/기관/개인 순매수 · 누적 순매수 · 순매수/거래대금 · 거래주체별 비중 · 외국인 보유율 변화 · 프로그램 차익/비차익 · 수급 전환·연속성 · margin balance · short interest · days to cover · short sale volume ratio · borrow fee · COT · sentiment survey · news sentiment · ETF flows · fund flows · flow-price divergence
- 유의: 추정과 확정, 외국계 창구 vs 외국인 투자자, publication lag, 보유/거래 주체 구별; D4b-2

### F13 파생상품·현선물·옵션 심리 (21 항목 표기)
- 질문: 현물과 파생 시장의 기대·위험·헤지 흐름?
- 입력: 선물/옵션 체인·거래량·OI·정규 시각, underlying, 만기, 모델; 연구 우선순위: P1-데이터 게이트
- 후보: Futures basis · annualized basis · calendar spread · futures term structure · roll yield · Open Interest change · put/call volume ratio · put/call OI ratio · IV · IV rank · IV percentile · realized vs implied spread · VIX · VIX9D/VIX3M term · VVIX · skew · risk reversal · delta/gamma/vega/theta/rho · gamma exposure estimate · max pain · options volume imbalance
- 유의: 실제 dealer position 알 수 없으면 GEX proxy, OI 기준일·모델·expiry·상장규칙; D4b-3

### F14 캔들·차트 패턴·구조 이벤트 (33 항목 표기)
- 질문: 가격 형태에 의한 관측 가능한 사건/후속 확인?
- 입력: 원 OHLC, 패턴 확인시점, 범위·크기·volume 조건; 연구 우선순위: P2 연구
- 후보: Doji · Dragonfly Doji · Gravestone Doji · Hammer · Inverted Hammer · Hanging Man · Shooting Star · Engulfing · Harami · Piercing · Dark Cloud Cover · Morning Star · Evening Star · Marubozu · Three White Soldiers · Three Black Crows · Three Inside/Outside · Abandoned Baby · Hikkake · Spinning Top · Tasuki Gap · Head-and-Shoulders · Double Top/Bottom · Triple Top/Bottom · Triangle · Flag/Pennant · Cup-and-Handle · Rectangle · Wedge · VCP · 1-2-3 setup · TD Sequential · inside/outside bar
- 유의: 61 TA-Lib candlestick pattern 함수 별도 인벤토리; 기하 패턴은 자동 정의와 스케일/확정·실증 필요; 비슷한 패턴 중복

### F15 주기·통계·적응 모델 (23 항목 표기)
- 질문: 반복 주기·노이즈·평균회귀·구조 변화?
- 입력: 충분한 시계열, PIT 시간순 학습; 연구 우선순위: P2 연구
- 후보: Hilbert dominant cycle period/phase · HT Sine/Phasor · Ehlers Roofing Filter · Even Better Sinewave · Mesa Sine Wave · Gaussian/Super Smoother · Swiss Army Knife filters · DPO · spectral periodogram · autocorrelation · Hurst · entropy · skewness · kurtosis · quantile · regression slope/intercept · linear-regression forecast · ARIMA · Kalman filter · change-point detection · stationarity/ADF · cointegration · residual z-score
- 유의: centered/symmetric filter·whole-sample estimate 누수, fitting on train only, 통계·경제 증거 분리

### F16 거래 수명·청산·위험·실행 품질 (24 항목 표기)
- 질문: 언제 기다리고 보유/감축/청산하며 비용·위험 통제?
- 입력: 가격·체결·보유 상태·위험 예산·거래비용; 연구 우선순위: P0/P1 전략별
- 후보: Chandelier Exit · ATR Stop · Parabolic SAR · Chande Kroll Stop · SuperTrend · Volatility Stop · PMax · max drawdown · distance to stop/target · holding duration · maximum adverse excursion (post hoc) · maximum favorable excursion (post hoc) · trailing stop state · time stop · invalidation level · risk/reward scenario · expected slippage · fill probability model · turnover · liquidity participation · bid-ask spread · implementation shortfall · realized portfolio volatility · VaR/Expected Shortfall
- 유의: 정책/사후 평가/실시간 feature 구분; stop gap·OHLC 체결 순서 불명, 절대 수익성·매도 기준 확정 금지

### F17 가격 변환·표현·거래 시계 (20 항목 표기)
- 질문: 가격 형태와 시간 축을 어떻게 표현하는가?
- 입력: 원 OHLC/tick/volume/session; 연구 우선순위: P2 연구
- 후보: Heikin-Ashi · Renko · Kagi · Point-and-Figure · Range Bars · tick bars · volume bars · dollar bars · imbalance bars · typical price · median price · weighted close · OHLC4 · log price · percent return · bar body/wicks · opening gap · open/close location · session/time-of-day return · rolling high-low range
- 유의: 합성봉 가격을 거래가능 실제 가격으로 쓰지 않음, resampling/시작점/완료시점, 기본 변환은 지표표 별도

## 4. 실제 후보가격 독립 진단 — 기술 지표의 정보 중복
DP1a/D4a/D4b-1에서 고정한 6종목, 2022 warmup 1,491, 2023–25 4,449 symbol-day (KR 2,193, US 2,256), raw 후보 blob 6개 재조회. KR-05 격리·미국 후보 adjusted raw execution 부적격 유지. 거래량·거래대금/other assets/benchmark 미검증, OHLC only. 43 causal price features(변형/정규화 포함) 별도 JS 독립 산식, 종목별 731/752 observations, missing 0; 43 choose 2 =903 pairs, 각 종목 Pearson 同期 correlation (미래수익 없이). 6 종목 각각 |r|>=.90: **36 쌍**, >=.99: **10 쌍**, 6 abs median>=.90 45 쌍. 6 정확 affine identity pairs (PPO/Ema spread, %B/z, Stoch/%R, ROC/ROCR, Cutler RSI/CMO simple, ATR_pct/NATR). 강한 상관 또는 항등은 중복 및 조합 검증 근거이지 하나가 반드시 우수 또는 서로 다른 정보가 없음을 보증하지 않음; 하위 regime 및 threshold event에서 부가가치 검증, 나중 OOS feature selection train-only. rank/MI/Ridge/conditional ablation 추가 필요. Aroon 25 window index convention /24 explicit; RSI/CMO simple formula variant, WMA20 etc count variants. 변동성 estimator는 daily nonannualized, population sd; realized volatility가 forward volatility를 예측했다는 의미 아님.
| 지표 A | 지표 B | 6종목 중 최소 abs(r) | median abs(r) |
|---|---|---:|---:|
| EMA12_26_spread | PPO | 1.0000 | 1.0000 |
| BB_percentB20 | Price_z20 | 1.0000 | 1.0000 |
| STOCHK14 | WILLR14 | 1.0000 | 1.0000 |
| ROC20 | ROCR20 | 1.0000 | 1.0000 |
| Cutler_RSI14 | CMO_simple14 | 1.0000 | 1.0000 |
| ATR_pct14 | NATR14 | 1.0000 | 1.0000 |
| ROC20 | LOGROC20 | 0.9934 | 0.9972 |
| ROCR20 | LOGROC20 | 0.9934 | 0.9972 |
| EMA12_26_spread | MACD_close_normalized | 0.9929 | 0.9974 |
| MACD_close_normalized | PPO | 0.9929 | 0.9974 |
| GarmanKlass20 | RogersSatchell20 | 0.9884 | 0.9927 |
| SMA20_distance | EMA20_distance | 0.9812 | 0.9830 |
| CCI20 | BB_percentB20 | 0.9799 | 0.9842 |
| CCI20 | Price_z20 | 0.9799 | 0.9842 |
| Parkinson20 | GarmanKlass20 | 0.9712 | 0.9842 |
| SMA20_distance | WMA20_distance | 0.9683 | 0.9715 |
| EMA20_distance | WMA20_distance | 0.9675 | 0.9694 |
| SMA10_distance | WMA20_distance | 0.9601 | 0.9624 |
| Price_z20 | Donchian_prior20_location | 0.9463 | 0.9515 |
| BB_percentB20 | Donchian_prior20_location | 0.9463 | 0.9515 |
| SMA50_distance | EMA12_26_spread | 0.9447 | 0.9636 |
| SMA50_distance | PPO | 0.9447 | 0.9636 |
| SMA50_distance | MACD_close_normalized | 0.9391 | 0.9478 |
| RSI14 | DMI_spread14 | 0.9372 | 0.9439 |
예: ADX 강도 vs DMI 방향 spread의 min abs 0.418, median 0.486; CHOP/ADX median abs 0.329; ER/ADX median abs 0.241. 그러므로 같은 추세 계열이라도 강도/방향·국면 분리 가치 연구 필요; 경제적 증분 없음. [집계](R3D4B1X_INDICATOR_REDUNDANCY_v0.1.json), [독립 함수](R3D4B1X_INDICATOR_DIAGNOSTIC_METHOD_v0.1.mjs) — no raw rows stored, exact 6 blob ids in diagnostics. 소표본·가격 품질·regime dependence, future returns/거래 백테스트 0.
**OHLCV 불식별 가상 반례**: 동일 O100 H102 L98 C100 V100의 두 tape:
- A: (100,1),(102,1),(98,96),(100,2): exact VWAP 98.10, POC98.
- B: (100,1),(102,96),(98,1),(100,2): exact VWAP 101.90, POC102.
- 둘의 HLC3 proxy=100. 동일 OHLCV가 VWAP, volume profile, 체결 방향/호가흐름을 결정하지 못함. 값/조건 차이에 따른 별도 식별자(예: true_tick_vwap vs bar_proxy_vwap, exact aggressor vs inferred). 거래 방향은 추가 market quote/metadata 필요; 실제 순매수 투자자 분류는 둘 다 불가능.
## 5. 외부 연구 근거·반례
- Lo, Mamaysky, Wang 2000 [NBER abstract](https://www.nber.org/papers/w7613), [Columbia PDF](https://business.columbia.edu/sites/default/files-efs/pubfiles/19268/Lo-Mamaysky_wang_foundations.pdf): 자동 kernel pattern recognition US stocks 1962–96, 일부 패턴의 conditional returns distribution incremental info. 원문 open NBER 실패, PDF search excerpt; 거래비용 후 범용 수익 주장 아님.
- [Feature selection and deep neural networks, 2021](https://doi.org/10.1016/j.mlwa.2021.100060): 124 technical indicators, 3 feature selection methods, 7 market indices 2008–19, OOS direction accuracy 50/65% convergence in study, 선택 변수 불일치 및 수익성 buy-hold 크게 초과하지 못함. 원문 page/초록 관측, 전문/실험 재현 아님. 43 feature 진단을 예측력으로 바꾸지 말고 economic metric separately.
- Rink 2023 [공개 PDF 색인](https://www.econstor.eu/bitstream/10419/312389/1/s11408-023-00433-2.pdf), 6,406 rules 41 indices, in-sample 데이터 스누핑 조정에도 비용·OOS 약화; Springer direct open 실패. DP1a/D4b-1 연구와 연속, 수백개의 threshold/기간 조합 무제한 탐색 금지.
- [Cont et al. order-flow imbalance](https://arxiv.org/abs/1011.6402) 50 US stocks NYSE TAQ, near-term order book events and price changes association; quote/limit/cancel data, contemporaneous relation not forward actionable edge. 원문 검색 초록만. [TradingView volume delta](https://www.tradingview.com/support/solutions/43000725057-volume-delta/), [volume profile](https://www.tradingview.com/support/solutions/43000502040-volume-profile-indicators-basic-concepts/): lower timeframe direction vs data-supported trade aggressor (tick mode), volume at price estimate and range, method/source changes can alter results. True VAP/aggressor vs approximation difference documented. [ChartSchool market indicators](https://chartschool.stockcharts.com/table-of-contents/market-indicators/introduction-to-market-indicators) breadth, sentiment, etc, independent market input.
## 6. API·소스별 데이터 확보 방향
원천 가격 OHLCV → 자체 계산; 외부 지표 API → 독립 검산·벤치마크(알고리즘/price basis/calendar/seed/period 일치 조건). API가 '기술적 지표'를 수십 개 제공한다는 사실이 실제 필요 권리/신선도/정확성을 확정하지 않는다.
- [Twelve Data](https://twelvedata.com/docs/technical-indicators) overlap, momentum, volume, volatility, price transform, cycle, statistics. [Alpha Vantage MCP](https://mcp.alphavantage.co/) 기술 지표 목록과 API mapping, [FMP stable docs](https://site.financialmodelingprep.com/developer/docs) SMA/EMA/WMA/DEMA/TEMA/RSI/std dev/Williams/ADX etc; legacy "technicals daily"와 구별. D1 문서, 권리/API key·quota·freshness/실응답 미검증. MCP connector key를 Claude Pro에 직접 보내지 않음.
- 한국투자증권 official [repo](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) 실제 코드 7: 실시간 호가 KRX H0STASP0 / NXT H0NXASP0 / 통합 H0UNASP0, 체결 inquire-ccnl FHKST01010300 J/NX/UN, inquire-investor FHKST01010900 J/NX, 외국계 매매 가집계 frgnmem-trade-estimate vs 종목별 외인·기관 추정 investor-trend-estimate HHPTJ04160200. 코드 docstring 입력시각 외국인 09:30/11:20/13:20/14:30, 기관 10:00/11:20/13:20/14:30 변동 가능. 실제 이벤트/공개시각·정정·가집계-확정 및 투자자 정의·feed rights/auth response 미측정. 외국계 창구 자료≠외국인 투자자. D4b-2에서 본격 검증.
- [Alpaca market data FAQ](https://docs.alpaca.markets/us/docs/market-data-faq), [historical trades](https://docs.alpaca.markets/us/reference/stocktrades-1): free live IEX single exchange vs fee entitlement SIP consolidated US, historical SIP without subscription >=15min delayed per docs, sorted pagination. [WS](https://docs.alpaca.markets/us/docs/real-time-stock-pricing-data) trade/quote/updatedBars. Quote feed is not full L2/DOB; actual feed completeness/latency/rights/entitlement separate. Trade-only tick data plus quote inference not explicit aggressor. 한국 Hana/KIS/Toss/Kiwoom and US Alpaca prior compare. L2/order-book event/seq depth now harder unresolved.
- [Cboe daily stats](https://www.cboe.com/markets/us/options/market-statistics/daily) index/equity/total/ETP put-call divided, **documented OI basis changed trade date 2026-12-14: after/effective as-of same-day close, before previous trading day close**; as-of pub time/rights separate, date shift regime in backtest. [VIX historical](https://www.cboe.com/tradable_products/vix/vix_historical_data) daily closing and VIX9D/VVIX candidates, intraday access not implied. Options chain data/license/expiry/OI and underlying alignment gate D4b-3.
- Breadth requires PIT membership data e.g. validated market securities roster/index constituent historical membership plus price/volume, no today-current membership used retroactively. TraderMonty public CSV URL from SKILL not queried (rights/timing/composition), source attribution and freshness required; preferred own breadth from licensed universe. RS relative strength ranking requires full roster/benchmark/coverage. Sentiment news/short/margin/investor reports are separate data sources and latency; cannot treat volume-based proxy as actual institutional behavior.
## 7. 연구·개발 우선순위와 검증 계약
**P0 shared gate**: source origin, data_right, instrument/venue/feed/market session, bar/tick/quote validity, as-of/available/retrieved/revision, raw vs adjusted/PIT corp action/eligibility, history/warmup, explicit variant/formula/display vs decision time, rate limit/freshness/missing/fill, execution after availability incl quote/market impact/cost, risk. No P0 compensation by average score.
**Priority A for broad technical validation**: ① price core F01–F06 & F16: trend direction, strength, state, momentum, position, risk/exit independent; basic/advanced comparison (e.g. SMA/EMA/KAMA, ADX/CHOP/VHF, RSI/ROC/MACD-V/Stoch, Donchian/pivot/CPR, ATR/BB width vs realized volatility). ② F07–F13 as data becomes eligible: each additional independent channel vs price baseline; relative-time, constituents, venue/source/flow definition; prioritize data not redundant calculation. ③ F14/F15/F17: advanced pattern/statistical/synthetic representation, verify causality and holdout; not reject purely as unknown. No fixed strategy-wide score/weights. S/T/L/E/P strategy horizon and target fixed per DL1/DL2; S look-ahead outcome 5/20 sessions, T 1, L durable & B execution; not recommended holding period. 
1) Each catalog research item add canonical_id, aliases/variant, required feeds, variant formula/units/params, use case (entry timing / risk/position / hold/exit / strategy regime), observed confirmation availability, functional dependencies, version/license, benchmark/expected differences, warmup requirement, failure cases & docs, separate chart-only/offline label, evidence tier, importance hypothesis and measured incremental outcomes. Source roster and semantic family remain independent. 
2) Test invariant unit scale/split policy; prefix/full suffix, append/update revisions, missing/gap/flat and no-volume, range/pivot ties, session & daylight/time-zone resets, 1m/5m/15m/60m/day/week completed only, actual field timing. batch/vectorized vs incremental parity and trusted package comparison; D2 not runtime success. If mutable latest bar, preview separately. No data behind entitlement/auth without user approval.
3) Avoid parameter zoo: dedup algebraic equivalents first; correlation/conditional MI/importance/cluster in train only, criterion coverage and economic/risk goal, leave high correlation pairs possible if distinct practical timing. Multi-timestamp indicators not independent. Fixed baseline no B/A-only/B-only/A+B, per-group + ablation, common sample/coverage, horizon/hypothesis pre-registration, nested chronological training/validation/held-out test, purge/embargo overlapping labels, costs/practical fills/delay/threshold uncertainty, market regimes, multiple testing control, survivorship/membership. For classification assess probability calibration (if justified), precision/recall or false signal costs, **economic net return vs matched-horizon baseline**, drawdown, trade frequency, opportunity cost, turnover, MAE/MFE after outcome, robustness. 43 technical diagnostics not any success measure; don't tune on them. 
4) Claude Pro summarizes deterministic features by decision questions; not hundreds of unweighted vote indicators. Distinct A (valuation, financial safety, forward earnings) and B (timing/holding/exit) with rationale and counterevidence. Each question show exact observed levels/changes / as-of / conflicting signals / conditions and lack of data / uncertainty; probabilities only tested and calibrated. No actual trade orders. 
5) Reuse catalog/api groups and tests first; deterministic calculation and streaming adaptation, feed contract/test, causal table joins, diff tracking, independent data verification, regime/target/strategy validation remain custom. Ranking based on actual measured incremental performance and losses, not indicators popular or default parameters. D4b-1X this index now precedes D4b-2/3 but follow-up technical family audits as distinct work item **D4b-1Y** and parallel/cross-learn with B3c/M; D4b-2 market volume/order flow/investor/breadth/RS as highest new independent-data gate; D4b-3 derivatives/positioning; D4c hold/exit risk evaluation. Keep R2-B2 authenticated data/rights separate and D5 OOS all axes.
## 8. Actual discovery/verification log
User instructions and UDRP full read; 10 own repo canon docs original/past D4b-1/DL2; 20 web search queries (10+7+3); GitHub 18 repository queries (12+6, 2 last long queries 0 hits; alternative source tree access); 13 branch/tree pairs, 66 external file reads successful (54+5+7), 1 intended pandas zigzag path absent from tree and not fetched; 6 raw candidate blob reads; 43 independent JS features D3. 13 web open/find requests, 2 open failures NBER/Springer; web source excerpts and document sections supported, no full paper or third-party code execution. Distinct source count and candidate provenance not independent evidence of predictive success. Data snapshot 2022–25 fixed and current public documentation observed date 2026-12-27; no investment recommendation, real API auth or new raw values verified. 
### Web discovery queries
- technical analysis indicators comprehensive catalog TA-Lib pandas-ta-classic tradingview stock indicators technical indicator function list trend volatility momentum volume cycle statistical patterns
- technical indicators catalogue Tulip Indicators technical analysis 100 stock indicators library official quantconnect LEAN indicator list
- stock technical analysis indicator feature redundancy correlation technical indicators machine learning technical indicator feature selection financial time series empirical out of sample
- technical analysis stock trading rules data snooping technical indicators 6406 2023 out of sample transaction costs market breadth volatility momentum
- technical analysis trend reversal indicators stock chart market breadth relative strength volume price VWAP support resistance technical indicators market microstructure official
- technical analysis indicators API technical indicators all list Twelve Data Alpha Vantage FMP stock API supported indicators
- tradingview standard built-in technical indicators list volume profile anchored VWAP supertrend stochastic market breadth reference
- empirical evidence technical analysis stock chart price patterns Lo Mamaysky Wang 2000 systematic automatic technical analysis stock returns
- market breadth advance decline new highs lows index relative strength indicators exchange market data breadth official
- technical analysis indicators github implementation feature generation stock indicators vectorbt qlib talipp finta technical indicators
- technical analysis indicators market profile volume profile volume at price POC value area intraday OHLCV limitations TradingView documentation
- volume delta footprint trades bid ask imbalance order flow indicator official TradingView volume delta calculation limitation
- market microstructure order flow imbalance price impact Cont Kukanov Stoikov research limit order book stock
- stock technical indicators API Financial Modeling Prep technical indicators endpoint relative strength market breadth API market breadth Polygon massive CBOE put call ratio official
- Korean stock KIS Korea Investment Open Trading API orderbook investor trend volume by price minute realtime stock trading API official
- volatility OHLC estimators Parkinson Garman Klass Rogers Satchell Yang Zhang opening gaps daily volatility estimation technical analysis
- technical analysis indicators feature selection stock market feature redundancy empirical technical indicators 2021 50 65 data technical indicators list
- Cboe market statistics daily put call ratio VIX historical data official site market breadth advance decline
- stock trades quotes orderbook aggregate API historical trades quotes SIP Alpaca stocks API documentation timestamps trade condition NBBO
- KIS Open Trading API domestic stock asking price realtime executed domestic orderbook GitHub inquire asking price daily investor trade
### GitHub discovery queries
- technical analysis indicators library
- pandas-ta-classic
- stock indicators
- talipp
- technical indicators trading feature engineering
- quantconnect lean
- tulip indicators
- vectorbt
- technical analysis indicator feature selection
- technical analysis indicator API
- tradingview technical analysis indicators python
- market breadth indicators
- volume profile market profile trading python
- order flow imbalance limit order book stock indicators
- market breadth scanner advance decline relative strength
- technical indicators financial feature engineering stock prediction
- candlestick patterns chart pattern recognition technical analysis
- TA-Lib python technical analysis
### Pinned files (D1/D2 read; no source copied, no execution)
- [xgboosted/pandas-ta-classic @ b41de9d6bc17ea058ec3925226aac6f1db964a3a](https://github.com/xgboosted/pandas-ta-classic/tree/b41de9d6bc17ea058ec3925226aac6f1db964a3a) — [README.md](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/README.md), [pandas_ta_classic/_meta.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/_meta.py), [pandas_ta_classic/__init__.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/__init__.py), [pandas_ta_classic/volume/vp.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/volume/vp.py), [pandas_ta_classic/momentum/squeeze.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/momentum/squeeze.py), [tests/contracts/test_lookahead.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/tests/contracts/test_lookahead.py)
- [TA-Lib/ta-lib @ 38e2d860eb3e78b446fb041b5aa1a50604433f75](https://github.com/TA-Lib/ta-lib/tree/38e2d860eb3e78b446fb041b5aa1a50604433f75) — [README.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/README.md), [website/src/functions/index.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/website/src/functions/index.md), [ta_codegen/input/macdv/macdv.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/macdv/macdv.md), [ta_codegen/input/fractal/fractal.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/fractal/fractal.md), [ta_codegen/input/cpr/cpr.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/cpr/cpr.md), [ta_codegen/input/sqzmom/sqzmom.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/sqzmom/sqzmom.md)
- [facioquo/stock-indicators-dotnet @ c97364b82190d337f417e4a0d4b2ed7363bcc6dc](https://github.com/facioquo/stock-indicators-dotnet/tree/c97364b82190d337f417e4a0d4b2ed7363bcc6dc) — [LICENSE](https://github.com/facioquo/stock-indicators-dotnet/blob/c97364b82190d337f417e4a0d4b2ed7363bcc6dc/LICENSE), [README.md](https://github.com/facioquo/stock-indicators-dotnet/blob/c97364b82190d337f417e4a0d4b2ed7363bcc6dc/README.md), [docs/indicators/price-characteristics.md](https://github.com/facioquo/stock-indicators-dotnet/blob/c97364b82190d337f417e4a0d4b2ed7363bcc6dc/docs/indicators/price-characteristics.md), [docs/indicators/zig-zag.md](https://github.com/facioquo/stock-indicators-dotnet/blob/c97364b82190d337f417e4a0d4b2ed7363bcc6dc/docs/indicators/zig-zag.md), [docs/indicators/vwap.md](https://github.com/facioquo/stock-indicators-dotnet/blob/c97364b82190d337f417e4a0d4b2ed7363bcc6dc/docs/indicators/vwap.md), [docs/utilities/catalog.md](https://github.com/facioquo/stock-indicators-dotnet/blob/c97364b82190d337f417e4a0d4b2ed7363bcc6dc/docs/utilities/catalog.md)
- [QuantConnect/Lean @ b8e3449b351389bdec58cd12b4c8995c02cef98e](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e) — [LICENSE](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/LICENSE), [Indicators/VolumeProfile.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/VolumeProfile.cs), [Indicators/MarketProfile.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/MarketProfile.cs), [Indicators/McClellanOscillator.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/McClellanOscillator.cs), [Indicators/AdvanceDeclineIndicator.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/AdvanceDeclineIndicator.cs), [Indicators/IntradayVwap.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/IntradayVwap.cs), [Indicators/RelativeDailyVolume.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/RelativeDailyVolume.cs), [Indicators/ZigZag.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/ZigZag.cs), [Indicators/ImpliedVolatility.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/ImpliedVolatility.cs)
- [TulipCharts/tulipindicators @ be18abb13e075ba866898dcc7cb52399603302a6](https://github.com/TulipCharts/tulipindicators/tree/be18abb13e075ba866898dcc7cb52399603302a6) — [LICENSE](https://github.com/TulipCharts/tulipindicators/blob/be18abb13e075ba866898dcc7cb52399603302a6/LICENSE), [indicators.c](https://github.com/TulipCharts/tulipindicators/blob/be18abb13e075ba866898dcc7cb52399603302a6/indicators.c), [README.md](https://github.com/TulipCharts/tulipindicators/blob/be18abb13e075ba866898dcc7cb52399603302a6/README.md)
- [nardew/talipp @ f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5](https://github.com/nardew/talipp/tree/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5) — [LICENSE](https://github.com/nardew/talipp/blob/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5/LICENSE), [README.md](https://github.com/nardew/talipp/blob/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5/README.md), [docs/indicator-catalogue.md](https://github.com/nardew/talipp/blob/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5/docs/indicator-catalogue.md), [talipp/indicators/__init__.py](https://github.com/nardew/talipp/blob/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5/talipp/indicators/__init__.py), [talipp/indicators/Indicator.py](https://github.com/nardew/talipp/blob/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5/talipp/indicators/Indicator.py), [talipp/indicators/PivotsHL.py](https://github.com/nardew/talipp/blob/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5/talipp/indicators/PivotsHL.py)
- [bukosabino/ta @ a890410710a6e483c9ba08da7f3dd5089e4b9dff](https://github.com/bukosabino/ta/tree/a890410710a6e483c9ba08da7f3dd5089e4b9dff) — [README.md](https://github.com/bukosabino/ta/blob/a890410710a6e483c9ba08da7f3dd5089e4b9dff/README.md), [ta/wrapper.py](https://github.com/bukosabino/ta/blob/a890410710a6e483c9ba08da7f3dd5089e4b9dff/ta/wrapper.py)
- [polakowo/vectorbt @ 44f994f5a5a897a9fff6a9ae3b625a0c9ef91aea](https://github.com/polakowo/vectorbt/tree/44f994f5a5a897a9fff6a9ae3b625a0c9ef91aea) — [LICENSE.md](https://github.com/polakowo/vectorbt/blob/44f994f5a5a897a9fff6a9ae3b625a0c9ef91aea/LICENSE.md), [docs/docs/getting-started/features.md](https://github.com/polakowo/vectorbt/blob/44f994f5a5a897a9fff6a9ae3b625a0c9ef91aea/docs/docs/getting-started/features.md), [vectorbt/indicators/factory.py](https://github.com/polakowo/vectorbt/blob/44f994f5a5a897a9fff6a9ae3b625a0c9ef91aea/vectorbt/indicators/factory.py)
- [peerchemist/finta @ af01fa594995de78f5ada5c336e61cd87c46b151](https://github.com/peerchemist/finta/tree/af01fa594995de78f5ada5c336e61cd87c46b151) — [LICENSE](https://github.com/peerchemist/finta/blob/af01fa594995de78f5ada5c336e61cd87c46b151/LICENSE), [finta/finta.py](https://github.com/peerchemist/finta/blob/af01fa594995de78f5ada5c336e61cd87c46b151/finta/finta.py), [README.md](https://github.com/peerchemist/finta/blob/af01fa594995de78f5ada5c336e61cd87c46b151/README.md)
- [anandanand84/technicalindicators @ 7740f17cf681a2b1ace3009f5f396c14cbadf1f1](https://github.com/anandanand84/technicalindicators/tree/7740f17cf681a2b1ace3009f5f396c14cbadf1f1) — [LICENSE](https://github.com/anandanand84/technicalindicators/blob/7740f17cf681a2b1ace3009f5f396c14cbadf1f1/LICENSE), [src/index.ts](https://github.com/anandanand84/technicalindicators/blob/7740f17cf681a2b1ace3009f5f396c14cbadf1f1/src/index.ts), [README.md](https://github.com/anandanand84/technicalindicators/blob/7740f17cf681a2b1ace3009f5f396c14cbadf1f1/README.md)
- [microsoft/qlib @ 8a165037314818e6d6b93dc165841e5582063a74](https://github.com/microsoft/qlib/tree/8a165037314818e6d6b93dc165841e5582063a74) — [LICENSE](https://github.com/microsoft/qlib/blob/8a165037314818e6d6b93dc165841e5582063a74/LICENSE), [qlib/contrib/data/loader.py](https://github.com/microsoft/qlib/blob/8a165037314818e6d6b93dc165841e5582063a74/qlib/contrib/data/loader.py), [qlib/contrib/data/handler.py](https://github.com/microsoft/qlib/blob/8a165037314818e6d6b93dc165841e5582063a74/qlib/contrib/data/handler.py)
- [tradermonty/claude-trading-skills @ 225337af3d8e93b9b093999e91f5a480f6e86d96](https://github.com/tradermonty/claude-trading-skills/tree/225337af3d8e93b9b093999e91f5a480f6e86d96) — [skills/market-breadth-analyzer/SKILL.md](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/market-breadth-analyzer/SKILL.md), [skills/exit-manager/SKILL.md](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/exit-manager/SKILL.md), [skills/relative-strength-ranker/SKILL.md](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/relative-strength-ranker/SKILL.md), [skills/market-top-detector/SKILL.md](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/market-top-detector/SKILL.md), [skills/market-breadth-analyzer/scripts/scorer.py](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/market-breadth-analyzer/scripts/scorer.py), [skills/market-breadth-analyzer/scripts/provenance_contract.py](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/market-breadth-analyzer/scripts/provenance_contract.py), [skills/relative-strength-ranker/scripts/rank_rs.py](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/relative-strength-ranker/scripts/rank_rs.py), [skills/market-top-detector/scripts/historical_comparator.py](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/market-top-detector/scripts/historical_comparator.py), [skills/exit-manager/scripts/exit_manager.py](https://github.com/tradermonty/claude-trading-skills/blob/225337af3d8e93b9b093999e91f5a480f6e86d96/skills/exit-manager/scripts/exit_manager.py)
- [koreainvestment/open-trading-api @ f098dc73cd418042d74f3c09c8dc6b80ee50f6a0](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) — [examples_llm/domestic_stock/asking_price_krx/asking_price_krx.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/asking_price_krx/asking_price_krx.py), [examples_llm/domestic_stock/asking_price_nxt/asking_price_nxt.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/asking_price_nxt/asking_price_nxt.py), [examples_llm/domestic_stock/asking_price_total/asking_price_total.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/asking_price_total/asking_price_total.py), [examples_llm/domestic_stock/frgnmem_trade_estimate/frgnmem_trade_estimate.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/frgnmem_trade_estimate/frgnmem_trade_estimate.py), [examples_llm/domestic_stock/inquire_ccnl/inquire_ccnl.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/inquire_ccnl/inquire_ccnl.py), [examples_llm/domestic_stock/inquire_investor/inquire_investor.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/inquire_investor/inquire_investor.py), [examples_llm/domestic_stock/investor_trend_estimate/investor_trend_estimate.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/investor_trend_estimate/investor_trend_estimate.py)
Remaining: full canonical alias/variant/source-mapping reviewed item by item, API real response/current license and data entitlement, raw plus universe/benchmark and transaction-cost PIT eligibility, trade outcome and representative sample. 1,271 discovered listing records and catalog 367 name occurrences are **not** all D2 implementations or approved portfolio strategies. No universal optimal weights or buy/sell signals. 
