# R2-B1 — 실시간 데이터 공급원·기존 구현·권리 심층 감사
기준일 2026-12-27 KST | v0.1 | 연구/코드 감사, 인증 실응답 0
상위: R2-B0, R3-D3B2B2C3, C4 병행. 정본 시작 main `dad7fb55bf570fa7c921d2e7964036a53110b560`.
방법론: [UDRP-alpha.4](../methodology/UDRP-alpha.4.md) 전문과 [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md), AGENTS 및 필수 정본, R2-B0 및 공급원 등록부를 실제 읽었다. 연구 대상은 공급원별 현재 시세/전일 종가/당일 시가·거래량·공시·뉴스·기대치에 필요한 정보의 가용 시점, 권리, 데이터 정의와 안전한 기존 구현이다. 재사용 가능한 기존 성과 우선 탐색 → 공급자 명세·소스 → 실제 코드·테스트 및 이슈/PR → 반례 → 적용/유보 판단. 프로그램 설치, 외부 거래 계좌/키 연결, 주문, 유료 계약, 인증 데이터 호출 또는 실제 거래 수익성 시험은 하지 않았다.

## 1. 판단 변화 (요약)
- **단일 API로 모든 투자 정보 제공은 보류.** KIS는 넓은 시세/시장/권리/뉴스 범위로 계속 기본 후보. 그러나 미국 통합 실시간 API entitlement가 HTS/MTS 유료 권리와 동일하다는 증거 부족, 공식 코드의 서로 다른 설명 및 안전성 결함을 발견했다.
- **토스증권을 KIS와 동급의 우선 읽기 전용 시험 후보로 승격.** 특히 한/미 종목 다건 스크리닝과 캔들, 시장/섹터·수급. 최대 200종목 batch, 적시성/원시 옵션/시장일정 명세가 직접 확인됐다. 이것은 200종목 실호출이나 전 시장 완전 시세 입증이 아니다. 개인 본인 거래 목적/제3자 제공 제한과 보관·AI 처리·미국 feed가 미해결된 만큼 도입 확정하지 않는다.
- Kiwoom은 독립 비교 및 대체(실제 원천 독립성은 미확인), Kakao 증권 100개 batch 보조, Alpaca historical SIP/실시간 유료 SIP 미국 대조 후보 유지. LS는 통합 공개 구현에서 어댑터 후보 발견, 상세 공식 명세/권리 확인 후 승격.
- FnSpace 컨센서스: 공식 고객지원 직접 원문으로 가격 및 이용조건 확인. **개인/내부 연구 허용과 로컬 연구 DB 구축 허용은 동일하지 않다.** 표준 정책상 DB 생성 및 제3자 제공이 제한되므로 별도 계약 없이는 우리 PIT 저장/외부 AI 처리 파이프라인에 투입 불가. 공급자 사이트의 daily 추정값은 저녁 23시 명시(색인 증거, 실측 아님); 당일 장전 예측 입력으로 사용 불가. 미국 Finnhub 과거 EPS surprise/estimate는 다른 데이터 정의이고 pre-release PIT 증명 아님.
- 증권사 공식 SDK/MCP를 그대로 설치·연동하지 않는다. 공개 코드의 안전한 패턴, 계약 구조, 테스트 아이디어를 우선 재사용하고 읽기 전용 allowlist/원천 ID·시각·권리·정정/재연결 검증층은 별도로 설계한다. 소스 코드와 데이터의 권리는 구별한다.

## 2. 공식 데이터 후보 상세
### 2.1 Toss Securities — 직접 REST 명세 D1 (OpenAPI 3.1, v1.2.32)
[현재 REST JSON](https://openapi.tossinvest.com/openapi-docs/latest/openapi.json) 13,630줄 직접 열기와 해당 경로/필드 확인(전체 줄 완독 주장 아님); [시장 데이터](https://developers.tossinvest.com/docs/market-data), [종목 정보](https://developers.tossinvest.com/docs/stock-info), [연결](https://developers.tossinvest.com/docs/connection) 공식 가이드 색인 본문. OAuth client credentials, WTS 키/IP 등록, 토큰 필요. 시세 GET에 계좌 sequence 불필요라고 명시하나 토큰에 주문권 자체가 없다는 뜻은 아님. 인증/비용/스코프/권리/실제 한도는 별도 확인.
| 요구 | 명세/의미 | 주의 |
|---|---|---|
| 다종목 현재가 | GET /api/v1/prices, symbols 최대 200, milliseconds timestamp 응답 | timestamp가 반드시 원천 체결 시각인지는 미확정; 시장별 또는 혼합 한도 실측 필요. 누락·정지·휴장·지연 응답 구분 |
| 일봉/분봉 | GET /api/v1/candles, 최대 200, 1d/1m, 최신순, before 및 nextBefore, adjusted=true 기본, false 원주가 옵션 | raw flag 명시, 시간대·세션 및 기업행위 시점 검증, 중복/누락 페이지 검사 |
| 최근 체결 | GET /api/v1/trades, 최대 50 | 전체 과거 원시 tick archive 아님 |
| 유니버스 | /api/v1/stocks 200개 batch, /api/v1/stocks/all | 시장·통화·상장/거래정지 정보; 상폐·심볼 변경 이력의 PIT 재현 미검증 |
| 수급 | /api/v1/stocks/{symbol}/investor-trading, /program-trades, /short-selling, /credit-trades, /securities-lending | 한국 종목 중심, 장중 잠정→저녁 또는 T+1, null/updatedAt 및 정의 구분 |
| 시장/거시 | /api/v1/market-indicators/prices, /{symbol}/candles; KOSPI·KOSDAQ 및 국채 2/3/5/10/20/30년, /exchange-rate | 지수만 분봉, 국채 일봉 수익률, FX 1분 참고환율(거래 체결 가격 아님), US 전체 지수/원자재 미포괄 |
| 세션 | /api/v1/market-calendar/KR, /US | KRX/NXT 및 US 여러 세션, actual 공지와 비교 |
| 산업·랭킹 | /api/v1/sectors, /{sectorId}/stocks 및 /etfs, /rankings | 토스 분류/현재 구성 종목과 고정 PIT 산업 분류는 별개. 전체시장 vs 자체 브로커 체결 기반 랭킹 구분, rankedAt 확인 |
| WS | wss://openapi-ws.tossinvest.com/ws/v1; bearer, 전체 구독 배열 교체, ack/rejected, ping 180초 이내(60초 권장) | 공식 연결/체결 설명은 구독 규칙 및 US lossy 성격, seq/누적량 부재, 초기 snapshot 미제공; REST snapshot·재연결 필요. 최신 AsyncAPI JSON 직접 접근 실패, 명세/권리/실제 손실 미측정 |

REST 시장데이터와 차트는 다른 rate-limit group. 2026-09-07 독립 저장소가 보존한 가이드와 10-07 확인을 주장하는 [독립 기사](https://www.baseload.co.kr/blog/2026-07-07-toss-securities-open-api-guide/)는 각각 시세 15/초, 차트 20/초라고 기술한다. 현재 직접 원문은 그룹 확인까지만, 수치의 현행 정확성/실사용량은 미검증. X-RateLimit-Limit/Remaining/Reset과 Retry-After에 따르고 자체 공격적 호출을 금지한다. 
동일 API 시장별 제한 및 부분 응답 무시한 **단순 최소 요청 수** ceiling(N/batch)만 계산:
| 유니버스 | KIS 국내 30 | Kakao 100 | Toss 200 |
|---:|---:|---:|---:|
|100|4|1|1|
|500|17|5|3|
|1000|34|10|5|
한·미 혼합/시장 별도·권한 제한/누락/429·별도 캔들에서는 증가한다. 속도·실시간성은 이 산술로 증명되지 않는다.

[공식 오픈 API 약관](https://home.tossinvest.com/ko/terms/v2?id=752) 검색색인 원문에는 시세 개인 본인의 거래 목적과 제3자 제공·배포·상업적 이용 제한 명시. 동적 원문 직접 열기/find 시 0줄. API 약관 전문·수정일·로컬 개인 보관/자동 분석/non-display 및 외부 LLM 전송을 공급자에 확인하기 전 데이터 공개 저장·AI 원자료 전송 금지. 무료·완전 SIP 또는 모든 미국 거래소 보장 주장을 하지 않는다. REST spec에 명시된 원천 신뢰도 외 D3 없음.

### 2.2 KIS 쟁점 정밀 확인
고정 공식 HEAD `f098dc73cd418042d74f3c09c8dc6b80ee50f6a0` (2026-11-30). R2-B0 HTS/MTS 미국 실시간 통합 $5 설명은 시장 권리/서비스 UI 설명이지 API 모든 TR의 권리 증명은 아님.
- `legacy/websocket/python/ws_domestic_overseas_all.py` (2026-01 변경)에서는 유료 신청 후 access_token을 새로 발급하는 설명/선택 코드. 별도의 WS approval_key. 이를 API 전체 미국 SIP라고 결론내릴 수 없다.
- `examples_llm/overseas_stock/delayed_ccnl/delayed_ccnl.py` HDFSCNT0: 미국 무료 0분 지연이라 적고 유료 API 신청 시작일을 설명하지만 entitlement ID를 반환 필드에서 확인하지 못함. `examples_user/overseas_stock/overseas_stock_functions_ws.py`는 유료 범위를 아시아 국가로 설명하고 US 0분 무료로 서술. `asking_price.py` HDFSASP0은 미국 무료 1호가/아시아 유료 설명. 0분 지연은 all-exchanges coverage와 동일하지 않다. Legacy 코드의 시간/가격 차이 설명 또한 SLA 아님.
- `kis_devlp.yaml`에 ws:// endpoint: 실제 HTTPS/WSS 공식 지원과 전송 보안을 확인하기 전 자격/approval 값을 보내지 않는다. 현재 소스 `examples_llm/kis_auth.py`는 토큰 파일을 서버별로 분리하는 일부 개선이 있으나 날짜 간격 `.seconds >= 86400`는 Python timedelta seconds 범위상 참이 될 수 없어 refresh 조건이 성립하지 않는다. 현재 MCP base.py는 main에서 auth/API 실행용 코드 다운로드가 남아 있다. 
- [KIS PR #86](https://github.com/koreainvestment/open-trading-api/pull/86): 인증/토큰 경로/refresh·timeout·WS 등 개선; [#87](https://github.com/koreainvestment/open-trading-api/pull/87) MCP 안전성/고정 다운로드; [#89](https://github.com/koreainvestment/open-trading-api/pull/89) continuation M/F 문제 및 페이지 테스트; [#91](https://github.com/koreainvestment/open-trading-api/pull/91) 2026-09-14 시간 변경 반영. 4건 모두 조회 시 OPEN/미병합. #81/#85는 closed/미병합 확인. 테스트 pass 수는 PR 작성자 주장, 독자 실행하지 않음. 현재 공식 코드의 overtime_ccnl_krx docstring은 종전 16:00~18:00; [공식 안내](https://securities.koreainvestment.com/main/customer/notice/Notice.jsp?cmd=TF04ga000002&num=47532) 페이지 접근, 세부 링크는 0줄. 정확히 바뀐 시간을 PR만으로 확정하지 말고 KRX/NXT 원천 일정과 API TR별 지원 실측.
- [fork 실제 SHA a66fd39398fbe5a0e7ac4b46b157f5777190efa2](https://github.com/leejongyoung/open-trading-api/tree/a66fd39398fbe5a0e7ac4b46b157f5777190efa2)의 auth는 environment/client fingerprint, total_seconds, timeout, 안전한 파일 교체; MCP base.py는 고정 SHA/해시·read-only 및 API allowlist opt-in; 테스트 파일 실제 조회. 읽기 전용 기본값을 보장하지 않고 공식 미병합인 점 및 루트 라이선스 불명으로 전체 fork 채택하지 않는다. 적용 가능한 개선 패턴만 채택 후보.
- 뉴스 `brknews_title.py` FHKST01011801: 해외 속보 제목, 공급자·종목·일자·시각·일련번호 조건, 최대100. 빈 dataframe이 실제 기사 없음과 오류를 구분하지 못하는 문제. 제목만으로 원문/최초 공개 시각/정정/권리 확정 금지, 실제 매체별 coverage·중복·페이지·오류 테스트 필요.
- 공급자별 미국 권리 문의 시 HDFSCNT0, HDFSASP0, REST OHLC/시간외 각각 무료/유료 feed, venues/UTP/CTA/SIP/단독 거래소 범위, delayed/real, entitlement 확인법, API 계정 유량·한출 제한, 호출·저장·비표시 연구/AI processing 여부를 **각각** 확인한다. KIS 계정 실제 쿼터와 $5 적용은 미확증.

### 2.3 공시·뉴스·컨센서스
DART/SEC 원문·접수 시간, IR 최초 공개 우선(기존 C3 게이트 유지). KIS 속보/Alpaca/NAVER 후보는 발표/갱신/실수신 시간, 뉴스 ID/원출처/정정, 오류를 분리. HTML scraping은 접근/이용권 확인 없이 채택 금지. 검색 색인=전량 실시간 피드 아님. 
[FnSpace 공식 고객지원](https://help-fnspace.fnguide.com/ko/articles/FnSpace-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%9D%B4%EC%9A%A9-%EC%9A%94%EA%B8%88-%EB%B0%8F-%EB%9D%BC%EC%9D%B4%EC%84%A0%EC%8A%A4-%EC%A0%95%EC%B1%85-%EC%95%88%EB%82%B4-1a2bb37e) 직접 68줄:
| 컨센서스 등급 | 월/연(VAT 별도) | 월/일별 최대 코인 |
|---|---:|---:|
| Academy | 7만/70만원 | 50,000 |
| Professional | 35만/350만원 | 250,000 |
| Startup | 98만/980만원 | 800,000 |
최근 10년 기준, 추가 1년 +10%; 항목별 호출 단가를 소수점 올림 차감, 하루 한도는 월 코인 전체. Academy 사용자 적격성 및 실제 항목 가격·계약은 미확증. 표준 정책의 개인/내부 연구 허용, DB 구축/제3자 제공 금지 때문에 별도 명시 허가 전 **데이터 저장·외부 AI 원자료 전송·제품 포함 불가**. 계약 협의 없이 구매하지 않는다.
[데이터마트](https://fnspace3.fnguide.com/DataMart/MartList) 및 [서비스 소개](https://fnspace3.fnguide.com/Customer/Info) 공식 검색색인에 daily 추정 히스토리, fiscal 추정, forward, 목표가, 일 23시 갱신 설명. 직접 동적 원문·API 세부 호출 경로 접근 실패; 단위/시각/정정/실제 PIT history D3 0. 예컨대 D일 08:50 발표 전 분석 시 D일 23:00 예상 데이터 사용 금지; 공급자가 실제 D-1 자료를 그 전에 제공했고 정정되지 않은 빈티지라는 전제에서만 D-1 사용. 장전/장중 발표 직전 컨센서스를 위해 시각 단위 vintage 별도 필요. 
[조사한 Finnhub API](https://finnhub.io/docs/api) historical surprise/earningsCalendar의 actual/estimate 비GAAP/조정 EPS·매출 및 proprietary 추정; 무료 일정 과거 1개월 안내. 이 색인 근거만으로 2023~25 날짜별 pre-release estimate·라이선스 확정 금지. 일별 revision/기준시점·정의/회계기간/주식 split·표본 수·실효 업데이트와 원자료 보관/LLM 권리 계약까지 확인. 전체 D3-C4/백테스트에 기존 실적 실제치만 넣고 surprise 추정치가 없으면 결측, 미래 자료로 보간 금지.

## 3. GitHub에서 직접 감사한 외부 구현과 재사용 계획
10개 저장소 73개 파일(9개 저장소 68개, 별도 KIS fork 5개), 실제 SHA 원문. 아래는 정적 코드/테스트 내용 D2로 실제 API/테스트 실행을 의미하지 않는다.
| 구현 | 발견한 가치 | 제한/판정 |
|---|---|---|
| koreainvestment/open-trading-api | 현행 공식 TR/schema/WS 및 원천 정보. 이슈/PR과 정적 코드 대조 | 실시간 권리/시간, 인증 refresh/동적 main, 페이지 검증 미완료. 하위 MCP MIT, 루트 전체 권리 미확증. 공식 TR 계약 참고 및 고정 version read-only adapter |
| leejongyoung/open-trading-api | 위 fork auth·pin·allowlist·페이지 테스트 | 미병합, read-only opt-in, 하위 MIT/루트 미확증; 설계/검증 패턴 선택 |
| smallfish06/krsec (Apache-2.0, 12/23) | Go 공통 Broker 인터페이스 KIS/Kiwoom/LS/Toss. 글로벌+TR별 rate limiter(순차 대기, burst 1), quote 캐시 stale header, quotes handler/test. Toss 캔들의 KRW/US 현지 날짜 매칭·전일 close 계산 | Broker 자체 auth/account/order 포함. token·raw proxy 노출, close/price·venue/session/adjustment timestamp 정의 부족. 캐시 정책에 TTL 있고 실제 장중 신선도 불명. 차용 가능: read-only 인터페이스 패턴, cache state, 날짜매핑; whole gateway 채택 유보 |
| unohee/kis-agent (pyproject MIT, 루트 LICENSE 미발견) | monotonic rate limiter lock/reservation·sleep outside, 단일 프로세스 singleton, 단위 테스트; WS reconnect 5회 exponential | README 18/s·900/min과 코드 15/s·800/min 다름, 20/s·1000/min 개발자 상수는 공식 증거 아님. 다중 프로세스 quota/stream replay/restore 및 손실 복원 미증명. 테스트/스케줄 참고 |
| dblekw87/paperflow-personal-hts (라이선스 파일 미발견) | ACK/세션 generation/재연결 jitter·stale/quote validation 테스트, 뉴스/권리 timestamp/schema 및 Finnhub client. README 7/20 KIS 381 분봉, 7/21 읽기 전용 및 372 테스트 보고 | 작성자 실측 보고만; 독립 재현 없음, gap 완전 복구 보증 없음, KRX 이관 전/세션 변경 전 문서. 권리 확인 전 코드 복제 금지, 신선도/실패 테스트 아이디어만 |
| farmbit-mdk/korea-market-data-mcp (MIT) | hard read-only tools allowlist, real data disabled until opt-in, status blocked/실패 시 mock fallback 금지, Kiwoom quote unit tests | desktop 실제 사용 결과 파일은 빈 템플릿(제공자도 public live 미확증 표시); API 연결 성공 증거 아님. allowlist/blocked 설계 부분 재사용 후보 |
| itsdanieldev/market-lens-mcp (MIT) | DART/FSC adapter/caching 및 fixtures: RECORDED.json DART/DART reports 11/25 기록 표시, FSC V2 합성 fixture 명시 | 기록된 DART라는 작성자 메타정보만, 라이브 재현 없음. KST 자정 price TTL·1h disclosure cache·30d raw/financial TTL은 장중/event/PIT 불충분. FSC V3 이관과 explicit vintage 필요. schema/mock test 참고 |
| 0xDaehyun/krx-news-rest-api (Apache-2.0) | Naver HTML 및 DART scraper, scheduler/dedup/테스트 | HTML·naive datetime/파싱, 접근 이용권 불명, 실제 수신/완전성 없음. scheduler/중복 제거 방법 참고, 제출 코드/비공식 scraping 불채택 |
| jjlabsio/korea-stock-mcp (ISC) | KRX trade-info REST, DART disclosure-list와 HTTP request | KRX EOD public API 종료·이관 예정 반례, 실시간 제공 불가. DART API pagination 참고/현재 권리·버전 확인 |
| BEOKS/tossinvest-skill (라이선스 미발견) | CLI code·tests: max200, 401 cached token refresh 1회, 429 Retry-After/jitter, token mask, mocked gzip/error/dry run; mixed example, 최신 스펙 접근 경로 | snapshot v1.2.14 vs 공식 v1.2.32, WS client 미구현, 실제 주문·generic request·계좌 조회 및 자동 trading을 안내. 허가된 GET만 독립 구현. 권리상 코드 복제 불가, 참고 및 명세 재검증만 |

**중요 반례**: fork/PR/개인 프로젝트의 활발한 개발만으로 정확성·안전성 확정 불가; README 실증 주장을 코드·테스트와 분리. 공개 코드가 주가 데이터를 허가하는 것은 아니다. 모든 후보 원문은 아래 Appendix로 추적.

## 4. 실제 시스템에 필요한 최소 데이터 계약 (제안, 확정 아님)
1. **수집층:** 시장 정보 전용 process, 주문/계좌 endpoints와 secrets 분리. allowlist는 method+path+TR+schema+host+provider version; GET이라고 무조건 허용하지 않음. token 발급만 예외적인 인증 경로, 원본 key 저장·로그·AI 노출 금지. TLS·등록 IP 및 권리 gate. 
2. **시세:** provider/specific feed/venue, instrument stable ID, market/currency, local session+trading_date, raw/adjusted flag·조정 근거·corporate action vintage, event_at vs provider_as_of/published_at vs received_at, value fields OHLCV/last, completeness, provenance/schema version. 응답 시각이 원천 체결 시각으로 대체되지 않는다. 틱 진행 중 값=당일 확정 종가 아님. 서로 다른 원천/venue/세션/adjustment는 데이터 대체 금지.
3. **이벤트:** origin ID/DART rcept_no/SEC accession, release/first public/delivery/retrieved timestamps, timezone, original vs corrected chain, 발행사/원문 링크, 동일 원출처 news dedup, source status. historical estimates separate asof/availability/cutoff, earnings period/GAAP vs nonGAAP/currency/unit/participants, corrected vintages. 
4. **신선도 & 결측:** 상태 valid/partial/stale/unavailable/rights_blocked/conflict/not_yet_released, 명시된 실제 as-of(원천 표기에 없으면 unknown). 허용 최대 age는 제품 단계에서 정규장/장전/공시별로 실측 근거로 고정. WS reconnect 시 snapshot + full resubscribe + ack + per-symbol last timestamp; 0/1/N partial, gap/late/out-of-order, 시장 변경, halt/holiday. Seq/누적량이 안 오는 lossy feed로 tick aggregate를 완전하다고 계산하는 것 금지; official minute bar로 대조 또는 incomplete. 
5. **값/정의 독립 비교:** R3-D3B2B2C3 6종목 12/22~24 (국내 0/9 close 반례)를 동일 정규장·거래소·원주가·통화·거래일에서 KIS/Toss/Kiwoom/Alpaca에 대조. 주가 차이는 기본 tick 단위와 timestamp 기준으로 원인 조사, 가격/거래량/정정 원인이 해소 전 KR-05 격리 유지. 과거 2023~25 raw 사건창·2022 warm-up 및 정규장/권리/PIT 누락 gate 유지.
6. **테스트 (실제 호출 전 고정):** contract mock 401 token once/429 headers/timeout/backoff, malformed/empty/error, partial batch 및 per-symbol absent, pagination cursor loop/duplicate/default adjusted, timezones/DST/holiday, stale fallback status, hard read-only allowlist(주문·계좌 모두 deny), pinned code/no dynamic download. 실제 승인 후 발급 키/계좌 자료는 본인 환경에서만 관리. 공급원 허용 하에 장전/장 개시/장중/마감·다음 장전 3거래일 이상 정해진 6종목+100/200/500 표본(한도 초과 유도 금지) 시각/값/장상태·누락/429·비용과 p50/p95 제공 지연 검증. 뉴스/공시 10개+정정/중복 사례의 첫 원천/수신·누락 비교. 틱 completeness 보장 없는 경우 사용 목적 자체 제한. 실제 실험 이전 숫자 결과/최종 기준을 확정하지 않는다.

## 5. 조사 로그, 실패와 증거 등급
- GitHub repo 검색 19개(7개 0건, 결과 총 112건 중복 포함, 반환 제한 12건인 다수 질의; 인기도/완전 탐색 아님). KIS issue 검색 7개 0건 → 저장소 직접 Issues 목록(30), file commit history 3개, PR 원문 6개, fork 고정 소스 5개로 전환. 12개 repo HEAD 초기 접근 10개 성공, Alpaca-py/OpenBB branch 접근 해결 못함(선행 R2-B0 명세 증거만 유지); 10개 트리 조회, Toss 추가 1개 tree 및 fork SHA. 파일 73개 읽기(부분 초과는 별도 제외, 로컬 실행 0). 외부 web query 26건, 직접 open/find/click 병행. 최신 본문 접근 제한 혹은 동적 렌더 미해결: Toss terms 직접 0줄/AsyncAPI/llms.txt; FnSpace 상세 데이터마트/고객 Info 및 구체 URL; KIS 공지 본문 link 0줄, 공식 API 계정별 quota/권리. 웹/검색 및 GitHub 반환 제한으로 모든 후보를 포괄하지 않음.
- D0 검색색인 후보·개인 코드 주장 / D1 직접 명세·공식 문서 / D2 고정 소스·테스트·필드/schema 검사; 제3자 실행 또는 fixture 메타기록은 우리 D3 실측 아님. 인증된 실제 API 응답 0, 독립 live 테스트 0, 유료 계약 0, 데이터 D4/투자 성과 0. 현재 R2-B의 채택 확정 및 C4 실증 승격 금지.
- UDRP 반례·추적 개선: Repo 검색을 다중어에서 짧은 이름/기능으로 넓히고, 검색이 비어도 direct issue/PR 및 commit/tree 확인. 이를 통해 Toss와 KIS 미병합 PR, FnSpace 권리 반례를 얻었다. 다음에도 README→실제 소스→테스트→이슈/PR→권리→실제 독립 응답을 반복, 보존한 registry를 재사용. 방법론 변경 적용은 아직 하지 않았다.
- 다음 R2-B2: 사용자 승인 전 공식 API 별 권리/non-display/로컬 기록/원자료 AI/요금/기술 계약을 확인하는 절차 제시 및 가능한 공개 원천으로 정규장/기업행위 검증. 이후 승인 있을 때만 read-only actual 6종목 시험, Toss/KIS 우선 및 Kiwoom/Alpaca 독립 대조. FnSpace DB/AI 별도 계약 없이는 빈티지 수집 불가. 뉴스·컨센서스 거시/산업 필드의 추가 후보 계속 연구; C4 현대건설 공식 원문/72 발표 PIT/원시 가격/권리 기존 게이트 유지.

### GitHub 검색 실제 질의/반환 건수
- `한국투자증권 실시간 시세 websocket` — 0건 반환
- `한국 주식 실시간 시세 수집` — 0건 반환
- `KIS websocket market data` — 1건 반환
- `KIS Kiwoom MCP` — 0건 반환
- `FnGuide FnSpace consensus` — 0건 반환
- `Korea stock news API` — 2건 반환
- `Alpaca market data websocket reconnect` — 1건 반환
- `Korea stock data investment agent` — 0건 반환
- `KIS OpenBB provider` — 0건 반환
- `KIS Open API` — 12건 반환
- `kiwoom REST API` — 12건 반환
- `한국투자증권 OpenAPI` — 12건 반환
- `FnSpace` — 0건 반환
- `FnGuide` — 12건 반환
- `Korea stock MCP` — 12건 반환
- `한국 주식 MCP` — 12건 반환
- `Alpaca websocket` — 12건 반환
- `financial data MCP` — 12건 반환
- `Korean stock analysis` — 12건 반환

### Web 탐색 질의 (4개 배치 로그 보존)
- 한국투자증권 Open API 해외주식 무료 실시간 시세 유료 통합 나스닥 시세 API 신청 피드 KIS Github issue
- site:github.com/koreainvestment/open-trading-api/issues 해외주식 실시간 시세 지연 유량 KIS 2026
- site:apiportal.koreainvestment.com KIS Open API 서비스 이용 약관 개인 시세 정보 유량 비표시 AI
- FnSpace FnGuide Open API 컨센서스 개인 라이선스 일별 추정실적 api 이용 약관 예제
- 한국 주식 API MCP KIS 키움 통합 증권사 한국 주식 뉴스 실시간 컨센서스 github Python
- Alpaca market data non display usage terms personal subscriber API AI third party data redistribution market data agreement
- site:github.com/koreainvestment/open-trading-api "유료 시세" "access_token"  HDFSCNT0
- site:apiportal.koreainvestment.com "유료 시세" "access_token" 해외 웹소켓
- site:github.com/koreainvestment/open-trading-api "EGW00201" "유량" 2026
- site:fnspace3.fnguide.com "컨센서스" "Daily" API
- Alpaca market data terms conditions data use redistribution non-display market data subscriber agreement Alpaca official
- Finnhub financial modeling prep analyst estimates historical earnings surprise consensus point in time API data rights official
- site:securities.koreainvestment.com 47532 KRX 거래시간 확대 NXT 제도 변경 9/14 2026 한국투자증권
- site:apiportal.koreainvestment.com "웹소켓" "2026" "보안" 한국투자 Open API wss
- 토스증권 Open API 개발자 문서 국내 해외 주식 시세 websocket 실시간 현재가 캔들 약관 쿼터 공식 2026
- FnSpace Fnguide API Academy Professional 개인 연구용 학생 라이선스 23시 컨센서스 FnSpace API Daily
- site:fnspace3.fnguide.com "추정실적-Daily" "API" FnGuide
- Toss Securities Open API official market data current price adjusted daily charts latest quotes personal API documentation
- site:developers.tossinvest.com/docs rate limits market data chart websocket 최대 종목 가격 API 토스증권
- site:developers.tossinvest.com/docs "시세" "약관" "데이터" 토스증권 API
- site:developers.tossinvest.com/docs "수정주가" "캔들" 토스증권
- site:developers.tossinvest.com/docs "scope" "read" 토스증권 Open API 토큰
추가 4개 질의: Toss 현행 공식 REST/WS/개인 약관·종목 정보 및 직접 OpenAPI JSON/공식 공지 관련 조회(개별 표현 미보존). 총 26 검색, 후속 direct find/open/click 별개. 검색 결과를 직접 열고 검증 가능한 범위에서 채택.

## Appendix — 고정 소스 원문 조회 인벤토리
### koreainvestment/open-trading-api
- 고정 SHA: `f098dc73cd418042d74f3c09c8dc6b80ee50f6a0`
- [legacy/websocket/python/ws_domestic_overseas_all.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/legacy/websocket/python/ws_domestic_overseas_all.py)
- [legacy/Sample01/kis_ovrseastk.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/legacy/Sample01/kis_ovrseastk.py)
- [examples_llm/overseas_stock/delayed_ccnl/delayed_ccnl.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/overseas_stock/delayed_ccnl/delayed_ccnl.py)
- [examples_llm/overseas_stock/asking_price/asking_price.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/overseas_stock/asking_price/asking_price.py)
- [examples_user/overseas_stock/overseas_stock_functions_ws.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_user/overseas_stock/overseas_stock_functions_ws.py)
- [examples_user/kis_auth.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_user/kis_auth.py)
- [kis_devlp.yaml](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/kis_devlp.yaml)
- [examples_llm/overseas_stock/brknews_title/brknews_title.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/overseas_stock/brknews_title/brknews_title.py)
- [backtester/kis_backtest/providers/kis/websocket.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/backtester/kis_backtest/providers/kis/websocket.py)
- [MCP/Kis Trading MCP/tools/base.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/MCP/Kis%20Trading%20MCP/tools/base.py)
- [examples_llm/kis_auth.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/kis_auth.py)
- [examples_llm/domestic_stock/overtime_ccnl_krx/overtime_ccnl_krx.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/overtime_ccnl_krx/overtime_ccnl_krx.py)

### smallfish06/krsec
- 고정 SHA: `5d5f8fdc60a161527c886b191627dafacc489b89`
- [README.md](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/README.md)
- [LICENSE](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/LICENSE)
- [pkg/broker/broker.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/pkg/broker/broker.go)
- [internal/server/handler_quotes.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/server/handler_quotes.go)
- [internal/server/kis_proxy_rate_limiter.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/server/kis_proxy_rate_limiter.go)
- [internal/server/kis_proxy_rate_limiter_test.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/server/kis_proxy_rate_limiter_test.go)
- [internal/kiwoom/quote.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/kiwoom/quote.go)
- [internal/toss/adapter/quote.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/toss/adapter/quote.go)
- [pkg/broker/types.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/pkg/broker/types.go)
- [internal/server/kis_proxy_cache.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/server/kis_proxy_cache.go)
- [internal/server/handler_quotes_test.go](https://github.com/smallfish06/krsec/blob/5d5f8fdc60a161527c886b191627dafacc489b89/internal/server/handler_quotes_test.go)

### unohee/kis-agent
- 고정 SHA: `b85a304b0f4efc307462ea72e9c612a3880add04`
- [README.md](https://github.com/unohee/kis-agent/blob/b85a304b0f4efc307462ea72e9c612a3880add04/README.md)
- [pyproject.toml](https://github.com/unohee/kis-agent/blob/b85a304b0f4efc307462ea72e9c612a3880add04/pyproject.toml)
- [kis_agent/core/rate_limiter.py](https://github.com/unohee/kis-agent/blob/b85a304b0f4efc307462ea72e9c612a3880add04/kis_agent/core/rate_limiter.py)
- [tests/unit/test_rate_limiter_safety.py](https://github.com/unohee/kis-agent/blob/b85a304b0f4efc307462ea72e9c612a3880add04/tests/unit/test_rate_limiter_safety.py)
- [kis_agent/websocket/connection.py](https://github.com/unohee/kis-agent/blob/b85a304b0f4efc307462ea72e9c612a3880add04/kis_agent/websocket/connection.py)
- [kis_agent/websocket/refactored_client.py](https://github.com/unohee/kis-agent/blob/b85a304b0f4efc307462ea72e9c612a3880add04/kis_agent/websocket/refactored_client.py)

### dblekw87/paperflow-personal-hts
- 고정 SHA: `37b15a4e1faf4181145c414bb13283f2db6deb54`
- [README.md](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/README.md)
- [src/kis/ws/live-stream.ts](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/src/kis/ws/live-stream.ts)
- [tests/kis-live-stream.test.ts](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/tests/kis-live-stream.test.ts)
- [src/kis/news-headlines.ts](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/src/kis/news-headlines.ts)
- [src/news/finnhub-client.ts](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/src/news/finnhub-client.ts)
- [tests/news-headlines.test.ts](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/tests/news-headlines.test.ts)
- [docs/22-krx-provider-strategy.md](https://github.com/dblekw87/paperflow-personal-hts/blob/37b15a4e1faf4181145c414bb13283f2db6deb54/docs/22-krx-provider-strategy.md)

### farmbit-mdk/korea-market-data-mcp
- 고정 SHA: `40d0c247b484002660f0ffb57348fbebc414816a`
- [README.md](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/README.md)
- [LICENSE](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/LICENSE)
- [docs/providers/provider-status.md](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/docs/providers/provider-status.md)
- [docs/verification/claude-desktop-real-data-verification.md](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/docs/verification/claude-desktop-real-data-verification.md)
- [docs/verification/claude-desktop-live-usage-result.md](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/docs/verification/claude-desktop-live-usage-result.md)
- [src/providers/kiwoom/quote-client.ts](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/src/providers/kiwoom/quote-client.ts)
- [src/safety/read-only-tools.ts](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/src/safety/read-only-tools.ts)
- [tests/kiwoom-public-quote-tool.test.ts](https://github.com/farmbit-mdk/korea-market-data-mcp/blob/40d0c247b484002660f0ffb57348fbebc414816a/tests/kiwoom-public-quote-tool.test.ts)

### itsdanieldev/market-lens-mcp
- 고정 SHA: `a4e37bd80c392a87bbffb263d6458336f07c6cf7`
- [README.md](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/README.md)
- [LICENSE](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/LICENSE)
- [src/market_lens/cache.py](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/src/market_lens/cache.py)
- [src/market_lens/sources/fsc.py](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/src/market_lens/sources/fsc.py)
- [tests/fixtures/README.md](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/tests/fixtures/README.md)
- [tests/test_cache_analytics.py](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/tests/test_cache_analytics.py)
- [tests/fixtures/RECORDED.json](https://github.com/itsdanieldev/market-lens-mcp/blob/a4e37bd80c392a87bbffb263d6458336f07c6cf7/tests/fixtures/RECORDED.json)

### 0xDaehyun/krx-news-rest-api
- 고정 SHA: `52f73fc03338d3152dafe720bb3d07dcbd66c056`
- [README.md](https://github.com/0xDaehyun/krx-news-rest-api/blob/52f73fc03338d3152dafe720bb3d07dcbd66c056/README.md)
- [LICENSE](https://github.com/0xDaehyun/krx-news-rest-api/blob/52f73fc03338d3152dafe720bb3d07dcbd66c056/LICENSE)
- [src/krx_news_api/scrapers/naver.py](https://github.com/0xDaehyun/krx-news-rest-api/blob/52f73fc03338d3152dafe720bb3d07dcbd66c056/src/krx_news_api/scrapers/naver.py)
- [src/krx_news_api/scrapers/dart.py](https://github.com/0xDaehyun/krx-news-rest-api/blob/52f73fc03338d3152dafe720bb3d07dcbd66c056/src/krx_news_api/scrapers/dart.py)
- [src/krx_news_api/services/scheduler.py](https://github.com/0xDaehyun/krx-news-rest-api/blob/52f73fc03338d3152dafe720bb3d07dcbd66c056/src/krx_news_api/services/scheduler.py)
- [tests/test_scrapers.py](https://github.com/0xDaehyun/krx-news-rest-api/blob/52f73fc03338d3152dafe720bb3d07dcbd66c056/tests/test_scrapers.py)

### jjlabsio/korea-stock-mcp
- 고정 SHA: `4a087095b1659ec73cd54724b3ce9c3871483dd8`
- [README.md](https://github.com/jjlabsio/korea-stock-mcp/blob/4a087095b1659ec73cd54724b3ce9c3871483dd8/README.md)
- [LICENSE](https://github.com/jjlabsio/korea-stock-mcp/blob/4a087095b1659ec73cd54724b3ce9c3871483dd8/LICENSE)
- [src/krx/get-trade-info.ts](https://github.com/jjlabsio/korea-stock-mcp/blob/4a087095b1659ec73cd54724b3ce9c3871483dd8/src/krx/get-trade-info.ts)
- [src/dart/get-disclosure-list.ts](https://github.com/jjlabsio/korea-stock-mcp/blob/4a087095b1659ec73cd54724b3ce9c3871483dd8/src/dart/get-disclosure-list.ts)
- [src/utils/request.ts](https://github.com/jjlabsio/korea-stock-mcp/blob/4a087095b1659ec73cd54724b3ce9c3871483dd8/src/utils/request.ts)

### BEOKS/tossinvest-skill
- 고정 SHA: `77fe4427a8ee84c1877f4cda57b3738985b9d33a`
- [README.md](https://github.com/BEOKS/tossinvest-skill/blob/77fe4427a8ee84c1877f4cda57b3738985b9d33a/README.md)
- [SKILL.md](https://github.com/BEOKS/tossinvest-skill/blob/77fe4427a8ee84c1877f4cda57b3738985b9d33a/SKILL.md)
- [references/current-api.md](https://github.com/BEOKS/tossinvest-skill/blob/77fe4427a8ee84c1877f4cda57b3738985b9d33a/references/current-api.md)
- [references/official-overview.md](https://github.com/BEOKS/tossinvest-skill/blob/77fe4427a8ee84c1877f4cda57b3738985b9d33a/references/official-overview.md)
- [scripts/tossinvest.py](https://github.com/BEOKS/tossinvest-skill/blob/77fe4427a8ee84c1877f4cda57b3738985b9d33a/scripts/tossinvest.py)
- [scripts/tests/test_tossinvest.py](https://github.com/BEOKS/tossinvest-skill/blob/77fe4427a8ee84c1877f4cda57b3738985b9d33a/scripts/tests/test_tossinvest.py)

### leejongyoung/open-trading-api (fork SHA a66fd39398fbe5a0e7ac4b46b157f5777190efa2)
- [examples_llm/kis_auth.py](https://github.com/leejongyoung/open-trading-api/blob/a66fd39398fbe5a0e7ac4b46b157f5777190efa2/examples_llm/kis_auth.py)
- [MCP/Kis Trading MCP/tools/base.py](https://github.com/leejongyoung/open-trading-api/blob/a66fd39398fbe5a0e7ac4b46b157f5777190efa2/MCP/Kis%20Trading%20MCP/tools/base.py)
- [MCP/Kis Trading MCP/tests/test_issue_19_pagination.py](https://github.com/leejongyoung/open-trading-api/blob/a66fd39398fbe5a0e7ac4b46b157f5777190efa2/MCP/Kis%20Trading%20MCP/tests/test_issue_19_pagination.py)
- [tests/test_kis_auth_copies.py](https://github.com/leejongyoung/open-trading-api/blob/a66fd39398fbe5a0e7ac4b46b157f5777190efa2/tests/test_kis_auth_copies.py)
- [MCP/Kis Trading MCP/LICENSE](https://github.com/leejongyoung/open-trading-api/blob/a66fd39398fbe5a0e7ac4b46b157f5777190efa2/MCP/Kis%20Trading%20MCP/LICENSE)

공개 보고서에는 원자료·키·계좌·주문 자료를 적지 않았다. 원문의 코드 복제는 없으며 참조 링크, 구조/의미·자체 검산만 기록.
