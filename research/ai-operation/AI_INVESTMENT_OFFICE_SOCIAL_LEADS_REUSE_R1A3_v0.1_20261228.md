# R1-A3 — 영상에서 발견한 금융 연구 도구·자가발전 실험·모의운용의 독립 소스 감사
기준일 2026-12-28 KST | UDRP-alpha.4 / 연구 운영 표준 적용 | 상태: D0–D2 소스 감사 및 제3자 원장 산술 확인, 실제 투자 경제성/실시간 공급권/Claude Pro 실행 검증 미완료.

## 0. 목표와 우선순위
사용자가 제시한 인스타그램 3건은 탐색 단서이지 전략 성과의 근거가 아니다. R1-A/R1-A2와 R3-D4c/S3의 결과 및 A(투자 대상 선택), B(거래 시점/보유/청산), R(공통 실행 위험)의 독립성을 유지. P0은 미래 정보 차단·실패/무행동 포함 원장·현금 및 체결 위험·검증 구간 격리·실시간 신선도/권리; P1은 A 리서치 템플릿, B 시그널 조합 실험·학습 기록; P2는 모델간 리더보드 및 화면. 기준선은 기존 S3/R1-A2이며 이 회차는 실제 전략의 경제적 비교가 아니라 재사용 가능한 운영·검증 장치를 탐색. 최신 시장자료를 이용한 전략 OOS 신규 실행, 설치, 인증, 유료 호출, 실거래는 0. 새 경제성 주장 없음.

## 1. 영상 3건과 동일성 검증
1. https://www.instagram.com/p/Dg9VDnuswYs/?img_index=3 : Olio AI Trading 비교 이미지. GPT/Claude/Gemini 성과를 내세우는 화면. 개발자 앱 목록의 명칭·설명상 **모의투자**. KR 설명에는 수수료/세금/환율, 코스피/S&P 500 비교, 근거 출처, 반대 근거, 관망 및 재판단 조건, 30분 주기, 제한된 종목군·집중도 한도 등이 제시됨. 영어 Google Play는 모의 자금 $100,000 및 100 미국 주식, 계좌 미연결을 설명. 지역별 설명을 하나의 수익률 계산 계약으로 합치지 않는다. 해당 기간의 전체 원시 거래·초기/기말 순자산·비용·벤치마크·시점 데이터 없음; 실거래 수익/독립 검증 성과 아님. 동일 출처 GitHub 검색 결과 0; 공개 API 또는 원장 제공을 확인하지 못함(부재 단정 아님). 참고: [KR App Store](https://apps.apple.com/kr/app/id6842846378), [Google Play](https://play.google.com/store/apps/details?id=com.linercorp.olio). 별도 모델 경연보다 공통 입력/리스크, 거래 및 관망 근거, 반대 의견, 무효화 조건을 채택 후보로 둔다.
2. https://www.instagram.com/reel/Dg1gDxHggdb/ : ai_investor_kr의 trading-loop 영상. 자연어 전략→5년 백테스트→실패 분석→조건 수정→재검증. 화면에서는 5매매/20% 승률/-10.4% 및 조건 수정 후 개선된 숫자를 보여줌; 정확한 데이터, 전체 시도수/수수료/검증구간, 스킬 전문 미확인. 게시자 설명의 DM 안내는 따르지 않음. 동일한 소스/동일한 작성자를 공개 웹/GitHub에서 식별하지 못함; 유사 이름 jev-loop는 별개의 거래실험 코드로 판명. 대신 실제 루프 구현 AutoBacktest/RD-Agent를 조사.
3. https://www.instagram.com/reel/DhaaqDVAu3g/ : 표시된 5개 이름이 [Anthropic 공식 financial-services marketplace](https://github.com/anthropics/financial-services/blob/18162e3e891fc005e5e44523e392e73a1a202da8/.claude-plugin/marketplace.json)의 financial-analysis, equity-research, market-researcher, earnings-reviewer, model-builder와 일치. 총 19 등록 항목. 공식 소스의 기능을 확인했으나 영상 제작자의 실제 설치 구성 또는 결과 수치는 검증하지 않음.

## 2. 공식 Anthropic 금융 기능 — 전면 채택이 아닌 A 데이터/분석 계약의 재사용
Apache-2.0; 22개 파일의 스킬/agent/command/manifest/검산 스크립트/managed 예시 원문 확보. 아래는 원본의 기능 확인 및 AI IV에 적용할 설계 판단으로, 스킬 실행 결과 아님.
| 기능 | 실제로 확인한 구조 | AI IV 추가 계약/우선순위 |
|---|---|---|
| Equity Research | thesis-tracker: 투자 논지와 반증 리스크/사건, 최신 변경 이력; initiating-coverage/quality checklist; catalyst-calendar와 earnings-preview | A 독립 버전/반증 이벤트, 발표시각과 가용시점. 최초 발표 및 수정 발표 각각 event로 기록; B의 손절/익절과 결합 금지. 우선 P1 |
| Earnings Reviewer | 실제 실적/컨센서스/직전 자체 추정치, 세그먼트·경영진 발언·가이던스; model-update에서 가정 전후 비교 | consensus snapshot/GAAP·조정 수치 분리, 정확한 발표 이전 컨센서스, 개정분 별도. 동일 분기 발표 revision/원문·출처 검증 P0 |
| Market Researcher | 업종 규모·성장/가치사슬/경쟁력·비교기업 | A 업종/종목 선정, 한국/미국 KPI와 제도 차이. B 매매 신호로 직접 변환 금지 |
| Financial Analysis | comps·competitive-analysis, 원천·비교기업·공식 일관성 | 자료 제공사 독립 대조, 시점/통화/회계의 일치, 실제 실적/추정치 분리; 투자 매력도 원천 |
| Model Builder | 3-statement/DCF/감도분석 구조 | 가정/입력/결과·수식 및 단위 독립 계산; valuation은 A의 조건부 가치, B 적정 진입가격·손익비와 독립 결합 |
코드 검산 반례: dcf-model/scripts/validate_dcf.py는 data_only 캐시 셀의 오류 문자열을 검사하지만 null 캐시를 산술 재계산하지 않으며, 미존재/미확인 항목 경고만으로 통과할 수 있음; 양수 범위 중심 WACC/g 스캔으로 0 또는 음수 g 검증 불충분 가능. 계산/재계산된 독립 typed field, terminal g<WACC, 회계 등식·현금흐름/순부채·주식수, 빈/오류/경계 fixture 요구. 이 스크립트 직접 실행은 0, 정적 코드 경로 분석.
공식 financial-analysis/.mcp.json에 12 연결 키(Daloopa, Morningstar, S&P Global, FactSet, Moody's, MT Newswires, Aiera, LSEG, PitchBook, Chronograph, Egnyte, Box). README 기술과 manifest count 불일치(11 vs 12); agent 정의의 capiq prefix와 manifest sp-global 간 실제 런타임 매핑 확인 필요. managed-agent example은 별도 API 운용 형태이므로 Pro CLI와 동일시 금지. [Claude Academy](https://academy.claude.com/tutorials/install-financial-services-plugins-for-cowork) 공식 설명은 Claude/Claude Code 재사용과 별도 제공사 구독/API key 가능성을 명시. [금융 제품 개요](https://claude.com/resources/guides/claude-for-the-financial-industry/product-overview), [FactSet MCP](https://developer.factset.com/mcp) 참고. Pro 기본 가정 유지, 시장 데이터/실시간·한국 커버리지/권리·요금·쿼터 실측/R1-B/R2-B2 없이는 접근 가능이라 하지 않음. 금융 데이터 우선순위는 기존 KIS 등의 실시간 시세/거래소·공시/뉴스 원천과 동일 조건으로 비교할 것. 외부 커넥터의 라이선스와 코드 라이선스 별도.

## 3. 자가발전 전략 연구 — 유사 구현을 실제 코드로 검토
| 후보 | 확인한 구현 | 제한/채택 판단 |
|---|---|---|
| [AutoBacktest](https://github.com/LeFi8/autobacktest/tree/b576d8a9215de830ec2611740e897bc624617c56) MIT | 후보 수정 병렬, AST/소스 검증·subprocess smoke/미래참조 점검, walk-forward·DSR/PBO 관련 gate, select→confirm, holdout peek cap, SQLite lessons·attempt ledger, 재개/다양성 검증 테스트, 비용 및 현금 비중 | 가장 직접적인 실험 루프 참고. 평가기는 전일 weight 이동+일별 수익 벡터화, 잔여 현금 0% 이자; B 개별 주문/stop/target/gap/시간/거래소 규칙 대체 불가. LiteLLM API 경로는 Pro CLI 보장 아님. 테스트 미실행. sandbox는 제한 검증이지 OS 보안 보장 아님 |
| [Microsoft RD-Agent](https://github.com/microsoft/RD-Agent/tree/484776c211e4fbbeef03e0ec00d6bbee7362a4f4) MIT / [논문](https://arxiv.org/abs/2505.15155) | quant loop는 가설→factor/model 실험→평가→feedback/다음 가설. feedback.py는 현재/기준 모델 결과를 프롬프트에 넣고 교체 여부를 반환. Qlib 예시 train 2008–14, valid 2015–16, test 2017–구성 종료 | 연구 가설 생성·상호 비교·반례 저장 P1. 반복 피드백이 테스트 결과를 재활용하면 해당 구간은 개발용; 이 소스에 독립 최종검증 격리 보장 확인 못함. LLM 교체 권고는 R/A/B gate 대신 사용 금지. API credential 필요 |
| [AlphaAgent](https://github.com/kamendula/AlphaAgent/tree/9a97df730fd26696fde3d7904cdda3a2c26114ae) MIT | deterministic bar-by-bar, 신호 종료 후 다음 봉 시가, stop 우선·target·time/eod, LLM 제외. PIT guard의 날짜 검사/익명화/근거 제한/기억 누출 probe, 테스트 | B의 기계 평가와 연구 분리 P0. 단순 백테스터는 stop 아래 갭 시 stop 가격에 체결, 원장 손익 비용 미반영; 포트폴리오 공유 현금 부족. PIT guard opt-in; filing 누락 허용·날짜만 비교·다른 router method passthrough, 데이터 vintage/정정/시분초/모델 기억·내용 검증 추가 필요. 단순 0값/괴리 fixture 검증 후 채택 |
| [jev-loop](https://github.com/snafu4/jev-loop/tree/5e8ef0f2650866a1656bfc53385d15d33e170381) | 명시 paper default, 결정 → 주문 전 리스크 veto, stale data·daily loss/drawdown/지연/API 오류 등 hard cap, replay holdout 옵션 | 영상의 동일 trading-loop 아님. 위험 규칙 아이디어만, 원문 코드 배포권 명확하지 않아 복제하지 않는다; 실제 주문/인증 금지. replay는 동결 검증 시험 대체 못함 |
### 결정적인 비교(정적 반례, 합성 예시)
AutoBacktest orchestrator의 confirm 실패 사유는 gate detail을 통해 LLM 피드백에 들어갈 수 있고 peek cap은 제한일 뿐 동일 검증 구간을 완전 봉인하지 않는다. 따라서 AI IV는 D(탐색)→V(롤링 개발검증)→C(사전등록 단회 동결)→F(신규 실제 이후 기간/모의 forward) 구간 및 dataset lineage 분리. C 결과가 연구자/LLM에 공개되면 해당 C는 소진, 수정 뒤 새 C/forward 필요. C 수치·실패 상세를 연구자에게 전달하지 않고 gate 결과도 소비 기록. 기간 간 보유 충돌 purge/embargo, all-trials count 및 탐색 비용/실패 저장, holdout 접근장부. 신뢰구간·다중검정·상관/국면/유동성·거래비용 포함 후 개선 인정. 예: stop 95, 다음 시가 90, low 88이면 95 체결 가정은 5/주 낙관 차이(별도 비용 전); 동일 봉 stop/target은 보수적 순서/분봉 검증. 실제 전략 평가의 신규 증거 아님.

## 4. 공개 모델 비교 운용 — Olio 외 독립 사례와 실제 원장 관찰
[HKUDS/AI-Trader](https://github.com/HKUDS/AI-Trader/tree/f9c0864fd7519a136f1dcac4198fc4a132e95fef) MIT, [논문](https://arxiv.org/abs/2512.10971). main은 AI-Trader 봇/AI-Exchange 서비스로 분리; README는 stale quote guard, timezone(DST), zero-price PnL 수정 이력 명시. 연구 export 거래 schema, realtime quote 미확보 시 client price 주문 거절 테스트, tool_trade cash/수량 상태 및 log 확인. tool_jina_search.py 검색 URL 단계에서 날짜 unknown 또는 변환 동일값을 통과시키는 분기 확인; 최종 도구 전부의 안전을 보장하지 않으므로 AI IV는 published_at 가용/수정본·시장 시각 독립 gate. 현재 main의 소스를 과거 버전과 동일시하지 말 것. 공개 원장은 [Official-AITrader-v1 고정 commit](https://github.com/HKUDS/AI-Trader/tree/c8b24a00b106279ec17f434421b8978e0b5e341d)에서 직접 3개 미국 주식 포지션 JSONL 전행 parse 및 비교. 2025-10-01 ~ 11-07, action 기록 28일/초기 현금 10,000(로그 표기), 701 rows including three initial rows, 698 action records. 각 row의 ID 연속, timestamp 비감소, nonnegative positions/cash, position delta vs action amount: 위반 0. 다음은 로그 산술이며 실제 실거래·독립 경제성 수치 아님.
| 모델(해당 구버전) | 기록 | buy / sell / no_trade | 0수량 | 실제 양수수량 매매 | 마지막 보유 종목수 |
|---|---:|---:|---:|---:|---:|
| Claude 3.7 Sonnet |265|95 / 73 / 97|2|166|19|
| Gemini 2.5 Flash |242|59 / 47 / 136|2|104|1|
| GPT-5 |191|31 / 14 / 146|0|45|5|
합계 행동 698; 양수수량 매매 315, no_trade 379, 0수량 거래 4(Claude id125,148 buy; Gemini id88,89 sell). 4건은 현금 변화 0, 체결 아닌 0수량 행동. 다른 행의 현금 방향 일치; 거래 단가/비용/장중 as-of·공급원 raw tape/의도 달성·잔고평가 확인하지 않음. no_trade는 **미거래이지 전액 현금 보유 아님**. 행 수와 호출/기회 분모가 모델 간 달라 단순 행동 비율을 정확도/승률·수익률로 비교하지 않는다. 이 버전의 모델 성과를 최신 GPT/Claude/Gemini로 외삽 금지. 원본 재배포하지 않고 blob sha·집계만 보존. [공개 데이터 링크](https://huggingface.co/datasets/T1anyu/AI-Trader)는 추가 후보이며 이번에 자료 접근/권리/품질 확인하지 않음. 비교 모델보다 같은 스냅샷·기회·현금·제약·원가·체결·전략 버전·기권과 결정의 reason/ts를 동일 통제하는 설계가 우선.

## 5. AI IV 적용 설계: 검증 가능한 자가발전
- 역할 A: 원천/업종/실적/밸류/위험을 버전·반증조건과 함께 저장. A와 B 및 macro initial/revision 사건 독립. 역할 B: 신호를 가격 구조/거래량(임계 및 국면)/유동성/추세/모멘텀/변동성/지지저항/외국인·기관·선물·공매도 등 역할로 나누고 상관 중복·필수/보조/무효화와 진입/손절/익절/최대 보유/현금/재진입/규모 명세. 기존 S3의 증거(저RVOL vs nonlow 차이, 높은 거래량 필수 미입증) 유지. R: 신선도·권리·체결/비용/포트폴리오 위험·강제 관망.
- 연구 실험 데이터 계약: hypothesis_id/parent_id, A/B/R 역할, horizon/market/universe, 신호·가설 근거/반례, data_snapshot_id/clock/vintage/venue/session/provider/rights/raw_sha, train/validation/confirm/feed scope, strategy_hash, all-trial ledger, benchmark, 거래 기회 및 action/no_action/zero_size/no_fill, quantity/price/fee/slippage/gap/cash/timestamp, reason/exit/stop target, win rate/avg win-loss/expectancy/MDD·exposure·비용후 CAGR·회전·일별/국면별 효과/CI. Zero trade는 포함 분모를 명시하고 승률 미정, 0수량은 fill 제외. 같은 후보군/시간/현금에서 baseline·조합·ablation 비교.
- 학습: 실패와 성공에서 조건별 교훈 후보(근거 실험/범위·표본·불확실성·반례·TTL/새 검증), 구조적 실패 vs 데이터 실패 vs 시장 모드 구분. LLM이 가설 작성 가능; 정적 계약과 코드 검증, 실제 독립 역사자료 평가, R gate, 동결 검증/forward 확인을 통과해야 rule version 승격. 손실 회피/손익비와 적중률을 함께 보고 어려운 장 관망/현금도 후보 정식 정책. 자동 승격·실거래·라이브 API 실행은 이번 회차 금지.
- 실시간 엄격성: 증권사/공시/발표·뉴스 공급원별 source timestamp, published_at, received_at, usable_at, valid session/quote type 및 latency, as-of·거래소 캘린더·시간대·수정 원장·outage state. 최신성 실패는 관망/판단 보류. 당일 시가·전일 종가 및 발표 버전으로 대체할 때 명시; LLM의 최신 웹 검색만으로 실행 가격 생성 금지. KIS 등 기존 API 후보와 신규 Anthropic MCP 제공사 역할별 검증, 데이터권·비용 확인 후 적은 범위 read-only 승인 시험 예정.
- 향후 P0 새 한국/미국 실제 역사 데이터 및 제공사 권리·시점 확인, S4 복합 신호의 사전등록/직접 재생/손절·익절·현금·거래량 핵심 검증과 A XR-A1/M2b 기존 연구는 동급 진행. P1 위 저장 계약과 교훈·실험 격리 최소 fixture 및 test plan을 별도 검증, 공식 skills는 읽기/추출 템플릿 후보(기존 채택 단계 아님). P2 리더보드. R1-B 실환경 승인 필요. 외부 전송/원장 라이선스 및 source code license 구별.

## 6. 관측량·실패·재현
웹 검색 12 질의, GitHub 저장소 검색 5 질의, 추가 원문 웹 9개 open 요청. 고정 HEAD 6개 repo 2,072 blob 경로(363+151+920+107+52+479=2,072), 소스/README/manifest/license/test 71파일 실제 조회 성공, 별도 v1 tree 1,849 blob 및 원장 3파일(701행). 원문 조회의 형식·내용 기준 제한, 테스트 실행 0. 조회 74 파일 원문 & 7 tree(6 main 및 v1), 프로젝트 내부 파일/HEAD 조회 별도. 동일 trading-loop/Olio 코드 미발견; 새 평가 소스도 실제 실행·시세 API 호출·승률/수익성 비교 0. 웹 제공사 문구는 자체 주장; 별도 provider 구독/시세 지연/재배포 권한 미확인. 자료는 코드 관찰과 독립 JS 원장 산술로만 평가. 모든 핀·파일 blob 및 검색어·원장 집계는 [증거 JSON](R1A3_DISCOVERY_EVIDENCE_v0.1.json). 기존 실증/우선순위는 변경하지 않는다.
