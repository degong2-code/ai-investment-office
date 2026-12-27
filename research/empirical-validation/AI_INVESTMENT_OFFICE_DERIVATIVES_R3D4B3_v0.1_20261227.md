# R3-D4b-3 — 선물·현선물·옵션: 실제 거래 판단의 파생상품 정보 연구

기준일 2026-12-27 KST / v0.1 / 기술 감사 1차. 부모: [정본](../../docs/PROJECT_CANON.md), [직전 B 시장 폭·RS](AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md). [독립 계산](R3D4B3_DERIVATIVES_DIAGNOSTIC_METHOD_v0.1.mjs), [검산 및 파일별 SHA](R3D4B3_DERIVATIVES_DIAGNOSTICS_v0.1.json). 연구 결과는 투자 조언/주문 규칙 확정이 아니며 현재 시장 신호가 아니다.

## 0. 목적과 정본 변경

A = 보유할 가치/이유가 있는 자산 선별, B = 지금 거래할 가격·시점·위험·보유/감축/종료. 파생상품 정보는 우선 **B의 시장 상태·거래 타이밍·위험**에 사용한다. A에서는 금리·원자재·환율 선물 등 구조적 가정의 원천 역할만 별도 모델로 검증한다. 파생상품 매매 자체의 지원/레버리지/공매도는 미결정. 현물에 대한 분석 지원이 이번 중심이다. Claude Pro는 운영 기본 전제이나 숫자와 관측 시각은 독립 모듈로 계산할 것(계정/키/API 호출 승인 전 제외). 사용자 목표: 손실 최소화, 이익 극대화, 높은 승률. 승률 단독 최대화가 아니라 순기대수익·하방/낙폭·거래비용/손익비·불확실성과 함께 거래/무거래 정책을 비교한다. 최선의 전략이 있다는 사전 가정 없음. 

**이번 결론:** 우선 raw 계약 가격·만기·주/야간 세션·기초자산 가격/시각·실제 OI 기준 날짜·거래량·호가·시장별 위험 상태·옵션 IV를 연결한다. KIS 공식 샘플에서 국내 선물·옵션 주야간과 옵션 체인 필드가 확인되어 국내 read-only 1차 후보. 미국은 CFTC 공개 COT/PRE(포지션, 지연), CME(Clearing/settlement), Cboe/OCC(옵션 집계), Databento(선물 raw/심볼/통계·옵션), Alpaca(옵션 호가/IV·Greeks, 별도 계약 metadata) 조건부 조합. 실제 feed 권리·비용/한도·증분 경제가치 미확정. **실시간 체결과 OI·포지션은 분리하며, 옵션의 시장조성자 감마 방향, 고객의 매매 의도, OI의 증가 원인 같은 관측 불가능한 값은 단정 금지.**

## 1. 폭넓은 후보 지도 및 검증 순위

여기서 P0=선행 데이터/정의 검증, P1=정확한 계산 확보 후 증분 평가, P2=조건부 연구, P3=실제 식별 불가능하거나 복잡성 대비 증거 낮아 격리. 성과 우선순위가 아니라 연구·데이터 중요도. 동일한 원천/분모를 공유하는 변수는 서로 다른 투표로 계산하지 않는다.

| 계열 | 피처 후보 및 상태의 해석 | 우선 |
|---|---|---|
| raw 선물 | 당일/전일 종가·시가·정산가·last·VWAP, 만기·잔존 시간·거래량·거래대금·bid/ask/spread·틱·승수, sessions/night/gap; ES/NQ/KOSPI200·관련 해외시장과 기준 자산 | P0 |
| 현선물 | 동시 현물·선물 가격, 절대/비율 basis, theoretical carry, residual basis, annualized basis(만기 직전 불안정), program/차익거래(실제 데이터 확보 시) | P0/P1 |
| term/roll | 근월/차근월·다중 만기 calendar spread, 원월 곡선, contango/backwardation, 만기별 거래량/OI 비중·roll window, front/active/continuous의 구별 | P0/P1 |
| OI | 만기별 OI/OI 변화·OI/volume·만기 간 이전·전체 OI; raw 및 equivalent contract units; 스프레드·신규/청산 혼합 | P0/P1 |
| 실제 포지션 | CFTC TFF dealer/asset/leveraged/other/nonreportable; net, long/short, OI share, trailing percentile/z, 변화·vintage·분류변화, 국내 투자주체별 선물·옵션 순매수/미결제는 공식 별도 표·API 찾기 | P1 |
| 실효 포지션 | 실제 주문 방향·외국인/기관·프로그램 vs 단순 OI/거래량/체결 proxy; futures+options delta-equivalent와 futures-only 중복 제거 | P1/P2 |
| 옵션 가격/유동성 | chain by expiry/strike/type; quote spread, mid, NBBO/venue, last/size/time, total contracts, adjusted deliverables/mult, OTM/ATM/ITM, DTE | P0 |
| 옵션 수급 | put/call by volume vs OI, aggregate/group/underlying/expiry/strike/moneyness, change OI; trade-side classifier(quote align), premium/notional, opening/closing 실제 플래그 있을 때만 | P1 |
| 내재변동성 | ATM constant tenor IV, skew/RR25, butterfly, IV surface, tenor slope/total variance, IV rank/percentile, quote interval IV, IV-vs-realized aligned horizon·VRP proxy | P1/P2 |
| 변동성 지수 | VIX/VIX1D/VIX9D/VIX3M 등(방법 차이), index/settlement/futures curve, relative regime, overnight vs regular; 국내 VKOSPI 자료 확인 후 비교 | P1/P2 |
| Greeks | Delta/gamma/vega/theta/rho, model/convention/units, forward/spot, portfolio sensitivity, scenario range; higher-order vanna/charm/volga | P1/P2 |
| option concentrations | OI by strike/expiry, max pain payoff minimum(비예측), pinning/support/resistance hypothesis, expected move/model; scenario unsigned GEX, signed GEX/gamma flip 추정 | P2/P3 |
| 이벤트/미시구조 | expiry, quarterly/monthly/weekly/0DTE, AM/PM settlement, roll/auction, holidays, cash open, economic event, IV term slope, delta-hedge scenarios | P1/P2 |
| 위험 모델 | realized vol, drawdown, jump/tail proxy, expected shortfall, adverse/favorable excursion, options-derived distribution risk-neutral vs real-world, volatility/correlation break | P1/P2 |

실제 거래 정책으로 다루려는 질문: 고점/저점 및 단기 스윙 시점, 진입/분할/무거래, 보유·청산·수익보전·위험 축소, 시간 제한/재진입. 역상관·선행 가설, 회귀·추세·event conditioning은 독립 통계 평가 대상이다. 선물 상승≠현물 매수 명령, 풋 거래 증가≠공포 단정, 감마 집중≠실제 지지·저항선. 지표가 유용할 국면과 조건을 실증한다.

## 2. 현선물과 롤: 동일 가격이 아니다

동일 기초자산, 세션·거래 가능 가격 종류를 맞추고 carry F*=S exp((r-q)T) (연속복리, 일정 금리·배당 단순 모형) 및 residual F-F*를 따로 계산. 실무는 배당 현금흐름, 자금/공매도 비용, 결제일, FX, 자산 특성(상품 storage/convenience 등) 반영. 단순 F-S는 carry를 포함해 양수여도 상승 예상의 직접 증거가 아니다. annualized residual은 T≈0에서 폭발하므로 cutoff와 원값 동시 제공. 장 마감/야간 지수 현물 stale이면 basis 계산 금지 또는 명시적 proxy 격리. 독립 합성: S=100, (r-q)=3%, T=.25 → F*=100.7528195. 같은 F=102에 stale S=100이면 basis +2이나 동시 S=102면 0.

만기별 raw 가격과 거래 가능한 contract id를 각각 보존. roll mapping 기준(일자/이전 일 OI/이전 일 거래량/기타)을 버전별로 고정하고 실제 알려진 시점 전환. CME continuous series의 front/active 정의, Databento rank 기준 및 LEAN mapping event는 각각 다른 의미. 거래용 raw, 분석용 normalized, actual roll execution+cost 세 계열 분리. synthetic front=100, next=105, 두 계약이 전일·당일 그대로면 단순 이어붙인 수익률 +5%이나 각각의 가격 변동 수익 0; 새 계약 매수와 기존 청산 비용/노출 변화는 별도. normalized 가격에 기반한 트리거·손절을 raw 계약으로 mapping 없이 주문 가능 가격으로 제시하지 않음. OI/volume roll signal은 언제 입수 가능한지부터 확인. 
- [CME continuous](https://www.cmegroup.com/market-data/cme-group-continuous-price-series.html), [roll 교육](https://www.cmegroup.com/education/courses/introduction-to-futures/understanding-futures-expiration-contract-roll.html), [정산 전후 OI/volume reports](https://www.cmegroup.com/market-data/volume-open-interest.html).
- [Databento 심볼](https://databento.com/docs/conventions/symbology?lang=python): OI/volume rank 전일 정보 사용; [통계](https://databento.com/docs/schemas/statistics): reference date, event와 receive 시각 및 sentinel 처리; [GLBX 데이터](https://databento.com/docs/datasets/glbx-mdp3): 통상 거래일 이후 OI 발표, 금요일/주말 등 예외. 실시간 연결한다고 clearing OI가 실시간으로 다시 결정되지는 않는다.
- [KRX 통계](https://data.krx.co.kr/contents/MDC/EASY/main/MDCEASY011.jsp): 선물 집계 spread 양쪽 계약 포함 등 조립 규칙. KRX 자체 야간거래(2025-06-09 이후)는 거래 종료일 T+1로 조회하는 설명, 과거 CME 연계는 별도 규칙. 화면/업무 API 날짜가 동일하다고 추정 금지. [KOSPI200 옵션](https://open.krx.co.kr/contents/OPN/01/01040202/OPN01040202.jsp), [선물](https://www.krx.co.kr/contents/OPN/01/01040201/OPN01040201.jsp): 표준 승수 25만원, 미니/위클리/결제 시각 등 실 instrument별 조건 필수.

## 3. OI와 투자주체: flow와 stock 분리

OI: 미청산 계약 수(각 계약에는 long과 short, 합산 두 배 금지). 체결량 100 중 양쪽 신규 40/양쪽 청산 40/한 쪽 이전 20 vs 전량 이전 100은 모두 OI 변화 0. 가격·OI 사분면(가격↑ OI↑ 등)은 상태 후보일 뿐 신규 long/short 유입, 기관 의도, 강제청산 식별 불가. 스프레드 롤, clearing revision, 옵션 행사/만기, contract aggregation 검사. 가격 방향과 OI 변화 및 volume, basis, 기간/국면 모델을 결합할 때만 증분 평가.

### 3.1 CFTC 중요 현행 변경 (과거와 현재를 구분)

[공식 변경 발표 9336-26](https://www.cftc.gov/PressRoom/PressReleases/9336-26), [선행 9316-26](https://www.cftc.gov/PressRoom/PressReleases/9316-26), [release schedule](https://www.cftc.gov/MarketReports/CommitmentsofTraders/ReleaseSchedule/index.htm). 2026-12-16부터 주 2회: 월 관측→수, 수 관측→금, 통상 미 동부 15:30 발표(휴일 변경). **예전 주 1회 화→금 훈련/스케줄 가정 폐기**. 일부 이전 설명 페이지는 주간 안내를 유지해 신 규칙/공식 별도 일정 우선. 특정 표의 as-of 날짜와 실제 최초 공개/관측시간·변경 vintage를 매 레코드 저장; 과거 데이터가 수정된 최종 판본으로 제공될 수 있어 당시 증거와 표 분리. 조회가 지금 가능하다고 12/21에 알려진 값은 아님. TFF 분류 5종; 보고 대상/비대상, 기타 상품의 Legacy/Disaggregated와 다름. spread는 long/short 양쪽 계수에 넣는다. Futures+options combined는 옵션 delta-equivalent를 포함하므로 futures-only와 합산 금지. 거래 주체 분류 변경은 실제 거래와 구분(당시 공식 공지에 Legacy 영향/TFF 비영향 분류 변경 사례). [PRE TFF Futures Only](https://publicreporting.cftc.gov/stories/s/TFF-Futures/98ig-3k9y/) API/다운로드 후보; 실제 인증/쿼리/수정 이력/호출 제한 미시험.

### 3.2 공개 자료 직접 산술 (D3 제한)

[CFTC TFF futures-only](https://www.cftc.gov/dea/futures/financial_lf.htm) 2026-12-21 as-of 정적 표; 검색 원문 4개 표 구간에서 코드 중복 제거(36 표시 → 23 고유, 전수 아님). 4개 reportable group별 L/S/spread 및 nonreportable L/S. L_total=Σ(L+spread)+NR_L, S_total=Σ(S+spread)+NR_S. 21/23 모두 exact OI closure; 나머지 S&P 통합 (L/S +1/+1), Nasdaq 통합(-1/+1), 단위 반올림과 부합하나 공식 행별 반올림 규칙까지 독립 확증한 것은 아님. 22/23 net zero. 오차 감지 후 통합 행 허용 기준 별도; 무조건 rounding 처리 금지.
- S&P 통합: E-mini + micro/10 = 1,887,380.1 대 공식 1,887,380; Nasdaq 통합 269,390 일치. 서로 다른 승수를 동일 계약 수로 합산하면 안 됨. 
- S&P E-mini leveraged funds net -376,183, micro net +15,668 (각각 자체 계약 수; 동일 경제단위 아님). 통합/하위 계약 동시 입력은 double-count 방지. 각 주체의 net이 상대편에 대응하며 고립된 net sign만으로 미래 가격 방향 확정 불가.
- 최신 정적 COT 자료는 이미 공개된 시차 있는 snapshot이지 현재 실시간 포지션/당일 수급이 아니다. CFTC 수집기 cot_reports 코드의 weekly 전제가 실제 현행 발표 빈도와 충돌: fetch/ingest 버전, 두 번의 발표, holiday schedule, same asof revision, duplicate/contract code/label collision 테스트 필요.

국내 투자자별 실제 선물·옵션 순매수/순포지션은 KRX 현물 investor + HTS 안내 등으로 대체 금지. KIS 주식 시장 단위 sample FHPTJ04040000, FHPTJ04030000의 주식시장 범주(KSP/KSQ 등)는 별도. KIS HTS 선물 투자자 분식시간 [5151](https://www.truefriend.com/pro_help/5151.html)은 조회 화면이지 공개 API 명세 아님. 해외 KIS HHDDB95030000는 해외선물 상품·기준일·수량/증감·CTS/연속조회, spec/hedge/spread/customer/OI 합계 필드가 있음; CFTC TFF와 동일 범주/실시간/공개시각이라고 가정 금지. 공식 소스·실응답과 실제 원천/포지션/일자 검증 과제.

## 4. 옵션: 가격·IV·수급·Greeks

### 4.1 옵션 데이터와 PCR 검산/해석

[Cboe US daily](https://www.cboe.com/markets/us/options/market-statistics/daily) 명시: 거래일 **2026-12-14부터 그 거래일 시장 종료 기준 OI**, 이전은 전 거래일 종료 기준 OI를 표시. 이전 자료와 날짜 동일 의미로 합치면 PIT 위반. 당일 장중에 오늘 종료 OI를 알 수 없다는 제약 유지. [OCC OI](https://www.theocc.com/market-data/market-data-reports/other-market-data-info/batch-processing/daily-open-interest) 보완 대조. 실제 집계 페이지 표시 snapshot에서 날짜가 명시적으로 확인되지 않아 시세 신호 생성 금지. 독립 ratio(Volume=put/call volume, OI=put/call OI):

| 표시 범주 | PCR(volume) | PCR(OI) |
|---|---:|---:|
| 전체 | .610873 | .729795 |
| 지수 | .744765 | .997300 |
| ETP | .580770 | 1.008591 |
| 주식 | .444702 | .618143 |

서로 다른 의미이며 한 값으로 합칠 수 없음. 전체에서 3 분류 합계를 빼면 call·put volume 각각 8,220·8,679, OI 각각 171,685·114,138 차이. 다른 범주/분류 규칙을 확인하기 전 3개가 exhaustive라고 취급할 수 없음; residual의 범주를 추정하여 채우지 않음. denominator 0→null, 양쪽 0/0은 진짜 0과 구별(표시 0.00일 수 있음). 기초자산·권리/분류·venue·대형지수 헤지/복합주문·만기·moneyness와 거래시간을 구분. 프리미엄·델타·계약 수 weighting 정의 별도. PCR OI는 순매수도 아니고, 단기 심리 proxy 가설이다.

### 4.2 내재변동성, 옵션 가격·위험 모형

유럽식 현물 옵션은 BSM(배당/금리 등), 선물 옵션은 적절한 Black-76(할인 및 계약 명세), 미국식 조기행사 가능 옵션은 binomial 등 적합한 모델 필요. 금리 곡선/배당ㆍborrow/forward/기초 가격·quote 시점·AM/PM settlement·time to expiry・multiplier/adjusted deliverables 필수. IV는 특정 모형/입력에 따라 추정된 volatility이지 실현/방향 보장 아니다. intrinsic/upper bound·비정상/역전/0 bid·stale·0 DTE/vega 작은 경우 실패·구간·결측으로 반환(0값이나 이전 값으로 위장 금지). mid/bid/ask IV와 model identifier/단위를 함께 저장. 
- 합성 BSM S=100,K=105,T=.25,r=.04,q=.01, IV=.3 기준 C=4.215617, P=8.420538, put-call parity residual 0, bisection IV=.300000; .28/.32 bid/ask 모델값 역산 .28/.32. 가격 -1/101 null. 같은 모델로 생성·역산한 일관성 확인이며 외부 라이브러리 독립 벤치마크/실시세 검증은 아님.
- skew/RR(예: IV_25Δ_call − IV_25Δ_put, 반대 부호 convention 명시), butterfly/smile, ATM constant-maturity, total variance의 보간과 no-arbitrage 확인, IV percentile(순위) vs rank=(IV−min)/(max−min), trailing window/PIT/상수 분모 null, skew 종목/지수·만기·델타 기준 분리. VRP는 미래 실제 변동성 기대와 risk-neutral implied variance 차이; trailing RV 비교는 proxy, 미래 관측 RV는 평가 target으로만 사용. 
- Greeks는 단위(vega 1 vol point vs 1.0, theta 1일 vs 연율, delta spot vs forward, gamma), 모델/입력과 스케일 확인. 체인 quote 최신성이 OI 최신성을 보장하지 않음.

### 4.3 VIX 검산 및 시간 차이

[2026-12 방법론 검색 확인](https://cdn.cboe.com/resources/indices/governance/Volatility_Index_Methodology_Cboe_Volatility_Index.pdf), [Cboe 2019 white paper ASX 미러 p9](https://www2.asx.com.au/content/dam/asx/investors/investment-options/vix/cboe-vix-white-paper.pdf), [FAQ](https://www.cboe.com/tradable_products/vix/faqs), [VIX와 VIX1D](https://www.cboe.com/insights/posts/what-the-vix-and-vix-1-d-indices-attempt-to-measure-and-how-they-differ). SPX/SPXW 옵션 near/next로 30 calendar day constant-maturity 예상 변동성 지수, option-implied forward 및 가중 분산; 다른 underlying/만기/시간 가정은 구분. 현 VIX 현물은 지수, VIX 선물은 별도 계약 term structure, VIX 옵션 및 settlement SOQ는 별도; spot midpoint vs settlement opening prices. VIX1D는 짧은 시간과 time weighting이 다르므로 30일 VIX와 직접 동일 지표 처리 금지.
- meixler/vix example의 공개 185/128행 quote fixture; 독립 JS로 146/122개 strike 선택, F=1962.899956/1962.400061, K0=1960/1960, variance=.018462924/.018821008, 30-day VIX **13.68582054 ≈ 13.69**(2019 whitepaper 같은 예제와 일치). 과거 표본의 방법 검산이지 오늘 VIX가 아님. 원자료 재배포하지 않음. 
- 코드가 K0를 F 미만으로 제한하는 경계 결함 후보: F=100, strikes 90/100/110이면 코드가 90 선택, 공식 equal-or-below는 100. 일반 예제에서는 같지만 exact tie에서 달라짐. 엄격한 quote timestamp/zero-bid stop, expiry eligibility, strike intervals, interest tenor 및 benchmark publication/revision 필요한 상태. 공식 일중 시세를 독자 계산으로 대체하지 않음.

### 4.4 GEX/감마 플립·max pain의 식별 위험

각 long 옵션(call/put)의 gamma는 양수(일반 vanilla, 적합 모형). unsigned/local exposure magnitude 예: Γ×OI×contract multiplier×S²×.01 (1% 기초 가격 변경에 대한 delta hedge notional 변화 근사). gamma=.02, OI=1000, multiplier=100, S=100이면 magnitude=200,000 통화단위. 동일 관측 체인에서도 dealers long이면 +200,000, short이면 -200,000; OI와 IV만으로 어느 쪽인지 식별 불가. Gammagrid source가 call+ put− 가정을 명시해 유용한 scenario 구현이나 dealer position 관측값이 아님. 양방향 scenario, sensitivity, missing coverage 표시; 0DTE intraday volume+전일 OI hybrid 금지(별도 proxy 명시해 연구만). gamma flip root 없거나 여러 개 존재할 수 있음. max pain은 특정 expiry의 만기 payoff aggregation, 가격 수렴 근거가 아님. options risk-neutral density는 real-world probability와 다르다. 0DTE 실제 흐름·net position·delta hedge 예측 모델은 자료/권리/타깃 검증 후 별도.

## 5. 데이터 API 및 필요한 수집 계약 (읽기 전용)

| 후보 | 확인한 자료·선택 이유 | 제한/필수 검증 |
|---|---|---|
| KIS 국내 raw 체인·시세 | 공식 repo [고정 commit](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_futureoption) + [개발자 카탈로그](https://apiportal.koreainvestment.com/apiservice-summary), 아래 TR | 실제 사용자 계정 entitlement/시세 시간/quote-OI 시점/요금·quota·holiday·정산·결제·세션 검증 |
| 국내 KRX + Hana | KRX 통계/상품명세, [하나 국내 파생 일봉 API](https://developers.hanaw.com/apis/domestic-derivatives/quotes/get-candle-daily) | KRX public 읽기·접근권 별도, 자동 API의 운영권리(기존 등록부 KR-01 제약); 하나 chain/Greeks/투자주체 전체 coverage 미확인 |
| KIS 해외 | 상품별 HHDDB95030000 수량·증감의 미결제추이 | 상품/시점/실제 원천 및 페이지 완료성, TFF 동일 여부 확인. 해외 quote feed 별도 |
| CFTC PRE 및 CME | COT actual positions, release table, CME OI preliminary/final/settlement/contract | 관측/공개/정정 vintage, 실제 역사 데이터 권리/availability. 2회 발표≠장중. CME 공개 benchmark와 licensed feed 별도 |
| Databento | [options](https://databento.com/options), official schema/symbology/GLBX, SDK mapping intervals | 계약/시간/날짜/null/coverage/PIT 정의, feed 별도 권리/가격/OPRA and futures test. 실시간 수신이 historical OI/정산가를 동시 제공한다는 보장 없음 |
| Alpaca | [option chain](https://docs.alpaca.markets/us/reference/optionchain) quote/trade/IV/Greeks, SDK OptionContract OI 및 as-of date 별도 | OPRA vs indicative (수정 호가·지연 체결) 명세, pagination, OI 날짜와 계약 조정/dividend/multiplier 검증. underlying/quote sync. 실제 plan 권리 미검증 |
| Cboe/OCC | 집계/volatility definitions, [DataShop interval quotes](https://datashop.cboe.com/option-quote-intervals) 옵션 상세 data 후보 | snapshot date·venue·optional IV/Greeks/interval coverage, licensing(원자료 ML/LLM/보관/비표시), overnight 범위, OPRA separate |

KIS 소스 실제 확인 결과:
| 종류 | TR ID | 필드·의미(문서/샘플) |
|---|---|---|
| call/put board | FHPIF05030100 | OI, delta/gama/vega/theta/rho, IV, historical vol, theoretical price, bid/ask, 체인 |
| 선물 board | FHPIF05030200 | OI, remaining days, theoretical price |
| 옵션 만기 조회 | FHPIO056104C0 | expiry list |
| 현재가 | FHMIF10000000 | OI, OI 변화, market/theoretical basis(샘플 명칭), IV/Greeks |
| 일봉 / 분봉 | FHKIF03020100 / FHKIF03020200 | 가격/OI/basis/vol, minute time·가상틱/전일 데이터 요청 옵션(실응답 필요) |
| 주간 선물 체결 WS | H0IFCNT0 | sample columns 50/50 name mapping exact |
| 주간 옵션 체결 WS | H0IOCNT0 | 58/58 exact |
| 야간 선물 체결 WS | H0MFCNT0 | 49/49 exact |
| 야간 옵션 체결 WS | H0EUCNT0 | 56/56 exact |

4 WS columns와 chk mapping key set 일치(총 213/213), day/night schema 개수 달라 같은 decoder 강제 금지. hts_otst_stpl_qty 및 OI 증감, 체결 매수매도 건수, 옵션의 IV/Greeks 등은 예제 필드 존재, 값의 정의/권리/실시간 업데이트 원천 미확인. WS OI 포함≠실시간 clearing OI. 앞 회차 NXT schema mismatch 경계 유지. 시간별 주체 동향은 체결 매수/매도와 다른 개념; 주간/야간 거래일/정산가/실제 거래시간, OI asof 독립 테스트 필요. KIS read-only adapter 시험을 별도 승인 하에 수립; 주문/계좌·민감 데이터·키 전송 제외.

## 6. GitHub 심층 재사용 감사

9 distinct repo, 67 파일 시도/66 성공, 아래 고정 commit. repo 검색 5·code 검색 6, 10 branch 조회(1 실패 후 기본 branch 재탐색; meixler와 bcorp fork 동일 commit/tree라 별도 검증원 아님), 7 tree 및 KIS directory 3. web search 31 query, open 4, find 5 (중복/검색 결과 발췌, 문서 전문 전수 아님), [UDRP-alpha.4 method](https://github.com/degong2-code/universal-deep-research-protocol/blob/ab69f8c8a67a7a61b004336bd9aa9d5c9fef6e89/protocol/candidates/UDRP-alpha.4.md) 원문 읽고 적용. 이 회차 실제 관측량 기록(검색·조회 중복 포함). 라이선스 파일 확인 범위를 넘어 상업/재배포 허용 추정 금지. 의존성 및 데이터 라이선스 별도. 파일별 SHA와 404 기록은 진단 파일에 있다.

| 공개 구현(고정 commit) | 실제 읽은 구조/독립 판단 | 재사용 범위 |
|---|---|---|
| [meixler/vix](https://github.com/meixler/vix/tree/5fc448b75016334b3cc41b978ce09626cc2ffec2) | vix.py + 두 fixture + README; 표준 예제 일치 독립 재계산, exact-forward K0 결함; LICENSE 직접 404, README MIT 주장 | 예제/정의 참조, 코드 복사 보류 |
| [vollib/py_vollib](https://github.com/vollib/py_vollib/tree/11f2058f709328339e3906d99cb04ff41af97776) | Black/BSM implied volatility rational guess와 bounds exceptions, analytical Greeks/strike domain tests; MIT 파일 | 유럽식 모형/IV benchmark 1차 후보, edge/time/units/market IV/의존 라이선스 별도 |
| [cot_reports](https://github.com/NDelventhal/cot_reports/tree/3a96210386e4523f4dccd90407b7e06f812e9a01) | historical/year/all reports, current-year doc weekly; MIT, 현 cadence 업데이트 필요; vintage/keys/publication correctness 미보증 | CFTC raw parse 참조/비교, 자체 일정·revision·identity |
| [gammagrid](https://github.com/gammagrid/gammagrid/tree/8b7fedbc0986d8feea43f607207b2568599e349f) | metrics_core, metrics, yahoo, collector, freshness/tests. NY 날짜·last snapshot·vol/OI PCR, vector scalar GEX, call+/put− 가정, flip & matrix; AGPLv3 | 실사용 기능 지도 및 정의 검토, license 분리, copy 금지; 가정 노출/NULL/권리/0DTE 필요 |
| [options-pricing-dashboard](https://github.com/joshuakarat/options-pricing-dashboard/tree/b00754822cc1342bad5dac76fe1fe756d3c50f0a) | pricing_engine, market_data, tests; MIT, BSM dividend·IV, yfinance market data 및 fallback, 가격/strike/time validation | fixture/설계 참조, API와 라이선스 별도; 데이터 fallback이 동시 시장 입력 보장 아님 |
| [QuantConnect LEAN](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e) | rollover/continuous regression, raw mappings OpenInterest/FirstDayMonth, SymbolChanged, back month, OpenInterestFutureUniverseSelectionModel 및 OpenInterest data | raw/mapped/normalized 전략과 rollover test 참조, 실제 point-in-time/권리 별도 |
| [Databento SDK](https://github.com/databento/databento-python/tree/ecbe69f5259645d1bc126a330a0049bdecf4533d) | symbology InstrumentMap/date intervals, historical timeseries API/test | 구조 활용 후보, auth/feed/license 확인 후 |
| [Alpaca SDK](https://github.com/alpacahq/alpaca-py/tree/7f6f4db0c728533ed5d0efb220030bb1bdae8ac5) | OptionsSnapshot latest_quote/trade/IV/Greeks, OptionContract open_interest 및 open_interest_date, style, multiplier/deliverables, request/live source | quote와 OI metadata timestamp split; entitlement/pagination/권리 test |
| [KIS official](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) | 체인/현재가, 일·분, expiry, 주야 WS 및 KIS overseas OI/investor fields | 우선 read-only adapter, 실제 검증 gate 유지 |

재사용 vs 신규: 모형 수치/공식 SDK·표준 파서·symbology는 독립 benchmark 후 재사용 후보. 반드시 별도 구축할 핵심: 정확한 PIT source registry·effective/release/observed timestamps·data rights gating, 한국/미국 session and expiry mapping·contract identity/roll, provider crosscheck/latency, defined vs inferred sign, feature registry·실험/증거 연결. 강건한 수치 계산 모듈→AI 설명/해석 계층. Claude에 원시 옵션 체인 전체 및 사용자 인증키를 기본 전송하지 않는다. 요청 당시 권리·시각에 맞는 계산 결과만.

## 7. 검증·승격 gate / 다음

입력 스키마: venue, root, exact contract id/expiry/settlement/exercise style/multiplier/deliverables/unit/currency, spot_or_forward_id+session, observation/exchange event time & receive time & business/reference date, earliest release & obtained & revision, price_type/source/feed/delay, timestamp granularity/timezone/DST, bid/ask/size, volume definition, OI_asof/session/preliminary_final, group definition/version, model/rate/dividend/volatility convention, provenance/rights/freshness/coverage/gaps. COT는 units/grouping, publication calendar, revision lineage. P0 missing/stale/time mismatch/disallowed → unavailable/abstain; explicit proxy 분리, actual과 혼합·0 대체 금지. 
- R2-B2 read-only 실제 승인 이후 소표본: KOSPI200 정규/야간·weekly/monthly rollover·휴일 (night session trading date 및 정산 시각), E-mini/Micro ES/NQ 같은 달, Cboe/OCC·OPRA 일부 SPX 및 주식 옵션 chain 두 수집시각. raw quote, OI date, IDs, multiplier, venue, session, trade vs quote vs settlement, chain pagination/추가·상폐/조정, fee/quota, entitlement/다른 공급원 동시 교차 대조. LIVE time SLA는 전략별로 따로 정하고 타이밍 불일치 차단. API 실응답 0; 상기 후보는 제안이지 채택 확정 아님.
- 실제 경제 평가: 동일 시점 raw 현물 benchmark(drawdown/price-only/앞 회차 수급·breadth/RS). 1. futures basis/roll adjusted features 2. OI/actual positioning 3. PCR & IV/tenor 4. gamma scenarios and expiry features. 각각 단일·family add/ablation, A-only/B-only/A+B는 D5; 교차 상관, lag/definitions and missing coverage, 실시간 가능한 published timestamp만; 발표 전에 보이지 않는 feature 제거, walk-forward 및 확실히 분리한 OOS, overlap purge/embargo, all trial register, transaction costs/slippage and no-action. 높은 승률이나 단일 기간 high returns로 승격하지 않는다. sample size/uncertainty, net expectancy (p×avg win−(1−p)×avg loss−cost), tail risk, drawdown, turnover/time in market, stability across regimes; 보유기간·손절·익절/부분청산·우선순위/현금 정책은 D4c. 해당 기능의 증분 성과/비용/데이터 위험이 향상될 때만 우선순위 승격.
- 다음 동급 우선 **R3-D3B3c/M A·B 외부 환경(금리/환율/원자재/유동성/거시 이벤트·업종별 전이, PIT/all vintage 및 지금 거래 시점의 shock 분리)**, D4c 거래정책, D4b-1Y 고급 패턴/MTF 잔여. A와 B 경쟁이 아닌 독립 축이며 전략별 결합은 D5. 이번에 미완: VKOSPI 정확한 API, 국내 투자주체별 선물/옵션 공식 feed, 실제 거래소 계정 응답/권리, 미국·한국 옵션 historical point-in-time chain, 변동성 surface/actual economics. 

## 8. 한계 / 재현

D1 공식 문서·검색 발췌, D2 66 source reads, D3 일부 공개 CFTC/집계 산술, D3 과거 VIX 공개 예제; 합성은 식별/계산 반례만. CFTC 23개는 전체 파일이 아니며 통합 반올림 rule 공식 확인 전, Cboe 표 trade date 미확인으로 격리. VIX는 독립 구현으로 historical example 일치하며 최신 production methodology·live inputs 테스트가 아니다. API 인증/실시간 연결/유료 호출/설치/실거래 및 third-party 코드 실행 0. VIX fixture와 Cboe/CFTC 원시행은 레포에 재배포하지 않음; CFTC 공시에서 필요한 진단 결과와 구간만 기록. 결과 JSON에 pinned file path/SHA/상태, 선택한 표본 코드·산술, 독립 계산 저장. 독립 JS 모듈 diagnose(input) 호출: CFTC TFF 23코드(보고서 원문 4개 targeted find, 표시 36개 dedup)의 {code,oi,pos}, VIX 두 fixture text, Cboe 표의 {name,calls,puts,callOI,putOI}(total/index/ETP/equity) 배열. 검색 당시 동적 표는 바뀌어 동일 raw input을 다시 얻기 어려울 수 있어 날짜 불명 Cboe의 수치를 경제 실증에 쓰지 않는다. 실제 연구에 불충분한 대표적 원천(공개 HTS 화면, quote 라이브러리 fallback, GEX 가정, COT 옛 일정)을 분명히 유보한다.
