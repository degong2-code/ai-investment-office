# 연구 및 개발 로드맵

제품 정본 v0.3의 범위와 현재 연구의 연속성을 유지한다. 현재 다음 결정은 [CURRENT_STATE](CURRENT_STATE.md)가 정본이고 아래의 각 회차 후속 문구는 작성 시점의 역사 기록이다. 순서는 근거와 사용자 합의에 따라 수정할 수 있다. 프로그램 개발에 앞서 **어떤 투자 논리/전략이 어떤 데이터와 기능을 요구하는지** 조사한다.

| 단계 | 작업 | 상태 |
|---|---|---|
| P0 | 제품 정의·완성 기준 초안, 사용자 합의, GitHub 정본 및 운영 규칙 | 초안/부트스트랩 |
| R0-SL1 | 연구 자가발전 — 계보·품질 preflight·분모·모든 시도·독립 검사/개선 원장 | v0.6 시험 적용, 15 기존 기록 확인/14 synthetic 통과, 다음 3개 서로 다른 투자 연구에서 실제 개선/부담 비교; 투자 연구 우선순위 보존 |
| R1-A | Claude Pro 공식 CLI/SDK·구독 제약/기존 금융 에이전트·MCP·스케줄 소스 감사 | D1/D2 10개 repo 67파일·8 issue, 인증/실행 0, Pro 기본 가정 |
| R1-A2 | PRISM/LangAlpha 데이터 수집·PIT·뉴스/수급·정정 및 Claude FMP MCP 권리 심화 | D1/D2 2 repo 60파일·7 issue, 자료 계약/가상 산술 4건, 실응답 0 |
| R1-A3 | 공식 Anthropic 금융 스킬·자가발전/모의운용 공개 소스 및 원장 감사; 동결 검증/학습 분리·PIT/갭·무행동/0수량 gate | 6 repo 71파일+별도 원장 3파일/701행, 소스 감사/산술, Pro/데이터 접근/전략 성과 미실증 |
| R1-B | 실제 구독 인증/한도·권한·가상 read-only 분석/독립 검증·비용 품질 비교 | 별도 사용자 승인 후 시험, 미실시 |
| R2-A | 데이터 공급원 예비조사 | 1차 완료, 선정 아님 |
| R2-B0 | API 공급원 선택 심층 감사 — KIS/Kiwoom/Kakao/Alpaca 및 공식 SDK·권리·비용 | 1차 문서/소스 감사 완료, 실응답 0/채택 미확정 |
| R2-B1 | 실시간 API 공급자 심화, Toss 명세/KIS PR·fork 및 독립 GitHub 구현/권리·뉴스·컨센서스 | D1/D2 10개 repo 73 파일, 실응답 0; Toss/KIS 우선 후보, FnSpace DB 금지 반례 |
| R2-B2 | 주/보완 공급원별 feed/세션·권리, 비용·quota, 독립 최신성/원시 시세·공시/뉴스와 PIT 기대치 시험 | DP1 최우선 데이터 중심; 인증·비용 별도 승인, 미완료 |
| R3-XR2 | 확률적 의사결정·위험/행동 원칙·한미 시장 구조/참여자 흐름 | v0.5, WFE 19.73x, 27 web·5 외부 파일·22 정책 재집계; 실제 시장별 정책효과 미검증 |
| R3-XR1 | 독립 금융경제 지식/전략·반증·원천 발굴 및 실제 공개 연구자료 검산 | 31 web/2 외부 repo 13 files, JKP 402/16/59, ECB 312, 사용자 확정 v0.4; S3 및 A XR-A1/M2b 공동 심화 |
| R3-A/B1 | 예측·전략 지도 및 가치/중장기 방법론 | 1차 완료, 수익성 미검증 |
| R3-D1/D2 | 가격 영향 구조 및 기업·산업 분석 | 1차 완료 |
| R3-D3A/B1 | 외부 시장/업종 및 내부 실적 영향 | 1차 완료, 실증 제한 |
| R3-D3B2A | 6개 사건의 정규장 반응 및 미국/한국 외부시장 소표본, 데이터 접근 | 1차 파일럿 완료, 일부 자료 결측/검색 색인 |
| R3-D3B2B1 | 공식/공개 데이터 원천·PIT 구현·유사 투자 프로젝트의 실제 접근 및 품질/신선도 감사 | 1차 완료, 표준화 검증 실패 및 접근 제약 발견; 공급원 등록부 도입 |
| R3-D3B2B2A | 한·미 종목/업종 PIT 패널 원천 수집·정합성 및 품질 오류 재현 | 가격 후보 3,819/4,449, SK 12 IR, DartLab 오류 재현; 실증 미완료 |
| R3-D3B2B2B | DHI 결측·미국 장기 가격/공개 백테스트 시스템 및 DHI PIT 발표 | 4,449/4,449 가격 후보; SK/DHI 24개 IR, 원시 가격/기업행위 미확증 |
| R3-D3B2B2C | 나머지 48 발표일 후보 및 미국 실적/접수시각, 국내 원천 차이, edgar-pit·공시 API 감사 | 날짜 후보 72/72, 미국 IR/SEC 일부 정밀 검증, 국내 원문·최초 공개시각 미완료 |
| R3-D3B2B2C2 | 국내 24분기 접수번호·공시 표·시각/정정·기업행위·기존 KIND/MCP 감사 | 24/24 사본, 9 KIND 헤더, SEC 10/10; 시각/정정·권리·원문 미확증 |
| R3-D3B2B2C3 | KB 12 공식 6-K/빈티지, 6종목 최근일·KR-05 교차 가격, KIS/MCP·Kiwoom·Alpaca | KB 60/60, 빈티지 차이 15/15, 국내 종가 0/9 일치; KR-05 격리, 실증 미승격 |
| R3-D3B2B2C4 | 시세 정의 변화/2026-09-14 KRX 애프터마켓, 원시 종가·거래량/거래대금 및 기존 2025 사건 대조, KXT·KRX skill | 30행 종가 2/30, 2025 표본 7/7, 구간 2/2→0/2, proxy 7,792/7,792; 격리 유지, 실응답 0 |
| R3-D3B2B2C4B | 현대건설 공식 원문·PIT 빈티지 및 기존 공시 API/수집 구현 감사 | 12/12 원문, 24/50 비교 차이, 19 파일 D1/D2, 최초시간/정정·단위 전수/KPI·권리 미완료 |
| R3-DP0 | 투자 판단 중요도·높은 공통 정확도 하한·차등 검증 우선순위, 기존 실증 재계산/공개 구현 | 완료(설계·부분 산술·D2, 성능 미검증) |
| R3-DL0 | 투자 판단 논리·정보군·배합 방식·업무별 품질 계약, 외부 구현 및 가상 규칙 검산 | 설계 초안 및 D1/D2 3 repo 23파일, 가상 조건 8/8; 전략·가중치 미확정 |
| R3-DL1 | 투자 기간/업무별 구체 진입·보유·관망·감산·청산/비중 조건·반증·데이터·비교군·성과 타깃 사전 계약 | v0.1 연구 계약/3 repo 10파일/가상 검산 25/25; 실제 전략·성능 미확정 |
| R3-DL2 | 사용자 확정 A 투자 대상 선정 vs B 실제 거래 판단 이원화, 거래 판단의 동등 핵심·전략별 중요도, 별도 검증 계약 | 원칙/설계 개정 완료, 실제 성능·가중치/API 미확정 |
| R3-DP1 | 검증 가능한 최소 원시 정규 O/C·시장/업종 및 거래일/권리/기업행위 기준선, 소표본 계약 | v0.1 실제 후보 날짜 5,940/5,940, 라벨 반대 770/4,449 및 수능 달력 반례, 3 repo 16파일; 정규 원시/권리/비용 미승격 |
| R3-DP1a/R2-B2 | 실제 raw O/C·공식 달력 예외와 기업행위/권리/시장·업종 기준선 최소 시험 | 일부 완료: 2022~26 달력 근거, NVDA split 반례·TickerDB/Massive 권리/SDK; 인증·원주가/benchmark·권리 미확증 |
| R3-D4a | 검증된 가격 기반 baseline 및 모멘텀/변동성/유동성/기술 지표 증분·오류/지연 감도 | 기술 진단 4,449 후보, 하루 lag/결합 순위 6/6 대체 검산; 경제적 증분은 해당 gate 후 |
| R3-D3B2B3a/C4C 부분 | 고가치 실적·기대·가이던스·가치평가 오염/공급원/기존 구현 | 12/11 공식 NVDA, 6/6 pre-date 후보·0 E01, 3/9 TTM 혼합, 3 repo 8파일; 실제 성과 미검증 |
| R3-B3b/L | 가치평가 입력·현금흐름·업종 위험·정상화/시나리오 민감도 | 6사 공식 자료·8/8 산술 확인·4 repo 29파일; L01/L02/L03 분리, 다년/경제 실증 게이트 유지 |
| R3-B3c/M | 기업·업종 가치/위험과 시장·거시·외부 정보 연결, 시점/비교군·증분 검증 계약 | M1 매크로 PIT/API 및 공식 발표 시점 기술 감사 1차 완료; M1a 사용자 확정 P0 — 최초·수정 발표별 사건/기대 대비 충격·시점과 동시 공개 묶음 분리, M2/D4c/D5 적용; M2 기업/업종 노출 6사 기술·공시 1차 완료; M2b 실제 노출 추정·B event-time 실증과 D4c-3B 공동 우선(D4c-3A 수정 OHLC 제한 실증 1차 완료). D3A/DL1/DL2·개별 데이터 gate 후 제한 실증 |
| R3-D3B2B2C4C | KB 국내 원문, 현대건설 원단위/업종 KPI, 72 PIT 정정/최초시각·2023~25/2026 가격/세션/권리·외부자료 | 부분 진행, B3a 기대치·정의 완료; B3b/L 가치/위험 및 고가치 E/L 필드부터; 전체 게이트 유지, 인증/사용권 별도 |
| R3-D3B2B3 | 내부/외부 증분 설명·예측력 및 시간순 표본외 비교 | 해당 업무의 B2 게이트를 통과한 한정 subset B3a부터, 전체 B2/B3 완료 아님 |
| R3-D4b-1 (B) | 일목·RSI·가격 위치, 추세/반전, 지지/저항·거래량/변동성·진입/보유기간/청산, 기존 공개 구현/API·시점/누수 | 6사 4,449 기술 검산·8 repo 25파일, 현재/향후 구름 1,249, RSI 초기화/Chikou 누수·하나/Alpaca; 경제적 실증/실응답 미완 |
| R3-D4b-1X (B) | 범용 기술 지표 지도/기존 library inventory·상관 중복·data hierarchy | 17계열 367 이름/방법, 1,271 raw entries, 13 repo 66파일, 43피처 903쌍 기술 진단. 경제 실증 미완 |
| R3-D4b-1Y (B) | 추세·국면·모멘텀·위치·변동·리스크 및 고급 패턴/통계 지표의 계열별 감사·대표 baseline 비교·증분 검증 계약 | 1차 6 repo 34파일/29 출력·12 합성 경로·4,449 후보, variant/시점·경계 진단. 패턴/고급·MTF 추가, D4b-2 우선; 경제 실증 해당 gate 후 |
| R3-D4b-2A (B) | 실제 투자자 수급·거래량/대금·호가/체결·OI 전단계/프로그램 및 잠정/확정, 실제/추정/stock-flow·원천 계약 | 1차 완료: 12 repo/74파일, KRX fixture, 격리 2,193일, KIS NXT sample schema 결함 후보; API/권리/성과 미검증 |
| R3-D4b-2B (B) | 시장 폭·RS·VP/VWAP·가격분포, PIT universe/API·확률적 성과 목적 | 1차 10 repo/52파일, 공개 A/D 500 및 volume 60 후보 산술, synthetic prefix/VP/RS/win/PBO, API/권리/실증 미확증 |
| R3-D4b-3 (B) | 선물/현선물·만기/베이시스·OI·옵션 및 해외 시장 동향/시각·권리 | 1차 완료: 9 repo/66파일, CFTC/Cboe 기준 변경·23 TFF 산술, VIX sample 13.69, KIS WS 213 keys; API/권리/성과 미확증 |
| R3-D4c (B) | 비용 차감 순기대수익·승률/손익비·하방/불확실성 목표 하 가격 적정성(내재가치 대비/차트 위치 별도), 진입·보유·부분감축·청산/재진입 및 단기 스윙/체결·비용/위험 정책 평가 | D4c-1 B 정책/체결 기술 감사 13/13 synthetic·15 repo 71파일; KIS DSL/LEAN 후보, close rule·tick 규정 차이 확인. D4c-2 engine/time/cost/PBO/DSR 기술 감사 18/18 합성·8 repo 78 고유파일 완료; D4c-3A 역사 수정 OHLC 제한 실증: 29 자산×13 정책×4 비용×4 기간 6,032건, 86,507 자산-관측간격; 실거래/A 성과 미검증. M2b 및 D4c-3B 원주가/PIT/시장·기간 확대 공동 우선(자료·권리/승인 gate 이후) |
| R3-D5 | A-only/B-only/A+B, 동일 목표·전략별 독립/증분, 기간별 선택/거래 정책/sleeve·위험/비용 통합 | 예정; 각 독립 축 연구 및 해당 데이터 gate 후 |
| R2-B | 검증된 분석 요구에 따라 최종 자료 계약/원천·비용·권한·품질 검증 및 범위 재조정 | 예정 |
| R4 | 사후 평가, 포트폴리오 위험/성과, 조언·알림·실행 및 사용자 UX, 모델 비교 | 예정 |
| R5 | 제품 범위·설계·수용 테스트 확정, 재사용 후보 평가 및 개발 사양 | 예정 |
| D1 | 대표 기업의 end-to-end 연구/분석·기록 프로토타입 | 미착수 |
| D2 | 범위 확대 및 가상 포트폴리오 모의 운영, 검증·안전성·백업 | 미착수 |
| V1 | 확정 수용 게이트 통과 및 완성 판정 | 미확정 |
| M | 유지보수·방법론 업데이트·기능 변경·회귀 테스트 | 이후 |

**R3-XR2 후속:** [확률·시장 구조](../research/investment-strategies/AI_INVESTMENT_OFFICE_PROBABILISTIC_MARKET_STRUCTURE_R3XR2_v0.1_20261228.md)에서 B S3/XR3 유동성군/시장별 가격·volume/OFI·주체 흐름의 증분, 실제 과거 자료 비용/위험·현금·청산 정책 대조 및 A XR-A1/M2b 동급 심화. 규칙·수치 및 데이터/API 선정 미확정.

**자율 연구축 [R3-XR1](../research/investment-strategies/AI_INVESTMENT_OFFICE_AUTONOMOUS_RESEARCH_R3XR1_v0.1_20261228.md):** 학술·기관·산업/기업·운용·구현/데이터를 전부 탐색하고 신규 발견을 우선순위에 따라 계속 보강. S3 B·XR-A1/M2b A 공동 중요, R·효과/비용·시점 독립 검증. 기존 S4/S5/실증과 원시·권리/API gate 보존.

**R3-D4S4 제한 실증:** [원문](../research/empirical-validation/AI_INVESTMENT_OFFICE_MULTI_LEG_RETEST_EXIT_R3D4S4_v0.1_20261228.md) 63 blob/194,987행/2,932 기회, 신규 38 포함 62종목, 462+132 replays. 다단 VCP2 유력 후속, dry/high RVOL 필수 미확증, 재시험 정의 반례, 20봉/trail 비용·MDD 양면. 2006–17 같은 시기, 시간적 신규/OOS·한국·API 실측 0. 새 시장/기간, 고점 청산·S5 및 A XR-A1/M2b 동급.

**R3-D4S3 제한 실증:** [원문](../research/empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXECUTION_R3D4S3_v0.1_20261228.md) 24주/76,800행/5,057 기회/168 portfolio replays, 공유현금·stop/target·volume 제거 대조. 강종가 저RVOL 돌파 승률 -8.85pp vs nonlow, 비용25bp 평균 net 0/28 양수; 새 기간/시장/권리 검증, S4 VCP/고점 청산·S5 및 A 동급.

**R3-D4S 가격구조 매매 심층축(사용자 교정):** [S1 사진·원전·실제 코드·제한 과거자료](../research/empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_STRUCTURE_R3D4S1_v0.1_20261228.md) 1차 완료. [S2 causal pivot/zone/추세선·역할 전환](../research/empirical-validation/AI_INVESTMENT_OFFICE_CAUSAL_PRICE_LEVELS_R3D4S2_v0.1_20261228.md) 제한 과거 실증 완료(실제 zone vs shifted 대조 우위 미관찰, 8 방식/76,800행/576 prefix). **S3 가격 위치·leg volume·effort-result·고저점/재시험 P0 다음**: 실제 차트 우선 복원. S4 VCP/SEPA/Darvas/Weinstein/O'Neil 구조 entry-stop-target, S5 BB 추세·일목/MTF/profile/AVWAP. D4c-3B.2 역사 검증 게이트 후 정책별 replay, A/M2b 동급 독립 보존; 단순 기술지표와 기계적 결합은 대조. 

**D4c-3B.1 후속(2026-12-28):** [24개 개별주 다중 신호](../research/empirical-validation/AI_INVESTMENT_OFFICE_MULTI_SIGNAL_POLICY_R3D4C3B_v0.1_20261228.md) 제한 실제 대입, 576 정책·110,592 평가. 단일 지표 대조, 조합 필수/수치·청산 공동 연구. 다음 D4c-3B.2 전체 ledger 독립 rerun 및 raw/PIT/시장·기간 확대, risk/exposure matched, 기술 계열·수급/MTF의 증분·임계값 강건성, M2b 동일 우선. 기존 전체 게이트 유지.

**우선순위 업데이트:** [DL0](../research/investment-strategies/AI_INVESTMENT_OFFICE_DECISION_LOGIC_R3DL0_v0.1_20261227.md) → DL1 판단 계약을 먼저 설정, DP1 범위/필요도를 역산하며 가격-only 연구는 해당 범위에서 병행. 기존 [DP0](../research/price-drivers/AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md) 적용. DP1→DP1a/D4a 제한적 기술 진단→B3a/C4C(고가치 기업 사건·핵심 원천, 일부 완료)→B3b/L(가치·재무 위험, 기술 감사 일부 완료)→[DL2](../research/investment-strategies/AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md)(사용자 확정 A/B 이원화)→D4b-1(시점 기술 감사)→D4b-1X(전체 지표 지도 완료)→D4b-1Y(계열별 심화 1차 완료)→D4b-2A(B 실제 수급/거래흐름 1차 완료)→D4b-2B(B 시장 폭·RS·거래대금/VWAP/VP/PIT 기술 감사 1차 완료)→D4b-3(B 파생 기술 감사 1차 완료)→B3c/M1(A/B 외부환경·매크로 PIT/API 1차 완료)→M2 A 기술 감사 및 D4c-1 B 정책 감사 완료→D4c-2 실행·시변 비용·과최적화 기술 감사 완료→D4c-3A 실제 역사 수정 OHLC 제한 실증 완료→**M2b 실제 기업 노출/B event-time 및 D4c-3B 데이터/원주가/PIT·시장/기간 확대 실증 동급 우선** 및 1Y 추가/동급 A-B 교대·연결→D5 A-only/B-only/A+B 통합으로 진행; R2-B2 실제 경제 실증 게이트 병행, 각 업무에 필요한 하드 게이트 후 제한적 실증. 전체 PIT 및 제품 수용 게이트는 그대로이며 순서만 조정한다. R1-B/R2-B2는 핵심 요구와 별도 승인 조건 유지.

실증에 필요한 데이터의 접근 가능 여부는 R3 연구 중에도 확인한다. R2-B는 최종 데이터 요구 확정/공급원 선정이며, 연구 전 데이터를 고정하는 것을 의미하지 않는다. R1은 병행 조사할 수 있으나 AI 기술이 투자 분석 방법을 대체하지 않는다.


**R3-D4S5A — [국내 수급 시간·가격 위치 실제 진단](../research/empirical-validation/AI_INVESTMENT_OFFICE_KR_FLOW_TIMING_R3D4S5A_v0.1_20261228.md)**: 100개 파일/254,664행, 빈티지 불일치·결측 게이트 실패→동결 수정 분석. 41일·65,783 종목일/후행 1·5일 관측, 사후 27일/65,511 품질 민감도, 외국인 단일/복합 전략 불승격. 국내 개별주 최근 관측 확보했으나 실행/PIT/시총/거래량/청산 미검증. 다음 S5 실제 OHLCV 고점 청산·선물/공매도/기관 세분화·거래량/시총 정규화·한미 시장 분리, A XR-A1/M2b 동급. KIS/공식 FSC 후보 및 R2-B2/R1-B 유지, KRX 중단 예정 이관 추적.

**R3-D4S5B — [고점·거래량 warning 및 청산](../research/empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXIT_R3D4S5B_v0.1_20261228.md)**: 동일 기존 기간 63 files/194,987 valid rows, 782 VCP2 matched, 32 cohort×cost×policy, ATR win 증가/순익 감소, price rejection MDD 감소 후보, RVOL 고점 자동청산 불승격. 최신 독립 자료 0; B·R open gate, A XR-A1/M2b 다음 우선 후보(목표 우선 v0.6.1로 매회 재판정).

**R3-SF1 — [전략 선행·요구 역산](../research/empirical-validation/AI_INVESTMENT_OFFICE_STRATEGY_FIRST_R3SF1_v0.1_20261228.md)**: 4 public historical CSV/75 cells/507+84개월·96 policy, value/profit/invest/cash conditional evidence; agent thesis PIT/stop 반례, E0–E3 비교 계약(미실행). [정보요구](../research/investment-strategies/STRATEGY_DECISION_REQUIREMENTS_v0.1.md). 전략·지표·요소·AI 역할→historical tests→data field requirements→운영 공급원/승인 시험. A/B/R 기존 게이트 유지하며 실제 history 필수 요건 이외의 API 상세 작업 후순위. 기업 단위 A 및 B 구조/미시구조·A+B/R actual replay, agent ablation 후속.

**R3-SF2 — [기업별 현금창출·주식희석](../research/empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_CASH_DILUTION_R3SF2_v0.1_20261229.md)**: 498 CIK/2,476 actual annual ledger, 1,351 buyback/dilution pairs &1,735 cash rows; accounting-only incremental distinction, FCF−SBC sensitivity not literal cash, 0/1,122 past-availability pairs, original Apple 10-K spot check. Next original accession/field-vintage firm panel + subsequent price and earnings, multi-signal A selection by sector/safety/value, B independent newer market/flow replay, R and combined later. No operating provider selection/strategy adoption.

**R3-SF3 — [한국 개별주 가격·거래량 복합 정책](../research/empirical-validation/AI_INVESTMENT_OFFICE_KR_PRICE_VOLUME_R3SF3_v0.1_20261229.md)**: 12 actual stocks/20,554 raw OHLCV; BASE 682 signals/109 closed and FULL 26/6, no verified recent profitability (87/0), five policies × time/cost/market. Price/volume incremental benefit not robust, time/entry/risk gate critical. Source T+1 delayed; T+2 primary, T+1 counterfactual. Next independent as-of universe, event/fill/source timing, setup→entry and R stage; A original issuer panel+price equal priority. No strategy/provider adoption.
