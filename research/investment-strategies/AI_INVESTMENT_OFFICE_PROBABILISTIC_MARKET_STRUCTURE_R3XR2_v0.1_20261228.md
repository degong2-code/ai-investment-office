# AI IV — 확률적 의사결정·원칙 기반 위험관리 및 한·미 시장 미시구조 (R3-XR2 v0.1)
기준일 2026-12-28 KST | UDRP-alpha.4 + 운영 표준 | 연구·검증용, 정책/거래 확정 아님

## 0. 목표/결정
사용자 확정: 예측은 확률 문제이다. 데이터와 계산의 정확도는 엄격히 관리하되, 미래 불확실성을 제거하려는 데 연구를 소진하지 않는다. 감정 대신 경험에서 검증한 규칙, 손실 통제·수익 기회, 시장별 차이와 자금 흐름을 연구한다. 낮은 진입가/손익비, 손절/익절, 현금·휴식, ETF 및 레버리지/인버스, 대형 참여자 행동은 **탐색 예시**이며 사용자 확정 거래규칙/수치/대상이 아니다. 사용자 계좌나 현재 특정 종목 매매를 다루지 않는다.

P0: A/B 독립 판단에 R 위험·실행 계약, 비용 후 기대값/불리한 꼬리·현금 대안, 시점·시장별 거래 가능성 및 데이터 권리. P1: 유동성·수급·호가/거래량의 가격 영향 및 관계의 시장/규모/국면 차이, 매매 원칙의 실제 성과·실패. P2: 보조 지표, 추가 시장·상품. 우선순위에 따른 정확도와 공통 하한 보존.

## 1. 예측·결정·체결은 별개
1. A: 적정 가치·미래 사업/이익·업종/매크로 유인·하락 원인. B: 시장과 가격 구조, 참여자 흐름, setup, 진입/보유/청산/재진입 및 거래기간. R: 전체 위험/자금·노출·유동성·실제 체결/비용. R은 A 또는 B 점수와 합산해 위험 한도를 우회하지 않는다. A가 우수해도 B/R상 당장 미거래 가능; B가 우수한 단기 스윙이 A의 장기 판단과 다를 수 있음.
2. 예측 목표 분리: H기간 방향/초과수익, 목표가 이전 무효화 가격 접촉, 순손익과 tail, 미체결/시간종료. 관측 시점·평가 기간/타깃·비교군 명시. 같은 날 고가/저가 동시 접촉이면 OHLC만으로 경로 모름, 보수·낙관 범위 및 장중 원천 해소. 상폐·정지·갭·부분체결·손익 0/시간종료 포함.
3. p 예측은 사전 잠근 out-of-time 표본의 확률 보정(Brier, reliability, log loss, ECE bin·표본수/신뢰범위; 희소 표본엔 확률 범위/순위)을 baseline과 비교. 분포·regime drift/coverage를 기록. 예측 정확도/칼리브레이션은 의사결정 성과와 다르다. 100% 확신은 요구하지 않음. 기준선(현금/보유/다른 후보)의 기대 효용과 비용·위험 차이를 기준으로 행동하고, 모형 예측 불확실성만으로 일률적으로 판단을 금지하지 않는다. 필수 관측 부재·실행 위험·하드 게이트는 유지.
4. 기대손익: 이원 결과 단순 예에서 p·평균 이익 W·평균 손실 크기 L·왕복 비용 C이면 E=pW−(1−p)L−C; 손익분기 p=(L+C)/(W+L). C는 W,L이 gross인 경우만 한 번 차감; 다양한 결과/비용은 실제 실현 분포로 확장, 시간비용·유휴현금 수익 포함. 비교해야 할 것은 조건부 순기대값·손실 분포·포트폴리오 영향. 승률 하나 최대화 금지. 거래 빈도·회전·capital-days, MDD와 회복기간, expected shortfall, equity growth/CAGR, Sharpe/Sortino/Calmar, coverage, turnover/슬리피지·최대갭/연속 손실 및 노출 대비 보고. 평균/승률 의존성, overlapping trade, 통계적 불확실성을 표시. 위험 제한/목표의 실제 수치는 미확정.
5. 진입 가격의 질 = 가치/구조 대비 가격, 무효화 레벨 및 목표의 현실성·확률·비용·유동성. 무조건 최근 저점 또는 가격이 낮은 주식이 아님. 평균회귀와 추세 지속은 다른 setup (저가 매수/돌파 매수 모두 검증). 시장 조건에 따라 가격확인 비용과 싸게 진입할 때의 실패확률을 교환한다. 방향 이익·손실 크기 모두 추정, 실제 체결 기준.
6. 손실 예방: 규칙 기반 상태 machine 후보 (관찰→대기→진입 후보→risk size→진입/부분 체결→관리→청산/거래중단→재평가). 장세/종목별 stop 후보(구조 무효화, 변동성, 고정 비율, 시간, trailing, 실적/뉴스 가설), target/분할/트레일링, reentry 조건을 사전 기록. 위험 예산은 stop distance뿐 아니라 gap/stress fill과 비용/유동성, 동종 업종/요인 상관·동시 손실을 반영; 종목/포트폴리오 한도와 실제 체결 후 상태 관리. 장내 stop 주문의 가격은 보장이 아니고 stop-limit는 미체결될 수 있다 [S8]. 가격 하락·호가 소멸·정지·개장갭에서 추가 손실 가능. 늦은 A/B 변화·새 위험 또는 잘못된 원자료는 사전 규정된 예외로 로그. 손실 회피 심리로 임의의 stop 확대/물타기/복수매매/익절 조기 변경 금지, 사용자·AI는 규칙 변경의 이유·시점을 남기고 거래 종료 후 별도로 재검증.
7. 대기/현금·축소/보유·매수·부분청산·청산은 정상 action. 기준선 cash rate와 통화·세금·거래가능성, 상승장 기회비용 비교. 시장 위험 regime (시장 폭·변동성/신용·유동성, 추세·correlation·macro surprise)과 개별 구조의 조합, 전액/부분/단계·회복 조건을 실증한다. 미거래를 예측 실패로 일률 판정하지 않는다. R의 kill-switch는 주문/운용 장애와 전략상 위험회피를 구분. 장기 A, B 단기, 각 자산에 맞는 위험관리 분리.

## 2. 검증한 기존 성과와 반례 (신규 재집계)
[D4c-3A](../empirical-validation/AI_INVESTMENT_OFFICE_HISTORICAL_REPLAY_R3D4C3A_v0.1_20261228.md)의 공개 집계 blob 35730c1cd1cc4e39d1824457c05fe5bf56ba0659 (base commit 1e353994b3715390484b8d141eb829b041a94292)를 실제로 읽고 **전체 기간, 편도 10bp, ETF/개별주 각각 11 B정책**만 선별. buyhold/cash 제외; 동일 역사자료/겹치는 규칙으로 독립 표본 아님. D4c-3A는 17 ETF·12 미국 개별주, 2006–2017 수정 OHLC의 제한 실증, survivorship/시점/원주가/권리/실행 제약 그대로.

| 코호트 | 정책 수 | 승률 vs CAGR Spearman | 승률·CAGR 반대 순위 쌍/전체 | 최고 승률 | 최고 CAGR |
|---|---:|---:|---:|---|---|
| ETF | 11 | -0.2091 | 31/55 | RSI40/60 (76.66%) | SMA50/200 (6.58%) |
| 주식 | 11 | -0.3182 | 32/55 | RSI30/55 (78.92%) | SMA200 (9.45%) |

ETF 최고 승률 정책 CAGR 2.78%, MDD 40.25%; ETF SMA50/200 승률 61.43%, CAGR 6.58%, MDD 17.00%. 개별주 SMA200 승률 22.95%, CAGR 9.45%, MDD 20.68%; RSI30/55 CAGR 4.45%, MDD 18.02%. buyhold는 별도 비교이고, 위험/노출 차이 존재. Pareto (CAGR max, MDD min, 이 11정책 내) ETF 4개, 주식 6개. 이를 우수한 실전 전략 선정으로 사용하지 않음. **새로운 가격 backtest가 아니라 실제 앞선 집계의 신규 산술**. 신규 독립 OOS/한국개별주 replay 0. D4c-3B 및 S3·M2b 실제 데이터 작업 지속.

가상 검산(전략/사용자 수치 제안 아님):
- 승률 70%, 이익 0.4R·손실 1R·비용 0.04R → -0.06R, 손익분기 74.29%; 승률 40%, 이익 2R·손실 1R·비용 0.04R → +0.16R, 손익분기 34.67%. 승률 55%, 1:1·비용 0.1R → 0. 이원 가정.
- 진입 100·stop 96, 가상 예산 1%의 nominal risk라면 비중 25%; 90 갭 체결에선 손실 2.5%(비용 전). 손절 받침이 최대손실을 보장하지 않는다.
- 이상적 일일 리셋 상품: +10%, −9.0909%로 기초자산 시작가 복귀. 2x와 −1x 모두 −1.8182%, −2x −5.4545%, 수수료/추적차 미포함. SEC 실제 사례/설명 [S9]도 장기간 배수가 다를 수 있음을 확인. 장세를 방향 하나로만 보지 않으며 추적·경로·변동성·보유 기간·청산/헤지 적합성 별도 검증. 일반 ETF는 분산/시장·섹터 exposure 대안, 레버리지/인버스는 별도 상품 정책·위험/비용·증권사 가능성·설명서, 현금과도 비교. 사용 확정 아님.
[재현코드 및 진단](R3XR2_DECISION_DIAGNOSTICS_v0.1.mjs), [JSON](R3XR2_DECISION_OBSERVATIONS_v0.1.json).

## 3. 투자 대가와 행동/학술 연구
| 근거 | 실제 확인/해석 | 연구 전이 및 반증 |
|---|---|---|
| Berkshire 1997 주주서한 [S2] | 적합한 가치/가격 기회 부족시 단기 우량자산, 손실 가능성을 구분하는 인내 | A의 가치+가격, 투자하지 않을 권리. Buffett의 사업 인수/보험 float 구조와 단기 개인 스윙은 다름. cash drag 및 timing 비교 |
| IBD 매도 가이드 [S3] | 적절한 진입가 기준 7–8% 손실 축소 원칙(실무 규칙) | 가격구조 stop, 고정 %, ATR·시간 조건 정면 대조. 미국 성장주 경험을 한국 저유동성 전체에 일률 적용 금지. 규칙의 개별시장 효과 미검증 |
| Howard Marks/Oaktree [S4] | 승자 확보와 패자 회피의 선택 및 능력/위험 감수 차이, 공식 설명 | risk/return 및 기회비용 frontier. 단일 낙폭 기준이나 일률적인 손절의 증명 아님 |
| Kaminski & Lo 2014 [S5] | 확률 과정/노출 감축 규칙에 따라 손절의 기대수익 효과가 다르며 추세·모멘텀 상황에서 가치를 가질 수 있음. MIT 초록/저널 검색 요약 | 손절 유무·threshold·reentry, regime, 비용/동일 위험·노출 대조. 논문 수치 재현/특정 개별주 전략 확인 미실시 |
| Odean (1998) [S6] | 10,000 할인중개 계좌 연구에서 손실 실현 회피·이익 조기 실현 경향 관찰 | 사전 stop/target 기록 및 예외 절차, 실행 이탈·크기 변경/재진입/손절 지연 review. 현재 모든 투자자에 적용된다는 주장은 아님 |

후속은 Minervini/Weinstein/O'Neil 등 setup 연구와 가치/추세/모멘텀·행동/시장 regime의 경쟁 가설을 함께 검증. 실무자 권위나 경험담은 탐색 근거로만 사용, 독립 성과 여부를 잠재적 생존 편향/선택적 사례까지 통제.

## 4. 시장 구조: 관측 크기와 거래 가능성 분리
WFE 2026-12 issue 원문, 2026-10 열의 동일 국내 상장기업 시총(USD millions) [S1], KRX 3,848,568.99 / Nasdaq-US 42,710,693.50 / NYSE 33,220,308.62. 미국 두 거래소 단순 합계 75,931,002.12, KRX의 19.73배. 국가 전체 유니버스·유통시총·실제 체결액·미국 모든 거래장 합산이 아님(중복/거래소 분류 제약). KRX 2,644 domestic listed, Nasdaq-US 2,287, NYSE 1,550; 미국 두 곳 합계 수를 나라 내 고유 기업 수로 해석 금지. 최신 실시간 시세가 아니라 비교 가능한 10월 말 통계. 규모는 관측사실이지만 유동성/가격충격의 직접 증거는 개별주 수준에서 따로 검정.
- KRX 공식 안내의 KOSDAQ 일반 가격제한 30%, 개별 VI의 일시 경매(검색 색인; 직접 원문 접근 실패 [S10/S11], 현행/과거 규정 원문/상품/세션 완전 확인 전 시뮬레이터에 하드코딩 금지). NXT/복수 시장 및 2026 세션 변경은 기존 C4 기록 참조. 미국 NMS LULD는 단기 기준가격 밴드/거래중단 [S12], Rule201은 전일 종가 대비 10% 하락 후 공매도 가격 제한 [S13]의 별도 기능. 한국 FSC 2025-03-31 공매도 재개/NSDS 및 차입조건 개편 [S14]은 제도 전후 데이터 분리 계기, 2026 현행 세부 규정 추가 확인 필요. KRX 공매도 설명의 헤지/차익 예외 [S15]도 고정 가정 금지.
- 프로그램/시장조성·ETF/인덱스 리밸런싱, 선물 옵션 만기·베이시스·FX·거래장·경매/거래정지/시간외/시장조성·틱·수수료/세금·상품별 rules effective_at을 분리. 미국 다수 거래장, 보고 범위/통합 여부 및 한국 KRX/NXT 거래장의 집계·장세 정의에 맞게 정규화. 같은 RSI·RVOL·정지/비용 기준을 시장 전체에 이식 금지.
- 분류: KOSPI/KOSDAQ/US listing → 시점별 시총/유통시총, 종목 가격/ADV, spread/depth, 변동성, 소유 집중과 borrow availability → 비교 유동성 quantile, 업종·베타·시각/정규장·국면. 미국 microcap/저유동성도 가격충격에 취약할 수 있어 국가 변수만으로 결론 내리지 않는다. Korea low cap at time, not future survivors.

## 5. 참여자 자금 흐름: 의도 추정과 관측·반증
Cont/Kukanov/Stoikov [S7] 50개 NYSE 주식 단기자료에서 최우선 호가의 주문 불균형과 동시간 가격변화의 관계, 가격 충격 계수가 depth에 반비례하는 결과; 거래량 단독 관계는 상대적으로 잡음. **동시간 설명 ≠ 미래 예측**. 한국 저유동성 시장에서 재검증해야 함. 2026 한국 투자자 분류 연구 [S16] 검색 요약상 외국인 유동성 공급 및 기관과 다른 흐름/수익 패턴. 본문 접근 실패로 표본·기간·식별·효과값 미확인. 후보 가설만; 외국인은 언제나 추세/반전 또는 큰손이란 결론 금지. 기존 XR1 국내 회전율·반전 결과와도 대조.
| 경쟁 메커니즘 | 관측/비교 가설 | 혼동/반증 |
|---|---|---|
| 정보 재평가 / 펀더멘털 | 최초·정정 공시·발표 당시 surprise, 업종/동종사 상대, 가격 지속성 | 시장/산업 shock, 유동성, 사후 수정/동시간 |
| 수동형 인덱스/ETF·포트폴리오 조정 | 공식 편출입 공지와 효력/종가 거래, ETF flows (publication), 가격 반응/회복 | 변화 전 선반영, 현물/선물 또는 유동성 공급, 인과 아님 |
| 큰 규모 거래/유동성 공급·위험 분담 | net value/ADV, float turnover, spread/depth, OFI/체결 불균형, 동일 정보 후 지속 vs 일시 충격/회복 | 거래량만으로 매수·매도 의도 불명, 낮은 depth/small float 자체도 설명 |
| 외국인 글로벌 재배분/환헤지 | 국가·업종 동시 흐름, 환율, global risk/선물, 시차·공통 노출 | 국적은 경제적 의도/개별 beneficial owner 아님 |
| 숏/선물·옵션·현물 위험헤지/차익 및 숏커버 | borrow/잔고·공매도 volume·가격·basis·OI/만기·현물 거래시간, 각각 publication | OI 증가는 방향 불명, 시장조성 대차·상대포지션, hedge와 방향성 미식별. 급등=숏커버 가정 금지 |
| 제약/forced liquidation/반대매매·시장 충격 | 공개 공시·급변동·호가·유동성 변화·회복/추가 하락, 독립 사건 근거 | 정확한 계좌/동기는 없으면 unknown |
| 시세조종/불공정거래 위험 | 이상거래 관측, 공적 경보/조치 및 확정된 사건과 거래/유동성 위험을 분리. FSC 2026-04-08 수사통보 사건 [S17] 저거래 종목 취약성의 실제 감독 사례 | 조사·혐의/조치와 확정판결 구별. 가격/거래량·증권사 창구·외국인/기관 집계만으로 불법/은밀한 정체·의도를 단정 불가. 탐지·회피·리스크 관리 연구, 불공정거래 수행 방법 연구 아님 |

대량 체결: 모든 체결에는 매수자와 매도자가 있다. signed/aggressor 추정량, investor-category net shares/value, 거래량, 호가 잔량/취소·주문 OFI, 가격별 volume, 대차, 공매도 잔고 및 선물 OI는 서로 다르다. 순매수 주체와 aggressor 동일시 금지. 데이터 시계: event_time, observation_time, published_at/confirmed_at, revision, source/venue/session/market·classification, coverage/status, as_of, fill_time. 최종 일일 집계를 장중에 소급하지 않는다. 미국 FINRA daily off-exchange short volume과 short interest 스냅샷은 다른 자료 [S18], SEC 13F는 분기 후 최대 45일 및 short positions 제외 [S19]; 당일 기관/전체 포지션 데이터 아님. KRX 투자자별 집계·공매도 잔고와 KIS/알파카 feed를 브로커별 schema·원시응답 및 권리/시점 대조, D4b-2/3·R2-B2 유지. 국내외 공시와 기업행위·유통주식·일중 order-book 자료, exchange notices와 source rights 확보가 우선. 진짜 내부 order/owner/심리를 볼 수 없으면 관측-가설-검증-unknown으로 표현.

## 6. 구현 재사용 검증(새 코드 감사)
- QuantConnect Lean pin b8e3449b351389bdec58cd12b4c8995c02cef98e, Apache-2.0 header. MaximumDrawdownPercentPerSecurity.cs(21d8b6f4db272e4522d8d8171de2e7fc7098ab88) = unrealized PnL percent threshold, peak drawdown 아님; insights cancel + zero target, 실제 청산 보장 아님. MaximumDrawdownPercentPortfolio.cs(c7c922a441f726ae08f42deb36c7a140dfd44fa3) = initial/trailing portfolio high, trigger에 targets.Length!=0, 대상 targets만 청산, initialised=false로 reset(문서 수동 재시작 설명과 의미 차이). 명시적 latched halt·all-holdings/restart/fill/position reconciliation 별도 설계·회귀. TrailingStopRiskManagementModel.cs(abb6156048789046e1c7747690b86c90f533ec09) = 가격 아닌 absolute holdings value 기반; 규모 변경/부분 청산이 손절 판단에 영향을 줄 수 있으므로 불변 단위/재기준 테스트 필요. 패키지 채택/설치/실행 없음. 기존 LEAN 감사에 위험 상태 설계 반례 추가.
- quantopian/empyrical pin 40f61b4f229df10898d46d08f7b1bdc543c0f99c, stats.py(c66dffae0f07795ab0be08fc4a5a8fced6c46137), LICENSE(99d6c89b3ff1b8d91a14d3167df1ed45dc0268f5) Apache-2.0: max_drawdown 초기 NAV 포함 compounding, annual_return 252 기본 및 기간수, CVaR discrete order statistic, tail ratio percentiles/NaN 처리. 라이브러리는 누락 날짜·시점·거래 비용·미체결·현금 흐름을 자체 검증하지 않으므로 달력/단위/결측/비용/zero denominator·ES sign/quantile/tail 표본 정의 명시. 필요시 독립 계산/검산 후보, 의존성/최신성 및 실행 검증 전 채택 금지.
- 두 외부 repository, 5 files 직접 확인(D2). SDK/API 실응답 0; 권리·비용 별도 승인 기존 유지. 구현의 risk target은 의사결정/실제 주문과 분리.

## 7. 다음 연구(자율 발굴, A/B 독립)
P0 B S3/R3-XR3: KR/US 개별주 유동성·규모 match하여 volume-at-price/접근 leg 거래량·price location/effort-result·주문 불균형, 1/5/20일 반응과 intraday 체결을 별도; price action/거래량만 baseline→depth/OFI→주체·파생 flow 추가 및 제거. sample: 거래일 당시 유니버스/상폐·정지 포함, 분포 기준을 train 구간에서만 설정, 가격/체결 raw·공시/정정·실제 가용 시각·권리 gate. 유동성 조절 후 시장 interaction·반대 가설, block/time split, costs/turnover, sparse data 및 coverage 기록. 흐름/시점별 실제 실행에 맞춰 전략별 stop/익절·재진입·cash/no trade를 공동 시험. 상승/하락/횡보 regime 분류는 과거 정보만. 위험/노출 matched benchmark, fixed cash vs adaptive cash vs hold, gap/slippage stress. 포트폴리오 tail·동시 손실 및 규칙 일탈 log를 검증. coarse daily 데이터로 장중 의도 추정 금지.
동급 P0 A XR-A1/M2b: 기업별 기대 현금창출·자본배분·실적/업종·거시 연결, 최초/수정 발표 사건 영향 분리, A 기간별 valuation/earnings revision과 B 거래효과 공통 표본·독립 대조. 장기 가치 vs 추세/risk-premia/behavioral/기관흐름 연구를 번갈아 진행. R1-B Claude Pro 공식 구독/실제 제한 확인 및 R2-B2 read-only/API 권리·가용성 별도 승인 gate. 기존 실증·제품 게이트 변경 없음.

## 8. 원천·실행 기록
[S1] WFE 2026-12 issue (Oct data) https://focus.world-exchanges.org/issue/december-2026/market-statistics (table heading L78–81, rows 105/106/145, listed rows 247/248/271; 직접 find 4회 성공).
[S2] Berkshire 1997 letter https://www.berkshirehathaway.com/letters/1997.html (직접 원문).
[S3] IBD https://www.investors.com/how-to-invest/when-to-sell-stocks/ (원문 조회 및 검색 요약, 실무 설명).
[S4] Oaktree official https://www.oaktreecapital.com/insights/memo-podcast/behind-the-memo-fewer-losers--or-more-winners (공식 소개 원문, 전문 메모/녹취 미검토).
[S5] Kaminski & Lo https://dspace.mit.edu/entities/publication/bb69ca4b-0cdc-487f-831d-63b2e84fafee (초록) / https://www.sciencedirect.com/science/article/abs/pii/S138641811300030X (색인, 직접 실패).
[S6] Odean https://faculty.haas.berkeley.edu/odean/papers%20current%20versions/areinvestorsreluctant.pdf (논문 PDF 조회, 초록 중심).
[S7] Cont et al. https://arxiv.org/abs/1011.6402 (초록/본문 페이지 조회, 보고한 50 stocks 관계; 독립 재현 아님).
[S8] SEC https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15 (공식).
[S9] SEC leveraged/inverse https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/sec (공식).
[S10] KRX https://global.krx.co.kr/contents/GLB/06/0602/0602020202/GLB0602020202T2.jsp (색인, 직접 실패).
[S11] KRX VI https://global.krx.co.kr/contents/GLB/06/0602/0602020204/GLB0602020204T7.jsp (색인, 직접 실패).
[S12] Investor.gov https://www.investor.gov/introduction-investing/investing-basics/glossary/stock-market-circuit-breakers (공식).
[S13] SEC Rule201 FAQ https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions-7 (공식 staff guidance).
[S14] FSC 2025 announcement https://www.fsc.go.kr/eng/pr010101/84220 (공식).
[S15] KRX https://data.krx.co.kr/contents/MDC/STAT/srt/MDCSTAT313.jsp (색인, 전문 확인 필요).
[S16] 2026 Korea liquidity article https://www.sciencedirect.com/science/article/pii/S0275531926003120 (색인, 직접 실패; 표본/전문 미확인).
[S17] FSC https://www.fsc.go.kr/po010106/86666 (공식 수사통보 조치, 최종 사법 판단 아님).
[S18] FINRA https://syndication.finra.org/content/short-interest-what-it-what-it-not (공식).
[S19] SEC https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f (공식, FAQ 41).
코드: https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e/Algorithm.Framework/Risk ; https://github.com/quantopian/empyrical/tree/40f61b4f229df10898d46d08f7b1bdc543c0f99c .
Web 27 질의(12+10+5), 18 open+5 find=23 직접 시도(4 실패, 19 성공; source 완전성은 상기 제한). 외부 repo 검색/HEAD 2, pin files 5, 기존 정본·이전 실제 집계 자료. [JSON](R3XR2_DECISION_OBSERVATIONS_v0.1.json)에는 실제 검색 질의/진단·버전 수록. 신규 체결/계좌/인증/전략 backtest 없음. D1 공식·논문, D2 소스 감사, D3 제한적 기존 실자료 집계 재계산/공식 통계 산술; 가상 산술은 기능 확인만. 미래 수익 확증, 정확한 현행 거래 규정/주체 의도, 양 시장별 순수익성/실행 적합성을 확인한 것은 아님.
