# AI Investment Office — R3-D1 주가 영향 요소 연구 / 종합 요인 지도 v0.1
기준일 2026-12-26 (Asia/Seoul)
상위: PRODUCT_CANON v0.2 / DATA_SOURCE_RESEARCH v0.1 / STRATEGY_RESEARCH_R3A v0.1 / LONG_TERM_METHODS_R3B1 v0.1
상태: 사용자 연구 방향 수정 반영, 1차 영향요인 지도·문헌·공개 구현 조사와 가상 산식 검산. 실제 시장 데이터 수집·회귀·성과 검증·설치·결제·주문 없음.

## 0. 연구 순서 및 사용자 요구
사용자는 기업 가치평가, 최근 3개년 및 4~12분기 순이익·YoY 등 실적 정보뿐 아니라 선물, 차트/RSI/일목균형표, 관련 원자재, 금리 등 '주가에 영향을 미치는 요소'를 먼저 심층연구하도록 요청했다.
따라서 R3-B2 스윙 전략 상세 복원에 앞서 새로운 R3-D(Price Drivers) 연구를 실시한다. 이전 R3A, R3B1 연구는 유지하되 개별 전략에 여러 요인을 배타적으로 배정하지 않는다. 기업/거시/산업/시장/선물/수급/기술적 분석의 관계와 유효한 시계열/예측 정보가 무엇인지 먼저 체계적으로 평가한다. R2는 공급원 예비조사로 유지. 이 단계의 산출물이 이후 전략 계약 및 필드 요구사항의 근거가 되며 데이터의 편의성으로 요인을 미리 버리지 않는다. 주가 영향 연구가 완료될 때까지 V1 채택 전략, 입력 데이터 전체, 모델 가중치를 확정하지 않는다.

## 1. 이론적 프레임 — 가격을 움직이는 요인 vs 가격을 설명하고 예측하는 신호
가격 변화에 대한 단순한 단일 인과표를 만들지 않는다.
- 경제적 기초: 미래 현금흐름·배당·기업의 자본 생산성과 성장 전망, 이를 현재 가치로 할인하는 위험금리·위험프리미엄.
- 가격 결정의 근접 메커니즘: 매수/매도 주문과 유동성·재고/재무제약·포지션 조정, 정보 제공과 투자자들의 기대 차이. 위 기초 요인은 주문을 통해 가격에 반영된다.
- 정보전달 경로/기대 관측: 선물·옵션·채권·환율·원자재·동종업계와 공급망. 그 자체가 독립적인 원인일 수도, 동일 뉴스에 반응하는 종속 변수일 수도 있다.
- 가격/거래 상태의 파생 신호: 차트 구조, RSI/일목 등 정량 지표, 이전 가격·거래량·호가에서 파생. 독립적 외생 원인이 아니어도 미래 수익률에 대한 추가 정보/매매 타이밍을 제공할 수 있는 가설. 많은 투자자의 규칙 행동이 주문으로 이어지는 경우 feedback도 가설. 예측력 있음을 별도 검증해야 함.
- 사건/촉매: 실적 발표, 계약·규제·M&A·금리 결정·지수 편입·만기 등. 위 기초/수급을 변화시키는 사건이지 항상 별도의 독립 팩터가 아님.
- 미확인: 예상하지 못한 정보, 사적 정보, 시장 동시성 등 설명 불가 잔차. 모든 가격 변동의 사후 원인을 확정할 수 있다고 가정하지 않는다.

Campbell-Shiller 계열의 로그선형 현재가치 관계에서 예상을 벗어난 수익률을 미래 현금흐름 기대 수정과 요구수익률 기대 수정의 차로 나누는 접근. Campbell/Ammer(1993) 초기 미국 집계 자료에서는 미래 초과수익률에 관한 뉴스가 중요했고 Vuolteenaho(2002) 개별 기업 자료에서는 현금흐름 뉴스의 분산이 더 큼. 이들은 모형/표본 결과이지 해당 요인의 기여율을 모든 시장·기간·개별 주식에 고정하는 근거가 아님. Fama/French의 시장/규모/가치와 채권 요인은 수익률 공통 변동 및 위험조정 비교용. 동시기 수익률 설명력(베타)과 미래 가격 예측력은 별도.

제안하는 연구 논리: 경제/기업 이벤트 -> 기대 및 위험 평가 변화 -> 연결 시장과 주문/포지션 변화 -> 가격·거래량/변동성 -> 기술 지표 및 조건부 후속 가격. 실제 정보 확산은 상호 연결되며 선물/현물 가격 발견의 방향이 시점에 따라 달라질 수 있음. 원인/예측/진단/위험/실행 지표를 메타데이터로 명시하고 동일 입력의 복수 지표(예: EMA, MACD, RSI)를 서로 독립적인 찬성표로 세지 않는다.

## 2. 주가 영향 요인 등록부 (연구 후보)
열: ID, 영향/신호군, 대표 관측 항목(여러 변수 포함), 해석 경로, 시간 범위. L=수개월~수년, M=수일~수개월, S=분~거래일. 표는 분석 가능성 지도이며 해당 요인이 수익을 보장하거나 필수 데이터로 확정되었다는 뜻은 아님. 사용자가 명시한 그룹은 기본 관측 연구 범위로 유지한다. 항목별 availability, horizon, entity exposure, 검증 방식과 비용/권한을 다음 단계 명세.

| ID | 분류/항목 | 관측 후보 | 경로/의미 | 주요 범위 |
|---|---|---|---|---|
| E01 | 기업 매출 | 매출액, 성장 YoY/QoQ, 가격·판매량, 사업·지역 구성 | 현금흐름 기대 | L/M |
| E02 | 이익 | 영업이익, 순이익(연결/지배), EPS(기본/희석), YoY·QoQ, 흑적자 전환 | 현금흐름 및 재평가 | L/M |
| E03 | 수익성 | 매출총·영업·순이익률, ROA/ROE/ROIC, 마진 추세 | 수익 효율·질 | L/M |
| E04 | 현금흐름/발생액 | CFO, CAPEX, D&A, FCF, 운전자본, 순이익 대비 현금 | 이익 지속/재투자 | L/M |
| E05 | 재무위험 | 차입·만기·이자비용, 순부채, 유동성, 자본/금리·환율 감응 | 요구수익률/생존 | L/M |
| E06 | 성장·자본배분 | R&D·CAPEX, 투자수익성, 인수/매각, 배당·자사주·발행 | 성장·희석/가치 | L/M |
| E07 | 상대·내재가치 | PER/PBR/EV·FCF yield, DCF/RI, implied growth | valuation gap/기대 | L/M |
| E08 | 실적 기대 변화 | 실제-사전기대, 직전 추정/가이던스 변화, forecasts dispersion, earnings/sales surprise | 예상외 정보 | M/S |
| E09 | 기업 이벤트 | 실적 발표, 수주·계약, 투자·증설, 신제품, M&A, 구조조정, 신규 발행, 소송·규제·리콜 | 현금흐름/위험/수급 | L/M/S |
| E10 | 정성/기업 특성 | 사업모델·해자, 시장점유율, 경쟁·경영·지배구조·고객집중 | 장기 지속성과 위험 | L/M |
| I01 | 산업 수요 | 생산/판매/출하, 주문·수주잔고, 재고·가동률, 시장 성장, 해외/국내 수출입 | 매출 기대 | L/M |
| I02 | 제품 시장 | 기업 제품·서비스 가격, 계약·현물가, ASP, 신제품/대체재, 산업 사이클 | 마진/매출 | L/M |
| I03 | 원가 | 원료 및 중간재, 운임, 전력·가스, 인건비, 공급·재고 | 원가 전가·수익성 | L/M |
| I04 | 동종업계/경쟁 | 업종 지수, 피어 실적/가이던스, 상대 수익률, 경쟁·점유율 | 공통 충격·정보 확산 | L/M/S |
| I05 | 공급망 | 주요 고객/공급사·사업 비중, 계약·노출/헤지, 지역·정책 | 기업간 연결 정보 | L/M/S |
| M01 | 통화정책 | Fed/BOK, 현재 정책금리, 향후 정책금리 기대 경로, 발표와 발언, 서프라이즈 | 금리/위험/경기 | L/M/S |
| M02 | 채권금리 | 국채 2Y/10Y/장기, 실질 수익률, 기대인플레이션, 수익률 곡선 변화 | 할인율·경기 기대 | L/M/S |
| M03 | 신용시장 | 회사채 스프레드(IG/HY 및 국내), 금융조건·자금조달 위험, 변동 | 위험 프리미엄·신용 공급 | L/M/S |
| M04 | 인플레이션 | CPI/PPI/PCE 등 수준, YoY/MoM, 예상·실제·수정 | 원가·가격·금리 | L/M/S |
| M05 | 경기·고용 | GDP, PMI/ISM(가용성 확인), 산업생산, 소매/소비, 실업/고용, 실적 전망 | 수요·정책 기대 | L/M/S |
| M06 | 환율 | USD/KRW, 달러 지수, 주요 매출/비용 통화, 변동/헤지 | 수출·원가·환산·자본 흐름 | L/M/S |
| M07 | 국제 유동성/정책 | 신용·유동성·자본 흐름/금융조건, 재정정책, 규제·관세·지정학 | 성장·위험·수급 | L/M/S |
| X01 | 지수/관련시장 | KOSPI·KOSDAQ, S&P500/Nasdaq 등, 업종·글로벌 지수, 상대수익률, 동조화 | 위험·가격 발견·노출 | L/M/S |
| X02 | 주요 주가지수 선물 | KOSPI200, S&P500, Nasdaq100 등 지정 지수/선물, 전장·야간·개장전·세션 가격/거래량 | 선행 정보/리스크 | M/S |
| X03 | 선현물/만기 | basis 및 fair carry, 계약월/만기, 롤오버, 거래량·미결제약정 | 가격 발견·포지션 | M/S |
| X04 | 금리/채권 선물 | 정책금리 선물(필요 시), 국채 선물, 만기별 가격/곡선/정책 기대 | 할인율/정책의 사전 기대 | L/M/S |
| X05 | 에너지 | WTI/Brent/기업에 실제 연관된 유종, 가스, 정유·제품 스프레드, 재고 | 수익·원가·정책·수요 | L/M/S |
| X06 | 기타 원자재 | 구리·철광석·금·농산물·업종 핵심 소재, 현물·선물 곡선/물량 | 산업·원가·위험 | L/M/S |
| X07 | 원자재 구조 | 만기별 선물/현물, term structure, basis, 재고·공급/수요 구분 | 보유비용·물리적 시장 상황 | L/M/S |
| X08 | 옵션/변동성 | VIX/VKOSPI 등 IV proxy, 개별 IV·skew/만기/strike/OI, 실현 변동성 | 위험/헤지·시장 가격 기대 | M/S |
| F01 | 주식 투자자 수급 | 외국인·기관·개인 구분, 순매수, 거래대금 조정 순매수, 보유 변화 | 주문/포지션/정보 | M/S |
| F02 | 펀드/ETF 흐름 | 창설/환매·순유입, 지수 편입/제외·리밸런싱, 종목 비중, 공개 시점 | 기계적 주문/수급 | M/S |
| F03 | 공매도/대차 | 공매도 잔고·거래량(분리), float·borrow rate·주식대여, 보고 시차 | 공급·포지션/위험 | M/S |
| F04 | 선물 포지션 | OI, 투자자 유형별 net positions, COT 관측일/공개일, 만기·롤 | 시장 포지션·헤지 | M/S |
| F05 | 유동성/호가 | bid-ask·depth·체결, 주문 불균형, quoted/realized spread, 거래대금·free float | 순간 가격 움직임·거래비용 | S/M |
| F06 | 주식 공급 | 락업 종료, 자사주·소각·발행, 대주주/내부자 변경, float | 공급/기대/공시 | L/M/S |
| S01 | 뉴스·투자심리 | 공시·링크·타임스탬프, 시장/기업 심리, 뉴스 관심도·검색/거래량 이상 | 정보 및 수급 | M/S |
| S02 | 이벤트 달력 | 실적·정책 발표·거시 발표, 지수 변경, 만기/배당/정책 시점, 휴장·세션 | 조건·갭 위험/정보 | L/M/S |
| T01 | 기본 시세 | OHLCV, 거래대금·갭·수익률, 일/주/분봉, 세션 | 기술 지표의 입력 | M/S/L |
| T02 | 추세 | SMA/EMA, 경사·이격, ADX/DMI, MACD, 52주 고저, 상대강도 | 방향/지속·상태 | M/S/L |
| T03 | RSI 등 모멘텀 | RSI(14 기본 연구), ROC, 스토캐스틱/다이버전스, 가격 모멘텀 | 과열/둔화/추세 | M/S |
| T04 | 일목균형표 | 전환·기준·선행 A/B·후행, 구름 위치/두께, 교차/기울기, 표시 vs 계산 시각 | 추세·지지/저항 후보 | M/S |
| T05 | 가격 구조 | 고점/저점, 돌파·이탈, 지지/저항, 갭, 캔들·패턴 | 수급 반응의 요약 | M/S |
| T06 | 변동성 | ATR, Bollinger, 실현변동성, 범위·갭/압축·확대 | 위험/국면·타이밍 | M/S |
| T07 | 거래량/가격 결합 | RVOL(장중 시각 대비), VWAP, OBV/MFI, volume profile(체결 필요) | 거래 참여/유동성 | M/S |
| T08 | 시장 breadth/relative | 상승·하락 종목, 신고·신저, 시장 대비 상대강도, 업종 확산 | 시장/업종 참여 폭 | M/S |
| R01 | 공통 위험 | 베타·시장/업종/스타일 노출, FX/금리/원자재 beta와 상관의 변화, 상관 구조 | 위험 설명 및 조건부 예측 후보 | L/M/S |
| R02 | 제약/세션 | 시장 구조, 정규·시간외/야간, 거래정지·VI 등 제도, 호가 단위/가격제한, 거래비용·세금 | 가격 관측/체결 가능성 | M/S |

## 3. 기업 기본 자료와 기대의 변화 — 사용자 지정 기본 정보의 구체화
- 최근 3개년 재무자료, 최근 4~12분기 실적의 시계열 표(12개 분기 확보를 우선 검토). 연간과 개별 분기(누적 반기/3분기 구분) 매출·영업이익·순이익(연결/지배기업 귀속)·EPS와 YoY, 필요 시 QoQ, TTM 및 이익률. Q2=반기누적-Q1, Q3=9개월누적-반기누적, Q4=연간-9개월누적은 흐름 변수가 동일 회계범위·통화·정정 기준의 누계인 경우에만 사용. 자산/부채 잔액을 같은 방식으로 차감하지 않는다. 분할·희석·사업분할·회계변경은 원자료와 조정 버전 분리.
- 계산: YoY_t=(X_t/X_(t-4)-1)×100% for meaningful positive baseline. 전기 값이 0이면 비율 undefined, 전기 손실이면 흑자전환/적자확대/적자축소/절대변화 별도. 음수 분모의 기계적 증가율 해석 금지. 특정 업체가 abs denominator 등 다른 지표를 사용하면 definition ID 표기. 연간 YoY는 전년도 대비. 12분기 요약에 모든 YoY가 필요하면 직전 4분기 대비 비교값을 포함해 총 16개 연속 분기 필요; 연간 3개년 모두 YoY 표시 시 4개년 raw history 필요. 보고서 지연/정정/누락 시 actual 발표시각 기반.
- 매출: 사업부·지역·제품·고객 중심으로 가격(ASP)·판매량·믹스 및 환율 효과 분석. 원가·인력·CAPEX·운전자본·지분·환율 및 nonrecurring items는 이익 지속성 추정.
- 기대: Ball/Brown(1968)의 예상외 회계 이익 정보에 대한 가격 분석과 R3A PEAD 문헌을 근거로 실적 자체, 성장률, '사전 시장 기대와의 차이', 시장이 이미 반영한 기대를 구분한다. 가상 사례: 순이익 +30% YoY지만 사전 컨센서스보다 낮은 실제 실적이면 실적 방향과 기대 충족 신호는 반대. 이 경우 무조건 하락한다는 의미 아님(가이던스·valuation·시장 반응 포함).
- E08 사전 컨센서스(vintage)·발표 전 시세·이벤트 시간, actual(발표/정정)·가이던스·후속 추정치 revision을 분리. 컨센서스가 없으면 당시 가이던스/계절 기준선 등의 다른 기대 proxy를 명명하여 연구, 동일 데이터처럼 조합하지 않는다. 권한/과거스냅샷/가격은 R2-B 검증 후.
- 장기 기업가치/품질/성장성 산식은 R3B1 문서의 독립 모듈을 유지. 기업의 좋은 과거 실적과 단기 가격 상승은 동일 분석 질문이 아니다.

## 4. 거시·관련 시장 영향 경로의 근거
### 4.1 금리와 경기
Bernanke/Kuttner(2005 연구의 FEDS 2004)는 당시 자료에서 예상을 벗어난 정책금리 감소와 주가지수 상승의 평균적 관계를 관찰, 기대 초과수익(할인율의 위험 부분) 반응을 중요 경로로 분석. 특정 % 금리 변화가 주가 몇 %를 무조건 만든다는 매매식으로 사용 금지.
Gurkaynak/Sack/Swanson(2005 FEDS 2004)은 현재 정책 target surprise와 향후 path surprise 두 요소가 필요하며 성명·기대 경로가 장기금리와 관련됨을 보고. 따라서 정책금리 level, 변화, 시장 예상분, 예상외 정책/발언, yield curve/실질금리/credit 조건을 분리.
Andersen et al.(2007)과 Boyd/Hu/Jagannathan(2005): 고빈도/실업 뉴스 반응에서 동일 뉴스가 경기 단계에 따라 반대 방향으로 관찰됨. 금리 경로와 미래이익 기대 효과가 경쟁. 예: 금리 하락이 정책완화인지 침체 위험 신호인지 구분. 물가 서프라이즈도 수요 강세/비용 충격·기대/정책 반응에 따라 다름.
Gilchrist/Zakrajsek(2012): 신용스프레드의 excess bond premium 충격과 경기·자산 가격 하락 관계; 수익률 곡선·신용스프레드는 금리수준만으로 대체할 수 없음.
KIEP 한국 경제 국제전파 연구(2009~2016 표본)는 미국 긴축 정책 충격과 한국 주식시장의 외국인 자금 유출 관련 결과 보고. 한국/미국 정책과 USD/KRW·외국인 흐름의 연결 경로 조사 필요; 해당 시기 VAR 결과가 현재 모든 종목에 적용되지 않는다.
금리·거시 발표는 release timestamp, consensus snapshot, initial/previous/revised 값, 장중 직전/직후 반응, 원화/달러, 실질/명목/만기 기준을 유지. ALFRED는 당시 알려진 통계의 빈티지 접근 지원.

### 4.2 원자재, 환율, 공급망
Kilian/Park(2009)는 원유 가격 변동에 대한 미국 주식 수익률 반응이 수요 충격과 공급 충격의 원인에 따라 크게 다르고 산업별 차이도 관찰. 원자재 상승률을 일률적으로 긍정/부정으로 분류하지 않는다.
CME contango/backwardation 자료: 현물 및 선물 곡선에 보관/금융/보험 등 carry가 포함됨. 장기 선물 가격을 미래 현물의 단일 예측으로 사용 금지; 곡선 기울기, 만기, 실제 공급·재고, basis, 유동성, 지역/품질/계약 단위 분리.
Cohen/Frazzini(2008)는 주요 고객-공급 업체의 경제적 관계에 따른 후속 가격 반응의 예측 가능성을 과거 표본에서 보고. 회사별 동종업체뿐 아니라 고객/공급사/업스트림/다운스트림 영향 맵 구축 후보.
RIETI(2021) 연구는 한국 기업 주식의 환율 노출을 시장 등과 비교. 일부 표본에서 원화 절상과 주가 상승 관계; 제조기업의 방향이 일률적이지 않을 수 있음. 기업별 매출·원가 통화, 달러 부채, 헤지 및 생산지역에 관한 자료의 경제적 의미를 먼저 분석. 단순 수출기업=원화 약세 수혜라는 규칙 채택 금지.
시나리오 예시(가설, 실제 주식 또는 검증된 방향 조언이 아님):
- 반도체 제조: DRAM/NAND 등 실제 판매 제품 가격/수율/재고/고객 주문, 데이터센터·PC/모바일 수요, 경쟁사 CAPEX·가격, USD/KRW, 전력·소재비, 관련 글로벌 섹터/선물.
- 항공: 제트연료·원유/제품 스프레드, USD 부채/리스·환율, 여객/화물 수요·운임, 유류 헤지.
- 정유/화학: 원유 자체뿐 아니라 제품/원료 스프레드, 설비가동, 재고 평가·수요, 현물/선물/환율.
- 은행: 금리곡선, 예대마진·조달비, 대손·부실, 예금 경쟁·규제 자본. 금리 상승으로 마진과 대손 위험이 동시에 변화 가능.
- 철강 및 원료: 철광석/석탄·강재 가격, 원가 전가/계약, 건설·제조 수요, 환율.
- 기초 소비재/유통: 관련 곡물·포장·물류·노무비, 가격 전가/수요 및 경쟁.
임의 종목에 상기 전부 적용하지 않고 회사별 노출 그래프를 구성. 노출은 공시·사업 설명/계약/재무에서 확인하는 구조적 노출, 과거 수익률 회귀의 통계 노출을 분리. 반대 근거와 기간에 따른 불안정성을 기록. 공시 불충분한 매출 비중/헤지 규모 임의 숫자 생성 금지.

### 4.3 선물 및 옵션 — 주식의 가격 발견/시장 기대·포지션 창
Hasbrouck(2003) 당시 미국 ETF/선물 환경의 S&P500·Nasdaq100 가격 발견에서 E-mini 중요. Kang/Lee/Lee(2006)는 당시 KOSPI200 파생상품-현물 간 특정 lead-lag를 보고. Joo/Seon/Lee(2016)는 2009~2011 야간 선물 자료에서 현물 휴장 중 가격 발견 기여를 관찰. Ryu(2015)는 KOSPI200 선물 및 투자자 유형 거래의 정보 영향을 연구. 과거 거래구조/시장·시각 한정 결론이며 현재의 일정한 선행 시간이나 예측 가능 수익으로 전환 금지. 현 시장 구조/정규·야간·현물 휴장 및 미국 장과 한국 현지 거래일을 확인하고 동시성 제거한 테스트.
- 주요 지수/선물 가격, 최근 변동, 현지 세션별 gap, on-close vs overnight, 거래량/미결제약정, 계약 만기/roll, basis 및 공정 carry. CME equity index basis 정의(F-S)는 자금 비용과 배당 차이 반영. 양의 basis=무조건 상승 예상으로 해석 금지. 간략 공정가치 F≈S exp((r-q)T) 연속 수익률과 만기 T 등을 정의한 경우. 실제 선물 비교에는 계약 승수/배당 추정/금리/시각 동기화.
- 연속 선물 시계열은 원계약과 구분: 레짐, roll date/adjustment, 실물·현금 결제, 실제 거래/표시 가격 별도. 근월물 교체에 따른 인위적 비연속을 가격 충격으로 취급 금지.
- CFTC 공식 COT의 open interest 총 long=총 short. OI 증가만으로 특정 방향 신규 매수라고 해석하지 않음. 투자자 분류별 순포지션은 자체 목적(헤지 포함)를 알 수 없고 관측·공개 시점이 다름. 2026-12-26 현재 공식 release schedule은 2026년 말 COT 발행 빈도 변경 및 지연을 명시하므로 고정 주간/요일 가정 대신 시점별 실제 기록.
- Cboe VIX는 SPX 옵션 기반 약 30일 implied volatility. 하락 방향의 확률이나 미래 실현 변동성 자체와 동일하지 않음. 옵션 put/call 및 skew, IV term structure는 별도 가설. 만기/행사가·거래량/OI는 관측되나 dealer net gamma 등은 정확한 포지션 및 방향 정보 없이 단정 금지.
- 선물·옵션을 직접 매매하는 기능을 확정한다는 뜻 아님. 주식 분석 자료로 필요한 범위와 시장 커버/실시간 권한부터 연구.

### 4.4 수급/심리/유동성
Barber/Odean(2008)은 뉴스·비정상 거래량·극단 일수익률과 개인 투자자의 순매수와의 관계를 보고. 관심도가 주문에 영향을 줄 수 있으나 뉴스 언급량 또는 개인 순매수와 지속 상승을 동일시하지 않는다.
Ben-David/Franzoni/Moussawi(2014 working paper 등)는 ETF 소유/거래와 기초 종목의 변동성/거래 회전율 연구. ETF 보유율, 순유입/환매, 리밸런싱의 실제 시점/강제 거래 및 공개시점을 구분. 무조건 ETF 자금 유입=종목 상승으로 단정하지 않음.
FINRA 2019 공식 설명은 공매도 거래량과 시점별 공매도 잔고가 다르다고 명시. 한국과 미국의 보고/공시 제도 및 정의 별도 연구.
호가 imbalance는 최우선 bid/ask queue 상태 변화·시장/지정 주문·취소 등 필요. 상대 거래량·차트만으로 매수 주체/포지션의 이유를 확정하지 않음. F01 일중/일별 추정치와 정식 확정 수치를 구분, 지연 여부 명시. 단기 전략에 필요한 quote/trade source를 별도 검증.
지정학/유동성: Caldara/Iacoviello(2022) 뉴스 기반 geopolitical risk와 downside risk·기업/산업 투자 관련 연구. 사건의 상세 경로·산업별 노출을 조사하고 contemporaneous headline과 실제 장중 변화를 동기화. Gabaix/Koijen(2021 working paper)의 inelastic market hypothesis는 흐름과 가격 영향 연구의 참고로 둔다. 인과성·계량적 효과의 보편성은 확정하지 않음.

## 5. 차티스트 관점을 실제 연구 영역으로 분리
기술적 분석은 단순 가격 그래프로 대체하지 않으며 RSI, 일목균형표, 이동평균, 추세/모멘텀, 캔들/지지·저항, 거래량, 변동성, 수급 결합을 별도 조사. 하지만 특정 지표가 자명하게 수익률을 예측한다고 가정하지 않는다.
Park/Irwin(2007) 95개 현대 기술적 분석 연구 리뷰의 결과는 긍정/부정/혼합 모두 있으며 데이터 스누핑·사후 규칙 선정·비용 추정 문제를 지적. Sullivan/Timmermann/White(1999)의 기술 규칙 Reality Check/다중 선택 문제를 검증 기준에 반영. Chong/Ng/Liew(2014)는 특정 시장·특정 RSI/MACD 규칙에서 양의 결과를 보고; 한국/미국 개별 주식 전체로 일반화 금지.
일목균형표(2020 online/2021 journal, doi:10.1002/ijfe.2067) 주가지수/FX 연구의 default 9/26/52 일부 규칙은 초기 기간 수익이 있었으나 후속 기간 일관성 실패; 스윕에서 일부 주가지수 유효 후보와 FX 미발견. 이것은 무의미하다는 뜻도, 전략 승인도 아니다. 실제 분석 모듈에 기술지표를 계산·관측하는 기능과 그것으로 거래하는 전략 승인 상태 분리.

### 5.1 RSI
Wilder: 상승분 U_t=max(close_t-close_(t-1),0), 하락분 D_t=max(close_(t-1)-close_t,0); 초기 n개 변동 평균, 이후 Wilder smoothing ((n-1)*prev+current)/n. RSI=100-100/(1+AvgU/AvgD). 기본 14 bar, 70/30 종래 참고값; 강한 추세에서 오래 유지될 수 있어 과매수=매도, 과매도=매수 공식 채택 금지. Flat/0 loss, NA, 초기 warmup, 가격조정/세션 차이 및 차트 시간대별 분리. 14 기간 값 산출에 최소 15 close 관측 필요; 수렴/안정성은 더 긴 warmup 정의 및 HTS와 비교. RSI slope/divergences, range/threshold/추세 조건은 연구 후보. divergence/pivot 탐지는 이후 봉 확인에 걸리는 지연을 반드시 적용.
TA-Lib rsi.md와 Python wrapper 공개 구현 확인; release/commit pin 및 edge cases 검증 후 재사용. 라이선스/버전 직접 확인은 후속.

### 5.2 일목균형표
표준 window 9,26,52; period는 선택한 봉 단위, 미래/과거 날짜를 실제 시장달력 기준으로 렌더.
- 전환선 = (9봉 최고가+최저가)/2.
- 기준선 = (26봉 최고가+최저가)/2.
- 선행스팬 A = (전환선+기준선)/2, 계산 시점 t 값을 chart t+26에 표시.
- 선행스팬 B = (52봉 최고가+최저가)/2, t+26에 표시.
- 후행스팬 = 현재 종가 C_t를 chart t-26에 표시.
'현재 차트에서 보이는 구름'은 26봉 전에 계산된 값, '앞으로 그려진 구름'은 오늘 계산해서 미래 위치에 표시하는 값. 후자의 위치가 미래 정보를 알고 있다는 뜻 아님. 선행 B 구름을 t chart 위치의 full 52-bar window로 평가하기 위한 최초 관측은 52+26=78봉(연속) 필요. t 시점 후행스팬과 '과거 차트를 나중에 그렸을 때의 후행스팬'을 혼동 금지.
TA 공개 구현 bukosabino/ta trend.py 직접 확인: visual=True일 때 spanA/B shift(fill_value=span.mean())로 앞쪽을 전체 표본 평균으로 채우고, B rolling min_periods=0 사용. 시각화를 위해 만들어진 값이지만 시간 전체 배열을 입력한 뒤 과거 시점 예측 변수로 사용할 경우 미래 정보 또는 미충족 초기 window 사용 가능. 전체 패키지 오류라 단정하지 않고 표시 모드와 예측 모드 계약 차이로 기록. 별도 pandas-ta fork 문서에서도 lookahead=False를 통해 Chikou 누출 차단 방법 언급 확인.
가상 시계열 검산: 80개 연속 bar high=101+i, low=99+i, close=100+i, i=0..79. 해당 visual fill 로직 평균값은 122.2875. 이후 bar H=301/L=299/C=300 추가 시 이미 과거 위치를 메운 값이 123.4259로 변경(미래 유입으로 과거 값 변화). 전체 라이브러리 실행 아닌 해당 식 재현. Chikou를 chart index 30에서 읽으면 C_56=156; 당시 알려진 C_30=130. 26봉 미래 입력에 해당. 
검증 기준: prefix invariance(시점 t 이후 데이터를 추가해도 t의 prediction feature 불변), strict window/warmup, 계산/available/plot time 분리, chart renderer에는 display series, prediction engine에는 causal series, raw or adjusted price 및 재조회/분할 반영 정책. HTS/공개 구현 간 동일 조건값 비교. 이 원칙을 모든 기술적 지표에 적용.

## 6. 데이터 요구의 형태와 결합 모델을 결정하기 위한 후속 연구
각 요인은 다음 레지스트리 필드를 가짐:
factor_id; observed/geographical asset; transmission_path (CF, discount, flow, discovery, chart, risk); raw/derived; input hertz/session; horizon and target; source/definition; event_timestamp and available_timestamp; actual/expectation/previous/revision; economic exposure sign conditional on regime and company; evidence (theory, observational, event study, replicated, hypothesis); correlation/dependence group; unit/currency/sign; coverage and missingness; rights and cost; validation rule; failure/disable reason.
회사 및 시장별 factor applicability 그래프를 통해 전체 공통시장 요인, 업종군 요인, 회사 고유 노출, 전략별 기술/미시구조 요인 네 종류를 선택. 예: 한 원유 수치가 전체 시장, 업종, 회사 비용을 중복 설명하면 실적·차트·시장 간 공유 정보 분리; AI가 의견 수로 가중치를 줄 수 없음.
실제 사용 화면 후보:
기업요약 연/분기 추세·전망 대비·valuation; 산업/공급망 및 관련 원자재·환율/금리 *적용 이유*; 전체 시장/선물·금융조건; 수급 및 이벤트; 캔들+기술지표 시간프레임·지표 설명; 긍정/부정/불확실 요인과 상충/근거/데이터 시점; 전략별 예상·조건부 시나리오. 모든 사용자에게 모든 데이터 강제 표시하지 않고 관련성과 시점/권한 기준.
정량 엔진은 계산/시계열/거시 surprise/포지션/기술적 지표, AI는 경제적 경로·기업 노출·새로운 공시의 해석·반론/자료 필요성 제안. 값·시점·권한 검증 이전에는 외부 모델에 원본/파생 정보를 전달하지 않는다. 출처별 계약 및 비용은 이후.

게이트:
1) factor explanatory/exogenous/leading/proxy/derived 분류와 경제적 가설, 반론 및 조건 명시
2) 시점 보존·경제적 노출, 공급원 입력 정의, availability, 데이터 오류/권한 확인
3) 시장·업종·종목, 피드·세션, 기간·국면, 통화/기업행위 기준 일치
4) 개별 요인의 동시 설명력과 미래 예측력 분리 (OLS/factor attribution, event study, time-series/cross-sectional, 비선형/interaction 후보). 사전 통제/benchmark.
5) 추가 기여도 baseline + single/group factor, ablation, 상관/중복, rolling/windows, leakage 차단, 시간 순 검증·다중검정. 미래 동시값/발표 개정값 사용 금지.
6) 거래 전략으로 변환한 경우 비용/실현 가능성·risk·forward test; 설명 변수만 유효하면 설명/모니터용으로 유지. 실패/고비용 가치 부족한 지표는 폐기 또는 조건부.
7) 요인별 증거·사용 범위/수익성·비용 및 권한을 검증한 후 필수/조건부/선택/미지원 구분. 동일한 factor set를 모든 주식, 모든 시간에 강제하지 않는다. 시장·업종별 전이 가능성 명시.

## 7. 다음 연구 (R3-D2 이후)
D1은 넓은 유의 요인 지도. 사용자 요구에 따라 먼저 요인을 깊게 확정하는 작업을 이어간다.
- D2 기업·업종별 주가 영향 요인: 기업 실적 모형(3개년/4~12분기, YoY/TTM/예상치/실적 변동), 산업 사이클·가격/물량·수익성·원가·수요/공급망·재무 위험, 실제 한국/미국 기업 공시 사례와 경제적 노출 mapping 절차. 공시의 과거 가용시점 및 사업부 수치 정의. 특정 종목 투자 권고 아님.
- D3 거시/교차자산: 실질/명목금리·금리 기대·신용·환율·정책 surprise와 산업별 commodity; 주식지수 선물/금리 선물/원자재 term structure·연계시장 lead-lag의 실증·계약·세션 조사.
- D4 차티스트/시장·수급: RSI·일목 외 기술 지표·패턴의 정확한 산식/시계열 안정성, 원문·공개 구현 감사, 가격·거래량·호가·시장 폭·투자자 수급 및 옵션, 전환·추세/반전 가설과 실패 조건. 기존 전략 연구와 결합.
- D5 영향요인 통합 모형/설명·예측 검증, 시간대·시장·업종 패널 및 조건부 활성화. 데이터 요구 명세를 실제 산출물로 완성; 이후 R3B2/B3/B4와 R4 전략 및 R2-B 공급원 후보에 연결. 
지금 원칙: 분석 요구가 먼저, 공급원 확보 및 가격/적합성 검증은 나중. 전략과 실제 투자 성과 승인도 나중.
주의: 이번 회차 전체 문헌 전문 모두 읽은 것이 아니라 검색 결과·공식 연구기관/저널 초록·선택적 원문/공개 코드를 확인한 1차 연구 지도다. 서로 다른 시대/시장 결과를 보편화하지 않으며 구체적인 조건/표본/데이터와 해당 요인의 incremental predictive power 재현은 이후 실시. 가상 시계열 검산은 해당 식에서 누출 가능성을 설명하는 테스트에 한정. 본 문서는 분석 설계이며 개인 투자 권고가 아니다.

## 8. 확인 근거
가격의 근본 및 기대:
- Campbell/Ammer: https://www.nber.org/papers/w3760
- Vuolteenaho: https://www.nber.org/papers/w8240
- Fama/French: https://doi.org/10.1016/0304-405X(93)90023-5
- Ball/Brown: https://e-m-h.org/BallBrown1968.pdf
- Cohen/Frazzini: https://doi.org/10.1111/j.1540-6261.2008.01379.x
거시 및 원자재:
- Bernanke/Kuttner: https://www.federalreserve.gov/econres/feds/what-explains-the-stock-market39s-reaction-to-federal-reserve-policy.htm
- Gurkaynak/Sack/Swanson: https://www.federalreserve.gov/econres/feds/do-actions-speak-louder-than-words-the-response-of-asset-prices-to-monetary-policy-actions-and-statements.htm
- Andersen/Bollerslev/Diebold/Vega: https://www.nber.org/papers/w11312
- Boyd et al.: https://www.nber.org/papers/w8092
- Gilchrist/Zakrajsek: https://doi.org/10.1257/aer.102.4.1692
- Kilian/Park: https://doi.org/10.1111/j.1468-2354.2009.00568.x
- KIEP: https://www.kiep.go.kr/galleryDownload.es?bid=0008&list_no=5218&seq=1
- RIETI exchange exposure: https://www.rieti.go.jp/jp/publications/dp/21e017.pdf
- FRED real-time: https://fred.stlouisfed.org/docs/api/fred/realtime_period.html
선물·옵션:
- Hasbrouck: https://doi.org/10.1046/j.1540-6261.2003.00609.x
- Kang/Lee/Lee: https://doi.org/10.1177/097265270600500303
- Joo/Seon/Lee: https://doi.org/10.1111/ajfs.12136
- Ryu: https://doi.org/10.1002/fut.21637
- CME equity basis: https://www.cmegroup.com/education/courses/introduction-to-equity-index-products/what-is-equity-index-basis
- CME commodity curve: https://www.cmegroup.com/education/courses/introduction-to-ferrous-metals/what-is-contango-and-backwardation
- CFTC COT definition: https://www.cftc.gov/MarketReports/CommitmentsofTraders/ExplanatoryNotes/index.htm
- CFTC release schedule: https://www.cftc.gov/MarketReports/CommitmentsofTraders/ReleaseSchedule/index.htm
- Cboe VIX FAQ: https://www.cboe.com/tradable_products/vix/faqs
수급 및 심리:
- Barber/Odean: https://doi.org/10.1093/rfs/hhm079
- Ben-David/Franzoni/Moussawi: https://www.nber.org/papers/w20071
- FINRA 공매도 공지: https://www.finra.org/sites/default/files/2019-07/information-notice-051019.pdf
- Caldara/Iacoviello: https://www.federalreserve.gov/econres/ifdp/measuring-geopolitical-risk.htm
- Gabaix/Koijen: https://www.nber.org/papers/w28967
기술적 분석:
- Park/Irwin: https://doi.org/10.1111/j.1467-6419.2007.00519.x
- Sullivan/Timmermann/White: https://doi.org/10.1111/0022-1082.00163
- Chong/Ng/Liew: https://mpra.ub.uni-muenchen.de/54149/
- 일목 전략: https://doi.org/10.1002/ijfe.2067
- RSI: https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/relative-strength-index-rsi
- 일목균형표: https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/ichimoku-cloud
- TA-Lib RSI: https://github.com/TA-Lib/ta-lib/blob/main/ta_codegen/input/rsi/rsi.md (main 브랜치; 버전·커밋 고정 후 검사)
- TA-Lib wrapper: https://github.com/TA-Lib/ta-lib-python
- TA Ichimoku 구현: https://github.com/bukosabino/ta/blob/master/ta/trend.py (IchimokuIndicator, ichimoku_a/b, visual/rolling)
- pandas-TA fork README: https://github.com/Laezerus/Pandas-TA/blob/main/README.md (lookahead 주의)
