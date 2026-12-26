# AI Investment Office — R3-B1 장기투자 분석 방법론 복원 v0.1
기준일: 2026-12-26 (Asia/Seoul)
상위: PRODUCT_CANON v0.2, STRATEGY_RESEARCH_R3A v0.1, DATA_SOURCE_RESEARCH v0.1 (공급원 예비 조사)
이번 회차: 장기주식 분석의 핵심 평가·선별·예측·매매 의사결정 절차, 방법론별 데이터 요구 역산 및 원문/공개 구현 차이 검산. 실제 시장 백테스트, 설치, 계좌 연결, 주문, 결제 없음.

## 1. 잠정 구성 — 같은 목적에 서로 다른 방법을 배치
단일 '투자점수'를 주가 예측으로 표시하지 않는다. 장기 분석의 서로 다른 과제:
- L1: 장기 투자 후보 탐색 — 종목군 비교, 가치·수익성/품질·점검 가능한 재무 신호. 상대 순위이지 절대 기대수익/가격 예측이 아님.
- L2: 사업과 이익의 예측 — 매출, 가격/판매량, 사업부, 마진, 자본수요 및 현금흐름의 객관적인 분석과 여러 가정에 따른 전망. 미래 실적 예측 오차를 실제 결과에 대조.
- L3: 내재가치와 시장 기대치 — 기업 특성에 맞는 DCF, residual income, 비교가치, reverse valuation. 가정과 유효 조건을 분리하고 단일 목표주가를 사실처럼 표시하지 않음.
- L4: 투자 매력과 위험 — 여러 미래 시나리오의 주당 가치/총수익·초과수익, 가정이 틀릴 위험, 기업별 리스크와 거래비용 고려. 가치 괴리가 언제 해소될지는 별도 문제. 확률을 추정하지 못하면 가상 확률을 만들지 않음.
- L5: 전략 후보로 변환 — 가격/가치의 차이, 기대 시나리오, 투자 논리와 반론, 포트폴리오 제한 및 가용성, 기준에 따라 관찰/후보/재검토/보류. 실제 매매 판단 로직은 R4 위험·포트폴리오와 검증 이후 확정. 개인 투자 행동 추천이 아니라 시스템 설계.
- L6: 사후 평가 — 순위의 실효성, 사업 전망 오차, 가치 추정의 민감도, 거래 비용 후 수익성, 투자 논리 붕괴·시간 경과, 실패 원인을 별도 기록.

## 2. 가치 평가 모듈을 구체화

### 2.1 FCFF-DCF (일반 비금융 영업기업)
대표적인 모델:
NOPAT = 조정 EBIT × (1 - 해당 시점/시나리오의 유효 영업세율)
순재투자 = CAPEX - D&A + 비현금 운전자본 증가 (기타 투자/인수/리스/R&D 조정은 정책 별도)
FCFF = NOPAT - 순재투자
기업 영업자산가치 = 각 명시 기간 FCFF 할인합 + 종료가치 할인.
안정성장 TV = FCFF(N+1)/(WACC - g), WACC > g. 기간별 할인율이 변하는 경우 누적 할인계수 사용. 현금흐름과 통화/실질·명목/위험·기간이 일치해야 한다.
WACC = 주식 시장가치 가중치×Ke + 차입 시장가치 가중치×Kd×(1-T), 우선주 등을 포함할 때 별도 취급. Ke의 위험프리미엄, beta 추정 기간·빈도, Kd·세금 방패 등은 가정/모델 버전에 명시. 부채비중의 장기경로도 함께 정함.
영업자산가치 -> 보통주 가치: 영업가치에 비영업 현금/투자자산 등 포함할 것 더하고 부채/우선주/비지배지분 등 보통주보다 우선하는 청구권 빼기. 연결 FCFF라면 비지배지분 대응, 리스·자회사·교차출자 중복 방지. 옵션·희석의 반영 방식 선택, 현재/희석 주식수 명확화. 분모와 numerator 상호 일치.
장기 성장과 재투자: 정상화 성장률, ROIC, 재투자율이 서로 맞아야 한다. 과거 성장률의 장기 직선 외삽 금지. 매출/마진 조정·매출 대비 재투자 등 business driver에 근거. g≥discount rate인 경우 모형 오류(무한 성장식), 일관성 없는 성장·재투자/세율은 보류. 종료가치 비중, cashflow quality, 가정 민감도를 출력.
참고: Damodaran NYU 자료에 5년/다단계/FCFF/FCFE/금융기업·초기 고성장 기업 대상 스프레드시트 후보 존재. 실제 파일 내부/라이선스·수식은 미검토. 공개되어 있다는 것이 전부 재배포 가능함을 뜻하지 않음.

### 2.2 FCFE / DDM / residual income / 상대가치
- FCFE = 순이익 - 순자본지출 - 비현금 운전자본 증가 + 순차입. 보통주 관련 현금흐름이면 Ke 할인. FCFF와 FCFE는 일관된 레버리지·현금흐름·위험 가정을 사용하면 주식가치 cross-check 가능.
- DDM: 주주에게 실제 지급되는 배당 및 배당 가능성/정상화에 근거; 안정성장 D1/(Ke-g). 지급하지 않는 기업에 무리하게 적용하지 않음. 자사주 매입을 별도 배당/주식수 변화로 볼 때 중복 반영 금지.
- RI(잔여이익): V0 = B0 + PV[순이익 - Ke × 기초 보통주 장부가치] (+ 일관된 말기 잔여이익). ROE·자본비용의 차이와 자본 누적 경로. clean-surplus 조정 및 기타포괄손익/자본거래/주당분모/회계정책 필요. 은행 등 금융회사에는 기업 FCFF를 강제하지 않고 DDM·RI/규제자본 대응 FCFE 등 별도의 업종 후보.
- Lundholm/O'Keefe(2001)는 서로 다른 가치평가 모델의 차이가 잘못된 불일치 가정에서 발생할 수 있고 동일한 기초 가정으로 가치가 같아야 한다는 논리 제시. 평균을 내어 차이를 가리기보다 가정·terminal·회계 일관성을 점검. CFA Institute RI 명세도 확인했다.
- 비교가치: PER/PBR, EV/EBIT·EBITDA·Sales, P/FCF 등은 서로 다른 변수를 포함. PER≤0의 기계적인 순위·분모 0 금지, 산업/성장/ROIC·리스크/자본구조·규모·회계기준 비교. 적자기업 EV/Sales만으로 싼지 판단하지 않고 마진·재투자 경로 명시. TTM(당시 이용 가능한 직전 12개월)/forward(당시의 예측치를 따로 저장)/normalized 값 구분. 금융기업의 debt는 영업적 성격이 있어 일반 EV/EBITDA 비교 부적합.
- REIT: Nareit FFO 공식 정의는 부동산 감가상각 등 조정한 보충적 운영 지표; GAAP 대신 사용하지 않음. NAV·FFO 및 자산/부채·임대운영 데이터 패키지가 추가 필요. 한국 리츠 정의·공시 차이는 검증 전 적용 보류.
- 무형자산 및 연구개발: IAS 38 연구비 비용, 일정 요건의 개발비 자산 인식 명시. 표준과 회사별 공시 차이로 산업/국가 간 장부가치 비교 한계; 무형자산 조정은 원본과 별개 버전/감가상각 가정으로 구현 검토. 우선 비금융 상장기업 일반형에서 검증하고 업종 확장은 지원 상태를 표시한다.
- ETF는 하나의 영업기업이 아니며 DCF/F-score를 ETF 가격에 직접 적용하지 않는다. 벤치마크, 보유자산, NAV, 추적 성과, 비용, 유동성·환율·분배금 및 기초자산 구성 시점 등 별도 모형이 필요(후속 ETF 연구).

### 2.3 Reverse valuation / 성장 기대
DCF는 외생적으로 가정을 넣어 가치 추정. Reverse valuation은 관측된 가격/시총과 주식 가치 연결을 이용하여 다른 가정을 고정했을 때의 내재 성장·마진·ROIC/할인율 중 한 축을 역산. 많은 가정 조합이 같은 가격을 만들므로 유일한 시장 컨센서스나 가격의 원인으로 부르지 않는다. 허용 가능한 가정을 여러 시나리오/민감도 grid로 계산하고 경제성 위배·복수해·해 없음 시 표시.
Chan/Karceski/Lakonishok(2003): 미국 표본에서 초고성장 장기 지속의 예측이 어려웠고 당시 장기 애널리스트 전망도 낙관적이었다. Hou/van Dijk/Zhang(2012): 특정 기간의 횡단면 회귀 실적 예측을 이용한 implied cost of capital 연구에서 analyst forecasts 대비 coverage·bias 등의 장점을 보고. 비용 미지수인 컨센서스를 무조건 필수화하지 않고 역사적 기준선, 시계열/동종업계·회귀 모델, 가이던스, 시장 컨센서스(있고 권한 허용 시) 별도로 비교. 해당 연구들은 현재 모델 또는 현재 시장에서 동일 성능을 보증하지 않음.
예측은 명목통화ㆍ조정 회계ㆍ회계기준·정확한 label 시점(실제로 공시된 시각) 명시, 예측 vintage 고정. 매출/매출총이익/영업이익/FCFF forecasting accuracy(단순 기준, MAE/scale-normalized 오차와 bias 등)를 valuation/거래 성과와 분리.

### 2.4 검산 1 — 가상 DCF 민감도
연도 1~5의 FCFF [10,11,12,13,14], 통화 단위 임의. 안정성장기 관계를 예시 계산하기 위해 terminal FCFF=14×(1+g), 단순 WACC 일정, 부채·현금 등 EV->Equity 조정 생략(영업자산 현재가치만).
| WACC / g | 1% | 2% | 3% |
|---|---:|---:|---:|
| 8% | 184.78 | 209.28 | 243.58 |
| 10% | 142.32 | 155.60 | 172.68 |
| 12% | 115.38 | 123.47 | 133.36 |
JS의 할인 합 공식으로 산술 검산. 9개 격자를 계산한 가상 예시이며, 고정된 5년 FCFF 및 서로 다른 terminal g가 각기 동일한 재투자 정책을 충족한다고 주장하지 않는다. 실제 모형에서는 terminal ROIC/재투자와 정상화된 FCFF 경로도 함께 검증. 현재 주가 또는 실제 기업의 예상 수익률 아님. 민감도 범위가 모델의 확률분포라는 뜻도 아니다.

## 3. 장기 종목 선별 방법론

### 3.1 핵심 가치·품질 후보
팩터의 연구 정의와 실제 재무 UI에서 제공하는 정의를 분리한다.
- 가치: B/M(당시 보통주 장부가치/시장가치, 실현 시차·통화), E/P(정상 또는 보고 수익 별도), FCF yield(FCFE/시총 vs FCFF/EV 일치), EV/EBIT. 각 정의별 시장·업종·규모·음수/이상치 처리를 고정. 평균 내기 전 중복・상관 확인.
- 수익성: ROA/ROE/ROIC와 매출총이익/총자산(Novy-Marx 연구), 이익/자산·자본투입의 분자·분모·기간을 고정한다. ROIC는 NOPAT/투하자본; 기초/평균 및 초과 현금/리스/R&D 조정에 따라 달라짐.
- Fama/French profitability/investment 및 Quality Minus Junk는 서로 정의가 다름. QMJ 연구는 US와 24개 타국에서 롱숏 품질 신호 성과를 보고했다. 단순 ROE 또는 임의 가중 평균 점수를 'QMJ'라 부르지 않는다. 연구 구현을 복원할 때만 원 논문 정의를 그대로 쓰고, 독자 복합 점수는 variant ID 명시.
- 이익의 질: 영업현금/순이익 대비, 발생액의 유형 및 신뢰성. Richardson/Sloan 등(2005) 낮은 신뢰성 발생액과 이익 지속성 저하 관계 보고. 높은 발생액이 회계 부정을 의미한다고 자동 확정하지 않고 설명/반증 자료와 산업·성장·계절성 비교.
- 투자/자산 성장: Fama/French의 투자 팩터 등 검증 후보. CAPEX와 성장률, 무형자산/인수 및 조정 효과 구분.

Fama/French(2021) 가치 프리미엄의 후반부 평균 감소 관찰, 그러나 월별 변동이 커 두 구간 기대값 동일 가설을 기각하지 못함. 한국 Perez(2018)는 단순 가치주와 성장주 수익차이의 연 단위 증거가 강하지 않다고 보고. 한국 Piotroski F-score 연구와는 전략/기간이 다른 문제. 단순 저PBR / 높은 ROE / 특정 점수만으로 승인하지 않음. 한국의 저PBR 및 지배구조 관련 연구는 성장/R&D·분배/지배 구조 등의 상관 차이와 시장 가치 변화 가능성 연구 후보 (검색 초록 수준). 원문·시장별 적용 범위는 따로 확인한다.

### 3.2 Piotroski F-score 원 방법의 실제 복원
원문(2000) §2.3에서 9개 이진 신호의 구체 정의 확인. 당시 high book-to-market 미국 기업군의 1976~1996 자료 연구. 원문 12개월 전략 수익 및 F-score 비교는 회계연도 종료 4개월 이후 수익 계산 등 역사적 관행이므로 현대 제품은 실제 filing availability 확인과 별도 연구 재현 규칙 분리.
수익성:
1. ROA > 0 (특별항목 전 순이익/기초 총자산)
2. CFO > 0 (영업현금흐름/기초 총자산)
3. ROA 당기 > 전기
4. CFO > ROA (동일 기초자산 분모, 영업현금 > 순이익)
재무 위험 및 자금조달:
5. 장기차입금/평균 총자산 비율 감소(전년 대비)
6. 유동비율(유동자산/유동부채) 개선
7. 직전 1년 보통주 발행 없음
효율:
8. 매출총이익률(매출총이익/매출) 개선
9. 자산회전율(매출/기초 총자산) 개선
동점/0/분모 무효/결측/기업행위 구체 정의 고정; 결측으로 유리한 점수를 주지 않는다. 원 논문의 표본 제한, 회계 항목 및 당시 팩터/거래 방식의 그대로 구현은 reproduction mode, 현재 한국/미국 적용 및 전체 비금융 종목 순위는 별도 variant. 일부 지표를 분기/TTM으로 바꾸는 것도 별도 가설.
한국 Kwon/Lee (2025 회계학연구) 초록에서 금융업 제외 KRX 2000~2022 표본, F-score 5분위 순위에 따른 초과수익 단조 증가와 상하 집단 간 약 18% 차이 보고. 이 값은 개별 매수 수익률/재현 결과/거래비용 차감 후 성과가 아님. 실제 원문 방법과 long-only·유동성·비용 및 재현 검증 미완료. 기존 연구에 근거하여 F-score를 연구 우선 기준선 후보로 격상(실전 승인 아님).
- 비교 기준: 시장, 동일 비금융/가치 집단, 단순 가치 또는 단순 수익성 신호, 전체 종목군. 조건/기간/비용 맞춤, CRSP 원 데이터 미확보 시 원 연구 완전 재현 불가 표시.
- F-score와 다른 팩터/가치평가 결합 시 독립적인 예측력·추가 기여·재현성 확인. 다수 지표를 단순 합산하면 겹치는 정보에 과체중 부여 가능. 사후 파라미터 선정 금지.

### 3.3 직접 코드 대조 감사 (매우 중요)
OpenSourceAP/CrossSection Signals/pyCode/Predictors/PS.py 직접 조회. 원 논문과 동일하다고 간주하면 안 된다.
| 항목 | Piotroski 원문 | 조사한 PS.py |
|---|---|---|
| 매출총이익률 | 당기 총이익/당기 매출 - 전기 총이익/전기 매출 | 현재 tempebit(ib+txt+xint)/현재 매출 - 동일 현재 tempebit/전기 매출 |
| ROA | 기초 자산 분모 | ib/at (당기 및 12개월 lag 비교) |
| 레버리지 | 평균 총자산 대비 장기부채 | dltt/at |
| 발행 | 보통주 발행 여부 | 주식수의 전년 대비 증가 없음 |
| 입력 누락 | 의미 분리 | 기존 Stata 비교 재현을 위한 결측값 무한대 처리 및 일부 현재값 결측 검사; 과거값/분모 일부 결측은 유리한 비교로 남을 수 있어 감사 필요 |
코드는 기존 Stata 재현용 변형을 명시한다. 외부 코드를 '틀렸다'고 일괄 판정하지 않으며 원 논문에 충실한 원형과 공개 코드 variant의 차이로 기록. 공급원/라이선스 검증 후 재사용하되 위 정의는 분리.
검산 2: 가상 전기/당기 매출 100/120, 매출총이익 30/44, 당기 EBIT proxy 20. 원문 gross margin 차이는 36.6667%-30%=+6.6667%p → 1. PS.py 해당 식 20/120 - 20/100 = -3.3333%p → 0. JS 산술 검산. 혼합 데이터나 실제 기업 자료 없이 동일 사례가 두 규칙의 반대 점수를 만들 수 있음을 확인. 실제 프로그램 전체 실행/성능 검증은 아님. 공개 코드 라이선스 및 commit 고정·테스트는 후속.
이 발견은 각 전략마다 source audit(원논문 -> 실제 코드 -> 데이터 원천의 정의 -> 변환 -> 독립 산술 테스트)를 필수 gate로 넣어야 함을 의미. 임의 수치 보정이 아니라 명세 일치율·오류 사례·판정 근거로 감사.

## 4. 장기 가격/수익 예측과 실제 의사결정 연결
'적정 가치 V0'와 'H년의 예상 가격/배당/수익'은 서로 다른 값.
- L1 상대적 순위를 미래 초과수익의 순위 연관으로 평가. 예측값은 score, label의 시장 대비 H기간 총수익, 순위 IC와 분위별 성과/중간 기대치·비용 포함. 실제 현금 수익과 long-short spread를 혼동하지 않음.
- L2 예측 기업 실적과 L3 가치의 시간 일관성: 미래 시점 H 주당가치 또는 EPS_H×exit_multiple_H (양의 의미 있는 EPS일 때) 등 명시적 시나리오. 기간 배당 cashflows/주식수 변화를 고려한 총수익 계산. 단순 보유·현금 배당의 경우 (P_H - P0 + sum D)/P0; 중간 재투자 가정 및 실제 IRR은 별도. 원화/달러와 환전/세금·수수료 기준 명시. V0/P0 - 1은 valuation gap이지 H기간 수익 전망으로 쓰지 않음.
- CFA의 equity return decomposition 연구 설명: 배당·총이익 성장·주식수 변화·valuation re-pricing을 구분. EPS 증가와 buyback을 중복 보상하지 않으며, 가치 괴리의 수렴 가정이 없다면 시나리오 수익률과 '기대수익률'을 구분.
- 공식 expected return 확률은 객관적으로 추정/캘리브레이션 가능할 때만. 가상의 bear/base/bull 확률 20/60/20 같은 기본값 금지. 값 범위, 가정 및 가장 민감한 변수, 증거와 반증, 위조/부족 자료 표시. 현재/미래/조건부 가치 분리.
- 내재가치 괴리는 진입, 보유, 감산/청산의 단독 기준으로 충분하지 않다. 사전 정의 매매 규칙 연구: 할인율/수익률 임계는 피시험 변수로 둔다, 비교 기준 대비 후행 수익 분포 및 가격수렴 가설 확인. 롱온리 후보 순위 기반 포트폴리오 및 valuation overlay/quality filter의 각 incremental 효과 검증. 발행·공시나 가격 변동으로 전망/가치/위험이 바뀌면 '재분석 요청'을 발생시킨다. 기간 종료, 논리 훼손, 목표·리스크 변경 등 청산/검토 기준도 뒤의 R4에서 명세. 자동 주문 없음.

## 5. 구체 데이터 요구사항 (장기 방법론 1차, 공급원 선택 전)
| 구분 | 필요한 데이터 | 목적 | 필요 시점/조건 |
|---|---|---|---|
| D-L01 | 법인·종목·거래소·시장·업종·ISIN/ticker history, 상장/폐지/분할 | 유니버스·주당가치·과거 검증 | as-of, 날짜별 종목군, 우선주·보통주·다중상장 구분 |
| D-L02 | 회계연도/분기, 보고서 원문·고유ID·접수/공개시각·정정, 연결/별도, 기준/통화/단위 | 미래정보 금지·모형 입력 | 발표/수신/유효 시각, 최초와 수정 버전 |
| D-L03 | 매출·원가·영업이익·특별항목 전 순이익·기업별 당기/지배주주 이익·세금·이자 | F-score, GP/ROA, EBIT, DCF | 연간 및 분기(연환산/누계 혼동 금지) |
| D-L04 | 총자산(기초/기말), 유동자산·부채, 장기부채(정의), 자기자본·현금·리스·비지배·우선주, 비영업자산 | 레버리지·유동비율·ROE/BM·EV | 당시 재무시점 및 실제 공개시점; 음수/0 분모 |
| D-L05 | CFO, CAPEX, D&A, 비현금 운전자본 항목, 순차입, 투자·인수/매각, 배당·자사주 | FCFF/FCFE, 발생액, payout, ROIC | actual·조정/현금 흐름 분리, 흐름 period, 세션/시점 |
| D-L06 | 주식수·희석·유상증자/주식발행·자사주·분할·배당·기타 corporate actions, 배당 기준/지급일 | F-score 발행, 주당 수치, 총수익 | raw/adjusted 및 유효·공개 시점 구분 |
| D-L07 | 사업부/지역/제품 매출·마진·수요 및 회사 가이던스, 가격/판매량, 투자 및 자본배분, 경쟁사·산업 | 장기 forecast/가설 및 반증 | 원문 증거·기간·비교정의; 공개 범위에 따라 확장 |
| D-L08 | 종목 종가/시장가격·시가총액, 거래량/대금·정지/폐지수익, benchmark 총수익·통화·달력 | screeningㆍ가치격차ㆍ실증 | 유니버스 전체 일/월, raw/total return, 당시 가용 |
| D-L09 | 금리곡선/위험프리미엄·beta 기준, 채권/차입 금리, 세금·환율·리스크 | discount/cost/통화·scenario | as-of, 기간/시장/통화·정의; 모델 가정과 실제 값 분리 |
| D-L10 | 당시 컨센서스/개별 추정치·가이던스·revision history | forward EPS/expectation/event | 필수인지 전략별 비교, 권한·비용 불명확; vended historical snapshot 필요 |
| D-L11 | 은행 자본·규제/부실·대출, 보험/리츠 특성, 소프트웨어/R&D·무형자산 | sector adapters | 업종별 추가 요구를 후속 복원. 일반형이 무조건 작동한다고 보지 않음 |
| D-L12 | 수수료·세금/스프레드/체결 시세·성립 가능성, 가상 비용 모델 | 개인 long-only 순수익 | 시장/날짜/상품별 실제 규칙 검증 |

기존 R2 후보인 DART/SEC, KIS/KRX, FRED/ECOS를 위 요구 필드별로 실제 커버·권한·해상도·기간·이력 검증하되 공급원은 아직 선정 확정하지 않음. 컨센서스 없다고 최신 수치를 소급 사용하지 않는다. 추정치의 구체적 무료 여부 미확인. 3년 연속 기초/기말 자산(ROA/평균 레버리지) 및 실제 보통주발행 정보 등 단순 주가·최신 재무 2년만으로 불충분할 수 있음을 데이터 공급원 gate에 추가. 필요한 기간은 전략 및 통계 검증 설계에서 확정.
필드 계약: entity/instrument, period_start/end, effective/publication/available/retrieved time, statement/account id, business scope, currency/unit, original value, normalized value and adjustment rule, source document/line/filing ID, vintage, rights_policy, missing_reason. Original facts vs model forecasts vs analyst consensus vs computed metrics 분리. 회계 비교/정상화가 불확실하면 수동검토.
모델이 원본 자료를 외부로 전송할 수 있는지 별도 권한 검사. 계산/정규화 deterministic; AI는 권한이 허용된 자료에서 기업의 사업·가정·예측을 구조화하고 독립 검토(반론 포함). 출처 확인되지 않은 숫자를 생성하지 않음.

## 6. 사용 흐름 및 개발 경계 (잠정)
시장 일말 데이터 -> 재무 공급 -> PIT 원장/변수 계산 -> 개별 품질/가치 신호 -> 후보 목록과 근거 -> 사업/산업/상대적 강점 및 위험 설명 -> 숫자 예측과 cross-check -> 모델별 valuation/sensitivity/reverse -> 전망 시나리오 및 총수익/위험 -> 독립 반증 -> 사용자 의사결정 -> 이벤트에 따른 재분석 -> 결과 검증. 
선별 단계에서 현금흐름 사용권/field coverage가 부족하면 해당 변수·순위 산출 제외 또는 partial 표시. 기억 기반 hallucination 방지. 기존 계산/리서치 재사용과 신규 구현: Damodaran spreadsheets 및 OpenSourceAP 코드·signal definitions/benchmark 참고, valuation math와 quality signals 통합 계산 규칙(원 출처 variant)·PIT 표준화·사용기한/권한·근거·모델 평가/리서치 workflow는 우리 제품에서 검증/설계. 현재는 구현 전.

## 7. 연구 게이트 및 남은 문제
- 원문 확인: DCF/RI/relative 기본 구조, F-score 9개 정의·일부 원문 거래시점, 코드 구현 차이 및 한국 실증 초록 확인. 1차 연구 사양은 provisional.
- 가상 검산 2개 수행(DCF 9점 및 F-score signal 반전 한 사례). 시장 데이터 연구 재현/통계적 성능 증명이 아님.
- 아직 결정하지 않은 사항: 원래 연구의 high BM cutoff 세칙/결측, F-score 한국 논문 세부 설계, 회계 정규화(세부 기업·GAAP/IFRS 차이), 업종 특화 모델, long-only 비용 후 검증, 실제 공급 권한·필드·상폐 자료 접근, 모델별 예측 수립/검증 파라미터, 가치와 수익 신호 결합 및 시장별 일반화, ETF 전략.
- 방법론을 처음부터 모두 채택하지 않는다. 먼저 재현 가능한 명확한 산식과 시장 적합성 기준선으로 F-score/가치·수익성 및 DCF/RI/relative를 연구하고 그 결과에 따라 삭제/보완/확대. 사용자의 투자 행위를 추천하는 내용 아님.
- 다음 R3-B2: 스윙/추세/반전·모멘텀 가설의 형성기간·보유기간·종목 선별·가격/수익률/거래량·세션 조건 및 한국·미국 연구 차이를 원문·코드와 대조, 각각의 데이터 요구를 구체화. 장기 세부 미해결은 병합 전까지 등록 유지. 이후 장중/이벤트·거시/ML·AI, 공통 평가와 데이터 공급 재평가. 상위 canon 변경은 통합 설계까지 보류.

## 8. 주요 근거
- Damodaran, FCFF notes: https://pages.stern.nyu.edu/~adamodar/pdfiles/eqnotes/valpacket1spr25.pdf#page=20
- Damodaran, spreadsheets: https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm
- Damodaran, cashflow/discount: https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/approach.html
- Damodaran, financial service firms: https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c21.pdf
- CFA RI: https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/residual-income-valuation
- CFA price/EV multiples: https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples
- CFA capital market expectations (return decomposition, excerpt): https://cdn.finexetf.com/docs/CFA_Institute_Investment_Series_CFA_Institute_Portfolio_Management.pdf#page=137
- Lundholm/O'Keefe (2001): https://doi.org/10.1506/W13B-K4BT-455N-TTR2
- Lee/Myers/Swaminathan (1999): https://doi.org/10.1111/0022-1082.00164 (요약에서 당시 DJIA 1963~1996 V/P의 예측 결과 및 analyst forecasts/금리 중요성 확인, 현재 시장 타이밍 보증 아님)
- Piotroski (2000) 원문 §2.3, Fig 1 등: https://www.ivey.uwo.ca/media/3775523/value_investing_the_use_of_historical_financial_statement_information.pdf
- PS.py: https://github.com/OpenSourceAP/CrossSection/blob/master/Signals/pyCode/Predictors/PS.py
- BM.py: https://github.com/OpenSourceAP/CrossSection/blob/master/Signals/pyCode/Predictors/BM.py (tangible book equity/회계연도 종료 시가총액 등 특정 정의)
- Kwon/Lee (2025): https://kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003291454
- Fama/French (2021): https://doi.org/10.1093/rapstu/raaa021
- Richardson et al. (2005): https://doi.org/10.1016/j.jacceco.2005.04.005
- QMJ: https://www.aqr.com/insights/research/working-paper/quality-minus-junk
- Perez (2018): https://doi.org/10.3390/ijfs6010031
- Chan/Karceski/Lakonishok (2003): https://www.nber.org/papers/w8282
- Hou/van Dijk/Zhang (2012): https://doi.org/10.1016/j.jacceco.2011.12.001
- IAS 38: https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/
- Nareit FFO: https://www.reit.com/glossary/funds-operation-ffo
- Korea Discount and PBR: https://snu.elsevierpure.com/en/publications/what-really-explains-the-korea-discount-and-pbr-a-comparison-of-t/ (초록)
