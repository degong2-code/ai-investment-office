# R1-A — Claude Pro 중심 운용: 공식 구독 경로·투자 구현·사용량·안전성 심층 연구
기준일: 2026-12-27 KST | v0.1 | 설계/정적 감사, 실제 Claude 로그인·호출 0
시작 정본 main `0c986cfd9403a2d4374bb10eedbff11802c16694`; [제품 정본](../../docs/PROJECT_CANON.md), [R2-B1](../data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md). 사용자 질문에 답한 뒤 진행한 R1 병행 연구. AGENTS 및 필수 정본, UDRP-alpha.4 전문/투자 연구 운영 표준 직접 조회. 개발·설치/인증·결제·자동매매는 승인 없음. 증권 공급원 선정 및 기존 R2-B2/R3-C4 실증은 미완료로 보존.

## 1. 결론/변경된 판단
**Claude Pro 공식 로그인 + 로컬 독립 수집/계산 + 필요할 때만 AI 분석**을 기본 설계 가정으로 유지한다. 실제 Pro 사용량/분석 품질/가용성 G07을 통과하지 못하면 사용자와 범위를 재결정한다. 구독이 실제 인증된 것이 아니며 한 달 실제 사용량을 확정하지 않는다. ChatGPT Plus/Codex는 비교 후보, 별도 AI API/상시 이중 구독/유료 자동 전환은 기본에서 제외. 데이터 API 유료 여부는 별도 R2 연구/승인.
- 첫 연동: 공식 Claude Code CLI의 non-interactive 실행, 공식 로그인 상태와 환경 확인 및 schema/원장 수용검사. 이어 Python Agent SDK(실제 소스 0.2.205)를 같은 계약으로 비교. SDK 자체가 CLI를 실행하므로 다른 모델이나 무제한 사용 경로가 아니다.
- 발견한 함정: **`--bare` 모드는 구독 로그인 사용 불가**; 공식 설정은 API 키가 있으면 `-p`에서 우선한다. 현재 SDK는 부모 환경을 대부분 상속한다. bare 자동 전환, 신규 설치·패키지 업데이트 때 계약 회귀 검증 필요.
- 자동화의 핵심은 금융 데이터 수집 시스템이지 Claude의 지속 실행이 아니다. 공개 기존 프로젝트에서 local code aggregation, result envelope, data fallback 표시, evidence ID, schedule claim, MCP read-only 기능을 확인했다. 그대로 도입보다 정형 데이터 게이트와 Claude용 얇은 어댑터를 결합하는 안이 우선.
- LangAlpha가 구독 기반 금융 터미널의 목적에 가장 가깝지만 외부 데이터/인증 보관/hosted platform·거래 도구·운영 의존성이 큰 통합 프로젝트. 우리 범위/권리/보안 검증 전 전체 설치 후보로 승격하지 않는다. InvestSkill은 기존 스킬/검증 체계, TradingAgents는 evidence/계산/에이전트 budget 패턴, PRISM-INSIGHT는 한·미/KIS 공급 계층의 구체적 후보. **Claude Pro만으로 완성된 시스템이라고 주장하지 않는다.**

## 2. Claude Pro의 실제 공식 계약 (D1)
| 근거 | 확인 사실 | 제품 결정 |
|---|---|---|
| [Agent SDK 구독 지원](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-claude-plan) (2026-10-30, 10/7, 6/15 업데이트) | 공식 로그인 기반 SDK, `claude -p`는 포함 구독 한도에서 차감; Max/Ultra/Team 월 API credit 별도 | Pro에서는 공식 로그인만 지원 경로 시험. 별도 Console API credit을 Pro 포함량으로 가정하지 않음 |
| [Claude Code 구독 FAQ](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan), [가격/한도](https://claude.com/pricing) | Pro 5시간/주간 한도; 웹/코드 등 같은 사용량 풀, 모델·작업 길이/복잡도에 따라 다름, 고정 메시지 수 아님 | 상태/실측 기반 예산 관리. 구독 한도를 토큰/일로 추정 변환하지 않음 |
| [인증 우선순위](https://code.claude.com/docs/en/authentication), [CLI 문서](https://code.claude.com/docs/en/cli-reference) | cloud provider·AUTH_TOKEN·API_KEY 등이 저장 로그인보다 앞섬. 특히 `-p`는 API_KEY 존재 시 그것 사용. auth status JSON authMethod, configDirectory 및 신규 CLI loginExpiresAt 가능 | 별도 제한된 runner 환경, credential 값 출력 금지. 실행마다 'claude.ai' 기대, 실제 Pro/사용량 크레딧 꺼짐을 사용자 설정에서 확인. auth 상태만으로 실제 청구까지 증명 안 됨 |
| [Headless](https://code.claude.com/docs/en/headless) | bare는 저장 로그인·CLAUDE_CODE_OAUTH_TOKEN 사용 불가; 향후 기본 될 수 있음. 기본 -p는 신뢰 확인 없이 project hooks/MCP 연결 가능. bare는 hooks를 전달해도 실행 안 함 | bare 또는 SIMPLE 모드 금지, 신뢰된 격리 작업 폴더/설정과 MCP 지정, 외부 repo에서 headless 실행 금지. version pin+release 회귀. safe-mode는 진단 후보(운영엔 MCP 필요한지 확인) |
| [Usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans) | 포함량 소진 시 활성화된 credit은 자동 PAYG, 잔액/자동충전 및 월 spend limit 구분 | 사용자 승인 하에 사용량 크레딧 비활성 및 자동충전 미사용 확인; 실제 계정 미접근. 설정 안되면 테스트 중지; 별도 API key나 모델 자동 fallback 금지 |

구독 정책은 변경될 수 있다. 공식 FAQ의 6/15 공지 변경 중단 및 10/7 업데이트 때문에 오래된 제3자 게시글/요금·토큰 수치보다 현행 FAQ 우선. Pro 계정 본인의 공식 CLI/SDK 인증만 연구하며, 토큰 추출/보관 복제/계정 회전/비공식 proxy를 구현하지 않는다. 로컬 MCP의 처리 결과가 Claude 모델에 복귀하면 외부 전송이다. 시장 데이터 제공자 허용·개인원장/비밀 제외 여부와 별도로 모델 서비스 정책 확인을 요구. Anthropic 키 필요 여부와 금융 공급처 API 키 필요 여부는 별개다.

## 3. 공식 SDK·CLI 실체와 관측 한계 (D2)
[Python SDK](https://github.com/anthropics/claude-agent-sdk-python/tree/6194733ee06e0a032d1c34afaafe0363d23aeb1e), MIT, `_version.py` 0.2.205 소스(2026-12-24), 배포 설치 버전 아님. types, parser, transport, rate limit tests, calculator/MCP e2e 테스트 파일 직접 확인(실행 0).
- `ClaudeAgentOptions.tools=[]` → built-in tool 제한, `allowed_tools`는 auto-approve, `disallowed_tools`는 deny, `strict_mcp_config=True` 옵션 공식 명세. transport에서 실제 CLI args로 변환. `setting_sources`, max_turns, max_budget_usd, model, output_format, hooks, resume 등을 확인. SDK transport는 부모 env를 상속하여 options.env를 덮어쓰고 CLAUDECODE만 제외하는 경로: **옵션 env={} 만으로 API key·gateway 자격정보 제거되지 않는다.** 외부 격리 launcher에서 허용 env 구성하고, 인증 및 tool manifest 확인.
- [permissions](https://code.claude.com/docs/en/agent-sdk/permissions)에는 dontAsk+allowed_tools도 기본 무승인 read-only Bash/Agent/파일 읽기까지 자동 차단하지 않음. allow로 통과한 호출은 canUseTool callback을 건너뜀. PreToolUse deny 및 tool definition 제외, 실제 백엔드 거부, OS 접근 제한을 함께 사용. sandbox는 shell 중심이고 local MCP/command hooks는 밖에서 동일 권한으로 실행([sandbox](https://code.claude.com/docs/en/sandboxing)). strict_mcp_config는 built-in artifact 서버가 예외일 수 있음([CLI](https://code.claude.com/docs/en/cli-reference)), 환경에서 도구 목록을 독립 확인해 허용되지 않은 도구는 실행 보류. 기본 연구 MCP는 시장 정보와 가상 자료 계산만 존재, 주문/계좌 read, unrestricted shell, 파일/네트워크 접근도 제외. 기본 도구를 0으로 시작 후 필요한 근거 read만 별도 검증.
- `RateLimitEvent` actual typed: status allowed/allowed_warning/rejected, resets_at(epoch seconds), rate_limit_type five_hour/seven_day 등, utilization 0~1, overage_status/disabled_reason 및 optional raw. tests have warning/hard reject/minimal field samples. Parser의 raw isUsingOverage 또는 미래 유형은 명시 확인 후 해석, unknown이면 보수적 block. `ResultMessage` num_turns, model_usage, is_error, structured_output, stop_reason, total_cost_usd, permissions denials, api_error_status. [공식 statusline](https://code.claude.com/docs/en/statusline) 5h/7d used_percentage(0~100), resets_at; 첫 API 응답 이후에만 제공되고 각 창 독립 결측 가능. headless의 매번 동일 availability 보장 없음. subscription %와 token 및 USD estimate 분리; absent=unknown이지 0 아니다. [cost tracking](https://code.claude.com/docs/en/agent-sdk/cost-tracking) assistant message ID로 토큰 중복 제거, resume 이전 session spend 포함 가능; cumulative 결과를 매번 합산하면 중복. SDK/CLI의 max_turns·USD 추정 예산 cap은 구독 잔량/청구 0 보장이 아니다.
- [structured output](https://code.claude.com/docs/en/agent-sdk/structured-outputs) SDK re-prompt/validation, ResultMessage subtype/status를 보되 애플리케이션에서 별도 스키마와 원천/계산 검증. CLI exit0 또는 JSON 완성만으로 근거 진실성 보장하지 않음. stdout/stderr 분리, init model/tool manifest, terminal result, returned session, run_id, schema/snapshot/claim/calc ID 검사. 프롬프트/자료/응답의 민감정보나 내부 추론을 원장에 저장하지 않는다.
- [SDK issue #689](https://github.com/anthropics/claude-agent-sdk-python/issues/689) 구버전 rate_limit_event 미인식(닫힘); 현행 파서에 처리 존재. [#1508](https://github.com/anthropics/claude-agent-sdk-python/issues/1508) malformed nested raw TypeError 공개(0.2.181), 현행 소스 rate_limit branch는 KeyError만 catch하므로 해당 반례 검사 필요(실행 재현 아님). [#1110](https://github.com/anthropics/claude-agent-sdk-python/issues/1110) 0.2.115 macOS 종료 후 async generator hang 보고 OPEN, 현재 독립 재현 없음 → watchdog, PID 소유한 process만 종료, partial/failed state. 
- [Claude Code #115911](https://github.com/anthropics/claude-code/issues/115911) 12/9 Ultra 사용자 credit 소비 보고 OPEN, 사용자 보고이지 Pro에서 재현·공식 결론 아님. [#118378](https://github.com/anthropics/claude-code/issues/118378) 12/18 subscription balance 프로그램 노출 개선 요청 OPEN. 따라서 실증에서 설정/계정 청구 내역을 대조하고 **실제 초과금 0** 검증. 자동 에이전트 반복/다중 병렬 실행은 초기에는 안 함.

## 4. GitHub 직접 발견한 기존 성과와 검증 반례
10개 고정 저장소 67파일 원문, 각 후보 기능 관련 영역 검토(D2/일부 문서 D1; 실제 설치/실행 0). 
| 기존 구현 | 검증된 소스 요소 | 재사용 판단·조건 |
|---|---|---|
| [LangAlpha](https://github.com/ginlix-ai/LangAlpha/tree/43734df417c9f2d16a47bc0d1cc83fa80caa8424) Apache-2.0 | README 구독 로그인/금융 workspace, `mcp_servers/AGENT_CONTRACT.md` + _envelope source/count/data/error/fallback/remaining_tickers, automation_scheduler atomic claim/abandoned sweep/parked firing/시간대, launcher SDK/env, 별도 token custody. README가 큰 데이터 표를 Python으로 집계하고 결과만 모델에 넘기는 구조 설명. | **설계 참고 1순위**, 계약/envelope/스케줄 부분 재사용 후보. 직접 setup token·저장/SSH/별도 credential custody, brokerage/주문, sandbox·Docker·DB·외부 데이터 등 우리 승인 전 도입 금지. provider 및 데이터 rights/비용 별도, 코드 생성 실행 대신 결정론적 계산 우선. [#61](https://github.com/ginlix-ai/LangAlpha/issues/61) 2026-03 구 MCP 빈 결과/annual 조건 보고, 현행 직접 실행 아님. |
| [InvestSkill](https://github.com/yennanliu/InvestSkill/tree/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec) MIT | skill earnings-preview에 공식 IR·as-of consensus·prior guidance·자료 불일치, fact-check/validator와 JSON footer; scripts/check-skill-contract.js, eval-skills.js는 계약/산식/자료/시간 비교, CLI completion 선택, `claude-complete.js`는 별도 API key 직접 사용 | **스킬 평가/분석 구성 참고 1순위**. 기억 기반 가격/추정 fallback을 LOW로 허용하는 규칙은 우리 G02와 상충 → 결측/보류만 허용. 0~100 confidence/score 등 임의 가중치 투자 모델 수용 금지. API 평가 스크립트는 Pro 전용 아님. |
| [claude-equity-research](https://github.com/quant-sentiment-ai/claude-equity-research/tree/79543f4670087041fa4a2480f9805f377c0e3c41) MIT | research.md WebSearch/WebFetch 및 기업·업종·기술·수급·risk/가격목표 리포트, config, methodology | 빠른 분석 흐름 참고, API/feed/시각/독립 계산·PIT 검증 미입증. 검색 기반 시세와 BUY/SELL 강제 출력 금지 |
| [agentii 투자 intelligence](https://github.com/agentii-ai/agentii-investment-intelligence/tree/456589bea46f49b0d1c7337bbed36e52e4a7113e) Apache-2.0 | MCP npx package/AGENTII_API_KEY, data-tools market_data 실 소스 provider probe·키 없음 skipped vs failed, stale cache 명시/degraded; earnings/contract 5 version pins/claim citation | data status/pins/공시/기대치 스킬 계약 참고. npx -y 동적 설치 금지; provider API key/현행 비용/권리·외부 서비스·실제 데이터 확인 전 채택 금지. no-key provider가 실시간/권리/coverage 보장하지 않음. |
| [TradingAgents](https://github.com/TauricResearch/TradingAgents/tree/d25ed9596a620534371509bad36966af32d732e0) Apache-2.0 | 12/23 main은 TS CLI/engine/agents/specs. docs/models는 ChatGPT 구독 경로와 Anthropic API key 구분; budget.ts context fit/old tool result elision, router.ts source/fallback and invalid handling, citations.ts evidence ID/no source marker, earnings-preview skill | 최신 코드가 이전 Python 아키텍처와 다름. Pro 포팅 대신 계산·router/evidence/검증 설계 참조. [#1779](https://github.com/TauricResearch/TradingAgents/issues/1779) 특정 v1.0.2 뉴스 여러 기사 1 evidence ID/3 preview rows로 기사 추적 불가 보고; [#1374](https://github.com/TauricResearch/TradingAgents/issues/1374) 0.5.0 과거 가치평가 누락(오늘 정보 차단 후) 문제. 버전별 증거, 현재 전부 지속한다고 단정 금지. **기사별 origin ID/적시성·원천 보존 우선**, context 감축이 증거 손실이 되어서는 안 됨. |
| [claude-code-scheduler](https://github.com/jshchnz/claude-code-scheduler/tree/f44464eacf7f159407aec0e7fe83a4d6f9d4e026) MIT | native schedule Windows Task Scheduler/Linux cron/mac launchd, base.ts escape·working dir·claude -p, windows.ts/테스트 | OS scheduler 활용 가능, 기본 설정/skipPermissions 선택 경로가 있는 전체 설치보다 독립 단순 scheduler 후보. 구독 인증/env/결과 검증/장상태 별도 필요. |
| [claude-code-queue](https://github.com/JCSnap/claude-code-queue/tree/786ceb587841b6c9dcf16399f2f904f180da734f) license root 미발견 | queue lock/state/cooldown/CLI --resume/kill, reset parser version-specific stderr/heuristics, tests | 상태 기반 재개 아이디어(권리 미확인 코드 복제 금지). env 대부분 상속, optional dangerously-skip, reset time 추정 fallback. SDK typed quota event 우선, 추정 reset 자동 retry/유료 전환 금지 |
| [finance-claude-agent-sdk](https://github.com/lnnujxxy/finance-claude-agent-sdk/tree/9e1125a5c46250b5a0e0ff4366acc64aebe71e72) MIT | 실제 TS query+MCP/skills, Eastmoney data, settingSources=[]로 host settings 격리 시도 | env.ts dotenv override/gateway 토큰, Read/Write/Bash 및 acceptEdits, maxTurns60과 외부 search tooling: Claude Pro 보장 아님, 참고만 |
| [PRISM-INSIGHT](https://github.com/dragon1086/prism-insight/tree/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9) AGPL-3.0 | MarketDataSource Protocol와 SourceChain unsupported/unavailable 분리; KIS read quote reauth once/EGW00201 retry; MCP _answer source/as_of/observed_at/bar_status/intraday_estimate metadata/조회불가!=0, mcp_registry test. README 한국·미국·아침저녁 분석 및 자동매매, ChatGPT OAuth proxy / API 경로 | **국내 KIS/수급·시각·결측 처리의 구체적 연구 후보**, Claude Pro 호환 입증 아님; 주문 기능 및 OAuth 프록시 채택 금지, AGPL 배포/개인 사용 조건 및 공급권 검사 후 재사용 판단. 별도 회차에서 실제 KIS TR/venue/market_data 테스트 검증. |
| [공식 Python SDK](https://github.com/anthropics/claude-agent-sdk-python/tree/6194733ee06e0a032d1c34afaafe0363d23aeb1e) MIT | 위 3절 typed messages/tools/transport/tests | 공식 어댑터 우선 후보, 실제 Pro 인증/한도/호출/오류시험 승인 후 |

추가 후보 anthro SDK demos tree(269 blob)·official skills repo HEAD 및 description 확인, 이번 소스 감사에는 포함하지 않음. anthropics/financial-services-plugins 후보 URL의 branch 해석 실패, 존재하지 않는다고 단정하지 않음. 확인한 13 repo HEAD 12 성공/1 실패, 11 tree 조회, 10 source repo(67파일).

## 5. 운영 구조 후보와 사용량 절감의 자체 산술
목표: **시세 감시가 끊기지 않되 모든 시세 틱을 모델에 보내지 않는다.** R2-B1 Toss/KIS 등 제공권리/실시간 정확도 검증 전 가상 데이터로만 시험.
1. 독립 수집기: 규정 허용 GET/WS, 장 캘린더, 출처 및 feed/venue/raw/수정/세션/수신시각 기록. 정규장 종가/당일 시가/공시/뉴스 PIT, 변경 및 정정. 유효가 허용되지 않은 provider는 unavailable/rights_blocked. 휴장/장후/다른 거래소를 무조건 최신 정규장으로 대입 금지.
2. 결정론적 로컬 피처·스캔/규칙: 단위·주식 분할/빈티지, 가격 변동/volume, 보고된 공시, 뉴스 중복, 후보군 선별, 기존 R3 검증된 산식만 이용. 조건 미충족/불일치/데이터 없음이 판단 보류로 전달. 아직 연구 안 된 가격변화 threshold/전략 가중치 확정 금지.
3. snapshot 및 증거 원장: 모델에는 rights-approved·검증된 compact feature/단위·시점/증거 ID·필요 서술만. 상세 근거는 허용 source에서 on-demand bounded subset. source record와 공개 가능한 summary/derived 권리를 구분; 가공해도 권리 자동 발생 안 함. 매일 전일 종가/장시작/당일 뉴스 업데이트, 관심 이벤트·수동 질문 및 독립 검증이 모델 호출 조건. 이전 분석 이후 실제 바뀐 근거만 재평가.
4. Claude adapter: run_id/snapshot_version/method_version/as_of/model/scope, typed quota/status/error, output schema & deterministic evidence match. 별개 검증은 선행 결론 숨긴 fresh session. model/effort를 고정하거나 바뀌면 별도 결과로 표기. Anthropic API 비용 경로 금지. 
5. 보고/알림: 최신성·누락·비교 불일치·보류 사유를 그대로 표시. 사용량 소진에도 수집/계산 계속, LLM 판단은 pending/stale 및 timestamp 표시, 중요한 원천 이벤트의 사실 알림만. 재개 시 expired decision은 최신 스냅샷으로 다시 평가, 옛 장중 정보로 매매 판단 금지.
6. 자동 실행 선택: [Desktop scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks) 앱 열려 있고 기기 awake 필요; local 파일/MCP 가능. [cloud tasks](https://code.claude.com/docs/en/routines) preview, fresh clone 및 지정 connector, API event; subscription 차감과 별도 trigger limits; 로컬 수집기 직접 access 아님, 권리 불명 원자료/cloud credential 금지. CLI /loop 세션 지속 필요. 일일 간이 보고의 Desktop 예약은 후보; 주 모니터는 OS/local persistent worker + event queue로 두어 AI quota와 무관. 실제 항시 운영에는 기기/서버 가동이 필요. schedule 등록이나 외부 서비스 연결을 하지 않았다.

가정: 단일 종목군 500, 390개 예정 1분 관측, REST batch 200(문서값, mixed/partial 제외), 분마다 AI를 종목별 또는 전체 1회 묻는 비교. 500×390=195,000 심볼 관측, ceil(500/200)×390=1,170 최소 REST 요청. LLM 호출 수 가정:
| 방식 | 일당 모델 요청(가정) |
|---|---:|
| 종목별 분마다 질의 | 195,000 |
| 유니버스 묶어서 분마다 질의 | 390 |
| 장전/개장/마감 정형 보고 3 + 이벤트 중요 6 + 독립 검증 3 | 12 |
단순 390/12=32.5배 감소(요청 수 비교만). 실제 시간/모델 토큰/정확도/구독 사용량 적합성/이벤트 수는 실측 아님. 시장/휴장/시간은 실제 캘린더 사용, 이 390은 산술 가정이며 현재 KR 거래시간 확정 아님. 설계는 중요한 신호를 필터로 누락할 수 있으므로 event detection recall과 지연도 측정해야 한다.

## 6. R1-B 실증 계획 (별도 사용자 승인 필요)
구독 인증/프로그램 실제 실행 및 비용/개인 계좌 접근을 시작한 것이 아니다. 기존 v0.2 G07 및 R2/B2·C4 하드게이트 유지. 실제 모델 선택/effort/예산은 시험 전에 확정.
- 0: 승인된 PC/환경에 이미 설치된 공식 CLI 여부·버전/로그인 상태(비밀 값 미출력), 구독 Pro/Usage credits 및 auto-reload off 화면 확인, 별도 불필요한 환경변수/설정/project hooks/MCP 제거한 runner, 최신 명세 확인. CLI 설치나 로그인 필요하면 사용자에게 필요한 절차 요청. 실제 환경의 사용량 계정 공유와 실시간 증권 API 권리 별도.
- 1: 가상 한 종목 고정 스냅샷, read-only tools 0→1 (가상 데이터 반환), 짧은 3개 사례(정상, 누락, 외부 문서가 부적절 도구 요청). 실제 init tools/model, exit/terminal result, schema 및 독립 값 교차 확인. 외부 자료 접근/host network/개인원장/주문 없음. wait timeout 및 auth/other gateway, permission mode/unsafe tool/바뀐 snapshot을 실패로.
- 2: 같은 가상 입력, 공식 CLI와 Python SDK 둘 다 1개 분석/1개 검증을 순차 비교. 실행 전후 실제 usage 페이지 5h & weekly readings/timestamp, status line 또는 RateLimitEvent if present, tokens by unique message_id, actual model_usage, estimated USD, duration, p50/p95는 표본 충분시만; error/retry/permissions, 실제 별도 usage credits 금액. 같은 계정 다른 작업이면 개별 usage % 귀속 불가 표시; 다른 시간 창/reset 교차에서 delta 무효; 값 없음 unknown. 요청을 반복해 quota를 고의 소진하지 않는다.
- 3: 결정론적으로 만든 변동 이벤트 fixture 20개(정상/partial/stale/duplicate/late/correction/session mismatch/hidden future/rights blocked 등)로 재계산/AI 호출 결정 비교. 승인 후 1~3 실제 거래일 파일럿(데이터키 별도 승인, R2 게이트 충족 때만). 대표 batch brief 3건, 단일 종목 심층 1건, multi-event 1건, 독립 검증 1건으로 시작; 범위/횟수는 시험 가정, 실사용 용량 확정 아님. 별도 기준 자동 event recall, false positive, stale age, provider delay, correctness/source audit, latency 및 구독 %/별도 청구.
- 4: 수용 기준: 인증 및 usage credits off 확인; 무승인 별도 과금/실주문/민감한 원자료/키 전송 0; 값/출처·공개 시각/단위/빈티지 검증; 필수 도구와 결과/실패 구분; rate limit rejection/unknown → 자동 추가 호출 stop; reset 시각이 정확하고 새 입력이 유효한 경우만 다음 승인을 받고 진행; 5h와 주간 여유 및 긴 업무를 시험. 모델별 성능/시간/실제 사용량과 사용자 정상 업무의 남은 한도를 비교. 사용량 여유 임계·fallback 연구로 확정. G07 미통과하면 모델/기간/횟수/분석 범위를 재조정하고 사용자의 별도 결정 없이 Max/paid/대체 API로 전환하지 않는다.

가상 테스트의 제안 input→expected (실행 아닌 acceptance test 목록): (auth=api_key→blocked; bare→blocked; credits_on→blocked; unexpected tools→blocked; RateLimitEvent rejected→paused_quota; warning→defer nonessential; missing reset→manual review; unknown quota→interactive 확인/자동 정지; 429 network/provider→원인별 failed/retry 제한; unexpected API overage raw→stop; malformed event→failed; subprocess exit/hang→timeout; stale quote→partial; missing source→blocked judgement; schema invalid→failed; factual evidence mismatch→blocked; old snapshot after reset→recompute; duplicate event→dedup; unknown model→blocked important result; user cancel→cancelled). 상세값 및 검증은 R1-B에서 확정.

## 7. 탐색 로그/검증 수준/다음 작업
- Web 검색 총 11 질의(6+5); 직접 원문/명세 open 13개(9+4), find 별도. 관련 범위 발췌/검색과 직접 원문을 구별. GitHub 11 repo query 각 10건(limit; 중복 포함110, 전체 검색 아님), issue query 5개 결과 30건(7+8+8+1+6); 8개 직접 이슈 페이지 읽기(상태/본문/버전/재현 주장), 13 HEAD 확인 시도 중 12 성공, tree 11, 10 source repo 67 files(파일별 경로/커밋 아래). 선택한 source files 67/67 조회 성공; 일부 대형 파일에서 관련 기능/테스트 중심 조사, 전문 검토가 필요한 UDRP/정본과 달리 모든 줄 완독은 주장하지 않음.
- 공식 SDK/CLI/Pro usage 문서와 후보 소스 D1/D2. 개발자 실측/이슈는 해당 보고의 증거이고 우리 D3 아님. 현재 실제 클라이언트 로그인·유료 API/SDK 및 증권 키 호출/구독 사용량/현재 피드 측정 0. 실제 Claude 모델 선택/지원, 정확한 구독 청구, provider 데이터/LLM 전송 권리, 결측·성과는 미확증. 최종 채택하지 않음.
- 우선 R1-B: 승인 후 공식 CLI/SDK 가상 read-only 소표본. 승인 없으면 R2-B2 공개 원천/권리/실제 최신성/컨센서스 및 C4 원시 가격/공시 PIT와 PRISM KIS read-only source 추가 감사. R3 계량 검증 계속. 연구 절차에서 GitHub 실제 기능 추적, 현재 API 계약, 미병합/미해결 이슈, 버전 비교를 활용했고 같은 원천을 반복 독립 검증으로 세지 않음.

### 실제 GitHub 검색 질의
- Claude Code financial analysis → 10건
- Claude Code investment → 10건
- Claude Code scheduler → 10건
- Claude Agent SDK finance → 10건
- Claude Code CLI wrapper → 10건
- financial modeling Claude skills → 10건
- investment research Claude → 10건
- Claude Code rate limit → 10건
- AI stock analysis MCP → 10건
- Claude investment skills → 10건
- TradingAgents → 10건

### Issues 검색 질의
- anthropics/claude-agent-sdk-python: rate_limit_event → 7건
- anthropics/claude-code: extra usage → 8건
- anthropics/claude-agent-sdk-python: max_turns → 8건
- ginlix-ai/LangAlpha: claude code subscription → 1건
- TauricResearch/TradingAgents: data source stale → 6건

### Web 검색 질의
- site:support.claude.com Claude Agent SDK subscription plan Claude Pro usage limits claude -p 2026
- site:code.claude.com/docs Claude Code headless scheduled tasks subscription authentication max-turns budget output structured JSON rate limits
- site:code.claude.com/docs Claude Code Pro subscription API key ANTHROPIC_API_KEY extra usage billing
- site:code.claude.com/docs Claude Code MCP permissions tool disallowedTools sandbox hooks scheduling loop 2026
- site:claude.com Agent SDK programmatic personal subscription third party products terms Anthropic Claude Code December 2026
- Claude Code local scheduler CLI subscription Claude Pro financial analysis investment MCP GitHub agent
- site:docs.claude.com agent sdk authentication third party applications claude.ai subscriptions "OAuth"
- site:code.claude.com/docs/en agent SDK rate_limit_event usage rate limit usage status login auth token max turns
- site:support.claude.com usage credits disable Claude Pro data privacy consumer model improvement
- site:claude.com financial services plugins investment research Claude financial analysis plugin Claude Pro data connectors
- site:github.com/anthropics/claude-agent-sdk-python issues subscription RateLimitEvent structured_output claude auth

## Appendix — 고정 원문 소스 인벤토리
### anthropics/claude-agent-sdk-python
SHA `6194733ee06e0a032d1c34afaafe0363d23aeb1e`; 2026-12-24, 라이선스 MIT.
- [README.md](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/README.md)
- [LICENSE](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/LICENSE)
- [src/claude_agent_sdk/_version.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/src/claude_agent_sdk/_version.py)
- [src/claude_agent_sdk/types.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/src/claude_agent_sdk/types.py)
- [src/claude_agent_sdk/_internal/message_parser.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/src/claude_agent_sdk/_internal/message_parser.py)
- [src/claude_agent_sdk/_internal/transport/subprocess_cli.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/src/claude_agent_sdk/_internal/transport/subprocess_cli.py)
- [tests/test_rate_limit_event_repro.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/tests/test_rate_limit_event_repro.py)
- [examples/mcp_calculator.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/examples/mcp_calculator.py)
- [e2e-tests/test_sdk_mcp_tools.py](https://github.com/anthropics/claude-agent-sdk-python/blob/6194733ee06e0a032d1c34afaafe0363d23aeb1e/e2e-tests/test_sdk_mcp_tools.py)

### ginlix-ai/LangAlpha
SHA `43734df417c9f2d16a47bc0d1cc83fa80caa8424`; 2026-12-26, 라이선스 Apache-2.0.
- [README.md](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/README.md)
- [LICENSE](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/LICENSE)
- [mcp_servers/AGENT_CONTRACT.md](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/mcp_servers/AGENT_CONTRACT.md)
- [mcp_servers/_envelope.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/mcp_servers/_envelope.py)
- [src/server/services/automation_scheduler.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/automation_scheduler.py)
- [src/harness/agent/claude_code/launcher.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/harness/agent/claude_code/launcher.py)
- [src/harness/agent/claude_code/machine_token.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/harness/agent/claude_code/machine_token.py)
- [src/server/services/claude_code/plan.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/claude_code/plan.py)

### yennanliu/InvestSkill
SHA `4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec`; 2026-11-15, 라이선스 MIT.
- [README.md](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/README.md)
- [LICENSE](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/LICENSE)
- [plugins/us-stock-analysis/skills/earnings-preview/SKILL.md](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/plugins/us-stock-analysis/skills/earnings-preview/SKILL.md)
- [plugins/us-stock-analysis/skills/fact-check/SKILL.md](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/plugins/us-stock-analysis/skills/fact-check/SKILL.md)
- [plugins/us-stock-analysis/skills/result-validator/SKILL.md](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/plugins/us-stock-analysis/skills/result-validator/SKILL.md)
- [scripts/claude-complete.js](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/scripts/claude-complete.js)
- [scripts/eval-skills.js](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/scripts/eval-skills.js)
- [scripts/check-skill-contract.js](https://github.com/yennanliu/InvestSkill/blob/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec/scripts/check-skill-contract.js)

### quant-sentiment-ai/claude-equity-research
SHA `79543f4670087041fa4a2480f9805f377c0e3c41`; 2026-12-25, 라이선스 MIT.
- [README.md](https://github.com/quant-sentiment-ai/claude-equity-research/blob/79543f4670087041fa4a2480f9805f377c0e3c41/README.md)
- [LICENSE](https://github.com/quant-sentiment-ai/claude-equity-research/blob/79543f4670087041fa4a2480f9805f377c0e3c41/LICENSE)
- [commands/trading-ideas/commands/research.md](https://github.com/quant-sentiment-ai/claude-equity-research/blob/79543f4670087041fa4a2480f9805f377c0e3c41/commands/trading-ideas/commands/research.md)
- [docs/methodology.md](https://github.com/quant-sentiment-ai/claude-equity-research/blob/79543f4670087041fa4a2480f9805f377c0e3c41/docs/methodology.md)
- [config/config.example.json](https://github.com/quant-sentiment-ai/claude-equity-research/blob/79543f4670087041fa4a2480f9805f377c0e3c41/config/config.example.json)

### agentii-ai/agentii-investment-intelligence
SHA `456589bea46f49b0d1c7337bbed36e52e4a7113e`; 2026-12-09, 라이선스 Apache-2.0.
- [README.md](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/README.md)
- [LICENSE](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/LICENSE)
- [adapters/claude-code/.mcp.json](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/adapters/claude-code/.mcp.json)
- [contracts/single-skill-output-standard.md](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/contracts/single-skill-output-standard.md)
- [data-tools/market_data.py](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/data-tools/market_data.py)
- [data-tools/earnings_data.py](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/data-tools/earnings_data.py)
- [marketplace-beachhead/plugins/equity-research-core/skills/agentii/earnings-sentiment/SKILL.md](https://github.com/agentii-ai/agentii-investment-intelligence/blob/456589bea46f49b0d1c7337bbed36e52e4a7113e/marketplace-beachhead/plugins/equity-research-core/skills/agentii/earnings-sentiment/SKILL.md)

### jshchnz/claude-code-scheduler
SHA `f44464eacf7f159407aec0e7fe83a4d6f9d4e026`; 2026-01-19, 라이선스 MIT.
- [README.md](https://github.com/jshchnz/claude-code-scheduler/blob/f44464eacf7f159407aec0e7fe83a4d6f9d4e026/README.md)
- [LICENSE](https://github.com/jshchnz/claude-code-scheduler/blob/f44464eacf7f159407aec0e7fe83a4d6f9d4e026/LICENSE)
- [src/schedulers/base.ts](https://github.com/jshchnz/claude-code-scheduler/blob/f44464eacf7f159407aec0e7fe83a4d6f9d4e026/src/schedulers/base.ts)
- [src/schedulers/windows.ts](https://github.com/jshchnz/claude-code-scheduler/blob/f44464eacf7f159407aec0e7fe83a4d6f9d4e026/src/schedulers/windows.ts)
- [src/__tests__/schedulers/base.test.ts](https://github.com/jshchnz/claude-code-scheduler/blob/f44464eacf7f159407aec0e7fe83a4d6f9d4e026/src/__tests__/schedulers/base.test.ts)

### JCSnap/claude-code-queue
SHA `786ceb587841b6c9dcf16399f2f904f180da734f`; 2026-08-23, 라이선스 repo 메타데이터 미표시(원문 별도 확인).
- [README.md](https://github.com/JCSnap/claude-code-queue/blob/786ceb587841b6c9dcf16399f2f904f180da734f/README.md)
- [pyproject.toml](https://github.com/JCSnap/claude-code-queue/blob/786ceb587841b6c9dcf16399f2f904f180da734f/pyproject.toml)
- [src/claude_code_queue/claude_interface.py](https://github.com/JCSnap/claude-code-queue/blob/786ceb587841b6c9dcf16399f2f904f180da734f/src/claude_code_queue/claude_interface.py)
- [src/claude_code_queue/queue_manager.py](https://github.com/JCSnap/claude-code-queue/blob/786ceb587841b6c9dcf16399f2f904f180da734f/src/claude_code_queue/queue_manager.py)
- [tests/test_claude_interface.py](https://github.com/JCSnap/claude-code-queue/blob/786ceb587841b6c9dcf16399f2f904f180da734f/tests/test_claude_interface.py)

### TauricResearch/TradingAgents
SHA `d25ed9596a620534371509bad36966af32d732e0`; 2026-12-23, 라이선스 Apache-2.0.
- [README.md](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/README.md)
- [LICENSE](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/LICENSE)
- [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/docs/models.md)
- [src/agents/budget.ts](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/src/agents/budget.ts)
- [src/engine/delegation.ts](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/src/engine/delegation.ts)
- [src/data/router.ts](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/src/data/router.ts)
- [src/contracts/citations.ts](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/src/contracts/citations.ts)
- [specs/skills/earnings-preview/SKILL.md](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/specs/skills/earnings-preview/SKILL.md)

### lnnujxxy/finance-claude-agent-sdk
SHA `9e1125a5c46250b5a0e0ff4366acc64aebe71e72`; 2026-09-12, 라이선스 MIT.
- [README.md](https://github.com/lnnujxxy/finance-claude-agent-sdk/blob/9e1125a5c46250b5a0e0ff4366acc64aebe71e72/README.md)
- [LICENSE](https://github.com/lnnujxxy/finance-claude-agent-sdk/blob/9e1125a5c46250b5a0e0ff4366acc64aebe71e72/LICENSE)
- [src/index.ts](https://github.com/lnnujxxy/finance-claude-agent-sdk/blob/9e1125a5c46250b5a0e0ff4366acc64aebe71e72/src/index.ts)
- [src/config/env.ts](https://github.com/lnnujxxy/finance-claude-agent-sdk/blob/9e1125a5c46250b5a0e0ff4366acc64aebe71e72/src/config/env.ts)
- [src/lib/eastmoney.ts](https://github.com/lnnujxxy/finance-claude-agent-sdk/blob/9e1125a5c46250b5a0e0ff4366acc64aebe71e72/src/lib/eastmoney.ts)

### dragon1086/prism-insight
SHA `9c610bcb7458c67317ed6d5073fe8df2ae3e54b9`; 2026-12-26, 라이선스 AGPL-3.0.
- [README_ko.md](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/README_ko.md)
- [LICENSE](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/LICENSE)
- [cores/market_data/source.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/source.py)
- [cores/market_data/mcp_server.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/mcp_server.py)
- [cores/market_data/kis_source.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/kis_source.py)
- [cores/llm/mcp_registry.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/llm/mcp_registry.py)
- [cores/llm/tests/test_mcp_registry.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/llm/tests/test_mcp_registry.py)

개인정보, API 키/실제 데이터, 이슈에 포함된 민감 식별값, 외부 코드 복제는 저장하지 않고 구조·판단·링크·가상 계산만 기록했다.
