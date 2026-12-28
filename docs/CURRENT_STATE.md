# 현재 상태 — 2026-12-28 (KST)

## 현재 마일스톤
**R3-D4c-2 — [D4c-2 체결·시변 비용·과최적화 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_EXECUTION_VALIDATION_R3D4C2_v0.1_20261228.md) — KIS PythonData EndTime=Time 및 Base/USA generic NY always-open fallback·ImmediateFillModel 조건부 경로, 일반 Equity와 구분; 실제 image/TZ/체결 trace 필요. KRX 2023-01-25 tick 및 연도별 세금, US SEC/FINRA effective fees, endpoint별 수정/원주가/FeeModel 통화 gate. 18/18 독립 합성: close vs next-open +2.514/−.852%, 2025→2026 비용 후 부호 반전, 승률 vs 기회당 순수익, purged split 및 PBO tie 0/100/0%, DSR/240회 영가설·A/B factorial. 8 repo 80/90 파일 조회(78 고유); purgedcv MIT split/metrics 조건부 후보, AI skill GPL3 방법 참조. 실제 경제효과·실응답·엔진 실행·권리 미검증. D4c-3 수용 조건(별도 승인·데이터 gate) 및 M2b 기업노출/최초·수정 event impact 공동 후속.** [진단](../research/empirical-validation/R3D4C2_EXECUTION_DIAGNOSTICS_v0.1.json)·[재현 산술](../research/empirical-validation/R3D4C2_EXECUTION_DIAGNOSTIC_METHOD_v0.1.mjs). **다음 실제 연구 M2b 및 D4c-3 준비/제한 실증(권리·승인 gate 이후)**. R1-B/R2-B2 유지.

**R3-D4c-1 — [D4c-1 실제 거래정책](../research/empirical-validation/AI_INVESTMENT_OFFICE_TRADE_POLICY_R3D4C1_v0.1_20261228.md).** B 독립 진입/관망/보유/감축/청산/재진입·state/실행계약과 비교 후보. 13/13 합성: 동시 장벽 +4.795/−5.195%, 갭 −12.188% vs SL 기준5%, close→next open, queue/부분청산/OCO, 승률 vs 순기대, 연속손실, KIS close monitor/tick band. 15 repo 71/78 files, 36 web/24 repo/18 code. KIS 공식 .kis.yaml/RuleBuilder/LEAN generator/API provider 재사용 비교 1순위; custom data/close-based SL, 3 가격구간 tick 불일치, image/latest/권리·원시 데이터 gate. [진단](../research/empirical-validation/R3D4C1_POLICY_DIAGNOSTICS_v0.1.json)·[산술](../research/empirical-validation/R3D4C1_POLICY_DIAGNOSTIC_METHOD_v0.1.mjs). 경제 성과/실행/라이선스·실응답 미확증. **D4c-2 기술 감사 완료; M2b 및 D4c-3 후속.** R1-B/R2-B2 승인 게이트 유지.

**R3-B3c/M2 — [R3-B3c/M2 기업별 매크로 노출 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_MACRO_EXPOSURE_R3B3CM2_v0.1_20261228.md).** 공식 2026Q3 6사(삼성/현대/KB/XOM/DAL/JPM). 삼성 잠정/상세 독립 사건 및 media 비교 상대수익 +.20/−2.89pp, 첫 지수 대안 −.07pp로 부호 충돌, raw 미확증; 부문매출 residual 16.2tn. 현대 가이던스 margin −.8pp, KB NIM −2bp funding, Exxon bridge residual 1/0m, Delta EIA spot vs 실현 +13pp, JPM +100bp EAR −33% 시변. BOK 2024 I/O 2026-09-21 공개, SEC whole-entity CompanyFacts 제한, 10 repo 45/58 files, 52 web 22 repo/10 code. [집계](../research/empirical-validation/R3B3CM2_EXPOSURE_DIAGNOSTICS_v0.1.json)/[산술](../research/empirical-validation/R3B3CM2_EXPOSURE_DIAGNOSTIC_METHOD_v0.1.mjs). 실제 price/consensus/API/rights/수익성 미확증. **D4c-1/2 기술 감사 완료; M2b A/B 노출·가격 실증 및 D4c-3 후속 동급.**

**R3-B3c/M1a — [M1a 최초·수정 발표 사건 계약](../research/empirical-validation/AI_INVESTMENT_OFFICE_RELEASE_REVISION_EVENTS_R3B3CM1A_v0.1_20261228.md).** 사용자 직접 확정: 최초 발표와 수정 발표의 시장 영향을 구분, 동일 관측기간 최신값 덮어쓰기 금지. A 당시 가용 상태 갱신 vs B 공개 시점별 event impact, raw revision vs expected revision surprise, 동시 공개 component/group 단위, BLS 2025-08-01 당월 +73k/과거 −258k 공식 사례 및 NY Fed 실증 방법 근거. M2/D4c/D5 필수 P0 반영. 실제 가격/기대치/전략성과 미검증.

**R3-B3c/M1 — [R3-B3c/M1 매크로·외부정보/PIT 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_MACRO_PIT_R3B3CM1_v0.1_20261228.md).** 40 web / 14 GitHub repo + 4 code queries (1 error), 14 external repo·63 files. BEA 2025Q2 GDP 3.0→3.3→3.8, 5/6 first-available fields revised; Q3 initial delayed 54 days, BOK 1.2→1.3 with date-only safe gating. Replay 10/10, Korea Dec 2026 Customs working-day adjustment and rounding residual, TE sample 0/3 eligible for historical pre-release surprise. FRED/ALFRED-v1 vs v2 mixed-generation, ECOS/KOSIS, official archive, rights/latency/forecast snapshot, A sector/KPI and B event-response distinct. [집계](../research/empirical-validation/R3B3CM1_MACRO_DIAGNOSTICS_v0.1.json)·[산술](../research/empirical-validation/R3B3CM1_MACRO_DIAGNOSTIC_METHOD_v0.1.mjs). 실제 원시 가격·API 인증/수신·컨센서스 as-of·권리/비용·성과 미검증. **다음 M2 업종/기업 노출 및 B D4c 거래 정책 공동 우선.**

**R3-D4b-3 — [선물·현선물·옵션·파생 위험 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_DERIVATIVES_R3D4B3_v0.1_20261227.md).** 31 web/11 GitHub 질의, 9 repo 66 성공/67 파일. CFTC 2026-12-16 주2회 변경, Cboe 2026-12-14 OI 기준일 변경; 실제 공개 TFF 23 중 21 exact·2 통합 rounding 후보, Cboe volume/OI ratio 구분·부분합계 residual/date 격리, VIX historical sample 13.68582054→13.69 exact-rounded, meixler K0 tie, raw-roll/stale basis/OI 및 GEX sign 비식별·IV sanity; Alpaca snapshot vs contract metadata, Databento mapping/timestamp 및 KIS 주야 WS 213/213 key set, 국내 chain/해외 미결제 API 후보. [진단](../research/empirical-validation/R3D4B3_DERIVATIVES_DIAGNOSTICS_v0.1.json)·[독립 산술](../research/empirical-validation/R3D4B3_DERIVATIVES_DIAGNOSTIC_METHOD_v0.1.mjs). 인증/API 권리/실시간/경제 성과 미검증. **다음 B3c/M A 및 B 외부환경 연결 동급 우선**, D4c 매매정책, D4b-1Y 잔여 및 D5/R2-B2 유지.

**R3-D4b-2B — [시장 폭·상대강도·가격분포 및 확률적 목표 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md).** 사용자 추가 지시: 항상 옳은 전략이 아니라 손실 최소화/이익 극대화/높은 승률. 승률과 G/L·비용 차감 순기대·하방/낙폭·OOS/불확실성 동시 평가, 위험 제약 수치 미정. 16 web/15 GitHub 질의, 10 repo·52 성공/56 파일 접근, KIS/Kiwoom 시장 폭·하나 intraday API 및 PIT 원천; Dean public aggregate 500/500 closure, 60 volume ratios, count-volume sign 11/60 반대, 후보 격리. N100 2026 set replay 12 events 17/17, PIT 권리 미확증. FinanceToolkit global gap bfill prefix 반례, LEAN VWAP/POC proxies, 동일 OHLCV+VWAP이나 POC 상이 fixture, dopawire live vs survivor/classification backfill, PBO 타이 반례 및 synthetic fallback 주의. [진단](../research/empirical-validation/R3D4B2B_BREADTH_DIAGNOSTICS_v0.1.json)·[독립 검산](../research/empirical-validation/R3D4B2B_BREADTH_DIAGNOSTIC_METHOD_v0.1.mjs). 경제 성과·인증 실응답 0. **다음 D4b-3 파생/현선물·OI/옵션 및 B3c/M 동급 A/B 외부환경 연결**, D4c 확률적 매매 정책, D5 및 R2-B2 유지.

**R3-D4b-2A — 실제 수급·체결·호가 데이터 감사 — [v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_FLOW_DATA_R3D4B2A_v0.1_20261227.md).** 12 repo 74개 distinct 파일, 외부 20/GitHub 8 질의; KRX fixture 78/78 identity, 18/18 leaf 및 기관7 closure, 3/3 subtotal 중복 오류. 격리 3사 2,193일 foreign_net leaf와 기타외국인 필요, close×volume 2,193/2,193, OBV vs foreign/institution 반대 656/743 of 2,122. KIS H0NXCNT0 공식 sample 62열 호가형 vs Go 시험 46열, actual payload 미검증; Kiwoom 공식 분류/시간/venue, Alpaca SIP/IEX 및 Databento 조건부, SEC/FINRA disclosure ≠ 실제 intraday 투자자별 수급. 가상 OFI·RVOL·breadth 반례. [진단](../research/empirical-validation/R3D4B2A_FLOW_DIAGNOSTICS_v0.1.json) 및 [독립 계산](../research/empirical-validation/R3D4B2A_FLOW_DIAGNOSTIC_METHOD_v0.1.mjs); 실제 API 인증·권리·경제 성과 미검증. **다음 D4b-2B 시장 폭·RS·거래량/대금·VWAP/VP와 PIT universe/API**, B3c/M 동급, D4b-1Y 패턴/MTF 후속, D4b-3/4c/D5 및 R2-B2 유지.

**R3-D4b-1Y — [국면·추세·모멘텀·변동성 비교 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_REGIME_INDICATORS_R3D4B1Y_v0.1_20261227.md).** 29 출력/12 합성 경로, 6사 4,449 후보, 483,720 prefix 일치, scale 255,780 중 Aroon synthetic tie 34 예외; ADX≥25 1,820 중 ER<.2 532, squeeze A/B 405 불일치, RSI≥70 중 439/509 강한 상승 상태 동시. GitHub 6 repo 34파일; flat 0/1/100/NA·CHOP gap >100·Keltner/SuperTrend 정의·BOCPD constant hazard 반례. [집계](../research/empirical-validation/R3D4B1Y_REGIME_DIAGNOSTICS_v0.1.json) 및 독립 산술 코드, 경제 실증 0. **다음 D4b-2 수급/거래량·시장폭·RS/호가/체결 독립 자료**, B3c/M 동급, D4b-1Y 후속 패턴/고급/MTF, D4b-3/4c/D5 및 R2-B2 gate 유지.

**R3-D4b-1X — [범용 기술적 분석 지표 지도 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_INDICATOR_UNIVERSE_R3D4B1X_v0.1_20261227.md).** 사용자: 일목/RSI에 한정 금지. 17개 계열·367 이름/방법 표기 및 [1,271 소스 목록 레코드](../research/empirical-validation/R3D4B1X_INDICATOR_CATALOG_v0.1.json) (중복/유틸/파일 포함), 13 repo 66파일 D1/D2, 6사 4,449 후보 43 가격 피처·903 쌍 기술 상관, 모든 6사 abs(r)≥.90 36, ≥.99 10, 6 affine pairs. VP/VWAP 동일 OHLCV 불식별·KIS 실시간 호가/가집계 및 Cboe OI 기준 변경 발견. [집계](../research/empirical-validation/R3D4B1X_INDICATOR_REDUNDANCY_v0.1.json). 원주가/권리/실제 API/경제 실적 미확증. **다음 D4b-1Y(B 다양한 기술지표 계열별 정의·대표/고급 비교), D4b-2(B 수급·시장폭·RS·거래흐름)** 독립 데이터 정보 우선, B3c/M 동급 A/B 외부연결, D4b-3/4c/D5·R2-B2 게이트 유지.

**R3-D4b-1 — [기술 분석·시점 감사 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_TECHNICAL_TIMING_R3D4B1_v0.1_20261227.md).** B 독립 축 첫 기술 감사: 6종목 4,449 후보, 구름 현재/향후 혼용 1,249, displacement 82, Chikou 미래 4,293, RSI 30/60 row 재초기화 상태 190/22, prior20 돌파 424/179 vs inclusive 0, prefix 147/147 안정(현재구름/RSI). 8 repo 25파일 D2, Claude Skill·TA-Lib main·pandas-ta-classic·Freqtrade·trendln 및 하나 분봉/Alpaca updatedBars/RSI API 문서; [집계](../research/empirical-validation/R3D4B1_TECHNICAL_DIAGNOSTICS_v0.1.json)와 독립 계산 함수. 원시가격/권리·실제 API·거래성과 미검증. 후속 D4b-1X 범용 지도 추가 완료; D4b-1Y 및 D4b-2 수급·거래량/심리, B3c/M 동급 외부 연결; D4b-1 intraday/ATR·경제 실증 및 R2-B2 별도 승인 backlog 유지.

**R3-DL2 — [투자 대상 선정과 거래 판단 이원화 v0.1](../research/investment-strategies/AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md).** 사용자 확정: A(기업·업종·거시 유인)와 B(현재가 적정성, 일목/RSI/지지저항·수급/외국인/기관·선물·심리 proxy, 거래·보유기간/청산)를 명시적으로 분리하고 B를 독립 핵심으로 승격. 전략에 따라 B>A 가능; 보편 가중치 미확정. A-only/B-only/A+B 및 선택 효과 vs 거래 효과 검증 계약, 공통 R 게이트. 기존 B3b/L/DP1a/D4a 기록·미완료 보존. **D4b-1 차트/시점 기술 감사 완료(실증 미완)**, B3c/M은 동급 별도 A·B 연결축으로 병행; D4b-2/3 수급·파생, D4c 거래정책. 이번 원칙 개정은 실제 성과·API/전략 검증이 아님.

**R3-B3b/L — [가치평가·재무 위험 감사 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_VALUATION_QUALITY_R3B3B_v0.1_20261227.md).**  B3b/L — 6사 고정 원문(비금융 4·금융 2), CFO/FCF 정의·분기/연결·CET1/위험 검산, 8/8 산술 검사, 4 repo 29파일 고정 SHA·RI 이중 성장 반례, Sharadar/Intrinio 후보; 실제 가격·권리·경제적 실증 미확증. [집계](../research/empirical-validation/R3B3B_VALUATION_DIAGNOSTICS_v0.1.json). 후속 B3c/M 외부 환경·시장/업종 KPI 연결 및 증분 검증 계약은 DL2의 동급 독립 축; L03 별도 모델과 P0 field vintage 유지, R2-B2/R1-B 별도 승인.

**R3-D3B2B3a/C4C — [실적·기대치·가치평가 감사 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_EARNINGS_EXPECTATION_AUDIT_R3B3A_v0.1_20261227.md).** NVIDIA 12 공식 전망/11 matched, 매출 11/11 상단 초과·non-GAAP GM 5/5/1(상/내/하); H20 EPS 정의 반전 -7.95/+9.09%, 6사 발표 전 후보 6/6·E01 적격 0/6, NVDA TTM 혼합 3/9(최대 사례 7.17배), TickerDB 2026 analyst 시작 제한/Eulerpool paid·OHLC.io 시점 구분, GitHub 3 repo 8파일 D1/D2. 경제적 실증/인증·권리·raw 가격 미완료. 다음 B3b/L 산업별 가치·재무 위험 분석, R2-B2/R1-B 별도 승인. [집계](../research/empirical-validation/R3B3A_EARNINGS_DIAGNOSTICS_v0.1.json).

**R3-DP1a/D4a — [원주가·시간·신호 배합 민감도 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_SIGNAL_DATA_SENSITIVITY_R3DP1A_D4A_v0.1_20261227.md).** 2023/24/26 KRX 원문 및 2022/25 근거, NVDA OCC/당시 보도/공급사 raw 2bar 예시(6/7 close 0.02달러 차이; 독립 raw open 0), 분할 누락 1/5/20 창 모두 부호 반전. 후보 4,449 symbol-day/pair-day 1일 lag 선두 집합 67.58/68.62%, 20일 14.91/14.10%, 20일+lowvol 61.29/70.48%(동률 포함); 대체 산식 6/6. TickerDB raw/PIT EOD·Claude MCP/SDK 후보, Massive 권리/삭제 제약 및 4 repo 19파일 D2. 실제 인증·권리/원주가/benchmark·성과 미승격. 다음 고가치 E/L B3a/C4C 및 승인 후 R2-B2/R1-B; D4a 경제 실증 보류.

**R3-DP1 — [핵심 가격/거래일/비교군 데이터 감사 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_BASELINE_DATA_AUDIT_R3DP1_v0.1_20261227.md).** 2022~25 6사 날짜 5,940/5,940 및 KOSPI 977/977; 기존 후보 4,449 중 O→C와 Cprev→C 반대 770(17.31%)+0/비0 139. XKRX 4.13.2 수능일 시간 오류 확인(2025 공식 2곳), 미국 동일 날짜 종가 한국 이후 706/731, 4월 KOSPI/SP500 표시 22/22·21/21, NVDA O/C 대비 21/21 방향/절대 O/C 0/21. 3 신규 repo 16파일 D1/D2 및 데이터 D3. 원시 정규 O/C 신규 확증 0, 권리/API 인증/실증 미완료; KR-05 격리 유지. 다음 DP1a/R2-B2·D4a 조건형 진단: 최소 실제 원주가/권리/달력/벤치마크 게이트 우선.

직전 **R3-DL1 — [투자 판단·정보 결합·검증 계약 v0.1](../research/investment-strategies/AI_INVESTMENT_OFFICE_DECISION_CONTRACT_R3DL1_v0.1_20261227.md).** L/S/E/T/P 구체적 연구용 기간·타깃·후보 신호/행동/비중·시점/비용/비교군·P0 필드·사전등록 명세, 3 repo 10 원문 D1/D2·가상 검산 25/25. 투자정책/최종 가중치·수익성/실제 운용 미확정. 다음 DP1 최소 가격·시장/업종·달력·기업행위/권리 데이터 계약.

직전 **R3-DL0 — 투자 의사결정 논리와 정보 결합 범위 초안.** F/V/E/M/T/R 정보군, L/S/E/T/P 업무별 목표, C0~C4 결합 후보와 위험/행동/비중 분리, 외부 3 repo 23파일 D1/D2 조사 및 가상 판정 8/8. DL1 상세 계약의 상위 근거이며 DP1에서 그 요구에 맞추어 데이터/실증 범위를 역산한다. 투자 전략/가중치/실증 확정 아님.

직전 R3-DP0 — 결정 가치 중심 우선순위 재정립. 사용자 요구에 따라 중요도와 정확도/최신성/검증 자원을 비례시키고 높은 공통 품질 하한을 유지한다. 6개 실적 사례 및 C4B 50개 비교 차이 재집계, Qlib/OpenSourceAP/DebraBeat 3 repo 23파일 감사, 운영 표준 v0.2 도입. 투자 가중치·시장별 우위·실제 모형 성능 및 API 인증은 미검증. 이전 C4B까지 72/72 발표일·4,449/4,449 가격 날짜 후보, KR-05 격리 및 전체 PIT/원시가격·권리·실증 미완료 유지. 제품 개발·자동매매·API 비용 계약 미착수.

## 실제 산출물과 검증 수준
- PRODUCT_CANON v0.2: 제품 목표와 잠정 아키텍처, F01~F12/G01~G10 후보. 가상 이벤트 15개 조건문 검사(15/15); 실제 SDK/API 연동 미검증.
- R2 v0.1: 공급원 예비 타당성 조사. 공급원 선정 및 실제 데이터 접근·약관·품질 검증 전.
- R3-A v0.1: 전략 문헌, 재사용 가능 코드 정의 및 후보 체계. 실제 거래 성과 검증 전.
- R3-B1 v0.1: 중장기 가치·팩터 등 방법론 및 가상 계산 검산. 실증 전.
- R3-D1 v0.1: 주가 결정·예측 요소 지도, 기술/수급 포함. 실제 검증 전.
- R3-D2 v0.1: 공통 기업·산업 데이터 정의와 기대치/가치평가 분리, 예시 계산/문헌. 실제 종목 패널 미검증.
- R3-D3A v0.1: 교차시장 지표/업종별 후보와 기존 실증, 미국 FRED 독립 42개 일별 변화 소표본. 한국 원시시계열 회귀 미실시. 공개본에서는 재배포권 미확인 관측값 44행을 제외.
- R3-D3B1 v0.1: 업종 내부 실적·성장·마진·기대·미래 전망의 분리, 실제 기업 사례/공개 산식 점검. 패널 실증/가격 재계산 미완료.

- R3-D3B2A v0.1: D3B1 6개 고정 사례의 첫 정규장 반응(일부 검색 색인/보도 비율), 이후 5거래일 4/6, 시장/관련 업종 대조 일부. 미국 2025년 4월 FRED 21개 변화·시장 통제 부분상관 및 KOSPI와 미국 이전 거래일 20개 시차 연결. JS/PowerShell 산식 검산 일치. 공식 국내 주식/지수 API 명세 확인, API 실제 조회/전체 기업 패널·표본외 성과 미검증.

- R3-D3B2B1 v0.1: [실제 접근 및 공개 구현 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_DATA_ACCESS_R3D3B2B1_v0.1_20261227.md). KRX 2026-12-24 20:00 신규 키 중단 및 2027 Q1 예정 종료, 이관 FSC 가격 V3의 D+1 13시 이후 제공 한계; DartLab 실제 데이터 미리보기 및 strict/fail-open PIT 로직 검토, SK하이닉스 2023Q2~Q4 표준화 영업손익 부호와 공식 당시 IR 불일치, NVDA 표준화 접수번호 결측 및 삼성 가격 지연 사례. 인증 API 및 전체 자료 다운로드 미검증. [공급원 등록부](../research/data-sources/SOURCE_REGISTRY.md) 신규 유지.

- R3-D3B2B2A v0.1: [패널 원천 확보 및 오류 재현](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2A_v0.1_20261227.md). DartLab frontend/worker 휴리스틱의 음수 연간 영업손익 누계 오판 메커니즘, 2023Q2~Q4 3/3 백만원 단위 재현; 국내 3종목 731일씩, NVDA/JPM 752일씩, DHI 122일; KB/현대건설 기존 5일 결측 보완, JPM 배당수익률 비교. SK 12분기 당시 IR/일자, KB 재작성 확인. 직접 DART 원문, 전체 금융 PIT, 원천권리 및 실시간 인증 응답 미완료.

- R3-D3B2B2B v0.1: [6종목 가격 패널 후보 및 PlainBacktest 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2B_v0.1_20261227.md). PlainBacktest 미국 3종목 XNYS 752일×3 및 2022 251일×3, 날짜/형식 검산 및 SHA256 4/4 일치, DHI 배당락 차이와 NVDA 분할 검산. 조정 거래량(소수점 727/2256)으로 원시 체결·유동성 금지. 12 DHI 공식 당시 발표·다음 세션, SEC 8-K index 실제 접근. 자연어 전략→실험/실행→독립 원장/데이터 게이트 모듈 및 테스트 D2 검사. 데이터 CC BY 선언 및 PyBroker Commons Clause, EOD/실시간 Twelve Data·Tiingo 명세 한계 확인. 실제 엔진·API/권리·전체 PIT 실증 미완료.

- R3-D3B2B2C v0.1: [발표일 패널과 SEC PIT 구현 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C_v0.1_20261227.md). NVDA 12개 원문 및 분할 전후 EPS, FY 항등식 3/4 및 1백만 달러 차이; JPM 12 SEC 접수·EX-99.1 장전, KB/현대 24 공시 사본(일부 공식 IR/DART 헤더), 2 IR 게시일 27/14일 지연 확인, 순익 귀속 범위 차이. edgar-pit 10개 소스/테스트 라이선스 D2 감사, SEC/API/RSS/OpenDART 최신성 명세. SEC JSON 실제 필드/SGML 실패, 국내 원문·전체 PIT/기업행위·실시간 미완료.

- R3-D3B2B2C2 v0.1: [국내 PIT/기업행위/MCP 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C2_v0.1_20261227.md). 24/24 공시 사본 표/ID, 공식 KIND 9/24 헤더, DART 이번 1/24 헤더 및 본문 직접 미취득; 16/24 민간 표시 시각 및 당시 보도와 약 15분 모순, 동일 단위 53/105 비교값 비동일, KB SEC 10/10. 2 KIND 공개 구현 코드 D2/권리 미확인, KB 배당 기준일 정관 변경 및 소각 계획 구분, FSC 권리 API D+1 및 한국주식데이터 무인증 MCP/JSON 실데이터(공시 12/24, 가격 12/23)와 기존 이벤트 연구. 전일종가·당일/실시간 신호 승격 금지.

- R3-D3B2B2C3 v0.1: [KB 원천·최신성·기존 증권 API/MCP 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C3_v0.1_20261227.md). KB 12/12 6-K 공식 원문–국내 사본 60/60, 연간 누계와 as-released 15/15 불일치; SEC index 2/12, 국내보다 늦은 시각 확인. 6종목 12/24 최신 날짜 웹 표시, 국내 3종목 12/22~24 기존 가격 종가 0/9 일치, SK 12/24 수익률 부호 반전, 비교 웹 2곳 당일 종가 3/3 일치(원천/정의 미확증). KR-05 격리. KIS 공식 시세/권리/뉴스 11 함수·MCP 동적 main 실행/주문 도구/기본 max_depth=1 위험, python-kis 접속복원·시장 구분, Kiwoom 원주/수정 및 Alpaca SIP/기업행위 명세. 인증 실응답 0; 원시가격·권리·전체 실증 미완료.

- R2-B0 v0.1 (병행): [API 공급원 심층 감사](../research/data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B0_v0.1_20261227.md). KIS 주 공급원 1차 시험, 키움 독립 대조/대체, Kakao batch 스크리닝, Alpaca SIP 보완 후보. KIS 공식 HTS/MTS $5 통합 시세와 무료 부분 피드 구분, 키움 $8/월 안내 및 공식 SDK 16 파일, Kakao 100종목 batch·수정주가/시장 혼합 반례, KIS 추가 3 및 AI extensions 3 소스 확인. 공식 명세/소스 D1/D2; 인증 실응답 0. API 권리·유량·latency 실증/최종 계약 미확증. C4 및 실증 게이트 유지.

- R2-B1 v0.1 (병행): [실시간 API·기존 구현·권리 심층 감사](../research/data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md). Toss 공식 OpenAPI 1.2.32 (200 batch/원주가 옵션/시장·섹터·수급) 직접 확인, KIS 미국 feed/권리 설명 충돌·auth refresh 및 MCP 동적 실행 위험, 미병합 PR 4건; GitHub 19 질의/고정 10개 저장소 73 파일 D2 감사(테스트 미실행), krsec/fork/kis-agent/paperflow/읽기 전용 MCP·Toss skill 등 부분 재사용 후보. FnSpace 공식 고객지원 가격 및 DB/제3자 제공 제한 직접 확인, PIT 추정값/권리 미완료. KIS와 Toss 동급 우선 read-only 시험, Kiwoom/Alpaca 대조·Kakao 보조; 인증 실응답 0/채택 미확정.

- R1-A v0.1 (병행): [Claude Pro 운용 심층 연구](../research/ai-operation/AI_INVESTMENT_OFFICE_CLAUDE_PRO_OPERATION_R1A_v0.1_20261227.md). 공식 구독 SDK/`claude -p` 한도, bare 모드 및 API key 우선 청구 위험, usage credits off · auth status · 격리 env/권한 및 quota typed event 파서 확인. GitHub 11 repo 검색/10 repo 고정 원문 67파일·8 issue 원문, LangAlpha/InvestSkill/TradingAgents/PRISM 등 부분 재사용 후보. 금융 데이터 수집·계산과 Claude 분석 분리, 유료 AI API 제외 기본 가정. 실제 Pro/증권 API 인증·실행 0. R1-B 가상 read-only/구독 실측은 별도 승인, R2-B2/C4 게이트 유지.

- R1-A2 v0.1 (병행): [데이터 파이프라인 재사용·Claude Pro 연결 심층 감사](../research/ai-operation/AI_INVESTMENT_OFFICE_DATA_PIPELINE_REUSE_R1A2_v0.1_20261227.md). PRISM/LangAlpha 고정 2 repo 60파일·7 issue, 공급원/시세 정의/뉴스·수급·DART·PIT 경로 및 결측·정정·주문 격리 반례. FMP 공식 Claude MCP·요금·AI 사용정책 직접 확인: 개인 분석 조건부 후보, 무허가 AI 평가/개발·독립 DB/외부 제공 금지. 시세 조정 4개 가상 산술 검증(패키지 실행 아님), 실제 인증/실응답 0. C4/R2-B2에 재사용 후보·권리 제한 반영; R1-B 평가에는 가상 또는 별도 승인 데이터만.

- R3-D3B2B2C4 v0.1: [국내 시세 정의 변화·거래대금 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4_v0.1_20261227.md). 2026-09-14 KRX 자체 애프터마켓 신설 공식/서비스 근거, 직전일 2/2 정규장 종가 일치→신설일 0/2, 12/11~24 AlphaSquare OHLCV 150/150 vs StockAnalysis 종가 2/30(방향 7/27 불일치), 2025 사건창 인접 7/7 일치. stock_db 2023~25 거래대금 2,193/2,193 및 전체 양의 volume 7,792/7,792 close×vol proxy(코드 원문). KXT 및 KRX CLI/skill 등 신규 4 tree·2 repo 실제 17파일, pykrx/stock_db 추가 9소스 및 3 blob 감사. **KR-05 격리 유지; 거래대금/VWAP·수급 결측 차단, 15:30 정규 종가와 20시 이후 최종 체결가/venue 분리.** 공급원 실제 인증·시각·권리 미확증. C4B 현대건설 원문·최초공개·시세/권리 검증, R2-B2 뉴스·컨센서스 병행.

- R3-D3B2B2C4B v0.1: [현대건설 공식 원공시·PIT 빈티지·기존 수집기 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4B_v0.1_20261227.md). 현대건설 12/12 DART 원문 및 dcmNo, 당해 60/전기 60 수치 직접 확인. 동일 단위 24/50 차이(7/10 분기쌍), 2023/24 연간 합 8/8 반올림범위 초과 및 2025 4/4 내, IR 목록 11/12(2건 지연), 공식 시:분 최초공개 0/12. OpenDART API/약관, 3 tree/4 repo 19파일 D1/D2 감사; MIT opendart-client 우선 local transport 후보, OpenDartReader viewer fixture, 기존 VolumeQuant latest-only/단위 반례, OpenProxy D1 문서. 과거 최초시각/정정 ancestry·KPI·권리·실제 인증 0/원시 가격 격리 유지.

- R3-DP0 v0.1: [중요도·정확도·연구 우선순위](../research/price-drivers/AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md). 기존 6사 첫 시장 상대방향 4/6 YoY·상이한 기대차 1/4(비대표, vintage 미확증), 2/2 시장→업종 기준 5일 부호 반전, C4B 비동일 24/50 중 9≤1백만원·10>10억원(2분기 집중), 원단위/범위 차이. 3 repo·23파일 D1/D2, Qlib 평가/OSAP 신호·시점 반례 및 DebraBeat 부분 재현/비용/OOS 한계. 단계별 중요도는 가설이며 새 가격/모델 실증 또는 API 호출 없음.

원문 위치와 증거 한계는 [연구 색인](../research/INDEX.md). 이관 이전 회차 문서는 해당 작성 당시 상태를 보존한다. 최신 진행 상태는 이 문서가 우선한다.

## 연구 운영 방식 (2026-12-27)
사용자 제공 [UDRP-alpha.4 원문](../research/methodology/UDRP-alpha.4.md)과 [AI IV 연구 운영 표준 v0.2](../research/RESEARCH_OPERATING_STANDARD.md)을 각 개별 연구 꼭지의 공통 방법으로 채택하였다. 기존 투자자/AI 프로젝트·공개 소스·부분 구현·데이터/API를 적극 발굴해 검증하며, 최신 정보의 실제 제공 시각·지연·사용권을 검토한다. 방법론 적용 효과와 실제 API 응답은 새로 검증해야 하며 이 변경 자체는 데이터 수집·투자 실증·제품 개발 완료가 아니다.

## 다음 작업 — D4b/B 거래 판단과 B3c/M/A 투자 대상 선정 동등 핵심

0. **R3-DL1** 완료(연구용 사전 계약 v0.1): [계약](../research/investment-strategies/AI_INVESTMENT_OFFICE_DECISION_CONTRACT_R3DL1_v0.1_20261227.md)과 [25건 가상 검산](../research/investment-strategies/DL1_SYNTHETIC_CONTRACT_CHECKS_v0.1.json). 가격·실적·위험·기간별 검증 방법을 등록했으며 투자전략/실증은 보류. DP1에서 실제 데이터 범위/권리/분할 세부사항과 미관측 검증 계약을 구체화.

1. **D4b-1 (B 기술 감사 완료·잔여 경제 실증)**: 일목균형표, RSI, 추세/반전·지지저항·가격/거래량·변동성의 실제 공개 구현 및 API·정의·warm-up·시각/누수 감사. 실제 매매 가격 위치·진입/보유 기간/청산 및 단기 고저점 판단을 기준선 대비 연구. **D4b-2A/B 수급·체결·호가 및 시장 폭/RS·거래대금/VWAP/VP PIT/API 기술 감사 1차 완료**, D4b-3 선물/OI/옵션·현선물/시간·만기·연속계약 기술 감사 1차 완료(실응답/권리/성과 미검증); B3c/M1 1차 시점·API 기술 감사 완료, 다음 M2 및 D4c B 매매 정책 동급 우선 및 D5 A+B 증분. 기술 검증과 경제 검증을 구분. B-only 전략에도 해당 P0/R 적용; 모든 A 연구 완료를 선행조건으로 삼지 않음.
2. **R3-B3c/M (동급 독립 축 A 및 B 연결) 및 B3b/L·C4C 잔여**: B3a 당시 전망 및 6사 사건 정의 감사, B3b 6사 실적/현금·자본 위험 및 구조 기술 감사 완료, E01 적격 0/6. M1 매크로 시점·API 및 발표/수정치 기술 감사 완료. **M2 6사 노출 1차 감사 완료, M2b** D3A 외부 환경 → 기업 실적/재투자·risks·시장 기대의 노출/업종 KPI 및 B event-time 가격 대조, 동일 시간대·업종/시장 benchmark 및 중복/interaction 사전 계약 우선. B D4c 동급 진행.  B3b 다년 cash flow, 정상화/필드 최초시간·정정, L03 별도 구체 계약은 잔여. 실제 E01/E03·L 경제적 실증은 해당 원시시세/권리/비용/기대치 게이트 충족 후이며, 72 전체 PIT/국내 최초공개 및 정정·신선도 잔여 유지.
3. **DP1a/R2-B2** 공식 달력 일부 및 D4a 기술 진단 완료, 실제 raw/권리/비용/실응답/benchmark·XNAS 실제 시각 미확증. [DP1a/D4a](../research/empirical-validation/AI_INVESTMENT_OFFICE_SIGNAL_DATA_SENSITIVITY_R3DP1A_D4A_v0.1_20261227.md)와 DP1의 고정 소표본·read-only 우선 KIS/Toss, Kiwoom/Alpaca 대조, 새 TickerDB EOD/PIT 및 Massive raw 보완 후보, FSC D+1. 신규 인증·권리·비용 별도 승인. source freshness/clock/AI permission 필수.
4. **R3-D4a 후속**: raw/권리/비용·동일 실행 benchmark gate 통과한 범위의 실제 시장/업종·가격 기준선 이후 시간순 holdout, momentum/volatility 동기간 비교·저변동성 risk gate vs score ablation 및 유동성/차트/수급. 후보 순위/lag 진단을 예측성으로 승격 금지. R3-D5 통합 및 전체 PIT/수용 기준 계속 유지.
5. R2-B2는 최우선 데이터의 권리·시세 정의·신선도·비용 실측, R1-B는 별도 승인 후 Claude Pro 실측. 차후 범위 확대/수용 기준 정립.

### 종전 C4C·R2-B2·R1-B 상세 미해결 backlog (삭제하지 않음; 위 순서 우선)

아래는 남아 있는 상세 검증 의무이며 전량 일괄 해결을 모든 연구의 선행조건으로 보지 않는다. 각 실증에 필요한 해당 하드 게이트와 전체 완성 게이트는 유지한다.


72/72 발표일 후보 및 4,449/4,449 가격 날짜 후보를 바탕으로 다음 순서: ① C4에서 발견한 KRX 2026-09-14 제도 변경 전후·15:30 종가 vs 최종가/거래량 범위 및 2023~25 사건창 원시값 추가 재대조(7/7 일부 일치, 격리 유지); 거래대금 close×volume proxy 전부 차단, 기간별 규정/거래소/세션·가격종류·출처/실제 시각 정의 및 KIS/Toss/Kiwoom/FSC/Alpaca 공식 읽기 전용 응답 시험은 별도 승인 이후, ② KB 12 국내 원문·현대건설 12 공식 단위 전수/분기별 KPI 및 국내 24 최초 공개·정정 chain, 나머지 48개 원문 KPI 및 72 전체 PIT/SEC API/SGML, ③ 권리 실제 ex-session/2022 재무 warm-up 및 2026 관찰 구간, ④ 외부 시장/업종·거시 시계열, ⑤ 실제 장중/장전/공시·뉴스 최신성 및 정의 검증. 최신 거래일 표시로 실제 시세/거래량 정확성·권리 확정 금지. 일자만 일치해도 distinct underlying venue/session 필요. MCP 동적 코드실행/주문 도구 제거 및 pagination 검사 전 연동 금지. FSC D+1/무인증 공개 MCP 가격의 최신성 제약 유지. 사용권·비용·키 별도 확인. 전체 PIT/가격/권리 게이트 전에 실증 승격 금지.

R1-A2 후속: PRISM DART correction/body/pagination gate와 LangAlpha lineage/시계열/partial batch 계약을 참고하되 전체 설치·주문/토큰 기능 제외. C4 시세 정의 변화·거래대금 반례를 반영하고 C4B 현대건설 공식 원문 12/12 확인; C4C KB 국내 원문/정정·시간/KPI를 우선. OpenDART MIT opendart-client 1차 시험, OpenDartReader viewer/ZIP fixture 비교. 원장 별도, Claude Pro에 키 제공 금지. FMP는 R2-B2 개인용 직접 조회/Claude 연결 조건부 비교 후보만; 독립 학습·평가·검증 DB에는 무허가 사용하지 않는다.

R1-B: Claude Pro는 기본 설계 가정, 최종 운영 채택은 G07 검증 후. 별도 승인 후 공식 CLI/SDK에서 실제 로그인/Pro 및 usage credits off 확인, 격리 환경·가상 snapshot read-only 소표본, model/도구/schema/5h·weekly·비용·실패 검증 및 독립 비교. 승인 전 사용자 계정·키·과금/설치 접근 금지. 실제 quota unknown/rejected 또는 데이터 stale/rights_blocked이면 AI 분석 보류, 독립 수집/계산은 계속 가능하도록 설계.

R2-B2: Toss/KIS 우선 read-only 후보, Kiwoom/Alpaca 대조, Kakao 스크리닝 보조. 계정별 TR/feed/세션/권리(비표시·개인 보관·외부 AI·재배포), 현행 quota/요금 및 공식 TLS 확인; 인증 시험은 별도 승인 이후 6종목 12/22~24 및 열린 장에서 원주가/세션/거래량·최신성, 100/200/500 요청 계획, 실제 뉴스·공시 이벤트 검증. C4B OpenDART date-only 및 RSS 50건 제한 후보: 장중 최초공개·관측시간·정정/중복·전체 페이지/누락/오류 판별, key 로컬 전용·개인 약관/AI 데이터 권한 확인. Toss 약관 전문 확인, FnSpace DB·제3자 제한 때문에 별도 허락 없으면 PIT 원자료 보관/AI 전송 금지; 컨센서스 pre-release vintage와 국내외 대체 자료 경로 추가 연구. R2-B 최종 선정 보류.

전일 종가·당일 시가/시세·당일 발표/뉴스의 가용성과 실제 최신성/시장 세션은 계속 별도 검증한다. FSC D+1 자료는 이 요구를 충족하지 않는다. KIS/Alpaca 등 공급원은 명세/권한/실응답 검증 전 채택 확정 금지. 유사 AI 투자 프로젝트 탐색, 원천/구현 검사, 실제 레코드 검증, 판단 변화와 실패를 회차별 누적한다. DartLab은 별도 벤치마킹 대상이며 표준화 수치 그대로 이용 금지.

확보·검증 후 시장/업종 가격·금리/환율/원자재/선물·옵션과 내부 실적/KPI를 동일 기간/종목 기준으로 연결, 시간순 기준선 대비 순차 및 제거 실험(시간/업종/타깃별 증분 검증). 결과 확인 전에 대상/분할/기준선 고정, 미래 기간 결측을 제외. 이후 R3-D4 기술/차트/수급 및 R3-D5 통합. D3A 외부 변수 연구 의무는 계속 유지.

## 미결정
- 전체 전략 및 업종별 피처의 가중치와 예측 모델
- 데이터 구독/공급원, 이용 권한, 최종 필드·지연/거래량
- Claude Pro(운영 우선 후보)와 ChatGPT Plus/Codex 등 실제 운용 비용·사용성
- 앱 기술 스택, UI 세부 설계, 지원 자산·전략 범위
- 수용 기준의 정량 임계값, 저장소 라이선스

이 목록과 [로드맵](ROADMAP.md)은 연구 결과에 따라 근거를 남기고 갱신한다.
