# AI Investment Office — R3-D2 기업·산업 분석 심층연구 v0.1
기준일: 2026-12-26 (Asia/Seoul)
상위 연구: PRODUCT_CANON v0.2 / R3A / R3B1 / R3-D1 v0.1
상태: 기업·산업 영향 요인의 방법론 및 연구 근거를 구체화한 설계 연구. 실제 주식시장 데이터 기반 성과·정확도 검증, 데이터 구매, 설치·주문 없음. 전략 및 데이터 공급원 확정 아님.

## 0. 이번 회차의 결론 및 변경점
- D1의 E01~E10, I01~I05를 연구하는 단계. 이전 장기 투자 방법 연구 R3B1은 보존하되 이번 산출물은 특정 전략 선정을 위한 것이 아니라 모든 기간과 분석 방법에 공통되는 기업·산업 정보 계약.
- 기업 분석을 ① 회계/실적 사실 ② 지속 가능한 경제적 성과 ③ 미래 사업 및 실적 전망 ④ 가치평가와 가격에 반영된 기대 ⑤ 기대 변화 및 발표 사건 ⑥ 기업별 산업·공급망 노출 ⑦ 가격반응 검증으로 분리. 단순 '재무점수'로 합치지 않는다.
- 신규 핵심 근거: KCMI 2026년 국내 관리 전망공시의 정보 가치와 애널리스트 전망의 한계, 한국 PEAD와 q5 팩터 연구, 매출 서프라이즈의 추가 정보, 발생액/현금흐름의 이익 지속성, 고객-공급사 연결 연구. 이를 국내·해외 시장 각각에서 검증해야 한다.
- 수집원 선정은 후속 R2-B. 아래 피처는 데이터의 수급 편의성과 별도로 정의하되, 공식 회계 문서에서 분기/누계와 출처 시각의 기술적 의미는 지금 확인했다.

## 1. 5가지 다른 질문과 출력
| 질문 | 대표 출력 | 검증 대상 |
|---|---|---|
| 실제 실적은? | 연도/분기 매출·영업이익·순이익·EPS·현금흐름 및 공시 출처 | 원문 값·범위·시점 일치 |
| 얼마나 지속 가능한가? | 반복 영업이익, 마진, 현금 창출력, 재투자 수익률, 재무위험 | 이후 실적 예측, 일회성 조정 근거 |
| 미래 실적 전망은? | 사업부별 수량/가격/원가/투자 추정, 기대 범위 | 전향적 실적 오류 및 기준선 대비 개선 |
| 현재 가격이 무엇을 반영하는가? | 가치평가 범위, 상대가치, 가격 내재 기대 가정 | 가정 검산·시나리오 일관성; 적정가격 자체는 관측 불가 |
| 무엇이 가격을 움직일 새 정보인가? | 매출·이익 surprise, 추정치 변경, 가이던스, 산업 이벤트, 촉매 | 사건 전후 반응/후속 수익률 및 거래비용 후 실효 |
이 질문들은 연결되어 있으나 같은 목표변수가 아니다. 이익 예측이 정확해도 수익률 예측은 실패할 수 있고, 적정가치 범위의 추정이 매매시점 예측을 보장하지 않는다.

## 2. E01~E06: 기업 성과 복원
### 2.1 표준 회계 계약
최근 3개년, 최근 4~12개 분기의 매출/영업이익/순이익, 지배주주 순이익, EPS, 영업현금흐름·CAPEX·FCF, YoY 등을 사용자 요구 기본 표시 범위로 한다. 12분기 YoY는 16개 분기 원자료, 3개 연도 YoY는 4개 연도 비교 값 필요. 이것은 관측 표시 범위이지 모델 훈련 역사 길이는 아니다.
DART 단일회사 전체 재무제표 공식 API 가이드는 fs_div(CFS/OFS), sj_div(BS/IS/CIS/CF/SCE), account_id(표준계정), account_nm, rcept_no, currency 등을 제공하고 분·반기 손익계산의 당기금액(thstrm_amount)을 3개월 값으로, thstrm_add_amount를 누계로 기술한다. 전년도 분기 비교는 frmtrm_q_amount와 frmtrm_add_amount. DART의 실제 데이터값/API 연결은 아직 실행 안 함. IAS34는 중간재무보고의 비교기간 및 회계처리 요건을 제시.
- 흐름: Q2=H1-Q1, Q3=9M-H1, Q4=FY-9M의 방식은 동질 누계일 경우만. 이미 3개월 당기금액인 값을 다시 차감하지 않는다. CF는 기간 범위 확인, 잔액은 차감하지 않음. 분기 EPS는 주식수 분모가 변하므로 누계 EPS 차감/합산으로 기계 재구성하지 않는다. TTM EPS는 분기 EPS 단순합과 실제 12개월 기준 EPS 차이가 날 수 있어 방법명 명시.
- 연간과 TTM을 분리, 기간 시작/종료 및 fiscal calendar를 명시; 3월 결산 등을 달력 연도 기업과 같은 분기 번호로 비교 금지. 53주 결산 등 기간 불일치 표시.
- 연결 우선 분석은 모든 기업에 존재한다는 뜻이 아니다. 연결/별도 및 지배기업 귀속/전체를 별도 ID. 지배순익과 전체 순익 혼동 금지. 비지배지분 및 주식 종류·희석/자사주 및 EPS 조정.
- 표준 XBRL 계정 ID와 기업 사용자 정의 계정명, 보고서/주석 근거, 원래 통화·단위·차원 보존. 중복 IS·CIS 값 합산 금지. 통화 환산은 목적/날짜/환율 정의 필요. 손익, 현금흐름 및 재무상태 특정 시각 비교.
- period_end, first_public_available_at(잠정/공정공시/IR 포함), filing_at, observed_at, effective_version, corrected_at, original_filing_id, source_ref 저장. 최신 정정수치를 과거 판단 시점 데이터로 소급 사용 금지; 발표일만 존재해 정확한 시각 미확인 시 보수적으로 다음 확인 가능한 세션 이후 분석 활용.
- YoY = x_t/x_(t-4)-1 (분모 양수); 0은 undefined, 전년도 음수/흑적전은 별도 상태 및 절대변화. 마진의 YoY는 비율 차이(percentage point), 속도 변화는 growth delta. 분모 및 유효기간 태그, 결측/0/불가 구분.

### 2.2 경제적 수익성·이익의 질
기본 수치와 별도:
- E01: 사업/지역/제품별 revenue, ASP × 물량 × 통화 및 믹스. 인수/매각/유기적 성장, 환율 효과, 회계 변경이 있으면 회사 공시 근거로 분리. 세부 수치 누락은 추정으로 표시.
- E02: 영업이익/순이익/지배순익/EPS 및 성장률. 영업 레버리지와 비용 조정, 금융손익, 법인세, 비경상 이익, 자회사 지분·중단사업 분리. 세전-세후/매출-영업익 브리지.
- E03: 매출총·영업·순이익률, gross profit/assets, ROE(지배 순익과 지배 자본 대응), ROIC=NOPAT/평균 영업투하자본(정의를 고정), DuPont(마진×회전율×레버리지, 기간 기준 일치), 증분 ROIC(예: NOPAT 변화/투하자본 변화, 분모 작거나 음수인 경우 상태 처리). ROE 고수익이 부채/자본 축소 때문일 수 있다. 금융업은 영업투하자본이 동일하게 적용되지 않는다.
- E04: 영업현금흐름, CAPEX, FCF(CFO-CAPEX: 기본 현금지표, FCFF와 동일 아님), 발생액, 재고·매출채권·매입채무·운전자본 변동, 비현금 비용. 단순 accrual proxy=(순이익-CFO)/평균자산은 Sloan 원논문 재현값이라고 주장하지 않으며 범위 일치 시에만. 인식/지급 시차, 계절, 재고 구축, 기업 인수와 확장 시기의 차이를 고려. 조정 영업익은 명시적으로 증빙 가능한 항목만 제거하고 보고 이익과 병기; 회사 자체 조정이익의 반복 제거를 검토.
- E05: 순차입금, 이자보상배율, 순부채/EBITDA(EBITDA 음수면 적용 제한), 유동성, 만기 분포, 금리/통화/고정변동 비중, 우발·리스·보증·회계 주석. 금융업은 자본비율, 연체 및 자산 질 등 별도.
- E06: 영업현금 재투자, CAPEX/R&D, 배당, 자사주 매입과 실제 소각, 주식 발행, 인수합병, ROIC 대비 자본비용. 단순 투자증가/배당증가/자사주 발표를 항상 긍정적으로 분류하지 않는다.
- E10: 브랜드·가격결정력/점유율/전환비용/규모/특허·규제/고객집중/경영진·지배구조·자금배분. 정성 평가마다 원문 사실, 해석, 반증/불확실성, 최신성 기록; LLM이 숫자로 위장한 '해자 점수'를 근거 없이 만들지 않게 한다.

Sloan(1996) 연구는 이익 중 발생액과 현금흐름의 지속성 및 주가 반영의 차이를 보고. Novy-Marx(2013)의 gross profits-to-assets는 미국 표본의 횡단면 수익률 관련성을 보고. Bae 등(2024)의 한국 2005~2021 실증에서는 q5의 수익성·기대성장 요인이 중요했고 FF6의 일부 요인은 유의하지 않았다. 팩터 모형의 평균 수익/설명력은 개별 종목 향후 절대 상승 예측과 구별. 표본, 횡단면 정의, 비용 및 전향적 재현을 분리.

가상 회계 검산: A/B 기업 모두 순이익 120, A CFO 100 vs B CFO 35 -> 단순 NI-CFO 차이 20 vs 85. 이것만으로 B의 이익 조작/미래 주가 또는 신용상태를 판정할 수 없다. 출처상 매출채권/재고/선급/현금 납세·리스 분류 차이 등의 설명 확인 필요.

## 3. E07: 가치평가 모듈 — 현재 가치와 가격 내재 기대
| 모델 | 쓰임 | 제약 |
|---|---|---|
| FCFF/WACC DCF | 일반 비금융 영업사업, 현금흐름·재투자·위험의 시나리오 | WACC/g/장기 ROIC·현금흐름 민감, 현금흐름과 할인율 통화 맞춤 |
| FCFE/자기자본비용, DDM | 주주 현금흐름, 지속가능 배당 | 불안정 차입·배당정책, 배당과 주주현금흐름 괴리 |
| 잔여이익(RI) | 장부자본에 자기자본 초과수익 추가, 은행 등 검토 | 장부질/clean-surplus 및 자본 비용, 미래 ROE |
| 상대가치 | P/E, P/B, EV/EBITDA, EV/Sales, FCF yield의 업종/성장/질 조정 | 적자 P/E, 음수 자본 P/B 등 무의미, peer 동일 범위·리스 조정·기간 |
| SOTP/조정 NAV | 복합사업/지주·부동산 등 | 사업부별 가치 합산, 그룹부채/비지배지분/지분중복·세금·할인 |
| 역산 가치평가(reverse DCF) | 가치 적중 아니라 현재가격과 양립할 미래 가정 역산 | 자유변수 다수 -> 다른 가정 고정해야 함, 내재 기대는 시장 합의의 직접 관측 아님 |
| 실물옵션, 확률가중 프로젝트 | 바이오/광산/실적 없는 투자단계·단계적 투자 | 권리/성공확률/상업화/투자 추정 불확실성, 근거 없으면 범위 과대 |
Damodaran의 DCF/종말가치 글 참조. 기본 FCFF = EBIT*(1-tax) + D&A - CAPEX - delta NWC (정규화·영업범위 일치). 세율은 예상 현금세금과 공제 문제 고려. EV=각 t의 FCFF/(1+WACC)^t + discounted TV. TV 체계는 FV_{n+1}/(WACC-g), WACC>g; 성장에 필요한 재투자 및 terminal ROIC의 일관성 체크. 성장률=재투자율×자본수익률 형태는 정상상태 가정에서 적용. EV→지배 주주 주식가치는 현금/비영업자산/차입·우선주·비지배지분 및 기타 청구권 조정 후 해당 주식 수 적용. 중복 현금/리스·부채·계열 지분 금지.
금융업, 적자 성장기업/바이오, 자산중심 기업, 성숙 제조 기업, 경기순환 기업으로 모델 적용조건을 나누고 부적합하면 N/A. 정규화 수익과 trailing/forward, 과거 사이클 평균을 독립 제시. PER 같은 배수는 단순히 낮은 값이 싸다는 결론이 아니다. 성장/수익성/위험/레버리지 등이 배수 차이를 합리화할 수 있음. value factor와 intrinsic value gap은 서로 다른 연구.
### 가상 산식 실검산 (JS)
F0(FCFF)=100, 5년 동안 f_t=100*(1+g1)^t, terminal g=3%, discount r 고정. f_t 성장률은 직접 가정한 FCF 성장률로 실사업의 투자 필요성과 연계해 검증해야 한다. 아래 단위 임의.
| WACC | g1=3% | g1=8% | g1=13% |
|---|---:|---:|---:|
| 8% | 2060.00 | 2560.00 | 3156.98 |
| 10% | 1471.43 | 1815.82 | 2225.75 |
| 12% | 1144.44 | 1403.08 | 1710.01 |
기준의 명시기간 PV=473.37948, TV의 PV=1342.43892, TV 비중=73.93024%. EV 2000을 같은 WACC 10%, 말기 3%, 5년으로 이분 탐색 역산한 성장률=10.35270%. 이것은 한 세트의 가정과 양립하는 숫자일 뿐 정확한 시장 예상치가 아니다. 실제 기업/금액 및 목표가격 아님. 모델이 단일 '적정주가'로 과도한 정밀성을 부여하지 않도록 가정, 민감도, 가치 범위, 현재가격을 설명할 수 있는 시나리오를 함께 출력.

## 4. E08/E09: 실적 기대와 변화의 시계열 — 새로운 정보
### 4.1 국내 직접 근거
- 자본시장연구원 이슈보고서 26-16(2026-10-30) Management Earnings Guidance in Korea: Use, Characteristics, and Information Value. 기업 전망 이전 30일 내 애널리스트 영업이익 컨센서스, 기업 전망 및 실제 영업이익이 모두 존재하는 1,285 사례. 전망공시 시점에는 기존 컨센서스 상회 그룹 CAR[0,+1] 1.441%, 이외 -0.791% (차이는 2.232%p). 실제 발표의 기업 전망 상회 vs 그 외 그룹 차이 0.664%p; 연속 실제-전망 오차와 반응은 통계 유의하지 않음. 최초/정정 전망 및 정보 반영 단계가 있으나 이 연구의 가격반응을 보편적 미래 거래 수익률로 해석하지 않는다.
- KCMI 연구보고서 26-06 애널리스트의 낙관성, 정확성, 정보성(2000~2024 약 74만 보고서); 연결된 「애널리스트 투자의견과 목표주가의 투자가치」 결과는 2013년 이후 해당 투자의견·목표가격 포트폴리오 초과수익이 관찰되지 않았다고 보고. 투자의견/목표가, EPS 추정치 level, 추정치 revision, 예측 정확성은 별도. 목표가 평균을 시스템의 목표가격이나 주가 상승 확률로 직접 사용하는 방식 배제.
- Investor Attention from Internet Search Volume and Underreaction to Earnings Announcements in Korea (2020): 2016.01~2019.07 KOSPI/KOSDAQ 표본에서 계절/AR형 과거 순익 모형을 이용한 SUE와 발표 후 CAR 관계, 검색량이 높은 그룹에서 drift 약화. 미래의 SUE 산출에는 추정 파라미터·오차 표준편차를 사용 가능한 과거 자료로만 고정해야 함. 원저자의 16분기 추정 구간은 사용자의 12분기 표시와 다른 요구. 수치 확인에 비교 기간 및 선행 관측치 필요. 실제 데이터 재현 전.
- Jegadeesh/Livnat(2006) revenue surprises 연구: 매출과 이익의 예상외 방향이 일치하면 PEAD 강도가 더 컸다는 결과. 따라서 순이익만이 아니라 매출·이익·가이던스의 방향과 증분 정보를 별도 연구한다.
- 분석대상 AI가 실적 발표와 재무보고서 수치에 대해 이미 당시 어떤 정보가 있었는지 확인할 필요.

### 4.2 이벤트/전망 정보 계약
예측/발표 원자료 필드: entity_id, metric_id, forecast_period_start/end, scope, unit/currency, estimate_kind(컨센서스/개별 추정/경영진 가이던스/계절 기준선/자체 모델), as_of_at, source_ref, original/corrected, n_analysts, dispersion, low/high/median 또는 mean, estimate contributor window, validity, normalized definition, actual_version, first_known_at.
- Event stream: 기존 컨센서스 → 새로운 가이던스/업데이트 → 발표전 컨센서스 → 잠정실적 → 본 공시/정정 → 추정치 변경. 시점별로 새로운 정보인지 분리. 후속 정정으로 과거 이벤트 재계산 금지.
- surprise_abs=A-E; surprise_pct=(A-E)/E if E>0, 음수/0 기준에서 절대차·흑적자 상태·가격 또는 과거 추정오차 스케일 별도. surprise_price_scaled=(actual EPS-expected EPS)/pre-event share price(동일 주식 단위) 후보; standardized surprise=오차/과거 오차 sd(0 또는 표본 부족은 결측). 각각의 추정 방법과 target을 동일 명칭 SUE로 뒤섞지 않는다.
- Revision: 동일 target fiscal period, contributor universe, point-in-time 기준에서 최신 - 1주/1개월/3개월 전(변수 후보). EPS 및 매출, 영업이익의 revision magnitude, direction, revision breadth=(상향-하향)/해당 추정치 변경 범위의 정의 명시. next-year rolling window가 연도를 바꾼 효과와 실제 동일 기간 이익 변화 구분. 신규 커버리지/탈락, staleness, analyst dispersion 기록.
- 수익률 반응: 공시 전에 있었던 수익률/run-up 방어, 발표시점 동시 CAR[0,1]과 이후 CAR[2,...], risk-adjusted/시장·업종 상대수익률, gap 및 거래대금. 거래 가능한 다음 시점 기준 실제 성과를 따로 평가. 이벤트 시각 장중/장후 구분. 발표 결과를 발표 전 예측에 쓰지 않음.
- 컨센서스가 미제공되거나 예측자가 적으면 당시 가이던스, 전년 동분기(YoY 기준선), 계절 모형, 직접 만든 사업 전망을 각각 별도 레이블로 사용. 이는 동일한 시장 컨센서스가 아니며 예측 모델 및 성능 비교가 필요.
- E09: 수주, 신제품, 증설, M&A, 주식변동, 소송/규제, 사고/리콜 등 사건에서 금액, 기간, 확정/가능/추정, 매출 인식조건, financing/희석, 이전 기대 정보, 공개시각을 구조화; 사건 하나를 뉴스·수급·기대 여러 표에 독립 점수로 세지 않음.

예시 검산: 과거 순익 100→120이면 YoY +20%; 이익 기대 140 대비 실제 120은 -20, -14.29% surprise. 기존 가이던스 125 대비 -5, -4%; 이 세 숫자는 모순이 아니며 기준이 다르다. 목표 주가 대비 괴리와 가격 반응은 또 다른 질문.

## 5. I01~I05: 산업/공급망 분석
산업 요인 지도 = 회사가 실제로 노출된 경제 변수의 그래프. 고정 업종분류나 연관 뉴스 키워드만으로 생성 금지.
- nodes: 기업, 사업부, 제품/서비스, 수요처, 국가/지역·통화, 원가 요소, 고객·공급 업체, 경쟁사, 정책/기술, 산업지표, 관련 선물/원자재. edges: 공급/구매, 매출, 경쟁·대체, 원가/조달, FX/이자 감응, 재고/물량, 인과 가설.
- edge fields: source_id, valid_from/to, known_at, exposure type(매출·COGS·CAPEX·부채 등), 비중/범위, 가격 재계약·생산/인식 lag, 헤지/자연상계·원가전가, 방향 조건, source_ref, 신뢰/확인/가설, 중복 경로 식별. 비중 없으면 0으로 착각하지 않음. 고객명 비공개 또는 관계가 불확실하면 추정임을 명시하며 알고 있는 사실 범위에 한정.
- I01 산업 수요: 생산·출하·소비·수주·가동·재고·수입/수출·시계열. 기초 단위/품질, 실적 대비 시차, 전월·전년·계절 조정, 재고 증가 원인(생산/수요) 분석.
- I02 제품시장: 거래가격/계약/ASP와 물량·제품 믹스 경로. 원자재 선물 지수 가격은 기업 실제 구매·판매 가격과 다를 수 있음. 가격/물량 상호작용에 대한 시나리오.
- I03 원가: 실제 원재료·에너지·운임·노동·수율·감가 및 비용구조, 통화, 계약, 원가 전가, 헤지. 스프레드 및 생산성.
- I04 경쟁: 산업 공통 실적·가이던스, 고객 수요·경쟁사 점유율·증설/감산, 잠재적 substitution vs common demand; 피어 수익률, 정보 확산 가설. 경쟁사 호재가 실제 기업 호재인지 반대인지 경로 필요.
- I05 공급망: Cohen/Frazzini(2008) 미국 자료에서 공개 고객-공급사 연결의 고객 주가충격이 후속 수익과 실물활동 관련 정보 제공. 다른 위험팩터/산업 모멘텀·own momentum 통제. 관계의 공개·유효 시점과 강도를 복원하고 한국/미국·최근 기간에서 증분 검증. 단순한 모든 고객 주가 평균 금지.
### 산업 템플릿(잠정)
| 비즈니스 | 필요한 기업/산업 측정 | 가치평가 특수사항 |
|---|---|---|
| 반도체/경기 제조 | 제품 ASP/물량/수율, 재고, 가동, 고객 CAPEX, 설비투자, 환율 | 경기 정상 이익, 고정비·투자, 기술 변화 |
| 정유·화학 | 원료와 제품가격 차이/스프레드, 수요·가동, 재고, 계약/선물 | 정상 스프레드 및 재고 평가 분리 |
| 항공/운송 | 연료, 운임·좌석/적재, 탑승률, 환율, 리스, 헤지 | 리스 정의, 사이클 및 고정비 |
| 은행/보험 | 순이자마진·금리/만기, 수신, 대손, 자본, 보험 손해율·투자손익 | RI/PB/DDM 등 별도 주주자본 접근 |
| 소프트웨어·구독 | 반복 매출·전환/이탈, 고객 수·단가, 비용/주식보상 | FCF·재투자, 희석; 구독 정의 회사별 |
| 바이오 | 파이프라인, 임상/규제·성공확률 범위, 특허, 현금 소진·조달 | 단계별 확률 시나리오/rNPV 검토, 적자 PER 미적용 |
| 지주·자산/부동산 | 지분·자산, 임대·점유율, 만기/담보·금리, holding costs | NAV/SOTP, 중복 연결 및 부채, 시가와 장부 차 |
산업 분류는 다각화 기업 분석을 위해 사업부 단위 연결. 최신 실제 지표의 출처는 D3/R2-B에 조사. 
가상 기초 계산: 제품 P=100, Q=10, 단위원가 C=70 → 매출1000, 기여이익300. 가격 5% 상승(C/Q 고정)이면 매출1050, 기여이익350; 같은 시기 수량 10% 감소/Q=9면 매출945, 기여이익315. 실제 영업이익은 고정비/기타비용과 변동원가 추가 고려. 외부 변수 1개 변화만 보고 실적 방향/가격 방향을 확정할 수 없다.

## 6. 검증 및 통합을 위한 잠정 출력 계약
기업 분석 자료/지표/calc evidence, trend, valuation scenarios, expectations snapshots, earnings events, exposure graph, signals, conflicts, stale/missing, source trace. LLM은 사실-추론-가설-누락 분리, 근거 없는 수치/실적 바꾸지 않는다. 재무 수치, 기간 정규화, 계산, 역산, 이벤트 타임스탬프 계약은 결정적 프로그램으로 계산·검증하고 AI는 원문 정성/사업 구조 해석 및 가설 제안과 반론 역할. 연구 단계에서 이를 제안하며 구현 확정은 아님.
- 1차 테스트: 회계 기간/단위/통화/CFS·OFS/지배/비지배/잠정-정정, 음수/0/결측, 직접 3개월 vs 누계 분리, 장중 발표 전후. 신규 기업/상장폐지/기업분할/합병, 시가총액 및 총수익률(배당·분할 반영) 당시 유효 상태.
- 2차(실적 예측): seasonal naive·trend·guidance·컨센서스 비교; forward forecast error MAE/스케일 정규화, 방향/전환 검증, 예측구간 coverage. 시장 컨센서스가 존재하는 표본/미존재 표본 별도. 시계열 누락 및 추정 오류 영향.
- 3차(수익률 예측): horizons 1/5/20/60/252 거래일 후보, 절대·시장/업종 위험조정, rank IC 및 거래 가능 수익 after costs, long-only/보유와 long-short 분리, 배당/기업행위. walk-forward, 발표 vintage, 생존·상장폐지/매매 가능성, 무관심/시장/업종/기존 수익률 통제. event study는 사건 반응 기술과 실제 전향적 매매 검증 분리. 다중 비교 및 out-of-sample, 시간·국가·산업·시장국면별 강건성.
- layered ablation: price baseline → 가치/수익성 → 성장/재무위험 → 매출/이익 surprise+revision → 기업/산업 노출 → 거시·시장·차트. 순서로 효과가 달라질 수 있으므로 대체 순서, single/group 제거, 피처 중복과 상호작용 확인; 모든 요인을 하나의 점수로 강제 합산하지 않음. 연구용 증분 공헌과 제품에서 설명하기 위한 중요도를 구분.
- Hou/Xue/Zhang Replicating Anomalies(NBER 23394): 미국 여러 anomaly의 재현성 저하 결과는 미확인 팩터를 자동 채택하지 않게 할 반례 근거. 한국 q5 결과 또한 과거 선택 표본, 별도 out-of-sample 및 거래비용이 필요.
- 신호 등록부: hypothesis_id, hypothesis/target/time horizon, direction conditional, data vintage, source evidence, confounders/baseline, validation status, applicable universe, cost, data availability, tested result. E01–E10/I01–I05 연구 그룹 유지, 후보 상세 추가. 모델 성능 확인 전 전략·가중치·데이터 공급원 확정 금지.

## 7. 기존 공개 프로젝트 및 재사용 관점
OpenSourceAP/CrossSection (Chen/Zimmermann) GitHub README: signal pipeline(DataDownloads, SignalMasterTable, Predictors, Placebos)과 R portfolio code 분리. SignalDoc.csv는 Acronym/근거·연구연도·원 논문·정의·재현 품질·표본·포트폴리오 정의 등의 catalog 구조를 제공. repo GPL-2.0, README상 WRDS/FRED 인증 및 여러 단계 원자료 요구; CRSP 등 접근권한 필요. 코드 오픈소스라도 무료 실시간/국내 재무 데이터 공급을 의미하지 않는다. 사전 라이선스/접근 검토 후 신호 정의의 검증 기준 및 catalog design 참고 후보, 필요 함수 채택은 별도 연구. 문서와 CSV 헤더 확인; predictor 하위 목록 및 Raw CSV 원문 접근 실패로 개별 코드·행의 정확한 산식 검증을 하지 않았다. 설치/외부 실행 없음. DART 공식 문서의 데이터 구조 검토는 실행/인증키 발급 아님.

## 8. 출처·접근 및 관측
외부 검색 12개 질의(3개 배치, 기업가치/재무 quality/서프라이즈, 국내 및 공급망/재현 연구, IFRS/DART/공개 코드/revenue). 직접 열기/클릭 시도 15개, 본문 내 find 추가 6개. 실패 3건(공개 저장소 predictor 하위 목록, NBER 직접 열기, SignalDoc raw); 그 중 NBER 검색 요약은 접근, GitHub README 및 SignalDoc 헤더는 접근. 외부 자료는 검색 발췌 및 원문 관련 부분으로 검토하였고 모든 원문의 전문 완독은 아님. 직접 DART/WRDS 등 실제 계정/API 호출 및 과거 시장 데이터 검증 없음.
1. Damodaran, Terminal Value: https://pages.stern.nyu.edu/~adamodar/New_Home_Page/littlebook/terminalvalue.htm ; DCF input 및 growth/reinvestment: https://pages.stern.nyu.edu/~adamodar/pdfiles/country/valintro2hour2020.pdf ; https://www.stern.nyu.edu/~adamodar/pdfiles/ovhds/dam2ed/growthandtermvalue.pdf
2. Sloan (1996) original paper: https://www.cuhk.edu.hk/acy2/workshop/June2009Wasley/1996TAR%29.pdf
3. Novy-Marx (2013), The other side of value: https://doi.org/10.1016/j.jfinec.2013.01.003
4. Bae et al. (2024), Comprehensive Asset Pricing Tests in the Korean Stock Market: https://doi.org/10.1111/ajfs.12475 (특히 2005~2021 sample 및 factor 비교)
5. KCMI 26-16, 2026-10-30: https://www.kcmi.re.kr/en/report/report_view?report_no=2344
6. KCMI 애널리스트의 낙관성, 정확성, 정보성: https://www.kcmi.re.kr/report/report_view?report_no=2266 ; 투자의견과 목표주가의 투자가치 https://www.kcmi.re.kr/report/report_view?report_no=2255
7. Investor Attention from Internet Search Volume and Underreaction to Earnings Announcements in Korea: https://www.mdpi.com/2071-1050/12/22/9358 (section 3/4)
8. Jegadeesh/Livnat (2006) revenue surprises: https://rpc.cfainstitute.org/research/financial-analysts-journal/2006/post-earnings-announcement-drift-the-role-of-revenue-surprises
9. Cohen/Frazzini Economic Links and Predictable Returns (2008): https://pages.stern.nyu.edu/~afrazzin/pdf/Economic%20Links%20and%20Predictable%20Returns%20-%20Cohen%20and%20Frazzini.pdf
10. IFRS IAS34: https://www.ifrs.org/issued-standards/list-of-standards/ias-34-interim-financial-reporting/
11. OpenDART API guide(단일회사 전체 재무제표): https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS003&apiId=2019020
12. OpenSourceAP CrossSection: https://github.com/OpenSourceAP/CrossSection ; https://github.com/OpenSourceAP/CrossSection/blob/master/SignalDoc.csv
13. Hou/Xue/Zhang (2017, later published), NBER working paper 23394: https://www.nber.org/papers/w23394 (검색 요약, 직접 열기 실패)
14. 관련 검색 결과: Zhang (2008) analyst responsiveness and PEAD, Livnat/Mendenhall (2006) analyst vs time-series surprise: https://doi.org/10.1016/j.jacceco.2008.04.004 ; https://doi.org/10.1111/j.1475-679X.2006.00196.x ; 한국 투자자 PEAD 연구 https://ideas.repec.org/a/eee/pacfin/v53y2019icp379-398.html ; 국내 팩터 https://doi.org/10.1016/j.pacfin.2021.101558. 검색 결과로 참고, 상세 검증 별도.

## 9. 후속
R3-D3에서 비슷한 엄밀성으로 거시경제·원자재·금리·환율·주가지수 선물·채권·옵션 등 외부 정보(시점, shock vs level, 기대, 기업별 노출, 방향/조건, 연구 근거, 공개 코드/실제 데이터 가능 여부) 조사. R3-D4 기술적/수급, R3-D5 통합 및 효과 검증 계획 후에 전략 연구·수집 요구사항 재정의. 아직 V1 완성/수익성 검증 아님.
