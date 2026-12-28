# AI IV — 전략·판단·정보 요구 역산 원장 v0.1
2026-12-28 | 상태: 연구 후보 및 검증 계약. 실제 투자 권고/주문·개발·인증 허가 아님. [SF1](../empirical-validation/AI_INVESTMENT_OFFICE_STRATEGY_FIRST_R3SF1_v0.1_20261228.md), [DL2](AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md), [운영표준](../RESEARCH_OPERATING_STANDARD.md). 필요 정보는 아래 결정 가치에 연결하며 공급원 선정을 후속으로 둔다. P0/Q=정확·시점·권리·안전/위험 hard gate; P1=falsifiable high-value candidate, 미검증 수치 강제하지 않음.

## 1. 투자 방식별 후보 의사결정
| 연구 유형 | A 무엇/왜 | B 언제/얼마나/종료·관망 | R·평가 | 우선 검증 |
|---|---|---|---|---|
| 장기 현금창출/복리 | 미래 earnings/FCF, ROIC/incremental capital, 재무 안전, 산업 경쟁력·기대/가치(단순 B/M 아님) | 매력적 기대 수익 대비 가격 구간, 분할 진입/축소, thesis 변동·장기 지지 붕괴·기회비용; 단기 noise만으로 자동 매도 안 함 | 1~3년 수익/하방, benchmark/업종, thesis 적중·확률; 현금/분산 | SF1 OP/INV/BM group → 기업 PIT, 업종/시장 비교, A baseline. 미검증 |
| 중기 실적·업종 변화/모멘텀 | 실적/컨센서스 revision/산업 성장·매크로 노출·공시 촉매, 최초/정정 별도 | 수주~수개월 추세·상대강도/가격구조+volume, entry/invalid/stop/exit/rebalance 명시 | 뉴스/이벤트 gap, risk sizing·포트폴리오·노출, 보유/리스크/거래승률 | actual event tape & multi-factor, 비교 단일-조합-제거, 동일 date universe. 미검증 |
| 스윙 돌파·눌림·반전 | 업종/유동성·중대 위험 컨텍스트, 전략별 선택적 A; A 장기 긍정 필수 아님 | causal pivot/다단 VCP/레인지·지지저항, RVOL/가격반응/실패·retest, 목표/손절/RR/추적·재진입; 현금/관망 | 5~20+일 후보(고정 기준 아님), 실제 net-trade hit/payoff/gap/MDD, 현금·coverage | S4/S5B 좁은 자료에서 여러 exits 차이, 국내·미국 신규 독립/수급·가격 조합. 조건 미확정 |
| 짧은 트레이딩·특수국면 | 선별 필수 여부 전략별; 이벤트·거래중단 위험 참고 | 변동성/거래대금·호가·주체 흐름/선물·공매도/대차, 위치·지지/저항, 시간대; 단기불리하면 거래중단 | 실제 fill/liquidity/시장 제도, costs>edge면 no trade, leverage/inverse 별도 일일 reset/리스크 | 실제 분봉·시점·유동성/시장별 증분 및 replay 필요; 일봉만으로 체결 판단 금지 |

## 2. 정보 요구 목록 — 결정에서 역산(P1 후보와 P0 quality 분리)
| ID | 목적과 우선 | 최소 정보 계약 | 검증/운영 시점과 상태 |
|---|---|---|---|
| A-01 | 가치/가격과 기대 수익, P1 | 당시 시총/shares/원주가, book equity, forecast earnings/FCF, EV/현금·부채, 다중 scenario/업종 기준 | historical point-in-time 발표/기대치/시총; 장기 판단 전일/새 공시 갱신, valuation 재계산. SF1 BM proxy 반례로 단일 P/B 필수 불승격 |
| A-02 | cash-generation/수익성·재투자 P1 | revenue, COGS, SG&A, interest, CFO, capex, SBC, working capital, balance sheet, ROIC/incremental ROIC, normalized earnings, asset growth, 업종/사업 분할 | 공식 시점·단위·연결/별도·정정 accession/비교기간; 분기/연간 공시 및 revision, 예정 발표 즉시 재평가. OP/INV 조합 근거 제한; FCF/재투자 질 미실증 |
| A-03 | 재무안전/손실 위험 P0 gate+P1 ranking | 유동성·만기/상환·debt/cash·coverage·부채·신용/감사/희석·은행 CET1/NPL 및 스트레스; 업종별 다른 적용 | 당시 발표/신용 사건; 모형·경고 임계 미확정. 부실 단일 ratio로 결정하지 않음 |
| A-04 | 미래 실적/업종 차별·macro P1 | 산업 KPI/공급·수요/원가·경쟁·기업노출, earnings guidance·당시 컨센서스, macro 최초/수정 release_group, actual/expectation/delta/시각 | 당시 시점의 정보 묶음, 최초/정정 시장 반응 분리; 당일 발표/뉴스 필요 시 즉시; 과거 최종값 사용 금지. 실제 issuer event replay 필요 |
| B-01 | 구조·가격 위치/거래 실행 P0 입력·P1 신호 | raw 정규/시간외 OHLCV·거래대금·corporate actions·거래일·원천 time/venue, causal pivot·range/ATR·일목/RS 등 deterministic 계산 | 일봉 swing 최소 직전 종가 및 당일 open; 장중 거래 해당 시점 분봉/호가; raw/adjusted 분리. VCP/exit 과거 증거 제한, threshold 미승격 |
| B-02 | volume/supply flow·시장 구조 P1 | 거래량/거래대금/유통시총·float, 상대거래량 시각별, 외국인/기관·공매도/대차/선물 데이터, 정규화·확정/잠정·지연 | 장중/장후 실제 사용 가능 시점; 정상 거래/미시구조 vs 의도 추정 금지, 유동성/시총·한미 구별. 일봉 단독 수급 효과 제한 |
| B-03 | 상대강도/레짐/거래 중단 P1 | benchmark·sector/market breadth, volatility, trend·price/volume context; ETF/inverse/leverage는 asset-specific | 동일 market/session/currency·risk exposure, trade-off/재진입; SF1 12month market gate 결과 불안정, 단일 rule 불승격 |
| R-01 | 현금/포트폴리오·주문 검증 P0 | positions,cash,recent fills,quantity, risk capital, exposure, correlation, limit/stop/target, costs/tax/slippage/gap, market status/liquidity; 모의 vs 실거래 분리 | 실제 as-of portfolio/quote, no-data no-order, size/risk cap, pending vs filled, future execution only; user approval; 실계좌 접근 미승인 |
| Q-01 | 근거·시점·권리 P0 | instrument ID, source/ref/dataset vintage/as-of/published_at/received_at, original/correction ID, units, date/timezone, missing reason, version/hash, data rights | 모든 A/B/R; 역사에는 당시 가용 정보만, history vs latest distinction, 운영 지연/권리·실응답 검증 별도 |

상기 정보 중 **어떤 조합이 실제 개선을 만드는지가 선행 연구의 핵심**. 시점/권리/안전 필수 gate 제외하고 전체 목록이 모든 전략에 필요한 것이 아니다. 가설별 baseline+add/remove, 비가용/누락시 대체 성능·비용, 필수/보조/무효화 등록. 전략 및 업무 결정 시 필요한 provider field/endpoints, 지연·최신성, quota/비용 비교를 실행한다. R2 공급원 상세 원장은 되돌려 보되 시점 미확보 및 실제 운영 준비 여부를 숨기지 않는다.

## 3. AI/agent 후보, 역할과 출력 계약
| 역할 | 임무 | 입력/출력 | 자동화 경계 |
|---|---|---|---|
| 데이터/수치 엔진 (비LLM) | 공시·시세 정규화, as-of 필터, 계산/단위·정정 및 품질 체크 | source timestamp/field values → 검증된 snapshot/계산 근거/누락 상태 | LLM 추측 금지; 소스 권리·게이트; 계산 reproducible |
| A 연구 specialist | 산업/사업/미래 수익 및 현금창출/안전/가치·기대/반대 가설 | verified A fields + 당시 문서 → thesis, horizons, valuation range assumptions, catalysts, invalidation, source IDs, uncertainty | 정량값은 도구, AI 원문해석/가설·우선순위; B 거래 시점 강제 금지 |
| B 거래 specialist | 차트 구조·가격 위치·외국인/기관·수급/시장 조건, 시나리오 | verified OHLCV/flow + A context if relevant → action candidate, entry conditions/range, target/stop, holding, no-trade and invalidation, evidence | 현 시세 없음 = 실제 거래 후보 제한; 조건부 가설만 |
| 위험·체결 R (규칙 우선, AI 검사 보조) | portfolio/cash/risk/horizon/sizing/execution quality check | A/B 후보 + verified cash/positions/quote/status → allowed/blocked, risk budget/assumptions, proposed quantity or no order | hard gate override 불가; 0 quantity/unknown data→no order; 자동 주문 없음 |
| 의사결정 통합·감사 | 근거 강도 비교, 반대증거·중복 제거, 사용자에게 명확한 조건부 판단 | structured A/B/R → decision record: role/horizon, alternatives, evidence & timing, no-action, risks, next observation; later reviewer settle | AI의 수/토론/다수결이 확증 아님; 검증 미종료 결과 학습 금지; 판정과 실행을 별개. 고비용·상충일 때만 반증 호출 후보 |

단계적 비교(아직 구현/AI 실제 시험 없음): E0 deterministic baseline(규칙/계산/검증만) → E1 single AI + same verified evidence → E2 A/B specialist separation + R rule + integrator → E3 E2 + conditional critic for high-risk/conflict. 동일 snapshot, outcome, time horizon, universe, baseline, transaction/risk assumptions. 각 agent 증분 추가/제거, 동일 LLM/version/temperature 및 repeat·seed(가능할 때), text inputs archived, 모델 지식 속 미래정보 통제(과거 replay 단순 프롬프트 alone insufficient; 앞으로 prospective lock). 비용/응답시간/실패·사실 오류/근거 충실도·gate 위반·확률 calibration/hit, no-action coverage, decision utility/actual economic result 분리. 모델이 못 맞춘 미래 사실을 아는지를 평가하지 않음. Claude Pro 사용 기본 가정 유지, 실제 구독 limit/CLI/권한/비용·로그/스케줄 검증 별도 승인. 
## 4. 다음 우선순위/승격
우선 실제 과거 데이터(치명적 gate 미충족 제외)에 기업별 A 정의/실적·수익성·안전 및 업종별 판단을 대입, B 가격 구조·거래량/swing, 수급 미시구조를 개별 검증. 이후 같은 issuer/date의 A-only/B-only/A+B 및 R variants/equal-cash controls, AI agent architecture compare로 확장. 전략별 실제 decision value·검증 강도에 맞춰 정보 목록 및 P등급 조정. 현행 API/실시간 인증·비용/개발은 사용자 승인 및 필요정보 계약 뒤 집중. 주식 수익성/AI 효용 확정 전 운영 데이터를 완벽히 모으는 것을 선행 필수로 설정하지 않는다.

## 5. SF2 기업 단위 결정 요구 보강 (2026-12-29)
[실증](../empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_CASH_DILUTION_R3SF2_v0.1_20261229.md): 1,351 common fiscal pairs gross buyback >0 vs >SBC precision 84.83→88.92%, recall96.33→91.43% (concurrent diluted weighted-average share decrease—not trade). 1,735 cash rows 38 raw FCF positive→adjusted nonpositive, 54/346 top quintile slots changed. P1 diagnostic; no trade/predictive evidence, sector and denominator heterogeneity. A-02/03: explicit historical CFO, CAPEX maintenance/growth, SBC recognized cost, cash repurchases vs authorization, issuance and tax withheld, actual unit share counts cover vs period-weighted basic/diluted, split/M&A/anti-dilution flags; distinguish cash-vs-economic-cost treatment and double-counting. Sector-specific financing/safety/ROIC, utility investment & bank/REIT separate. Q-01 P0: per-field original accession/form/availability timestamp/period and unit, initial vs amended vs unchanged comparative fact. Median source lag769d, 0/1,122 before next FY end, thus source not PIT predictor despite values originally matching Apple's sample. No fixed screening thresholds/weights, current prices or AI agent performance. Original field provenance and same-timestamp issuer price needed before future return test; no whole operating API solution implied.
