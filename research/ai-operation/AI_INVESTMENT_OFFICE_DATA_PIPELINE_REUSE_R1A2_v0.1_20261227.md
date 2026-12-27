# R1-A2 / R2-B2 공개자료 병행 — 기존 투자운용 시스템 데이터 파이프라인 심층 감사
기준일 2026-12-27 KST | v0.1 | D1/D2 정적 감사 및 가상 산술, 실제 인증/외부 프로그램 실행 0
시작 main ab5346d9ad5ae3b6911f0637f1857d9b8b823dcf. [R1-A](AI_INVESTMENT_OFFICE_CLAUDE_PRO_OPERATION_R1A_v0.1_20261227.md) 후속, [R2-B1](../data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md), C4 gate 유지. AGENTS·9개 필수 정본/UDRP-alpha.4 전문/운영 표준·두 선행 원문 및 공급원 등록부를 실제 읽었다. 지난 회차의 12/26 고정 소스 SHA를 이어 조사(외부 HEAD 최신이라고 재단정하지 않음). 사용자 목표는 Claude Pro 기본 가정에서 기존 투자자·AI 프로젝트의 재사용, 최신 정보 대응. 설치·인증·유료 계약·주문 승인 없음.

## 1. 결론
PRISM은 KIS 중심 국내/미국 데이터의 실제 구현 사례, LangAlpha는 금융 데이터 품질·복수원천 라우팅·분석 스킬의 기반 자산이다. **전체 앱 통합보다 기능별 재사용 우선**. 60개 파일(26+34) 및 7개 issue 실제 감사. 원시가격·PIT·권리·실시간·Pro 구독 gate는 신규 통과하지 않았다.
- PRISM 한국 production은 KIS 단일(또는 remote KIS worker), 과거 pykrx/FDR/Naver 활성화 금지. KIS 가격 페이지·수급 추정·뉴스 제목·DART 정정 관계 검증 소스가 유용. DART fail-closed 선정/본문 검증을 C4 우선 비교군으로 높인다.
- LangAlpha의 market-protocol/시세 계보·세션·batch fallback·WS/REST hole/earnings basis 및 실적 preview 스킬을 부분 재사용 후보로 승격. 자체 서비스/데이터 entitlement 별개, 한국 KIS/NXT 미확증. 
- **FMP 공식 MCP가 새 후보:** 개인 분석용 AI 사용을 조건부 명시 허용(2026-11-17 약관). 별도 AI API가 아니라 Claude 구독과 금융 API 키/계정으로 운용할 수 있는 조건부 후보. 반면 FMP 자료로 AI 시스템 개발/평가/benchmark/학습, 독립 데이터베이스 축적·재배포는 별도 권리 없이 금지 또는 제한. 운영 조회와 연구/검증용 데이터를 분리한다. R1-B에 FMP 자료 사용 금지, 구매·계정 연결 없음.
- PRISM AGPL-3.0: 배포/수정 조건 검토 전 직접 코드 복제 금지, 방법·테스트 참고. LangAlpha Apache-2.0: 개별 하위 라이선스/의존성·NOTICE 검토 후 부분 재사용 후보. 원천 데이터권리는 코드 라이선스와 별개. 자동거래/credential custody/프록시/임의 에이전트 실행 도입 금지.

## 2. PRISM-INSIGHT — 9c610bcb7458c67317ed6d5073fe8df2ae3e54b9
| 소스/기능 | 실제 확인(D2) | 판단 |
|---|---|---|
| cores/market_data/__init__.py L58–94, tests/test_kis_only_architecture.py, tests/test_market_data_sources.py L175–206 | KIS 또는 remote KIS만 production, retired provider-order 무시. empty-on-exhaustion은 error log 후 빈 frame | 구 README fallback 믿지 말 것. 상태/오류/빈 값 명시 |
| kis_source.py L45–103/L223–338 | J 전용 FHKST03010100 daily, FID_ORG_ADJ_PRC 0 수정/1 원주가, 날짜 역행 40 window cap, 중복 제거. FHKUP03500100 지수. flng_cls_code/prtt_rate/mod_yn 누락 거부. index code collision: KRX 1001→KIS 0001, KRX 2001→KIS 1001. 개발자 KOSPI 요청에 KOSDAQ 반환 사례 주석 | J/NX/SOR 구분, raw flag/세션/권리와 pagination cap/truncated/일자 누락 검증 필수. 가격 row lineage 부족, C4 0/9 close 반례 여전히 미해결 |
| kis_source.py L580–660, tests/test_kis_current_capabilities.py | FHKST01010100 latest quote, 30초 cache, KST 날짜, historical-only 요청 거부. current market cap=stck_prpr×lstn_stcn, <=0 PER/PBR missing | latest snapshot≠과거 시총, observed_at≠원천 체결시간. 현재 PER/PBR/시총 복원 불가 |
| kis_source.py L363–473/__init__.py L154–202, tests/test_market_data_preopen_flows.py | FHPTJ04160001 30세션 내외 day-flow; HHPTJ04160200 추정 5 bucket 09:30/10:00/11:20/13:20/14:30(코드값), 첫 기관값 누락, 외인+기관 반대로 개인·기타 역산. 15:40 이전 오늘 daily 회피, 평일 체크 | 장중 잠정 vs 확정 및 잔여/개인 분리, 휴장·실제 게시시간 공식 검증. D4 수급 검증 자료 후보 |
| mcp_server.py L135–172, tests/test_market_data_mcp_server.py | source/as_of/observed_at/status metadata, explicit failure, 기본 fundamentals tool 제외 | per-row identity/epoch/price treatment/rights/availability 강제, stale UI와 판단 분리 |
| prism_core/us_market_data.py L189–258, tests/test_us_market_data.py | HHDFS76240000 MODP=0 raw, 1 adj를 둘 다 받고 yfinance basis 변환. adjusted=False도 split-adjusted, 거래량 변환. KIS 기본, yfinance opt-in | 원시 사건 가격/체결량 wrapper 사용 금지. 권리/정의 독립 확인 |
| prism-us/cores/kis_us_market_screen.py L27–227, tests/test_us_kis_market_screen.py | HHDFS76410000 condition screen 100 rows cap, 시총 경계·stall・duplicate 회피, 날짜 없는 quote는 dated bar 금지. HHDFS76240000 exact xymd 회복, MODP=1 | 스크리닝 성능 개선 구조, 일자 일치=원주가 아님. [#822](https://github.com/dragon1086/prism-insight/issues/822) 작성자 9월 5066개/1151초 yfinance 수집 및 유동성 필터 편향 보고, 자체 실측 아님 |
| prism_core/screening_price_evidence.py, tests/test_kis_hindsight_prices.py | partial session high, exact requested date | 과거 시점/일자 검증 fixture 참고, 원시/권리 gate 별도 |

### 2.1 실제 조정 규칙에 대한 가상 산술 반례
us_market_data.py L229–253는 rawClose/adjClose 비율 r에서 step=r_prev/r_now, step>=1.2 또는 <=1/1.2를 split로 간주한다. 과거 가격을 누적 split factor로 나누고 volume에 factor 곱함. 원문 주석도 큰 특별배당 오판 가능성 명시. 독립 JS 산술 4개 가상 2일, day1 volume=1000 적용(실제 외부 코드나 API 실행 아님).
| 상황 | raw close | adj close | 추정 | day1 출력 가격/volume |
|---|---|---|---|---|
| 2:1 분할 | 100→50 | 50→50 | 2 | 50/2000 |
| 20% 특별배당, 분할 없음 | 100→80 | 80→80 | **1.25 잘못된 분할** | **80/1250** |
| 2% 배당 | 100→98 | 98→98 | 1.0204, 분할 없음 | 100/1000 |
| 1:5 역분할 | 20→100 | 100→100 | 0.2 | 100/200 |
분할 휴리스틱 하나로 실제 기업행위/원주가 재현 금지. 원시 가격, 공식 배당/분할 ex-session/ratio/vintage 보관과 권리 확보 후 실제 독립 검증. C4 격리 유지.

### 2.2 구체적 재사용 자산: 뉴스·공시·실적
- kis_source.py L475–578: 국내 FHKST01011800 /uapi/domestic-stock/v1/quotations/news-title, 해외 HHPSTH60100C1 /uapi/overseas-price/v1/quotations/news-title. serial, date/time, title, provider, tags. 국내 약40/page, per-ticker 4-page cap, 해외 약10/page(주석), 기사 본문/URL 없음. per-ticker frame은 serial·초 단위 시간이 사라짐. 공식 TR 세부/권리/실제 커버리지 확인 전 뉴스 원천 확정 불가.
- kr_news_store.py L20–84, tools/collect_kr_news_titles.py L40–106, tests/test_kr_news_store.py: SQLite WAL, 시장별 DB, serial PK, published/collected, tag join, 자정 cursor, 역행 보충, 중복/재시작. INSERT OR IGNORE로 동일 serial 정정·내용 변경 소실 가능, same-second page cap에서 step-back 누락 가능, 기존 최신시각 도달 시 중단. 원천별 ID+revision 및 도달 gap/actual arrival/권리 명시 필요. 뉴스 제목만으로 공시 원문 대체 금지.
- corporate_filings.py: SEC CIK/filing event form 및 한국 KIS 공시 제목 분류. 원천 ID·발표/접수/실수신/정정 및 actual body 검증 별도. 매매 규칙 참고 제한.
- **dart_public_filings.py(923줄), filing_catalog.py(245줄), tests/test_dart_public_filings.py(699줄):** 공식 DART viewer catalog/기업ID/접수번호, cover period/connect scope, bounded viewer node parser, 정정 lineage/family·첨부정정, 페이지/본문/시간/크기 제약; L855–921 unresolved 최신 정정/body 및 page coverage 실패면 primary 제거. filing_catalog.py L44–73: date-only가 decision date 당일이면 PUBLICATION_TIME_UNKNOWN, 이전일 lower/upper bounds, future exclude. L80–160 ID conflict/period/scope, fact_validated=False. mock tests 3 editions, 미래 정정, 최신 unread correction, old correction, same-day conflict, page cap/inconsistent, timeout. 실 DART 호출 0. C4에서 공식 OpenDART list/XBRL 및 DART/KIND/IR 직접 대조 우선, parser는 권리·버전 검증 후 별도 비교 후보. 72분기·현대건설 12/KB 최초시각 미해결.
- kr_financial_summary.py L154–191/L236–330: WiseReport 현재 HTML의 annual/quarterly (A)/(E), 금액 억원·EPS 원·지배순익·발행주수 구분, 과거 reference_date 요청 거절. 원천 권리/역사 빈티지/실시간 API 미확인, HTML 수집 채택 금지, 검증된 API 대안 조사.
- stock_analysis_orchestrator.py L340–478/L1242+: 거시 prefetch → trigger batch → report, Telegram/거래도 연결. 분석 구조 참고, 방송/자동거래 안 함.

## 3. LangAlpha — 43734df417c9f2d16a47bc0d1cc83fa80caa8424
[공식 self-host quickstart](https://docs.langalpha.ai/get-started/self-hosting-quickstart/), [제품 개요](https://docs.langalpha.ai/get-started/what-is-langalpha/), [hosted/self-hosted](https://docs.langalpha.ai/get-started/hosted-or-self-hosted/) 직접 확인. Docker/Postgres/Redis & sandbox, no-key Yahoo Finance와 SEC EDGAR, FMP 키 선택. Claude 구독과 시장 데이터 계약은 별개. config.yaml L327–370 US langalpha-data, CN Tushare(service), non-US intraday yfinance, FMP all 및 yfinance all fallback, global news 60초 poll/100 rolling cap, 50 page; 종목별 on-demand. 한국 전용 KIS/Toss/DART/NXT 실시간 피드 미확인. dotless symbol(005930)은 US로 라우팅(market_data_provider.py L47–77): 거래소/MIC/국가 명시 필요.
| 모듈 | D2 관측 | 판단 |
|---|---|---|
| langalpha_data/client.py L21–97, v2_routes.py | URL/service token, X-User-Id, GET /api/v1/data/aggregates/{market}/{symbol}, cursor ceiling 10, truncated, unique time; v2 bars/quotes/fundamentals/holders/news | 별도 상류 host/서비스 권리 미확증; [#243](https://github.com/ginlix-ai/LangAlpha/issues/243) 6월 GINLIX_DATA_URL 질문 OPEN(구 버전). 공개 소스 자체로 데이터 제공 입증 안 됨 |
| market_data_provider.py L330–421,L546–661, test_market_data_provider.py | capability/market routing, provider별 per-symbol batch fallback, null/unrequested 제외, source/tier, error 및 missing subset. fallbacks.py ContextVar는 recording 밖 기록 유실 | 재사용 1순위: 누락 ID·실패·출처를 persistent ledger에 강제 |
| libs/market-protocol enums/calendars | raw/split/dividend treatment, declared tier, feed scope, session calendar DST/lunch/overnight. published horizon 이후 weekday projection | 부분 모듈 비교 우선. KRX/NXT 및 거래소 공식 일정, projection 시 판단 보류. MIC는 listing이지 feed 범위 아님 |
| freshness.py, quote_cache_service.py | actual watermark vs expected session bar, delayed/stale/incomplete/unknown, measured=False when timestamp missing, 8s regular/20s extended/30s negative, closed max72h | 캐시 TTL≠실시간 SLA. 미측정 declared tier만으로 live 승격 금지. 실제 허용 age 별도 |
| market_data_feed.py L31–35/L413–473, _ohlcv_envelope.py, tests/test_market_data_ws_lineage.py | stock second/realtime, index second/delayed, /ws/v1/data/aggregates/{market}?interval&tier, canonical refcount/resubscribe/dispatch. cache publisher/treatment/feed_scope/revision, splice discontinuity/hole/REST settle. mock tests raw vs split, venue vs composite, EOD vs live, delayed tier, hole/backfill | WS aggregate≠원시 틱, source/tier/rights 별도, gap/ACK/sequence tests 추가. 품질 설계/테스트 재사용 우선 |
| quote_daily_fallback.py L76–125 | 최근 settled daily 2개로 source=daily/tier=eod/regular_only snapshot, calendar close로 계산한 as_of, volume 반올림 | UI 참고만. 당일 시가/실시간 quote/원시 volume 대체 금지 |
| yfinance/data_source.py L137–190/L239–296/L331–411 | split-only bars, premkt guard, previous session close vs fast_info extended-hour 혼동 방지; no-key fallback | [yfinance 문서](https://ranaroussi.github.io/yfinance/index.html) 비공식 래퍼/개인 용도, 권리·정의 확인. [#982](https://github.com/ginlix-ai/LangAlpha/issues/982) 12/11 pre-market 누락 CLOSED, 현행 guard 존재, 제3자 실증 주장만; [#195](https://github.com/ginlix-ai/LangAlpha/issues/195) 구 rate-limit 제목/본문 제한 OPEN |
| financial_data_provider.py, FMP stable client, earnings.py L55–128/L146–229 | source fallback, EPS consensus-basis vs diluted/basic, currency guard, same-day ambiguity 제거·일부 fiscal period 추론; surprise (actual-est)/abs(est) | 실적 분석 규약/산식 후보. 실제 발표시점/빈티지·명시 period/GAAP/ADS 확인 필요. [#1063](https://github.com/ginlix-ai/LangAlpha/issues/1063) 12/19 PIT table earnings change 누락·발표일 착오 OPEN → 필수 컬럼 독립 체크 |
| langalpha_data/sec_filings.py L136–202, libs/edgar-engine/filings.py L63–85/L116–198 | accession/reportDate/accepted, filing_date cutoff, amendment & fiscal label 일부 추론 | SEC 원천 우선/기존 edgar-pit 비교; 날짜 cutoff만으로 장중 PIT 안 됨. [SEC fair access](https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data) declared UA/10 requests/sec; 접수/배포·정정 구분 |
| langalpha_data/news_source.py, news_data_provider.py, config | article ID/published_utc, ticker merge, sequential fallback, global rolling poll | 실제 arrival/정정·누락, publisher origin ID 및 권리, 본문/원천 검증 |
| earnings-preview/SKILL.md, market-data-rules.md | as-of freeze, guidance/consensus/whisper 구분, positioning/option scenario, NTM 4개 분기, 재현/비교/누락 YoY | 스킬/출처 규칙 참고. 추정 whisper/임의 confidence와 가격 반응은 독립 실증 전 매매 근거 금지 |
| connector_families.py L151,L453–495, brokerage_curation.py | allow_unclassified default true, permits/always_denied/rule_withholds 차이. [#1130](https://github.com/ginlix-ai/LangAlpha/issues/1130), 12/23 OPEN, 1e4552a에서 미분류 주문 도구 통과 신고 | 실제 relay 현재 재현 없음; 함정 test, unknown deny 및 positive read-only tools, 주문/계좌/키 자체 분리 |

## 4. 중요한 신규 후보 FMP: 공식 Claude 연동·권리·가격
[공식 MCP 문서](https://site.financialmodelingprep.com/developer/docs/mcp-server) 직접 176줄. remote Streamable HTTP https://financialmodelingprep.com/mcp, 본인 FMP key 또는 공식 Claude/ChatGPT connector OAuth, header X-API-Key 지원, 등록 client OAuth, 15분 idle 404 재초기화, 25초 tool timeout, plan별 최대28 category tools(quote, statements, calendar, analyst, secFilings, news…), endpoint enum/required fields, default limit 50 또는 낮은 plan cap, []/not_found vs isError. 직접 인증/호출 0, 별도 금융 구독, Claude Pro에 포함된다는 증거 없음. npm 동명 패키지와 공식 remote 서비스 혼동 금지.
- [Earnings calendar stable](https://site.financialmodelingprep.com/developer/docs/stable/earnings-calendar): from/to/page/includeReportTimes, 최대90일/4000건, actual/estimate EPS/revenue, date/lastUpdated. date와 lastUpdated가 다른 공식 예시. [Financial estimates stable](https://site.financialmodelingprep.com/developer/docs/stable/financial-estimates): period/date, range/mean/count. date는 fiscal period가 될 수 있으며 pre-release vintage 보장 아님. [Legacy FAQ](https://site.financialmodelingprep.com/developer/docs/earnings-calendar-confirmed-api) 발표일 추정/확정 상태 구분 필요. [#210](https://github.com/ginlix-ai/LangAlpha/issues/210) 5/18 v3/v4 404 report CLOSED, 고정 FMPClient stable 확인; 계정 실제 endpoint/latency/coverage 미검증.
- [공식 가격](https://site.financialmodelingprep.com/pricing-plans) 12/27 개인 plan 표시(USD, 연결제 환산/월 정상 표기): Basic $0/250 calls/day(EOD 중심), Starter $19/$29 300/min(US 5년), Premium $49/$69 750/min(최대30년/장중), Ultimate $99/$139 3000/min(글로벌/1min/transcript/bulk). 30일 bandwidth 500MB/20GB/50GB/150GB. 세금·endpoint/거래소·feed 권리 별도, 구매 없음.
- **[FMP Terms Part B/C/D](https://site.financialmodelingprep.com/terms-of-service) 2026-11-17 개정 표기**, 344줄 및 AI Policy §1–4 직접 열기. §2 본인 개인 비상업적 prompt/RAG 분석 허용, §1 AI/ML model/dataset/system 개발·훈련·benchmark·평가·calibration 금지(ground truth/derived 포함). §3 독립 데이터 archive/dataset 재구성 및 대체 서비스/타인 혜택·공급자 모델 개선 옵션 ON·금지 지정 dataset 제한, §4 본인 key 공식 MCP/승인 integration·plan limits 조건, 비공식 proxy/키 공유 금지. ADUP §4 저장으로 구독 대체/한도 우회 금지, 종료 시 데이터 삭제(명시된 예외). 제3자 market data 조건도 적용. **개인 운용용 on-demand 조건부 후보 vs R1-B 모델 평가·개발/검증 데이터 기본 차단**, PIT 아카이브/공개 Github/derived 결과 권리 확인. 클라우드 모델의 학습·개선 비활성화 사용자 설정 확인, 승인 전 실제 전달 금지. 권리 보수적 기술 판단이며 법률·계정별 계약 확정 아님.

## 5. 기능 재사용 지도(제안, 구현 승인 아님)
| 필요 기능 | 기존 성과 | 신규/독자 영역 |
|---|---|---|
| 가격 F02 | PRISM KIS 역방향·원시 옵션, 공식 Toss/KIS, LangAlpha market protocol/batch/cache | entitlement/한국 venue, feed·세션·raw/권리, 날짜/실수신·독립 가격 대조 |
| 공시·기업실적 F02/F04 | OpenDART/SEC, PRISM family fail-closed, LangAlpha edgar-engine, edgar-pit | 국내 최초 공개·정정·as-released KPI, 공시 history, C4 72 gate |
| 감시/선별 F03/F08 | PRISM condition screen/news SQLite, LangAlpha REST/WS lineage/partial fallback | completeness, duplicate/correction, actual arrival, rights, event recall, 검증된 전략 |
| 분석 F04/F07 | LangAlpha earnings skills, InvestSkill, 공식 Claude Pro CLI/SDK | evidence/calc ID, vintage, 독립 검토, quota/rights gate, 데이터 누락 보류 |
| 정량/사후평가 F05/F06/F10 | 기존 PlainBacktest/edgar-pit 및 검증 패턴 | 실제 과거 당시 자료·권리, 기업행위·유니버스·비용·표본외 평가, 개인원장 분리 |
| 운영 F11/F12 | LangAlpha envelope/시세 lineage, PRISM local data/보고 패턴 | 불변 snapshot(허용 원천만), rights profile, no order or paid billing fallback, 모델 독립 runner |
일반 프로그램 수집/계산/감시를 계속, Claude는 필요한 때만 허용된 compact fact/evidence 전달. row-level instrument ID/source/feed/venue/price treatment/trading_date/session/event timestamp/provider published/available_at/received_at/definition/revision/origin ID/rights profile 필수. 데이터 상태 valid/partial/stale/unavailable/rights_blocked/conflict/not_yet_released와 목적별 eligibility(표시/실시간 판단/과거 실증/AI inference/evaluation)를 분리. 권리 profile에 provider/dataset/contract version, cache/retention, personal AI inference, development/evaluation/training, redistribution/derived, expiry; unknown deny.

## 6. 후속 우선순위
1. C4 공식 DART/KIND/IR 현대건설 12분기·KB 국내 최초 공개·정정과 PRISM filing selector 비교, 미국 SEC accession/acceptance vs dissemination 검증. Date-only 당일 불인정, 72/72 원문/시각/권리/PIT gate 유지.
2. R2-B2 KIS/Toss 우선, Kiwoom/Alpaca 대조, 원주가/기업행위/세션/필드 및 뉴스 공식 TR/당일 수신·정정·출처·권리. PRISM date/split 반례와 LangAlpha missing/treatment/hole tests 도입 후보. WiseReport 공식 권리 대안/컨센서스 pre-release vintage 탐색(FnSpace/Finnhub 기존 제약 유지).
3. 별도 승인 후 R1-B 가상 fixture official CLI/SDK 구독/사용량 read-only 시험, FMP 자료 미사용. FMP MCP는 본인 계정/허용 plan·AI 정책/학습 비활성화 확인 후 개인 on-demand만 검토, 평가·개발 목적 별도 명시 허락. API key/구독 설치/인증/요금 무승인 금지.
4. 회귀 테스트 항목: partial symbol, null vs zero, no timestamp, stale EOD during live, raw vs split vs special dividend, venue/session mismatch, future/date-only, unresolved correction, same serial changed content, same-second cap, cursor stall, incomplete latest, rights blocked, quota stop. 실적/기술·수급·파생 모델 가중치/매매법은 이후 R3-D4/D5 독립 검증 전 미결정.

## 7. 관측량 및 실패
2개 GitHub tree 실제 조회 2440/11464 entries(트리 포함, truncated=false), 파일 60/60(26+34), 대형 파일 관련 경로·테스트 확인, 모든 줄 완독/실행 주장 아님. 3 repo 질의: financialmodelingprep MCP 2, stock market data lineage 2, DART filing parser 10(언어 Dart 혼입 폐기); 6 issues 질의 반환 27건(중복 포함/상한), 직접 7개. Web 9 질의, 10개 공식/원문 direct open/click, 추가 find/line opens, WiseReport 권리 및 LangAlpha Data 상류 계약 미해결. FMP MCP/가격/약관·earnings/estimates·SEC·Yahoo·LangAlpha 자료. 공식 명세 예시와 제3자 실행 주장은 독립 실측 아님. 실제 인증/설치/시장 API 응답/테스트 실행/거래/과금 0. 가상 조정 산술 4건만. UDRP 적용 개선은 README→production config→tests→반례→권리 확인 순서, 동일 계보 독립 증거 중복 금지; 방법론 원문 수정 없음. 공개 문서 원시금융자료/키/외부 코드 복제 없음.
### 실제 탐색 질의
- GitHub issues dragon1086/prism-insight: KIS data
- GitHub issues dragon1086/prism-insight: 시세
- GitHub issues dragon1086/prism-insight: yfinance
- GitHub issues ginlix-ai/LangAlpha: market data
- GitHub issues ginlix-ai/LangAlpha: earnings
- GitHub issues ginlix-ai/LangAlpha: stale
- 직접 [#822](https://github.com/dragon1086/prism-insight/issues/822)
- 직접 [#243](https://github.com/ginlix-ai/LangAlpha/issues/243)
- 직접 [#1063](https://github.com/ginlix-ai/LangAlpha/issues/1063)
- 직접 [#195](https://github.com/ginlix-ai/LangAlpha/issues/195)
- 직접 [#982](https://github.com/ginlix-ai/LangAlpha/issues/982)
- 직접 [#210](https://github.com/ginlix-ai/LangAlpha/issues/210)
- 직접 [#1130](https://github.com/ginlix-ai/LangAlpha/issues/1130)
- Web: site:financialmodelingprep.com stable API pricing personal use display redistribution historical analyst estimates earnings calendar
- Web: site:financialmodelingprep.com/developer/docs analyst estimates API historical earnings calendar date consensus estimates
- Web: site:ranaroussi.github.io/yfinance terms personal use Yahoo Finance data API
- Web: LangAlpha Ginlix LangAlpha Data market data API self hosted pricing key data financial market
- Web: WiseReport company financial summary data 이용 약관 재배포 컨센서스 와이즈리포트
- Web: site:sec.gov EDGAR public API access fair access 10 requests per second
- Web: FMP MCP server official github financial modeling prep Claude Code
- Web: site:site.financialmodelingprep.com FMP MCP server authorized AI integrations Claude AI use policy
- Web: site:docs.langalpha.ai self-hosted data FMP Yahoo Finance LangAlpha Data market data

## Appendix — 고정 조회 원문 60개

### dragon1086/prism-insight (9c610bcb7458c67317ed6d5073fe8df2ae3e54b9)
- [cores/market_data/__init__.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/__init__.py)
- [cores/market_data/schema.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/schema.py)
- [cores/market_data/source.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/source.py)
- [cores/market_data/kis_source.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/kis_source.py)
- [cores/market_data/mcp_server.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/cores/market_data/mcp_server.py)
- [tests/test_market_data_sources.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_market_data_sources.py)
- [tests/test_market_data_preopen_flows.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_market_data_preopen_flows.py)
- [tests/test_market_data_mcp_server.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_market_data_mcp_server.py)
- [prism-us/cores/kis_us_market_screen.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism-us/cores/kis_us_market_screen.py)
- [prism_core/us_market_data.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/us_market_data.py)
- [prism_core/screening_price_evidence.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/screening_price_evidence.py)
- [prism_core/kr_news_store.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/kr_news_store.py)
- [prism_core/kr_news_titles.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/kr_news_titles.py)
- [prism_core/corporate_filings.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/corporate_filings.py)
- [prism_core/dart_public_filings.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/dart_public_filings.py)
- [prism_core/kr_financial_summary.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/kr_financial_summary.py)
- [tests/test_dart_public_filings.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_dart_public_filings.py)
- [tests/test_kis_hindsight_prices.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_kis_hindsight_prices.py)
- [tests/test_kis_current_capabilities.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_kis_current_capabilities.py)
- [tests/test_kis_only_architecture.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_kis_only_architecture.py)
- [tests/test_us_kis_market_screen.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_us_kis_market_screen.py)
- [tests/test_us_market_data.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_us_market_data.py)
- [prism_core/filing_catalog.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/prism_core/filing_catalog.py)
- [tools/collect_kr_news_titles.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tools/collect_kr_news_titles.py)
- [tests/test_kr_news_store.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/tests/test_kr_news_store.py)
- [stock_analysis_orchestrator.py](https://github.com/dragon1086/prism-insight/blob/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9/stock_analysis_orchestrator.py)

### ginlix-ai/LangAlpha (43734df417c9f2d16a47bc0d1cc83fa80caa8424)
- [src/data_client/market_data_provider.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/market_data_provider.py)
- [src/data_client/financial_data_provider.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/financial_data_provider.py)
- [src/data_client/news_data_provider.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/news_data_provider.py)
- [src/server/services/market_data_feed.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/market_data_feed.py)
- [src/server/services/cache/_ohlcv_envelope.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/cache/_ohlcv_envelope.py)
- [src/server/services/cache/quote_daily_fallback.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/cache/quote_daily_fallback.py)
- [src/server/services/cache/quote_cache_service.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/cache/quote_cache_service.py)
- [src/tools/market_data/prices.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/tools/market_data/prices.py)
- [src/tools/market_data/quotes.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/tools/market_data/quotes.py)
- [src/tools/market_data/earnings.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/tools/market_data/earnings.py)
- [src/data_client/fmp/financial_source.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/fmp/financial_source.py)
- [src/data_client/langalpha_data/sec_filings.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/langalpha_data/sec_filings.py)
- [src/data_client/yfinance/financial_source.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/yfinance/financial_source.py)
- [src/data_client/langalpha_data/news_source.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/langalpha_data/news_source.py)
- [tests/unit/data_client/test_market_data_provider.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/tests/unit/data_client/test_market_data_provider.py)
- [tests/regression/market_data/test_pinned_behaviors.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/tests/regression/market_data/test_pinned_behaviors.py)
- [tests/unit/server/app/test_market_data_ws_lineage.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/tests/unit/server/app/test_market_data_ws_lineage.py)
- [plugins/langalpha_research/skills/research-conventions/references/market-data-rules.md](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/plugins/langalpha_research/skills/research-conventions/references/market-data-rules.md)
- [plugins/langalpha_research/skills/earnings-preview/SKILL.md](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/plugins/langalpha_research/skills/earnings-preview/SKILL.md)
- [config.yaml](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/config.yaml)
- [src/data_client/__init__.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/__init__.py)
- [src/data_client/langalpha_data/client.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/langalpha_data/client.py)
- [src/data_client/langalpha_data/data_source.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/langalpha_data/data_source.py)
- [src/data_client/langalpha_data/v2_routes.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/langalpha_data/v2_routes.py)
- [src/data_client/fmp/fmp_client.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/fmp/fmp_client.py)
- [src/data_client/yfinance/data_source.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/yfinance/data_source.py)
- [src/data_client/freshness.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/freshness.py)
- [src/data_client/fallbacks.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/data_client/fallbacks.py)
- [libs/market-protocol/market_protocol/calendars.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/libs/market-protocol/market_protocol/calendars.py)
- [libs/market-protocol/market_protocol/enums.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/libs/market-protocol/market_protocol/enums.py)
- [libs/edgar-engine/edgar_engine/filings.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/libs/edgar-engine/edgar_engine/filings.py)
- [src/packs/finance/brokerage_curation.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/packs/finance/brokerage_curation.py)
- [src/server/services/connector_families.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/src/server/services/connector_families.py)
- [tests/unit/packs/test_connector_families.py](https://github.com/ginlix-ai/LangAlpha/blob/43734df417c9f2d16a47bc0d1cc83fa80caa8424/tests/unit/packs/test_connector_families.py)
