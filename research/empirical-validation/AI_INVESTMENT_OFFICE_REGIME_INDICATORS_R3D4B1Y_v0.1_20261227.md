# R3-D4b-1Y — 다양한 기술지표의 국면·추세·모멘텀·변동성 비교 (v0.1)
기준일 2026-12-27 KST | UDRP-alpha.4 | D1/D2 원문·소스 감사, D3 독립 산술/후보자료 기술 진단. 투자 성과·예측력·실행 권리·최종 가중치 미검증.

## 1. 판단 변화
D4b-1X의 17계열, 1,271 원천 목록 기록을 출발점으로 사용하고 지표 이름·개수를 경제적 가치나 독립 신호 개수로 바꾸지 않는다. B(실제 거래)에게 단일 추세/매수 점수가 아니라 다음 상태 벡터가 우선이다: 방향, 방향 강도/지속성, 가격 경로 효율, 가격 위치/돌파 구조, 모멘텀 및 변화, 변동성의 종류/압축·확대, 급변/기업행위, 상태 신뢰도·관측 나이. 같은 가격에서 만든 수십 지표를 독립 투표로 취급하지 않는다. 종목 선택 A와 별도이며 거래 전략/기간별 필요성을 검증한다.
- 29 출력 피처, 한국/미국 6사 4,449 후보 symbol-days와 1,491 warmup(2022), 합성 12×240 bars, 비교 483,720 prefix elements 모두 일치(유한값 상대/절대 tolerance 1e-7; 비유한은 같은 missing으로 취급), 255,780 단위 rescale 비교 중 Aroon 34 예외(합성 반복고저 부동소수점), 실자료 0 예외. 산술/시간계약 실험이며 외부 구현 실행/동치 검증은 아님.
- ADX≥25인 1,820건 중 ER<.2 532건(29.23%); ADX≥25 및 CHOP≥61.8 79건; ADX≥25 및 DI 방향과 회귀 기울기 부호 반대 281건. 고효율/강한 방향성과 ADX 높은 상태는 동일하지 않다. ADX<20, ER>.5 88건.
- 같은 20 bars·2σ Bollinger 밴드 및 1.5 Keltner 폭에서도 EMA(close), EMA(TR) 기준 squeezeA=320일, SMA(close), SMA(TR) squeezeB=703일; 405일(9.10%) 판정 불일치. 가격범위의 압축과 절대 변동성, 상승/하락 방향을 분리.
- RSI≥70 509건 중 ADX≥25 & DI+>DI- 439건(86.25%); RSI≤30 44건 중 ADX≥25 & DI->DI+ 38건. 역추세 매도/매수 신호로 단정할 수 없다. 미래 성과는 계산하지 않았다.
- 일봉/장중 세션의 거래 가능 시점, 보유기간과 손절/exit 정책 산출은 별도 연구. D4b-2 수급/거래흐름·market breadth/RS 등 독립 데이터 우선; A의 B3c/M 동급, D4b-3 파생 및 D4c exit/리스크, D4b-1Y 추가 패턴/통계·멀티타임프레임, D5를 교대한다.

## 2. 지표별 질문, 대표/대안/심화 연구 계약
표는 기술 검산 우선순위이지 검증된 성과·추천 구성이 아님. 파라미터는 여기부터 고정한 비교 규약; 수익률을 보고 최적화하지 않음.

| 분석 질문 | 대표 비교 규약(이번 산술) | 대안·고급/다음 검증 | 사용 실패·경계 |
|---|---|---|---|
| 방향 및 이격 | SMA20 이격%, PPO(EMA12−26)/EMA26%, KAMA ER14 FAST2 SLOW30의 ATR14 이격 | EMA/WMA/HMA/DEMA/TEMA/ZLEMA/ALMA/VIDYA/FRAMA, Ichimoku, TRIX, TSI, slope & multi-frame | 이동평균 lag, corporate action, 절대 기울기 단위; KAMA와 ER 겹치는 내부 구성 |
| 추세 강도와 방향(별개) | ADX14 Wilder, DI spread signed, Aroon oscillator14 (15 bars, 최근 exact max/min tie) | ADXR, Aroon up/down, Vortex, DMI, RMI, PSAR, SuperTrend | ADX 방향 無, 한 번의 gap 뒤 높은 값 지속; warmup/0-div/tie |
| 경로 효율·횡보 | ER14, VHF14(14 close vs 14 changes), CHOP14(TR sum / high-low, log), Pearson time/close r14·R² & normalized slope | CHOPTR, fractal dimension, Hurst R/S/DFA, variance ratio, autocorrelation, Kalman trend/noise, HMM filtered probabilities | close path와 intrabar path 다름, 0행이지 1 의미 아님, CHOP>100, r² 방향 없음, low-power Hurst/VR; HMM smoothed states 미래 누수 |
| 모멘텀/가속 | ROC14, PPO, MACD-V(EMA12/26, Wilder ATR26 ×100), EMA9 histogram | MACD, TSI, CMO, Stoch momentum, TRIX, Ultimate Oscillator, Awesome oscillator, Coppock, KST, SROC | MACDV 축척 정상화 ≠ 전 종목/기간 동일 예측성, ATR 감소로 분모 증폭, histogram의 양/음과 line 부호 별개 |
| 가격 위치 / 과열 | RSI14 Wilder, Stoch fast %K14, CCI20, BB %b20, previous Donchian20 상대 위치(현재 C 제외 채널) | Williams %R, Stoch RSI, Connors RSI, MFI(거래량), Price rank, zscore, pivots, CPR, Fibonacci, fractal, Ichimoku cloud | %K와 Williams %R affine; RSI 과열 추세 지속; CCI/BBW/BB %b 공유; 돌파 inclusive 오류; pivot future confirmation |
| 변동 위험·압축 | ATR14/C%, BB width 20, log close return SD20(일간 %), Parkinson range20(일간 %), 절대 opening log gap 평균20, squeezeA/B | GK, Rogers-Satchell, Yang-Zhang, percentile(width/vol), GARCH, realized variance with ticks, vol of vol, downside/tail | price level dispersion vs return vol vs intraday range vs opening gap 다른 정의; BB squeeze 방향 불확정; venue mismatch |
| 추적/종료 및 유지 | SuperTrend ATR10×3 state 및 distance ATR10, KAMA distance, Donchian prior, ATR% | Chandelier Exit, PSAR, ATR trailing, volatility stop, time stop, support/resistance, MFE/MAE state | 초기 추세 가정·현재/이전 band·crossing equality 차이; risk path/price gaps/체결 비용 별도 |
| 통계적 전환 | 이번 synthetic 변화시점 기준 반응 지연/상태 충돌만 측정 | online BOCPD posterior run length, CUSUM, EWMA residual, variance ratio, HMM filtered state; 오프라인 segmentation은 분석용만 | hindsight regime label 불허, jump vs persistent transition, false alert·detect delay, prior/likelihood/series choice, short-sample uncertainty |

상태별 AI 출력 예: '최근 방향 + / 방향 강도 높음 / 경로 효율 낮음 / 가격 상단 / 변동성 확대 여부 불확실 / 자료 정상' 등 **충돌을 보존**, 확률을 임의 생성하지 않음. 전략별 적용은 trend following, breakout, range/mean reversion, event-driven, exit/risk에서 서로 다른 목표(신규 진입/대기, 기존 유지·감축·청산, 기간)를 사전등록. 다음 수치 실험: 단순 baseline→계열 ablation→증분 검증 동일 위험/비용/실행조건. 대표+대안의 고정 grid, train-only/순차 검증→untouched test, purging/embargo overlapping horizons 및 multiple-testing correction; wins/losses·coverage·missing/no-trade 보고. A-only/B-only/A+B 공통 평가. 사용자 권한/실자료 원주가/세션/기업행위/비용 및 PIT 게이트 통과 전 실제 수익률 평가 금지.

## 3. 실제 공개 코드 감사에서 확인된 중요한 정의 차이
- TA-Lib main(고정 SHA, 배포판 지원 미확인) MACDV: MACD의 EMA spread를 ATR(slow)로 정규화; histogram sign은 line−signal. slow/fast swap, ATR smoothing/warmup 명세. KAMA 내부 ER과 동일 정의, flat 0/0을 1로 둠. LEAN KER도 _sumRoc1==0이면 1. 독립 진단은 운동 0을 missing으로 두고 별도 flat/available 상태 신호 필요. 같은 flat를 완전 효율적 추세로 잘못 투표하면 안 됨.
- CHOP: pandas-ta-classic 현재 pinned native 코드 (diff==0 & atr_sum==0)→0, LEAN ready flat→100, TA-Lib CHOP 문서→100. pandas VHF pinned 코드 flat→0(타 TA-Lib 문서에 +Inf 서술이 있으나 현재 pin implementation 우선, 버전 차이 가능). CHOP 일반 H-L 방식은 전봉 close가 window 밖 gap이면 100 초과 가능; TA-Lib 문서 CHOPTR variant의 true-high/true-low box 설명. 진단에서 flat 0/0은 missing. 0/100/NaN 의미·validity를 구분.
- pandas-ta SuperTrend는 이전 고정 band 기준 비교, LEAN은 갱신한 current trailing band / 이전 super state 및 equality 조건, TA-Lib main 문서 current band로 읽힘. 동일명 기능의 출력 동치 미검증. 초기 표시·NA·tie 처리, 완료봉 revision 후 state 재계산 필요. LEAN Keltner typical price와 default SMA ATR vs pandas-ta EMA(close), EMA(True Range or H−L). TA-Lib SQZMOM 문서 SMA(close), SMA(TR)이고 Wilder ATR이 아님, momentum linearreg(close−anchor)·3 nested widths.
- pandas-ta squeeze native non-LazyBear momentum smooth vs LazyBear regression anchor; Keltner의 ma choice/source/range/width 바뀜. A/B 실험은 둘의 compression flag만, 전체 TTM 모델(상태 release/neutral/모멘텀) 구현 아님. 독립 A/B는 20-period 등 공통 비교 파라미터 고정이며 어느 라이브러리 bitwise 재현 아님.
- 기존 소형 공개 구현 vivchar2002-cyber/regime-detector(license MIT): ADX(H4)/BBW percentile(H1)/Hurst(H1) 2/3 투표 및 diagnostic fields, README·코드·smoke tests 읽음. 그대로 채택 불가: BBW strict rank는 모두 동률이면 0(중간 값 tie rank라면 .5), Hurst 계산은 log return R/S로 constant increment의 0 분산은 유효한 persistence 판정 불가; source는 .5 fallback/clip, 전체 valid 값과 구별 못함. detector history guard는 H1≥101인데 BBW 자체는 ≥120 필요 → 101~119 구간에서 실제 값 없는 .5 neutral. 호출자가 H4/H1의 as-of 일치/완료봉과 data age를 검증해야 함. 단일 H1/H4 동기화 실제 시험/테스트 실행 없음. 도표의 강한 상승 smoke test는 존재 확인만, pass라고 주장하지 않음. volatility wide 곧 trend로 투표하는 설계 역시 반례 아래.
- epfl-lasa/changepoint-detection pinned online code MIT(univariate license) 시간순 run length recurrence 참조. constant hazard h일 때 동일 predprobs로 change 및 growth 계산 후 normalize하는 코드에서 P(r_t=0)=h(모든 이전 run에 same h, sum 분자 hZ / Z)라는 산술 성질. 따라서 단순 r=0 posterior 임계값은 이 variant에서 변화 경보가 되지 못함; run length posterior의 짧은 길이 질량/MAP reset 등 시점 정의·관측 모델/false alarm 시험 필요. O(T²) posterior allocation 원문, streaming bounded-memory 구현 별도. Sakeeb91/market-regime-detection tree는 README/계획 등 문서 위주, 실제 엔진 소스 확인 안 됨(D1), 채택 보류. 
- 수익성 근거는 별도: Bajgrowicz/Scaillet(2012), Dow index 1897–2011 기술규칙의 false discoveries, persistence, costs 연구 abstract는 사전 우수 rule 식별과 비용 후 결과에 부정적; Anghel(2022) abstract는 fee/liquidity cost 누락 시 multiple testing false positives 증가. 다른 전략 모두 실패한다는 증거로 확대하지 않음. Shu/Zhang(2006) abstract는 drift/open jumps에서 OHLC range estimators 차이 확인. MACD-V 원저자/StockCharts 문서 등 formula와 descriptive bands만 확인; 투자 우월성 독립 확인 아님.

## 4. 합성 반례(12경로 240 bars; 0-index 120 변화)
라운드 4자리. 정확한 생성·연산 [코드](R3D4B1Y_REGIME_DIAGNOSTIC_METHOD_v0.1.mjs), 전체 결과 [JSON](R3D4B1Y_REGIME_DIAGNOSTICS_v0.1.json).
| 반례 (선택 시점) | 관측 | 설계 결정 |
|---|---|---|
| 상승 복리 .3%/bar 정상 추세(119) | ADX100, ER1, RSI100, MACDV 237.6668, BBW 6.909%, 종가 log-return vol≈0%, Parkinson .5397% | overbought ≠ 곧 반전, price level width ≠ return vol |
| 하락 복리(119) | ADX100, ER1, RSI0, DI spread −33.233, MACDV −228.2931 | 강도와 방향 별도 |
| wide oscillation(119) | ADX7.9032, ER.1111, CHOP65.6577, BBW14.4501%, vol3.4929% | 큰 변동이 추세라는 합성 반례 |
| tight oscillation(119) | ADX7.9032, ER.1111, CHOP82.8727, BBW.5756%, vol.1394% | 횡보와 위험 수준 별도 |
| noisy upward(119) | ADX13.5154, ER.037, Aroon71.4286, MACDV50.322 | 추세 관점/창 길이 차이·충돌 유지 |
| 30% gap 후 stationary(139/179) | ADX100/100, ER undefined, CHOP100, RSI100/100; MACDV 569.3232/57.4592; ADX239도100 | gap event/recursion decay/유효 가격 이동 hard flags; gap 아닌 연속 상승으로 오인 금지 |
| gap 진입 window의 첫 bar만 포함(133) | CHOP169.8714(분자 TR에 window 이전 close, 분모 제외) | 무조건 0~100 clipping 금지; formula ID |
| 상승 반전 V자(120 이후) | 첫 양수/상승 전환: MACDV hist 지연0, KAMA ATR 이격1, SMA 이격5, slope6, Aroon/ROC7, DI/RSI>50/SuperTrend9, MACDV/PPO15. ADX 최저50.9148(18 bars 지연), 25 아래 한 번도 없음 | ADX 하락은 reversal 자체/방향 아님; histogram 선행처럼 보여도 미래예측 아님; 단일 경로이며 최적 지표 선택 금지 |
| 119 tight→120 wide oscillation | 두 squeeze flag release 121, 139 ADX14.6478; 179 ADX8.5508 | release가 방향성·수익 보장 아님 |
| zero-range flat(119) | ATR/BBW/return vol0, ER/VHF/ADX/RSI/MACDV/CHOP/R² undefined, ST 초기 −1 | zero/NA/초기 가정 separate, ST −1을 bearish로 표시 금지 |
| 동일 close=100, wide intrabar H105 L95(119) | BBW0, close return vol0, ATR10%, Parkinson6.0106%, squeezeA/B 은 1 | squeeze가 장중 위험 작음을 보장하지 않음 |
| 단일 intrabar spike(120) | CHOP6.0570, close 방향·ER undefined, Parkinson4.0661% | 가격수준 이동과 wick/spike 구분 |
| 미조정 split 모사(133) | CHOP186.8421, 이후 ADX/RSi 지속 왜곡 | price basis / event gate |
Aroon exact tie near-equality: synthetic 반복 극값 10× 단위 변환 34/255,780 output comparisons 차이(wide oscillation22, expansion12). 실제 후보 0 mismatch. 예 wide oscillation index98 원 Aroon21.4286→57.1429, 고저 1e−14 수준 차이가 순위를 바꾼다. 수치 tolerance를 가격 step/tick & decimal 정규화와 tie convention으로 해결할 다음 시험; 결과를 숨기거나 일반화하지 않음. prefix test는 deterministic source append-only에서 future leakage 0 관측(정정/MTF·API timestamp는 검증하지 않음).

## 5. 고정 6사 후보 관측
이전 D4b-1X 동일 blob/기간 재조회, raw 외부 재배포 금지, 2022 warmup + 2023–25 candidate(한국 3×731/미국 3×752). raw/권리/기업행위/실행시점/시장 비교군 미해결; 미국은 조정 가격 후보, 한국은 시세정의 격리. simple OHLC structural validation 5,940/5,940 통과하나 실제 원주가 검증 아님. 29 fields 4,449 each finite. 전체 2023–25 sample quartile은 descriptive only, live percentile의 미래정보로 사용 금지. 
| 후보 | n | ADX≥25 | 그 중 ER<.2 | ADX≥25 반대 slope sign | squeeze A | squeeze B | 불일치 |
|---|---:|---:|---:|---:|---:|---:|---:|
| SK | 731 | 233 | 54 | 33 | 57 | 101 | 46 |
| KB | 731 | 319 | 126 | 82 | 72 | 136 | 72 |
| HDEC | 731 | 221 | 59 | 44 | 99 | 171 | 78 |
| DHI | 752 | 348 | 98 | 35 | 43 | 106 | 65 |
| NVDA | 752 | 363 | 109 | 44 | 14 | 71 | 59 |
| JPM | 752 | 336 | 86 | 43 | 35 | 118 | 85 |
| 합계 | 4449 | 1820 | 532 | 281 | 320 | 703 | 405 |
BBW 상위 quartile과 종가 log-return vol 하위 quartile 동시 81건; Parkinson 상위와 종가 vol 하위 13건. 추세/변동성 proxy 불일치이며 표본외 성능 증거 아님. 모든 비교의 기준·분모·각 symbol 결과 및 prefix/scale 상세는 JSON. 역사적 관측 독립 표본이 아니며 6종목 선택 편향/기간 겹침/권리 및 데이터 basis 제약. 측정 임계 ADX25/20, ER.2/.5, CHOP61.8, RSI70/30은 예시 기준(일부 전통적 관례/탐색 진단), 경제 최적값으로 선정하지 않음.

## 6. 재사용·운영
- 기존 pandas-ta-classic / TA-Lib (native/optional TA-Lib vary version) batch를 검증 대상 계산의 기본 후보, LEAN streaming/reference·talipp(이전 감사) incremental/revision 보조 후보. TA-Lib main additions의 설치 버전 지원·호환·라이선스/의존성/테스트까지 나중 승인된 동일 환경에서 검증. 기존 구현의 검증 가능한 함수 재사용, 1,000개 함수를 자작하지 않음.
- 자체 모듈은 source ID/commit/package version, formula ID, parameter/units, window inclusion, bar venue/session/adjustment, available_at & revised_at, exact tie/validity/warmup, missing/coverage, input hash, latency, 상태/last update, strategy & horizon별 적합성을 명시. 동일 범주 및 같은 식의 alias/variants은 data dictionary에서 family and dependency graph로 저장; 독립 information value 입증 전 점수화하지 않음. 모든 차트 지표는 deterministic local calculation, Claude Pro는 검증된 결과의 해석/상충 설명 및 계획 후보 작성; AI API로 숫자 추측 금지. 지표 API는 독립 대조 보조 후보(정의·price basis·feed·delay·권리 확인)이며 최신 OHLC source가 우선. 현재 실제 API 호출/설치/인증/실거래 없음.
- 필요한 데이터: 당일 확정/잠정 시가·시세, 이전 종가 및 완료 bar, 거래일·세션/venue/수정/기업행위; 초/분/일/주별 availability contract. multi-timeframe은 상위 bar 확정 여부 따로. D4b-2 실제 투자자/체결/호가/볼륨/relative strength/market breadth 등이 OHLC와 별개의 데이터 원천. D4b-1Y 후속에서 패턴/주기/멀티타임프레임/고급 estimators 지표의 causal audit도 지속.
- 장기·스윙·단기 전략별 차트군 필요도와 R(위험/권리/현금) gate, latency/cost/coverage, out of sample objective를 기준으로 순위를 선정. 경제 검증 우선순위는 P0 데이터·시점, P1 각 역할의 단순/대표/대안 중 증분 성능, P2 고급 계산 및 추가 데이터의 추가가치. 어떤 임계/지표도 자동 거래 규칙 아님.

## 7. 실제 연구 기록
정본 HEAD b7ce35b642d2041af907f205588d2b2e19385c0f 기준 UDRP 전문 + 관련 정본/색인/이전 X 보고서/진단 코드 8 own files 조회. 웹 system3 9 질의(6+3), 검색 결과 발췌/초록(원문 전체/논문 실행 아님); GitHub 8 발견 질의(4+4, 4 zero-result; shorter terms and known source trees alternate), 6 tree 조회, 34 source/document read 성공(6 repos), raw fixed 6 blobs read. 독립 계산 D3(외부 코드 실행 0), 합성·고정 history 기술만. 외부 원문은 아래 pinned paths; 라이선스 두 신규 repo 텍스트 직접 읽음, 기존 3 repo license 이전 X에서 확인, Sakeeb 미확인. 현재 필수 gate 미완료로 경제적 D4로 승격하지 않음.
### 웹 탐색
- technical analysis trend strength choppiness index Kaufman efficiency ratio vertical horizontal filter ADX indicator comparison formulas
- technical analysis MACD-V volatility normalized momentum Alex Spiroglou CMT paper
- technical analysis Bollinger bandwidth Keltner squeeze volatility compression indicator John Bollinger official
- technical analysis trend detection change point rolling regression R squared Hurst indicator financial series pitfalls
- technical trading rules volatility regime timing data snooping transaction costs out of sample empirical research
- technical indicator trend regime ADX choppiness Kaufman efficiency ratio supertrend github backtesting
- Bayesian online changepoint detection Adams MacKay run length posterior constant hazard arxiv
- Lo MacKinlay variance ratio test random walk financial returns overlapping heteroskedasticity Hurst exponent R S short sample
- OHLC volatility estimators Parkinson Garman Klass Rogers Satchell Yang Zhang gap volatility estimators original research
### GitHub 발견 질의
- market regime classifier ADX volatility trading
- technical indicators Kaufman efficiency ratio choppiness supertrend
- financial time series change point detection online regime
- market regime detection volatility momentum trading
- regime detection trading
- online change point detection
- choppiness indicator
- MACD-V indicator
### 원문 소스
- [xgboosted/pandas-ta-classic @ b41de9d6bc17ea058ec3925226aac6f1db964a3a](https://github.com/xgboosted/pandas-ta-classic/tree/b41de9d6bc17ea058ec3925226aac6f1db964a3a): [pandas_ta_classic/trend/adx.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/trend/adx.py), [pandas_ta_classic/trend/chop.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/trend/chop.py), [pandas_ta_classic/momentum/er.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/momentum/er.py), [pandas_ta_classic/trend/vhf.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/trend/vhf.py), [pandas_ta_classic/overlap/supertrend.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/overlap/supertrend.py), [pandas_ta_classic/momentum/squeeze.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/momentum/squeeze.py), [pandas_ta_classic/volatility/kc.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/volatility/kc.py), [pandas_ta_classic/volatility/bbands.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/volatility/bbands.py), [pandas_ta_classic/overlap/kama.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/overlap/kama.py), [pandas_ta_classic/trend/aroon.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/trend/aroon.py), [pandas_ta_classic/overlap/linreg.py](https://github.com/xgboosted/pandas-ta-classic/blob/b41de9d6bc17ea058ec3925226aac6f1db964a3a/pandas_ta_classic/overlap/linreg.py)
- [TA-Lib/ta-lib @ 38e2d860eb3e78b446fb041b5aa1a50604433f75](https://github.com/TA-Lib/ta-lib/tree/38e2d860eb3e78b446fb041b5aa1a50604433f75): [ta_codegen/input/macdv/macdv.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/macdv/macdv.md), [ta_codegen/input/macdv/macdv.c](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/macdv/macdv.c), [ta_codegen/input/chop/chop.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/chop/chop.md), [ta_codegen/input/er/er.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/er/er.md), [ta_codegen/input/vhf/vhf.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/vhf/vhf.md), [ta_codegen/input/supertrend/supertrend.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/supertrend/supertrend.md), [ta_codegen/input/sqzmom/sqzmom.md](https://github.com/TA-Lib/ta-lib/blob/38e2d860eb3e78b446fb041b5aa1a50604433f75/ta_codegen/input/sqzmom/sqzmom.md)
- [QuantConnect/Lean @ b8e3449b351389bdec58cd12b4c8995c02cef98e](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e): [Indicators/ChoppinessIndex.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/ChoppinessIndex.cs), [Indicators/KaufmanEfficiencyRatio.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/KaufmanEfficiencyRatio.cs), [Indicators/SuperTrend.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/SuperTrend.cs), [Indicators/AverageDirectionalIndex.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/AverageDirectionalIndex.cs), [Indicators/KeltnerChannels.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/KeltnerChannels.cs), [Indicators/AroonOscillator.cs](https://github.com/QuantConnect/Lean/blob/b8e3449b351389bdec58cd12b4c8995c02cef98e/Indicators/AroonOscillator.cs)
- [vivchar2002-cyber/regime-detector @ 3f2bb8446bad14656637c1057112a4abdeecfbaf](https://github.com/vivchar2002-cyber/regime-detector/tree/3f2bb8446bad14656637c1057112a4abdeecfbaf): [README.md](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/README.md), [LICENSE](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/LICENSE), [regime/detector.py](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/regime/detector.py), [regime/adx.py](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/regime/adx.py), [regime/hurst.py](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/regime/hurst.py), [regime/bbw.py](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/regime/bbw.py), [tests/test_detector.py](https://github.com/vivchar2002-cyber/regime-detector/blob/3f2bb8446bad14656637c1057112a4abdeecfbaf/tests/test_detector.py)
- [epfl-lasa/changepoint-detection @ 4cac1ab497e08cd2f87af38f59c36655461b71c3](https://github.com/epfl-lasa/changepoint-detection/tree/4cac1ab497e08cd2f87af38f59c36655461b71c3): [python/python-univariate/LICENSE](https://github.com/epfl-lasa/changepoint-detection/blob/4cac1ab497e08cd2f87af38f59c36655461b71c3/python/python-univariate/LICENSE), [python/python-univariate/bayesian_changepoint_detection/online_changepoint_detection.py](https://github.com/epfl-lasa/changepoint-detection/blob/4cac1ab497e08cd2f87af38f59c36655461b71c3/python/python-univariate/bayesian_changepoint_detection/online_changepoint_detection.py)
- [Sakeeb91/market-regime-detection @ 52b2aab9aa088af0f6c8334de9a46dedda43d05b](https://github.com/Sakeeb91/market-regime-detection/tree/52b2aab9aa088af0f6c8334de9a46dedda43d05b): [README.md](https://github.com/Sakeeb91/market-regime-detection/blob/52b2aab9aa088af0f6c8334de9a46dedda43d05b/README.md)
### 웹 연구 근거(발췌/초록)
- [MACD-V 원저자 2022 논문(검색 발췌)](https://cmtassociation.org/wp-content/uploads/2022/05/MACD-V-Volatility-Normalised-Momentum-by-Alex-Spiroglou-DipTA-ATAA-CFTe.pdf); [StockCharts 설명](https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/macd-v); [TTM Squeeze](https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/ttm-squeeze); [Bollinger BandWidth](https://www.bollingerbands.com/_files/ugd/58be43_d09c50b6e8ea4afd9af0523ef94de876.pdf).
- [Bajgrowicz & Scaillet 2012](https://doi.org/10.1016/j.jfineco.2012.06.001); [Anghel 2022](https://doi.org/10.1016/j.econlet.2022.110584); [Shu & Zhang 2006](https://doi.org/10.1002/fut.20197).
- [Adams & MacKay, Bayesian Online Changepoint Detection](https://arxiv.org/abs/0710.3742); [vrtest docs](https://cran.stat.auckland.ac.nz/web/packages/vrtest/refman/vrtest.html).
### fixed candidate blobs
- SK: chanrran/stock_db blob 7fe242872fb7eac078ebb3d91becc2b5b9de32da; raw not redistributed
- KB: chanrran/stock_db blob 44e5c347fbfc23b47e93cac044c49af90cf01916; raw not redistributed
- HDEC: chanrran/stock_db blob a09330dd51b6be4fc7cdb22d548bf1fba302f948; raw not redistributed
- DHI: Sixian-Li/plain-backtest blob 6cdefe79da2983ef0438afaf798eefd0428f7ae1; raw not redistributed
- NVDA: Sixian-Li/plain-backtest blob 13576ff4e215037057c344b793494ec22e701fd5; raw not redistributed
- JPM: Sixian-Li/plain-backtest blob cc66b6a198ed4cff6778f902693d95a7eb2cd243; raw not redistributed

## 8. 다음 결정
**D4b-2** volume/turnover, market breadth/relative strength와 실제 foreign/institution/quote/order flow의 입력 계약 및 공식 API/공개 구현 심화, 실제 지표가 OHLC proxy로 대체 가능한 범위와 불가능 범위를 독립 검산. B3c/M의 외부 환경 연결 동급. D4b-1Y 다음 subpass 패턴·통계/MTF/복수 volatility estimator/online CP 검증; D4b-3 파생 및 D4c 매매 정책·체결과 경제 실증 gate 유지. 이번에는 시점·정의·반례를 확인하여 대표/대안/고급 비교의 상태 계약을 좁혔고, 실제 경제 우월성은 0건.