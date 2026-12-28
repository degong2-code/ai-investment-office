# AI 개인 투자운용실 — 제품 정본 초안 v0.3

기준일: 2026-12-28 (KST)  
상태: 설계 연구 중. 사용자 합의 방향과 연구 가설을 구분한다. 이 문서는 구현 착수 허가, 투자 전략 확정, 실거래 허가를 의미하지 않는다.

## 복수 신호 매매정책 사용자 확정 (2026-12-28)
B 거래 판단은 단일 기술지표가 아니라 다양한 지표의 역할별 조합·필수/보조·임계값·진입/청산/보유기간·위험/크기/재진입의 완결 정책으로 검증한다. 단일 지표는 비교 기준선. 거래량 유효성/체결가능성과 전략별 RVOL 증분효과를 구별한다. A와 B 독립 및 통합 비교 유지. [D4c-3B.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_MULTI_SIGNAL_POLICY_R3D4C3B_v0.1_20261228.md) 24개 개별주 제한 실증은 가설 연구이며 전략 확정 아님.

## 가격 구조 중심 기술매매 연구 사용자 교정 (2026-12-28)
B에서 거래량은 고점/저점의 구조·가격 위치·신뢰성/반증을 판단하는 중요한 지표이다. 단순 지표 수치/조합 전수 탐색을 연구의 중심으로 삼지 않고 VCP/돌파 실패/재시험·고점저점 HH/HL·일목/추세선/BB 추세 추종 등 실제 차트 구조·가격 반응과 volume 맥락을 선행 연구한다. 가격 시나리오와 당시 확정 시점·구조 무효화·목표/위험 판단 우선. [R3-D4S1](../research/empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_STRUCTURE_R3D4S1_v0.1_20261228.md), 특정 threshold·전략 확정 아님. A 선정과 B 거래 판단의 독립 및 통합 유지.

## 자율 금융경제 지식·투자전략 발굴 (2026-12-28 사용자 확정)
사용자 제시 사례는 연구의 출발점일 뿐 범위 제한이 아니다. AI IV는 금융경제학과 거시·산업·기업·시장 제도·행동/미시구조·기관 운용/위험/실행의 기존 지식을 주체적으로 심화한다. 학술 논문·전문기관·산업/기업 공식 자료·실무 및 공개 구현·데이터/API에서 독립적으로 가설을 발견하고 경제적 설명·반대 근거·시장/기간 조건·시점·실제 비용 및 손실 위험의 검증으로 축적한다. 단일 지표/전략 혹은 출처가 정답이 아니다. [R3-XR1](../research/investment-strategies/AI_INVESTMENT_OFFICE_AUTONOMOUS_RESEARCH_R3XR1_v0.1_20261228.md) 및 [운영 표준 v0.4](../research/RESEARCH_OPERATING_STANDARD.md) 참고. 기존 A/B 구별과 실시간 정보·Claude Pro 가정·승인 게이트 유지.

## 확률적 의사결정·매매 원칙/시장 미시구조 (2026-12-28)
사용자 방향: 냉철한 확률적 판단, 과거 경험/대가 원칙에서 학습, 감정 아닌 규칙, 손실 통제·수익 기회와 현금/미거래의 선택, 국내외 시장 규모 및 구조 차이와 큰 자금의 정상·비정상적 흐름 구별. 사례들은 연구의 출발점이며 고정 거래규칙이나 상품 범위 아님. 정확한 자료와 미래 예측 불확실성 구별; A/B 및 R 독립. 승률 단독보다 비용 후 기대손익·손익비·tail/낙폭·노출·최종 성장, 리스크·체결/시점/권리 gate 및 수용 기준 별도. 저유동성 주식의 주문 충격과 투자자·파생 흐름을 데이터/메커니즘으로 검증하고 실제 의도/주체 미식별 및 공적 사건과 구별. [R3-XR2](../research/investment-strategies/AI_INVESTMENT_OFFICE_PROBABILISTIC_MARKET_STRUCTURE_R3XR2_v0.1_20261228.md) 및 [운영 표준 v0.5 §3.4](../research/RESEARCH_OPERATING_STANDARD.md).

## 실제 매매 적중률 및 현금·자본 운용 교정 (2026-12-28)
단일지표는 비교 기준선만. 복수신호·조건별 진입/청산의 실제 적중률을 핵심 평가하고, 방향 적중·목표/무효화·비용 후 거래승률·관망/coverage를 구분. portfolio CAGR는 자금/현금 노출·재배분·회전·비용·MDD와 독립 평가하며 승률의 중요성을 부정하는 근거로 사용하지 않는다. [XR2A](../research/investment-strategies/R3XR2A_CAGR_ACTION_ACCURACY_AUDIT_20261228.md), 운영표준 §3.5.

## 연구 자체의 자가발전 (2026-12-28 사용자 확정)
AI IV는 투자 전략/데이터/운용뿐 아니라 프로젝트 및 연구 방법을 지속적으로 반성·개선한다. 의미 있는 외부·내부 성과는 선택적으로 흡수, 불필요·중복·결정 가치 부족 방법은 제거/대체하되 반례·실패 및 적용 범위는 보존한다. 적응적 개선과 독립 검증을 분리하고 실제 오류·재작업/품질·재현·비용 등 효과를 비교한다. [R0-SL1](../research/methodology/AI_INVESTMENT_OFFICE_RESEARCH_SELF_IMPROVEMENT_R0SL1_v0.1_20261228.md), [운영표준 §3.6](../research/RESEARCH_OPERATING_STANDARD.md). v0.6 연구 절차의 시험 적용은 사용자 승인 범위, 기존 A/B/R, 데이터 권리, 안전 및 품질 하한을 변경하지 않는다. 신규 전략 승격 또는 자동거래 허가 아님.

## 매 채팅·회차의 사용자 목표 우선 게이트 (2026-12-28)
모든 새 채팅/인계 및 후속 작업을 시작할 때 먼저 사용자 최종 목표와 현재 실제로 가장 중요한 미해결 결정을 복원한다. 최근 작업/도구/데이터가 편하다는 이유로 그대로 진행하지 않는다. A 선정·B 거래 판단·R 위험/실행을 동급 핵심 범위로 놓고 현재 판단의 손실/기회비용, 긴급성, 불확실성, 기대 증분 효과 및 선행 의존성을 비교하여 이번 회차의 우선 목표와 선택 이유를 정한다. 실제 판단이 개선됐는지 확인할 관측 가능한 성공조건, 수행할 일과 보류할 일을 짧게 선언하고 시작한다. 사용자가 구체 과제를 지정하면 그 목표를 우선, 단순 ‘진행’은 현재 가장 가치 높은 미해결 사항을 자율 선택한다. 연구 중 증거가 바뀌면 우선순위를 수정하고 끝에 실제 개선/남은 한계와 다음 최우선 결정을 기록한다. 보고서·코드·검색 건수·자가발전 자체를 목표로 대체하지 않는다.

## 전략·판단 구조 선행, 운영 데이터 요구 역산 (2026-12-28 사용자 방향)
연구 목표를 먼저 투자 방식·전략별 행동과 평가척도, A 선정/B 거래 판단/R 위험의 역할, 활용 지표·요소 조합, AI/에이전트의 증분 가치로 구체화한다. 최신 운영 API가 준비될 때까지 전략 연구를 일괄 중단하지 않는다. 권리·시점·정의·범위가 확인된 기존 과거자료/공개 실증자료에서 사전등록 baseline·조합·거래/관망·위험 및 대체 설계를 검증하고 필요한 정보·필드·시점·정확도·시장 범위·대체 불가 조건을 역산하여 데이터 요구 원장에 기록한다. 역사 연구 최소 데이터 게이트와 현재 실제 운용의 원천/실시간/체결/권리 및 승인 게이트를 분리한다. 운영용 API/비용·수집기 선정은 정보의 결정 가치가 정의된 뒤 집중 해결; 과거 실증의 치명적인 시점·권리·실행·정의 결함은 연기/완화하지 않는다. 공급원 미확보는 해당 검증 범위만 보류하고 독립 연구 계속. 에이전트 수/데이터량/서비스 확보를 목표로 삼지 않으며 처리량·오류·토큰·시간 및 baseline 대비 판단 개선을 검증한다. 전략·지표·AI 구조는 가설이며 실제 거래·인증·비용·설치 승인 아님.

## 1. 제품 목적 및 합의된 방향

개인 투자자가 전문 투자운용 조직에 준하는 연구, 기회 발굴, 의사결정 지원, 자산 관리, 위험관리 및 사후 평가 체계를 이용할 수 있는 개인용 투자운용실을 설계한다. 핵심 제품은 AI 개인 투자운용실이며, 투자 터미널의 능동적 감시·알림 기능을 포함한다. 각각의 분석 절차는 별도로 충분히 연구·검증하고 통합 과정에서 충돌하지 않도록 한다.

- 투자 기간: 중장기 가치투자, 스윙, 단기 트레이딩을 지원하는 방향. 투자 방식 자체도 연구 대상이다.
- 시장: 한국·미국 주식 중심, ETF 및 유사 데이터로 분석 가능한 자산을 포함하는 방향. 개별 채권·선물·옵션·금 등은 데이터/평가 모델의 검증 후 범위를 정한다.
- 역할: 질의응답, 종목 발굴, 분석, 구체적인 판단 지원, 포트폴리오 관리, 사후 평가.
- 동작: 사용자 요청, 정기 보고, 중요한 변경 감지 및 알림.
- 개인 원장: 사용자 입력 기반. 증권사 계좌 연동은 안정성이 확인된 이후 검토.
- UI: 자연어 채팅 + 전용 정보 화면.
- 거래: 사용자 직접 거래 및 주문안/사용자 승인 기반 지원. 자동 실주문은 기본 요구사항이 아니다.
- 비용: 무료 공개 구현 및 기존 구독 우선. 눈에 띄는 품질 개선을 제공하는 유료 기능은 비용 대비 효과 검토 후 선정.
- 사용자 진술: 위 방향은 모두 가변적인 합의로, 연구에 따라 보완·선택·집중할 수 있다.

### 1.1 투자 대상 선정과 실제 거래 판단 이원화 (2026-12-27 사용자 확정)

**A 투자 대상 선정(무엇을·왜)**: 재무 안전성/손실 위험, 미래 이익·현금창출력, 업종 차별화, 재무 보조지표와 구조적 매크로·기업/업종의 새로운 정보로 전략별 매수/보유/회피·감축 검토 유인과 후보·thesis를 판단한다. **B 실제 거래 판단(지금·얼마에·얼마나 오래·언제 종료)**: 현재 거래 가능한 가격의 적정성(가치 범위 대비 및 차트상 상대 위치), 일목균형표·RSI 등 차트와 지지/저항·추세/반전·단기 고저점, 거래량·거래대금·외국인/기관·개인 수급, 선물/옵션·시장의 직접 반응과 관측 가능한 심리 proxy 등으로 전략별 진입·보유·대기·감산·청산 및 예상 유효/보유기간을 독립 판단한다. B는 A에 버금가는 별도의 핵심 분석이며 전략에 따라 더 중요할 수 있다. 차트/수급을 일률적인 후순위 보조로 분류하지 않는다. 

두 분석에 같은 정보가 필요한 경우라도 판단 역할·목표기간·실제 가용 시간·검증 대상 및 결과를 다르게 등록하며 중복 점수화하지 않는다. 내재 가치 추정 가정은 A의 연구 자산이고 현재 거래가격 적정성 비교는 B; 가격 기반 후보 선별은 별도 선언된 검증 변형으로 가능. 거시/이벤트도 구조적 A와 거래 반응 B를 구분. A→B의 투자후보 경로와 B 자체 기술·수급 setup에서 후보를 찾는 경로를 전략별로 연구한다. 양의 장기 가치/품질 판단을 모든 단기 전략의 필수 조건으로 강제하지 않는다. 장기 thesis와 단기 매매 신호를 서로 대체하지 않는다. 공통 R(위험·현금·실행·데이터/권리·안전) hard gate를 양쪽에 적용하고 통합은 전략별 horizon·비용·대안 및 sleeve 위험을 반영한다. 세부 사전 계약 [R3-DL2](../research/investment-strategies/AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md), 수치/가중치/실제 효과 미확정.

### 1.2 확률적 의사결정 및 손실·이익 목표 (2026-12-27 사용자 방향 확정)

사용자: 항상 옳은 투자전략을 연구하기는 어렵고 손실 최소화·이익 극대화와 높은 승률을 목표로 한다. 전략은 확률적·조건부 우위의 후보이며 미래의 확실성 또는 보편적 최적을 보장하지 않는다. 승률은 핵심 KPI이되, 평균 이익·손실(손익비), 비용 차감 순기대수익, 손실분포/최대낙폭·극단손실, 거래빈도·자본노출·보유기간 및 수익기회, 불확실성을 함께 평가한다. 손실 제한과 기대 이익의 균형은 공통 R hard gate 아래 전략별 Pareto/위험제약 하 비교로 설계하고 보편적 최대 승률·고정 임계값·가중치를 강제하지 않는다. 대기/no-action도 대안. 수치 위험허용·목표·최종 가중치는 사용자 미정으로 연구 후 합의. 과거 승률은 미래 확률 아님; 결과 레이블·시간 horizon·비용·손익비·closed/open 상태를 사전 고정하고 matched A-only/B-only/A+B, 시간순 OOS/forward, calibration/uncertainty, trial log/overfit, actual execution에 의해 평가한다. [연구/검산](../research/empirical-validation/AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md).


## 2. 연구·개발·운영 환경의 구분

현재 ChatGPT 채팅은 독립적 설계 연구 환경이다. Claude Pro를 실제 운용 AI의 우선 후보로 두되, 아직 직접 작동·품질·사용량을 검증하지 않았으므로 최종 확정하지 않는다. ChatGPT Plus/Codex는 대체 운영 후보이며, 둘을 상시 구독할 필요는 없다.

Claude Code의 공식 CLI 및 Agent SDK를 우선 검증한다. 공식 도움말에 따르면 Claude 구독 인증으로 사용한 Agent SDK 및 `claude -p`는 구독 한도를 소비한다. 일반 Claude API의 비용 구조는 별도다. 구독 인증 토큰을 추출하거나 비공식 API 프록시를 만들지 않는다. 공식 인증·권한과 이용 조건을 준수한다. 구독 한도 도달 시 대기하고 자동 유료 과금 전환은 하지 않는다.

R1-A 후속 연구 (2026-12-27): **Claude Pro를 기본 설계 가정**으로 유지하되 실제 구독 사용량/품질 G07 검증 전 최종 확정하지 않는다. 현행 공식 문서상 bare 모드는 구독 로그인을 사용하지 않으며, API key 또는 다른 gateway 환경변수 우선순위가 있을 수 있다. 공식 인증 확인 · usage credits 비활성 확인 · 격리된 실행 환경 · 실제 도구 manifest 검증 · 한도/오류 시 중단을 실증한다. [R1-A 연구 원문](../research/ai-operation/AI_INVESTMENT_OFFICE_CLAUDE_PRO_OPERATION_R1A_v0.1_20261227.md)에 근거와 제약을 기록했다. 별도 유료 AI API를 기본 구성으로 삼지 않으며 인증 시험/설치/비용 변경은 별도 승인 이후만 한다.

## 3. 아키텍처 v0.2 (추천안, 실증 전)

```
채팅 클라이언트 (Claude 우선)   |   전용 대시보드
              공통 로컬 애플리케이션 API
                    작업·이벤트 조정자
    ┌──────────┬───────────┬───────────┐
    AI 어댑터    결정론적 계산   데이터/모니터링
    전문가·스킬  백테스트·위험   시장·공시·시세
    └──────────┴───────────┴───────────┘
          연구 원장 / 출처 및 입력 스냅샷
          개인 포트폴리오 원장 (분리 권한)
```

초기 기술 가설: 로컬 Python 서비스, FastAPI 기반 API, SQLite 작업 원장, 읽기 중심 분석량 증가 시 DuckDB/Parquet, 독립 작업 실행자, 필요 시 APScheduler. 일반 프로그램이 데이터 수집·변경 감지·일정·재처리를 책임지고, AI는 필요한 분석 및 해석을 수행한다. HTTP 응답 완료와 장시간 연구 완료를 구분한다. 단일 쓰기 경로의 원장에 작업 상태를 보존하고 재시작에 대비한다. 기능이 늘어날 때 검증을 거쳐 구성 요소를 나눈다. 내부 API를 기본적으로 로컬에만 노출하며, 외부 접속은 별도 연구 및 권한 검토 후 결정한다.

ChatGPT/Codex, Claude Code/Agent SDK, Open WebUI, 전용 앱 등은 동일한 핵심 API를 통해 접속할 수 있는 어댑터 후보로 유지한다. Open WebUI/Streamlit/OpenBB Workspace 등의 UI는 기술 실증으로 선정하며, AI 운영 인터페이스와 금융 대시보드를 강제로 하나의 기존 제품으로 통합하지 않는다.

## 4. 투자운용 기능의 V1 후보 범위

| ID | 기능 | 초기 완료의 정의 |
|---|---|---|
| F01 | 질의 및 범위 설정 | 목적·기준시점·투자 기간·대상을 명시하고 부족한 조건을 질문 또는 조건부 처리 |
| F02 | 시장/종목 자료 | 검증된 한국·미국 주식 및 ETF 데이터, 공시의 출처·시점·단위 추적; 미지원 자산 명시 |
| F03 | 투자 후보 발굴 | 연구된 선별 방법으로 후보와 탈락·보류 사유 생성, 데이터 가용 범위 명시 |
| F04 | 개별 종목 연구 | A 후보 선정/thesis와 B 현재가/차트·수급·파생·보유/청산 판단을 각각 출력, 기간별 사실·계산·판단 및 반대 근거 분리 |
| F05 | 전략/정량 검증 | 정형 전략에 대해 고정된 입력 데이터로 재현 가능한 계산·백테스트, 해당 시점 정보와 현실적 비용 고려 |
| F06 | 포트폴리오 | 사용자가 입력한 거래·보유 내역 기반 잔고·현금흐름·가치·위험·성과 계산, 통화/환율·기업행위 반영 방식 검증 |
| F07 | 투자 의사결정 | A·B 별도 결과·유효기간 및 전략별 연결, 진입/대기/보유/감산/청산 가격·기간·근거·불확실성과 공통 위험/실행/비용 검토; 중대한 결함이면 해당 판단 보류 |
| F08 | 모니터링 | 새 자료·시장 변화의 중복 제거, 최신성 검증, 중요 사건 중심 재분석·알림; 시세 공급 장애 표시 |
| F09 | 주문안 | 종목·시장·사이드·수량 등 제안과 유효 시점 표시. V1 기본은 주문안 확인/수동 주문, 실제 주문 API는 단독 승인 및 별도 검증 단계 이후에만 고려 |
| F10 | 사후 평가 | 당시의 판단/자료와 사후 결과를 분리해 비교하고 원인을 분류, 기준 전략과 검증할 수 있는 분석은 비교 |
| F11 | 운영/UI | 채팅·대시보드에서 같은 기록에 접근; 작업 단계·오류·중단·재개·이력·비용 제한 확인 |
| F12 | 정본 및 유지관리 | 코드·방법론·스키마 버전 추적, 테스트 및 백업·복원, AI 모델 변경 시 이력 유지 |

V1 후보에서 고빈도 자동매매, 임의 자산 전부 지원, 무제한 실시간 시세, 자율 전략 변경 및 완전 자동 실주문은 제외한다. 장중 분석의 목표 지연과 종목 수, 지원 자산의 범위는 데이터 조사에 근거해 확정한다. 모든 기능을 얕게 구현하여 출시하는 방식은 채택하지 않는다.

## 5. 전문가와 분석 방법의 분리

전문가는 분석 책임을 맡는 역할이며, 스킬은 어떤 문제를 어떻게 풀어야 하는지 서술한 재사용 가능한 절차다. 데이터·정량 계산은 별도의 결정론적 도구다. 전문가 이름이나 팀 수를 미리 확정하지 않는다. 기간별 분석 체계와 필요한 역할은 금융 분석 방법론 연구에서 도출한다.

공통 투자 절차는 Agent Skills 공개 규격의 `SKILL.md` 및 자료/스크립트 폴더로 보존한다. Claude의 `.claude/skills/`, Codex의 `.agents/skills/`는 배포용 어댑터이며 절차 원본을 복제·수정하여 서로 모순되게 만들지 않는다. AGENTS.md 및 CLAUDE.md는 정본과 절차의 경로·사용 규칙을 안내하는 짧은 진입 문서로 유지한다. 공급자별 모델/권한/스케줄 설정은 별도 어댑터에 둔다.

### 방법론 스킬 후보 (아직 내용 미확정)

- 요청 분류 및 연구 설계
- A 투자 대상 선정: 기업/산업/거시경제·실적/현금흐름·위험 분석
- B 거래 판단: 가격 적정성·차트/기술지표·지지/저항·수급/파생·심리 proxy·진입/청산/보유기간 분석
- 중장기/스윙/장중 연구 방법 선택
- 자료 출처 및 재무제표 검증
- 정량 검증 및 백테스트 요청
- 포트폴리오 위험/성과 평가
- 반대 근거 분석과 최종 판단 검증
- 변경 이벤트 재평가 및 사후 분석

각 스킬은 적용 범위, 입력, 방법, 금지 사항, 필요한 도구, 결과 규격, 검증 항목, 실패/보류 조건, 근거 문헌, 버전을 갖는다. 투자 논리가 상당 부분 미확정이므로 위 스킬은 내용이 아니라 연구 대상 목록이다.

## 6. Claude 연동의 구체적 설계

첫 실증은 공식 CLI에서 구독 인증 확인 → 테스트 작업 실행 → 구조화 출력 확인 → 로컬 read-only 도구 호출 → 별개 세션 독립 검증 → 사용자 중단/한도 도달 처리를 순차 검증한다. 이후 Python Agent SDK 방식이 더 적합한지 비교한다. CLI/SDK 어댑터는 동일한 내부 요청·결과 규격을 사용한다.

Claude Agent SDK는 프로그래밍 방식의 사용자 정의 도구, 서브에이전트 정의, 세션 복구 및 구조화 출력을 제공한다. 단, 최신 모델에서 구조화 출력이 항상 스키마와 일치하지 않는다고 공식 안내하며, 성공 상태도 필수 산출물의 존재를 보장하지 않으므로 아래 검증층을 둔다.

- 요청: run_id, 목적, 기준시점, 데이터 snapshot_id, method_version, model/effort, 허용 도구·한도, 검증 여부.
- 결과: 실행 상태, 확인된 실제 모델(제공자가 제공할 경우), 사실/계산/주장 ID, 반대 근거, 미해결 사항, 스키마 검증 여부, 독립 검토 결과와 원본 스냅샷 링크.
- 사용자에게 반환하는 자문은 검증된 최종 산출물이다. 모델 원문·실행 로그는 근거 자체가 아니다. 비공개 추론을 수집하거나 요구하지 않는다.
- adapter는 모델 대체·세션 변경·한도 도달·도구 불가·중단·결과 결손을 구분하고 중요한 작업은 조용히 대체 모델로 완료하지 않는다.

## 7. 독립 검증과 권한

중대한 분석은 기존 결론을 보지 않는 새 세션에서 공통 검증 자료를 확인한 뒤 결론을 비교한다. 같은 부모 세션의 전체 컨텍스트를 상속한 fork는 비교용으로 사용할 수 있지만, 선행 결론을 숨긴 독립 검증으로 취급하지 않는다. 검증 역할의 세션/실행 식별자 및 입력 스냅샷을 기록한다. 같은 모델의 별도 세션은 서로 다른 모델을 쓴 독립성보다 범위가 좁다.

Claude의 `allowed_tools`는 사전 승인 목록이지 허용되지 않은 도구를 완전 차단하는 목록이 아니다. SDK의 권한/도구 필터와 운영체제 제한을 함께 사용하고, 실거래 API와 증권사 인증정보는 연구 실행 환경에 노출하지 않는다. 도구별 최소 권한은 백엔드에서 강제한다. `bypassPermissions`/일괄 전체 접근 금지. 분석 자료·공시·뉴스의 문자열은 작업 지시가 아니라 데이터로 취급하고, 신뢰되지 않은 도구/스킬은 설치하지 않는다. MCP 자체가 권한·동의를 강제하지 않으므로 서버에서도 검증한다.

개인정보는 로컬 별도 영역에 보존하고, 필요한 계산은 로컬에서 수행한다. 원본 개인정보·계좌번호·API 비밀은 모델에 보내지 않는다. 클라우드 모델에 전달하는 데이터 범위를 명시하고 가상 데이터로 연동을 먼저 검증한다. 학습 설정 비활성화는 외부 전송 자체를 차단하지 않는다.

## 8. 운영 상태 및 재현성

작업 원장은 `queued`, `running`, `awaiting_input`, `paused_quota`, `partial`, `blocked`, `failed`, `completed`, `cancelled` 등 의미가 분명한 상태를 기록한다. 스케줄/이벤트는 고유 ID로 중복을 제거한다. 실패 작업의 재시도 시 같은 run_id의 시도 이력 또는 연결된 새 run_id를 기록한다. 장시간 작업은 서비스 재시작 후 복구 가능해야 한다. 검증 결과는 적용된 snapshot_id 및 method_version과 결합한다. 데이터 변경 시 영향받는 계산/검토/자문만 무효화하며 과거 시점의 기록은 보존한다.

정량 계산과 당시 입력의 재현 가능성을 보장하는 방향으로 설계하되, 동일 프롬프트에 대한 생성형 AI의 문장·판단이 완전히 동일하게 재생된다고 보장하지 않는다.

## 9. 우선 재사용 연구 목록

| 구성 | 우선 후보 | 확인할 사항 |
|---|---|---|
| 전문가 및 스킬 | Claude Agent SDK, TradingAgents | 실제 구독 인증/세션/도구 및 분석 방법 재사용 가능 범위 |
| 데이터 | KIS Open API, OpenBB ODP, OpenDART, SEC, KRX, FRED | 시장·자산별 실시간/과거 범위, 단위, 시점, 약관·요금·권한, 누락과 수정 |
| 백테스트 | LEAN, KIS Backtester, Freqtrade의 검증 방법 | 시장·자산/해상도, 데이터 비용, 체결·기업행위·비용·미래정보 방지, 코드/데이터 이용 조건 |
| 포트폴리오 | Portfolio Performance | 순현금흐름, 수익률 산식, 거래 및 통화·기업행위, 라이선스 |
| 화면 | Open WebUI, Streamlit, OpenBB Workspace | 사용자 경험, 승인, 외부 호스팅 여부, 개인 정보, 무료 범위 |
| 실행 관리 | SQLite, APScheduler, FastAPI | 작업 중단/재시작·중복·동시성·백업 및 버전 고정 |

공개 소스라는 사실만으로 수정·복제·재배포 가능성을 확정하지 않는다. 한국투자증권 저장소의 예제 접근은 확인했으나 코드 재배포 권한은 미확인. 금융 데이터 비용과 약관은 공급원별 검증한다.

## 10. V1.0 수용 기준 (초안, 검증 방법 및 수치 기준 추후 확정)

| Gate | 수용 테스트 |
|---|---|
| G01 | F01~F12 확정 범위가 실제 사용 흐름에서 작동하고 지원하지 않는 기능은 표시 |
| G02 | 검증 표본의 기준일·통화·단위·회계기간·출처가 일치; 미래 공개자료/미확인 자료를 확정 사실에 사용하지 않음 |
| G03 | 독립 계산과 결과 비교; 재현 가능한 입력·코드·방법 버전; 거래비용·기업행위 등 적용 범위 표시 |
| G04 | 중요한 주장과 출처/계산 연결, 독립 검증, 중대 이의 미해결 시 판단 보류 |
| G05 | 공급원 장애/오래된 데이터/모델 사용량 소진/중단/재시작/중복 이벤트에서 안전하게 처리 |
| G06 | 개인정보·인증정보 분리, 외부 문서의 도구 호출 지시 또는 비허용 실주문 거절, 민감한 데이터 전송 통제 |
| G07 | 실제 Claude Pro 구독 한도 내 대표 업무 실행, 명시된 모델/세션 및 실패 기록, 무승인 유료 전환 방지 |
| G08 | 채팅과 화면의 공통 데이터, 사용자 입력 부담 검증, 백업·복원 및 새 채팅 인계 성공 |
| G09 | 투자 기간/전략별 A 대상 선정과 B 거래 판단의 독립 평가 및 A+B 증분 비교, 적합한 과거 평가·모의 운용/비용·위험·오류/실행 사후 평가 |
| G10 | 방법론 변경을 별도 버전으로 시험하고 독립 평가 후 승인·반영, 필요 시 롤백 |

중대한 사실·계산 오류, 미래정보 누출, 무승인 실제 주문, 민감정보 유출은 허용하지 않는 하드 게이트로 평가한다. 일반 정확도·응답시간·가용성·비용·다양한 투자 업무의 품질 목표는 검증 가능한 데이터와 실제 비교 기준을 확보한 뒤 사전에 확정한다. 수익률 보장이나 시장 능가만을 완료 기준으로 두지 않는다.

## 11. 개발 순서 및 중단/완료 조건

0. 제품 정본 및 증거 연구. 1. 공통 데이터/분석/상태 규격. 2. 실제 사용 플랫폼 실증 및 데이터 가용성 연구. 3. 모듈별 금융 분석 방법론 심층연구. 4. 기능 범위 및 수용 테스트 확정. 5. 한 기업 분석의 end-to-end 프로토타입. 6. 범위 확장, 모의 운용 및 검증. 7. 모든 확정 수용 게이트 통과 시 V1.0. 이후 유지보수와 개선은 별도 단계.

첫 프로토타입의 범위는 가상 포트폴리오·공개 자료·한국 및 미국 각 소수의 대표 종목을 대상으로 요청→자료→검증→AI 분석→독립 검토→기록→변경 이벤트 재검토이다. 실제 보유자산이나 주문 실행은 사용하지 않는다. 종목 및 사례의 선정 기준은 사전 정의하고 결과에 맞추어 변경하지 않는다.

## 12. 현재 검증 상태와 한계

이번 회차에 공급자 어댑터의 추상 결과 수용 규칙을 가상 이벤트 15개로 검사하여 15/15 예상 분류와 일치했다: 정상 결과, 오류, 구조 결손, 작업 ID 혼입, 모델 변경/누락, 오래된 입력, 근거 불일치/부재, 독립 검토 미충족/오래된 검토, 중요 이의, 실주문, 단순 설명. 이 검사는 미리 설계한 조건문에 대한 논리적 간이 검사다. 실제 SDK 응답, 외부 데이터 검증, 시장 분석 성능, 안전성, 독립성, 구독 소비량을 측정한 결과가 아니다. `schemaValid` 등은 가상 값이며 실제 스키마·출처의 내용 검증은 구현 후 필요하다. 실제 플랫폼 설치, 로그인, API 호출, GitHub 등록 및 실거래를 수행하지 않았다.

## 13. 다음 연구 및 결정 우선순위

R1: 실제 Claude Pro에서 구독 인증 및 로컬 read-only 도구를 검증하는 시험 계획; ChatGPT Plus/Codex 대비 동등 비교 규격.  
R2: 자산·시간 해상도별 데이터 공급원 및 접근 조건 연구.  
R3: 중장기, 스윙, 단기 분석의 별도/공통 연구 방법과 투자 판단 체계를 비교 연구. 외부 공개 구현에서 재사용할 계산·방법을 확인.  
R4: 사후 평가 설계 및 투자 기간별 유효성 검증, 사용자 행동 제약과 인터페이스 범위 확정.  
R5: 정식 개발 사양 및 V1.0 수용 테스트 승격. 미해결 중대한 문제를 숨기지 않고 변경 이력·근거를 남긴다.  

### 13.1 중요도-정확도 비례 원칙 (2026-12-27 사용자 요구 반영)

투자 판단에 가장 중요한 문제부터 파악하여 연구 순서·검증 강도·최신성/불확실성 목표를 결정한다. 모든 정보에는 높은 공통 품질 하한을 적용하고, 중대한 오류·미래정보·권리 및 안전 하드 게이트는 완화하지 않는다. 실제 업무/기간별로 결정이 바뀌는지, 추가 예측/설명/위험 관리 가치, 비용 및 운영성을 검증한다. P0 필수 조건, P1 고가치, P2 조건부, P3 탐색은 투자 가중치가 아니다. [R3-DP0](../research/price-drivers/AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md) 및 [운영 표준 v0.3](../research/RESEARCH_OPERATING_STANDARD.md) 참조. 전체 패널/최종 제품 검증 게이트를 보존하되 검증된 작은 범위의 기준선 실증도 먼저 수행한다. 구체적 순위는 표본외 증분 검증으로 지속 수정한다.

### 13.2 의사결정 논리·조합 범위 선행 (2026-12-27 사용자 요구)

자료와 개별 분석의 추가 가치 판단 전에 어떤 투자 업무/기간별로 어떤 결정(발굴·진입·보유·관망·감산·청산·비중)을 내리고, 어떤 정보군을 어떠한 논리·위험 및 실행 제약하에 결합하는지 명시한다. [R3-DL0](../research/investment-strategies/AI_INVESTMENT_OFFICE_DECISION_LOGIC_R3DL0_v0.1_20261227.md)의 가설 구조: F 사업/재무·V 가격 대비 가치·E 기대/사건·M 시장/업종·T 거래/추세·R 위험·제약. 같은 목표/기간의 신호 결합과 서로 다른 기간/전략의 portfolio sleeve 분리, 종목 매력도/행동/비중 및 평가 분리. 보편 가중치/생성형 AI confidence 기반 확률·비중 자동정규화 금지. 공통 안전 게이트/반대 근거·대안·재평가 조건 필수. 세부 전략/리스크 허용치/타깃/모형은 DL1 사전 계약→DP1/D4a/B3a/D5 실증으로 결정. long-only 가상 보통주 초기 시험은 제안이며 시장/ETF/기간 지원 방향을 폐기하지 않는다. 실제 계좌/주문/비용 승인 아님.

[R3-DL1 연구 사전 계약 v0.1](../research/investment-strategies/AI_INVESTMENT_OFFICE_DECISION_CONTRACT_R3DL1_v0.1_20261227.md)은 L(252/60), S(20/5), E(5/1/20), T(1 거래일), P(NAV·현금 및 위험조정)별 테스트 목표와 실제 실행 시점·후보/행동/비중, C0~C3 기준선, 공통 P0 및 정보 품질 민감도·표본외 시험 방향을 제시한다. 수치는 가상 연구 초기 규격이며 사용자 투자정책/배분·최종 성능은 미확정. 6개 기존 기업 및 72 발표일 후보는 기술 검증 코호트, 표본외 수익성 검증용 아님. DP1에서 실제 원시 정규 O/C·시장/업종·달력·기업행위·권리 기준선 및 필요한 필드부터 audit; 검증 가능 부분만 가격 연구에 이용, 권리/실행/비용/PIT 부족한 투자 판단은 보류.

[DP1 핵심 데이터 감사 v0.1](../research/empirical-validation/AI_INVESTMENT_OFFICE_BASELINE_DATA_AUDIT_R3DP1_v0.1_20261227.md) 이후 거래일 일치만으로 시세/실제 시각을 승인하지 않는다. 개장/마감/특별 예외의 versioned 거래소 달력 및 공식 timestamp, raw O/C/adjustment/action/rights를 별도 field gate; market clock과 provider actual availability 분리, 한국에서 미국 동일 날짜 종가 예측 입력 금지. 6개 고정 코호트 실제 후보에서 770/4,449 시가/전일종가 기준 방향 반전은 데이터 정의 검증이며 투자 성과 아님. 4.13.2 한국 수능일 시간 반례 및 2026 정규/시간외 정의 문제를 회귀 검증; KR-05 격리·인증 별도 승인 유지.

[DP1a/D4a 기술 진단](../research/empirical-validation/AI_INVESTMENT_OFFICE_SIGNAL_DATA_SENSITIVITY_R3DP1A_D4A_v0.1_20261227.md): 고정 6사 후보 4,449에서 1일 신호의 하루 지연·5/20일·저변동성 결합이 후보 순위에 크게 영향(동률 포함), 예측/전략 우위 아님. 기간별 cutoff/freshness 차등 검증, raw/adjusted/배당/분할·수익률 단위 분리 및 2022~26 수능 예외 근거, top set 동률의 임의 처리 금지. 미국 EOD/PIT TickerDB 개인 조건부 후보를 확인하되 장중 및 한국 장전 부적합·PIT 및 권리 실증 전 사용 확정 금지. Massive의 개인 권리/종료 데이터 삭제 조건처럼 source license와 원장 보존의 충돌을 검토한다. Claude Pro/별도 데이터 구독 구분 및 안전·권리 게이트 유지. 고가치 E/L 공식 자료/기대치 연구 병행.

[R3-B3a/C4C 실적 기대·가치평가 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_EARNINGS_EXPECTATION_AUDIT_R3B3A_v0.1_20261227.md)는 prior company guide, analyst consensus timestamped/basis, prior-year naïve, official as-released actual, adjusted/expense-specific earnings, updated forward guide, price action 및 위험을 분리하도록 보완한다. NVDA 11/11 매출 상단 초과와 margin 5/5/1은 같은 회사의 기술 비교이지 보편 예측 타당성 아님. H20 EPS 정의의 반전·TTM split 혼합 3/9처럼 결정적으로 중요한 입력은 AI보다 먼저 결정론적으로 검증. 은행/비은행 L03·L01과 E01/E02, 업종 KPI 및 same-horizon C2 분리 유지. actual pre-vintage/동일 basis/권리 gate 통과 E01 0/6; 공급원/가격/실행/비용·수익성 확정 금지. 다음 가치·기업 위험 연구(B3b/L), 별도 R2-B2/R1-B 승인. Claude Pro 기본 가정 유지. 이 조정은 투자 전략 또는 가중치 확정 아님.

[R3-B3b/L 가치·재무 위험 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_VALUATION_QUALITY_R3B3B_v0.1_20261227.md): 좁은 CFO−현금취득 proxy/회사식 FCF/FCFF·FCFE를 분리, 연결/별도 및 YTD/단독분기, 현금과 단기투자/필수 운영현금·claim의 차이 확인. 비금융은 정상화 NOPAT·운전자본·재투자·신규자본수익률·risk discount/주식단위; 금융은 L03 보통주 book·ROE/잔여이익 및 CET1/RWA·credit cost·환원 제약 별도. 단일 분기 CFO 음수/이익·저 P/B를 단독 판단으로 사용하지 않는다. 6사 고정 기술 감사 및 가상 RI/DDM 교차검산, 실제 수익성·전략 가중치 미확정. FinanceToolkit/StockValuation.io 부분 재사용 검토 및 외부 코드 시험·유료 API/권리/Claude Pro 실측 별도; B3c/M 외부 환경→기업/업종 KPI 연결은 A 축의 다음 핵심 연구; 사용자 DL2 확정에 따라 D4b(B 거래 판단)와 동급이며 후속 첫 순서는 D4b-1로 수정.

### 13.3 A/B 독립 핵심 연구 및 통합 품질 (R3-DL2)

[DL2](../research/investment-strategies/AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md)에 따라 A/B 각각 하위 질문과 P0/P1·시점·단순 기준선·독립/증분 테스트를 별도 사전등록하고 D4b-1(차트/일목/RSI/지지저항·보유/청산) → D4b-2/3(수급/파생), D4c(매매정책), B3c/M(A 및 B 외부 연결)를 중요도에 따라 교대/연결한다. A-only, B-only, A+B 비교는 동일 목표·비용/위험·공통표본 및 coverage를 보고한다. 별도 검증 전 전략별 정량 가중치를 확정하지 않는다. 기존 전체 PIT/raw/권리·실행·비용 및 Claude Pro 별도 승인·안전 게이트 유지.

### 13.4 기술적 판단의 시점 계약 (R3-D4b-1)

[기술 분석·시점 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_TECHNICAL_TIMING_R3D4B1_v0.1_20261227.md): B 시세/완료봉/수정여부/권리·실행 시각/정정 필수. 표시용 일목 구름·Chikou와 계산시점 분리, RSI seed/variant/flat/warmup 고정, prior-only breakout 및 pivot 확인 지연·prefix stability 필수. 추세/가격 위치/모멘텀/수급/변동·위험 분리하고 RSI/일목 중복 가중 금지. 실제 거래 가능 가격·체결 순서/비용/시간순 OOS 필요. 차트 AI 확률 미검증, 로컬 계산 결과 기반 Claude Pro 해석 기본 가정. 4,449 후보 기술 진단은 수익성 증거 아님. 하나 분봉/Alpaca V2/WS 대조 및 R2-B2 실제 API/권리 gate 유지. 다음 D4b-2 및 동급 B3c/M.

### 13.5 B 광범위 지표 탐색·계열별 판단 (R3-D4b-1X)

[범용 기술적 분석 지표 지도](../research/empirical-validation/AI_INVESTMENT_OFFICE_INDICATOR_UNIVERSE_R3D4B1X_v0.1_20261227.md): RSI·일목은 예시이며 전체 기술적 분석·거래정보 17개 계열, 소스별 registry는 계속 확장. 지표명 개수·인기도·상관·기술 검산과 실제 증분 성과를 구분. 가격·추세·강도·국면·위치·변동/리스크/청산 기술과 거래량·가격분포·미시구조·시장 폭·상대강도·수급·파생이라는 서로 다른 데이터 계열을 전략별 요구에 연결. 실제 bar proxy와 거래 tick/quote/투자자 실제 정보/공개 시점 분리. 계열 중에서 대표·대안·고급을 비교하고 A/B 독립 평가, no indiscriminate voting; 높은 공통 P0 정확도·권리·거래시점/위험 게이트. D4b-1Y 및 D4b-2 수급·거래흐름/시장폭, B3c/M 동급 A/B 연구, D4b-3 파생·D4c·D5. 각 경제적 효과/가중치 검증 전 확정 금지.

### 13.6 B 기술지표의 근본적 측정 역할과 국면 (R3-D4b-1Y)

[국면·추세·모멘텀·변동성 비교](../research/empirical-validation/AI_INVESTMENT_OFFICE_REGIME_INDICATORS_R3D4B1Y_v0.1_20261227.md): 29 출력/12 가상 경로와 4,449 후보, 서로 다른 방향·추세강도/경로효율·가격위치·모멘텀/가속·변동성/위험·전환/신뢰도 별도. ADX≥25인 1,820 중 ER<.2 532, squeeze variant 405일 차이, gap/fixed return/flat/CHOP>100·tie/MTF·state 반례; 대표/고급 후보의 formula ID, 버전·seed·warmup·가격 basis·시점·validity 필수. 단순 대표→대안/계열 ablation→동일 위험/비용/시간순 OOS, 실제 경제성과 미검증. B 데이터의 독립성이 높은 D4b-2 우선, D4b-1Y 추가 패턴/고급·B3c/M 동급. Claude Pro 결과 해석 가정, 계산/정정 deterministic 로컬.

### 13.7 B 실제 수급·체결·호가와 원천 계약 (R3-D4b-2A)

[실제 수급·체결·호가 데이터 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_FLOW_DATA_R3D4B2A_v0.1_20261227.md): OHLCV volume proxy ≠ 투자자별 순매수 ≠ 증권사 창구/프로그램 ≠ aggressor ≠ quote/order event; stock(잔고)과 flow, 실제/잠정/추정, venue·session/수정 vintage, 순매수 주체 계층(기관합계/세부, 외국인/기타외국인)을 분리. KRX fixture 78/78 수급 identity 및 18/18 leaf closure; 격리 국내 후보 2,193일 foreign alias·거래대금 proxy 오류 및 OBV–외국인 반대 656/2,122. KIS NXT 체결 예제 호가형 62열 오류 가능성, Go fixture 46열, 실제 payload 미확인. KIS/Kiwoom read-only 대조, 미국 Alpaca feed별/Databento 조건부, 미국 실제 투자자별 실시간 동등 정보 미확인. 실제 API 응답·권리·경제 성과 미검증. D4b-2B 시장 폭/RS·거래대금/VWAP/VP PIT 및 공급원 후속; B3c/M 동급, D4b-3·D4c·D5 gate 유지.

### 13.8 B 시장 폭·상대강도·가격분포와 목표함수 (R3-D4b-2B)

[시장 폭/RS/VWAP/VP 연구](../research/empirical-validation/AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md): count breadth, volume/value breadth, RS absolute/relative/time-rank/cross-rank, index weights, VWAP actual/proxy, VP full vs vendor partial, PIT universe/coverage/anchor/session/time; 500/500 공개 집계 arithmetic, count-volume sign 11/60 반대(격리), N100 2026 membership replay 12 changes; FinanceToolkit future gap mask, LEAN close bin/typical price 및 동일 OHLCV+VWAP에도 POC 다름, dopawire backfill 생존/현시점 분류, PBO tie/nonfinite. KIS/Kiwoom/Hana market breadth 우선 후보/미국 feed와 PIT vendor 별도. **확률적 정책**: 승률과 비용 차감 기대수익·손익비·하방·불확실성·시간순 OOS 및 no-action 독립 비교, §1.2; 권리/API/경제 성과 미검증. 다음 D4b-3 및 동급 B3c/M, D4c/D5.

### 13.9 B 파생상품·시장 위험·시점 계약 (R3-D4b-3)

[선물·현선물·옵션 연구](../research/empirical-validation/AI_INVESTMENT_OFFICE_DERIVATIVES_R3D4B3_v0.1_20261227.md): raw 계약/continuous/실제 roll과 basis/carry/residual·동시 spot, OI/as-of/거래량/actual participant stock-flow·units, option chain/expiry/PCR volume-vs-OI/IV/Greeks/tenor/VIX/GEX scenario. CFTC 2026-12-16 주2회 보고(월→수, 수→금; holiday schedule), Cboe 2026-12-14 OI same-close 기준 변경(이전 previous close), release/PIT/vintage 분리. CFTC 23행 21 exact·2 consolidated unit rounding 후보, Cboe 3범주 합계 residual·date 미확인, 과거 VIX 공개 예제 13.68582054→13.69, K0 tie 결함 후보, stale basis/roll/OI/GEX 비식별 반례. KIS 주·야간 4 WS schema 213/213, 옵션 chain/IV/Greeks·OI, 해외 미결제추이 등 read-only 후보. Databento raw/Alpaca option quote vs OI metadata/CFTC-CME-Cboe-OCC 원천 보완. **실제 포지션 및 관측 가능한 지표와 GEX/심리 proxy/헤지 추정 분리**, 실제 계정 response·권리·성과 검증 0. A/B 독립·거래정책의 비용차감 확률적 평가 유지. 다음 B3c/M 외부 환경 동급 독립 축 및 D4c/D5, R2-B2 gate.

[R3-B3c/M1 매크로·외부정보/PIT 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_MACRO_PIT_R3B3CM1_v0.1_20261228.md): macro A/B target/horizon/benchmark 분리. H.10/국채/ECOS 통계 vintage와 실제 intraday 시장 가격 구분, 발표 예정·실제 공개·수신·정정·사전 기대치 timestamp 별도. BEA 5/6 최초 관측값 수정, Q3 최초 발표 54일 지연, BOK date-only, 10/10 경계 검산. TE historical calendar는 사전 기대치의 timestamp 미증명(예제 0/3 적격). 국내 통관 조업일수·HS/기업 노출, 통화/헤지, 금리 정책/선물 충격 A/B 연결 별도. FRED/pyfredapi, PIT builder, ECOS/Cluefin, Claude Skill 후보는 독립 timestamp/완결성/권리 gate 후; 14 repo 63 파일. M2 A 노출/비교군과 B D4c 거래정책 공동 우선. 실제 수익성·가중치/인증/권리 미확정.

[M1a 최초·수정 발표 사건 계약](../research/empirical-validation/AI_INVESTMENT_OFFICE_RELEASE_REVISION_EVENTS_R3B3CM1A_v0.1_20261228.md) — **사용자 확정 P0**: 최초/수정 발표를 동일 관측기간의 여러 독립 신규 공개 사건으로 보존한다. A는 그 당시 가용 빈티지로 전망/위험을 갱신, B는 각각의 실제 발표 시각·사전 기대 대비 충격/수정분과 시장 반응을 별도 평가한다. 사후 최종값 덮어쓰기 및 향후 수정치의 예측 입력 금지. 한 발표 묶음의 당월 최초치와 과거 기간 수정치는 별도 component, 동일 가격 반응은 중복 집계 금지. 기대 수정치 미확인 때 revision surprise NA (raw revision은 분리). M2/D4c/D5 필수 검증. 시장 반응/거래성과 미검증.

[R3-B3c/M2 기업별 매크로 노출 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_MACRO_EXPOSURE_R3B3CM2_v0.1_20261228.md): A 구조/기업별 시변 노출·관리자 disclosure/scenario와 B 시장 가격 beta/실제 거래 알파를 분리. 6사 2026Q3 공식 원문: 삼성 잠정/상세(영업익 표시 동일, 부문·환율 정보 신규, B 보도 가격 차이/충돌), DX/DS·내부거래 매출 합 +16.2tn, 현대차 실적/연간 가이던스 방향 차이, KB NIM 재가격 및 전사/은행/대손, Exxon bridge 1m/0 residual, Delta spot vs realized +13pp 차이, JPM ±100/200bp EAR 시변/비선형. SEC original filing/axis vs companyfacts, 2024 BOK IO 공개 2026-09-21, BEA/HS concordance; I/O prior/transposed price solve. 10 repo 45파일, 52 web; 실제 API/가격/경제 성과·가중치 미확정. D4c-1 B 정책 우선 및 M2b 노출/시장 반응 실증 동급 후속. M1a 이벤트 분리 필수.

[D4c-1 실제 거래정책](../research/empirical-validation/AI_INVESTMENT_OFFICE_TRADE_POLICY_R3D4C1_v0.1_20261228.md) — B 상태별 feasible action(관망/신규진입/보유/감축/청산/재진입)과 거래가격·시각·실행/위험/비용 별도. A-only/B-only/A+B 및 고정 entry/exit ablation. 승률·손익비·순기대·하방·불확실성, 장벽 순서 미확정/갭·체결·부분청산·OCO·종가 신호 시차 P0. 최초/수정 발표 별도 유지. 13/13 합성 산술, 15 repo 71/78 files. KIS 공개 전략 DSL/LEAN 연동 우선 참고 후보이되 generator 일봉 종가 SL(장중 stop 아님), 3 tick bands 현행 KRX 표 불일치, 수정주가/시점/fee·latest image/권리 검증 필요. 경제성과 미검증, 실제 승인·정책 수치 미확정. D4c-2/M2b 공동 후속.

[D4c-2 체결·시변 비용·과최적화 감사](../research/empirical-validation/AI_INVESTMENT_OFFICE_EXECUTION_VALIDATION_R3D4C2_v0.1_20261228.md) — KIS PythonData EndTime=Time 및 Base/USA generic NY always-open fallback·ImmediateFillModel 조건부 경로, 일반 Equity와 구분; 실제 image/TZ/체결 trace 필요. KRX 2023-01-25 tick 및 연도별 세금, US SEC/FINRA effective fees, endpoint별 수정/원주가/FeeModel 통화 gate. 18/18 독립 합성: close vs next-open +2.514/−.852%, 2025→2026 비용 후 부호 반전, 승률 vs 기회당 순수익, purged split 및 PBO tie 0/100/0%, DSR/240회 영가설·A/B factorial. 8 repo 80/90 파일 조회(78 고유); purgedcv MIT split/metrics 조건부 후보, AI skill GPL3 방법 참조. 실제 경제효과·실응답·엔진 실행·권리 미검증. D4c-3 수용 조건(별도 승인·데이터 gate) 및 M2b 기업노출/최초·수정 event impact 공동 후속.

[R3-D4c-3A 역사 실자료 대입](../research/empirical-validation/AI_INVESTMENT_OFFICE_HISTORICAL_REPLAY_R3D4C3A_v0.1_20261228.md) — 사용자 확정 대량 역사자료 반복 검증. 17 ETF+12 미국 주식 2006–2017 수정 OHLC 6,032 asset-policy-period-cost, 86,507 자산×관측간격, 11 규칙+2 baseline(13)·4 비용·3 부분+전체. 32 data blobs(29+3 mirror SHA)·3 이상일 제외 및 다음 관측일 거래차단/377 native sensitivity. 10bp full: ETF buyhold 7.60% CAGR/46.78% MDD, SMA50/200 6.58/17.00, RSI40/60 2.78/40.25 승률76.66%; ETF MACD 0→25bp +2.25→−2.87%. 0/22 규칙 buyhold CAGR 초과, MDD 감소 22/22(노출 다름), 사후 exposure matched 별도. 실제 데이터 제한 실증 D3 자체 계산; survivor 편향·수정가·결측·retrospective·실행/권리 제한, true OOS/실거래 및 A/A+B 성과 미검증. 다음 D4c-3B 확대·raw/PIT/권리와 M2b 최초·수정 event-time 동급.

**사용자 확정 역사 실증 운영 원칙:** 가능할 때 개별 전략 가설을 수많은 실제 역사자료에 대입하여 시간순·기간/국면·비용·노출/위험·비교군별 성과를 누적 검증한다. 합성 테스트는 구현/오류검증이며 실제 성과 근거가 아니다. 명확한 gate를 통과한 범위에서 실증하고, 데이터 사용권/정확성/시점이 부족한 분야의 결과는 조건부로 표시. 최종 전망·현재 거래 판단은 최신 원자료 별도 필요. A, B, A+B 및 최초/수정 발표에 모두 적용.

## 14. 주요 근거 (공식 원문 중심)

- Claude Agent SDK 구독 사용 안내: https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan
- Claude Code SDK 개요: https://code.claude.com/docs/en/agent-sdk/overview
- 사용자 정의 도구: https://code.claude.com/docs/ko/agent-sdk/custom-tools
- SDK 서브에이전트: https://code.claude.com/docs/ko/agent-sdk/subagents
- SDK 구조화 출력: https://code.claude.com/docs/en/agent-sdk/structured-outputs
- SDK 권한: https://code.claude.com/docs/en/agent-sdk/permissions
- Agent Skills 공개 규격: https://agentskills.io/home
- Codex 스킬: https://learn.chatgpt.com/docs/build-skills
- Claude 최신 모델 릴리스: https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6
- Claude Code 샌드박스: https://code.claude.com/docs/en/sandboxing
- Claude Code Hooks: https://code.claude.com/docs/en/hooks
- MCP 보안 원칙: https://modelcontextprotocol.io/specification/2026-07-28
- OWASP AI Agent Security: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
- FastAPI 배포: https://fastapi.tiangolo.com/deployment/concepts/
- KIS 공개 구현: https://github.com/koreainvestment/open-trading-api
- TradingAgents: https://github.com/TauricResearch/TradingAgents
- OpenBB ODP: https://docs.openbb.co/odp
- LEAN: https://www.quantconnect.com/docs/v2/lean-engine/getting-started

---

정본 운영 원칙: 이 문서의 잠정 결정은 추후 연구 근거와 사용자 합의에 따라 수정한다. 투자 분석 논리의 복원·구현이 제품 정의를 대체해서는 안 된다. 구조 연구를 계속하되, 새로운 제안이 기존 결정과 충돌하면 변경 이유와 영향 범위를 명시한다.
