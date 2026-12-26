# AI IV — API 공급원 선택 심층 감사 R2-B0 v0.1

기준: 2026-12-27 KST(일요일). 시작 HEAD bcd19d48f7be72a104d8ba8af1047b41d1a05d9b. [UDRP-alpha.4](../methodology/UDRP-alpha.4.md) 전문, [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md), 제품 정본/상태/로드맵, [R2-A](AI_INVESTMENT_OFFICE_DATA_SOURCE_RESEARCH_v0.1_20261226.md) 및 [R3-D3B2B2C3](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C3_v0.1_20261227.md) 복원. R2-B0는 기존 경험적 연구의 자료 병목을 해결하기 위해 R2-B(최종 계약/선정)에 앞서 병행하는 별도 연구이다. C4 완료로 간주하지 않는다. 투자/계좌 연결, API 키 발급, 구매, 설치, 코드 실행, 서비스 인증 호출은 승인/미실시.

## 1. 의사결정

**시장 가격의 주 공급원 1차 시험: KIS Open API(한국투자증권).** 단일 연결로 한국/미국 주식, 현물/다양한 지수·환율·국채·금선물, 수급·기업행위·뉴스 제목의 공식 경로를 최대한 활용할 수 있다는 범위상 우위 때문이다. KIS 미국 통합 실시간에 대한 API 권한, 과금·유량·시세 및 AI non-display 계약은 미확증이므로 채택 확정이 아니다. KIS의 현재 표준 유량 숫자도 확정하지 않는다.

**키움 REST SDK를 독립 시세 대조 및 대체 주 공급원 1순위로 시험**: 새 공식 SDK/CLI/MCP, 명확한 호출·200종목 스트림 한도, KR/US 가격·원주가/수정주가·체결시간. 주문 차단과 API 명세 검색의 구조적 장점. 사용자가 이미 이용 중인 증권사/권리가 있으면 이를 우선 검증할 수 있다; 새 계좌 개설이나 매매실적 조건 충족을 요구하지 않는다. 미국 전체 거래소 통합 피드·유료 권리 실제 REST 적용·뉴스/거시 범위는 KIS와 같은 수준으로 증명되지 않았다.

**카카오페이증권 Connect**: 실시간 대량 후보 검색용 별도 후보, 구조적 장점이 크나 원시 역사 가격/거래량 동일시장·거래시점 판단의 핵심 요구에 반례가 있으므로 주 공급원은 아님. Alpaca Basic 과거 SIP(15분 제한)/유료 미국 전 거래소 스트림은 독립 검증 및 KIS/Kiwoom 미국권 보완. LS, Twelve Data, Tiingo, KRX/Koscom 등은 요구별 후보 또는 운영 부적합. 한 개의 외부 API가 공시/실적 발표 시점, 초단기 시세, 거시 통계 빈티지, 뉴스와 컨센서스 권리를 모두 충족했다는 근거 없음. **내부 AI 데이터 접근 인터페이스는 하나**, 공급원은 최소한의 원천 조합으로 격리한다. 공개 웹 검색은 보조 검산/탐색이지 주요 시세 수집 인터페이스가 아님.

R3 C3의 KR-05 0/9 종가 불일치, 1/3 수익률 부호 반전은 이유 미확증·격리 유지. 72개 사건/4,449 가격 날짜 후보와 전체 PIT 게이트를 유지.

## 2. 핵심 공식 증거와 후보별 판단 (D1 문서, D2 소스; 이번 인증 실응답 D3=0)

| 공급원 | 확인한 새로운 실제 근거 | 핵심 제한 / 결정 |
|---|---|---|
| KIS | 공식 코드의 국내 멀티시세 30개/호출(J/NX), 종목·지수·환율기간별시세에 해외지수/FX/국채/금선물 범주, 원주/수정 및 거래소 선택 이전 C3 확인. 공식 2026-12-04 해외거래 설명서 무료/유료 피드 차이 | HTS/MTS 무료 Nasdaq TotalView 및 유료 통합은 별개; API에 유료 권리 전달 여부, REST/WS feed ID, KIS 기본 유량·약관 미확증. 1차 주 공급원 시험 |
| Kiwoom | 공식 REST 사용 안내 및 실제 SDK 16 파일 D2. 국내 조회 5/s·ka10081 3/s, 미국 조회 5/s·피크 3/s(09–10 KST), 1 session/token, KR+US 실시간 합 200. 미국 master 5/min; demo TR당 1/s, 미접속 3개월 단위 해지. | US 전체/차트 상한 50/s, 20/s는 일반 조회 5/s를 해제하지 않음. US 서비스 안내상 $8/월 또는 전월 거래실적, 미신청 15분 지연. API 적용/피드 정의·권리·실응답 미확증. 독립 대조·대체 후보 |
| KakaoPay Securities Connect | 공식 REST 가격 1~100개 한·미 혼합, market-data 그룹 10/s, scope read/trade, 다만 24h 토큰·동일 키 단일 활성 토큰, 데이터마다 상태. | 현재가 batch 응답 시각만으로 체결 시각 알 수 없음. 차트 1d/수정주가, 과거 국내 OHLC KRX와 거래량 KRX+NXT 혼합, 오늘 봉 세션 다름. 미국 brokerage 피드 Nasdaq Basic 부분약 50%, 지연으로 전환 가능. 거래량/원주가/정확한 개장 판단 단독 사용 금지. 현재가 스크리닝 시험 후보 |
| Alpaca | 공식 Basic 무료: 실시간 IEX, 과거 2016~, 최근 15분 제한, 200/min, WS 30종목. Algo Trader Plus $99/월: CTA+UTP 전체 시장, 10,000/min, WS 무제한. 공식 bars/SIP 및 권리 C3 확인 | 미국만. 인증, 계정 적격성, 사용권·권리/옵션 및 뉴스 entitlement, 실제 시세 지연 별도. 과거 데이터 교차검산 우선, $99는 필요성 확정 후 |
| LS Securities | 공식 g3101(현재가), g3103(일주월), g3203(분), g3204(일주월년), GSH/GSC(해외호가/체결), 국내 wss | 공식 상세 동적 조회 실패 포함. 양 시장 가능 후보, 권한/한도/실증/코드 검토 후 대체 고려 |
| Twelve Data | 한국 3개 거래소 XKRX/XKOS/XKON EOD, 최소 개인 Pro ($99/월 또는 연납 월 환산 $82로 시작, 610 credit/min) | 현재 시세/개장 필요 불충족, 미국 live 부분피드 이전 C3 근거. EOD 타 기업 시스템에 전달 Enterprise+ 명시; 외부 AI 사용권 별도. 한국 주 공급원 부적합 |
| KRX/Koscom/FSC | KRX 실시간/당일 종가 기업 전용 라이선스 상품(코스콤 수행), 기존 공공 KRX 종료예정 및 FSC D+1 13시 | 기업용 계약 복잡성; 공공 일별 API로 장전/당일 분석 대체 불가. 과거 대조 |
| Tiingo | 앞선 C3/D3B2B2B EOD 및 24x5 가격 정의 | 당일/전일 원시 값과 장중 feed 교차검증 후보만 |

### 2.1 KIS: 미국 피드 확인이 가장 큰 결정 변수

[2026-12-04 개정 외화증권거래설명서](https://file.koreainvestment.com/updata/namo/%EC%99%B8%ED%99%94%EC%A6%9D%EA%B6%8C%EA%B1%B0%EB%9E%98%EC%84%A4%EB%AA%85%EC%84%9C_%EC%A0%84%EB%AC%B8.pdf#page=17), p17: 무료는 Nasdaq 시장센터 10단계 호가, 유료는 전체 거래소의 체결과 최우선 호가. 무료 거래량이 유료의 약 절반이므로 장중 OHLC·현재가·호가 등 차이. 설명서에 따르면 해당 증권 서비스에서는 장 종료 후 과거 시세·거래량을 통합 데이터로 갱신한다. **HTS/MTS** [이용료 안내](https://securities.koreainvestment.com/main/bond/research/_static/TF03ca050000.jsp) 미국 월 USD 5, 신청기간 1~12개월; 이는 Open API 적용 확인이 아니다. API 전용 이용약관 검색/직접조회 실패(또는 HTML 본문 0행), 제휴 사용자 약관은 직접개발 개인의 약관으로 대체 불가. [공식 포털](https://apiportal.koreainvestment.com/docs) 공지의 신규 호출한도(2026-03-20) 및 WS 보안패치(2026-07-13) 표시는 확인했으나 본문 숫자/현행 wss 가용성 확인 못함. 20 TPS 등 비공식·단기 프로모션을 모든 계정 계약으로 가정하지 않음.

[공식 코드 고정 커밋 f098dc73cd418042d74f3c09c8dc6b80ee50f6a0](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) (2026-11-30) 원문 추가 3개 D2:
- [intstock_multprice.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/intstock_multprice/intstock_multprice.py): FHKST11300006, /uapi/domestic-stock/v1/quotations/intstock-multprice, 30종목 선택자 J/NX. 실제 응답 최신성·per-TR 유량 미확인.
- [inquire_daily_chartprice.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/overseas_stock/inquire_daily_chartprice/inquire_daily_chartprice.py): FHKST03030100, 날짜 범위 D/W/M/Y, N/X/I/S(해외지수·환율·국채·금선물); 미국 종목에 대해서는 3개 주요 지수 구성군 한정이라는 주석, 전체 개별주는 dailyprice 사용. 지수와 주식 원천/권리 구별.
- [kis_auth.py](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/kis_auth.py): sleep 기본 0.1/실전 0.05/모의 0.5; 코드 간격이 계약 유량이나 장중 지연 증명 아님.
- C3 실제 11개 원문을 연결: FHKST03010100 일봉 100/호출, FID_ORG_ADJ_PRC=1 원주가(0 수정), J/NX/UN. 국내 H0STCNT0/H0NXCNT0/H0UNCNT0 체결 스트림 분리. HHDFS76240000 해외 일봉, MODP=0 원주가(독립 래퍼 확인), HHDFS00000300 현재가, 배당 KSD/해외 ICE 권리, 양국 뉴스 제목. 직접 확인용 테스트는 아직 not run.

### 2.2 키움: 최근 공식 SDK, AI 연계 구조를 실제 파일 수준 감사

[공식 가이드](https://openapi.kiwoom.com/intro)에서 직접 연결된 [Kiwoom-Securities/Kiwoom-REST-API](https://github.com/Kiwoom-Securities/Kiwoom-REST-API/tree/9234fda16a6631588e210a608cabf66186dc40ef), 2026-12-03, Apache-2.0 LICENSE 원문. README 기준 337 API, 31 WS 예제, 362 파이썬 예제. 실제 root/tree 및 16 파일 조회: README.md, LICENSE.md, SETUP-MCP.md; kiwoom/core/{client.py,ws_client.py,secrets.py}, kiwoom/realtime/stream.py; mcp_exec/src/kiwoom_exec_mcp/{config.py,server.py,runner.py,ratelimit.py}; examples/국내주식/차트/get_domestic_stock_daily_chart.py, examples/미국주식/차트/get_overseas_stock_daily_chart.py, examples/국내주식/실시간시세/subscribe_domestic_stock_trade_async.py, examples/미국주식/실시간시세/subscribe_overseas_trade_price_async.py, examples/미국주식/종목정보/get_overseas_stock_list.py.

- ka10081/usa06012 원주가 0, 수정 1(국내 KIS와 반대). ka10081의 base_dt가 권리일 전후인지에 따라 과거 수정가격 차이, 과거 vintage 필수. 두 차트 샘플 10페이지, 0.2초 간격. SDK iterate_pages 기본 max_pages=1, 0 unlimited; 0.2초가 chart 3/s 조건에 항상 맞는 것은 아니다. 유량 제한기, 최대 예상 날짜, cursor 반복, 누락/중복·엄격 날짜 정합성 필요한 부분.
- 0B 국내 주식체결에는 체결시간 20, 장구분 290, 거래소구분 9081, 체결량/누적량 있음. FE 미국에는 현지 체결시간 51020, 체결일자 22, 장구분 290, 누적량 13. usa10099 거래소 선택 %/NA/ND/NY는 상장 시장 분류이지 미국 SIP 보증 아님. [공식 사용 안내](https://openapi.kiwoom.com/intro)와 [해외 시세 이용료](https://www.kiwoom.com/m/foreign/fostock/VFostockMainView) 비교: 후자는 $8/월 또는 전월 거래, 미신청 15분 지연. API의 권리·전체시장 범위 안 나옴. US API 목록 [가이드](https://openapi.kiwoom.com/m/guide/apiguide?jobTpCode=07) 및 예제.
- kiwoom/core/client.py 실제 REST 401/인증 실패 코드 1회 갱신·재시도, 예약 헤더 override 방지, continuation. ws_client 로그인 인증 오류 갱신/재시도; live stream 끊김 재구독, 누락 회복과 WS 실제 종목 수/메시지 부하 실증은 안 됨.
- mcp_spec은 key 없는 명세 검색·예제 반환 구조(README), exec MCP server.py 실제 read/account_read 정책 allowlist와 KIWOOM_MCP_ALLOW_ORDERS=1에서만 주문 도구 등록. runner.py는 설치된 CLI 실행, 입력 argv로 변환; config 및 ratelimit 확인. KIS C3 main 동적 외부 다운로드 패턴 대비 유리. 다만 공식 CLI kwcli의 소스는 이 공개 repo에 포함되지 않고 별도 PyPI 배포이므로 전체 공급망 감사가 아님. read/account_read는 계좌 조회 허용 → 시장 시세만 추가 allowlist. 서버 docstring 자체는 단위 변환·포화 거래량 등 실서버 검증 필요성을 언급한다(우리 실측 아님). keyring 코드 확인, 평문 env fallback은 사용 제한. MCP/CLI 설치·실행은 하지 않음.
- 재사용 우선순위: Python REST/WS 타입/예제·명세 검색, 환경변수로 주문 비활성화 구조, 로컬 secret store. CLI/MCP는 정확한 패키지 버전/hash·의존성·스코프 감사 후 별도 평가.

### 2.3 카카오페이증권 Connect: 대량 현재가의 기회와 결정적 반례

[공식 문서](https://connect.kakaopaysec.com/docs) L216~232/370~431/1338~44/1533~88/1643~1715/2001~13. [해외 시세 안내](https://www.kakaopaysec.com/guide/quotation/dynamicPage.do). POST /api/v1/instruments/prices 100개 한·미 혼합, 가격/등락·종목 상태; 상장시장 KOSPI/KOSDAQ/NYSE/NASDAQ/AMEX, 계좌번호 없어도 인증 토큰 필요. 종목전체 페이지 없이 반환. GET /api/v1/instruments/detail 단일 종목 오늘 OHLCV, 종가 필드는 장중 현재값. /api/v1/instruments/charts 1d 및 next_key, 가용 기간까지 페이지. 시장 데이터 그룹 10/s 및 종목정보 그룹 10/s. 실제 응답 없음.

주의: data_at=응답시간, 가장 최근 체결이 오래되었거나 신규상장 미체결 기준가가 trade_price로 들어가도 OK, 거래정지 OK. batch 결과 200은 각 instrument_status 확인 필수. 과거 차트는 수정주가, KR 지난 거래일의 OHLC는 KRX 정규장, 거래량은 KRX+NXT 정규장. 오늘 장중 봉에는 추가 세션 체결 포함되고 종료 후 값이 달라질 수 있음. 미국 데이마켓 추가 봉은 이어지는 정규장 시작 시 교체, 봉별 session/final flag 없음. 미국 일반 서비스 Nasdaq Basic/FINRA 부분 피드 약 50% 거래량, 미지원 시 예고 없이 15분 지연 SIP. API에 해당 권리와 fallback 표식이 전달되는지 별도 확인. 따라서 빠른 현재가/관심종목 탐색 가능하나 정규장 공식 시가·거래량, 저유동 종목 실시간성, 원주가 백테스트를 보장하지 않는다. 명세에서 WS 확인 못함(부재 단정 금지). read scope는 시장/계좌 및 주문 검증 가능, trade scope는 실제 거래/환전. scope 누락 시 key 권한 전체, 동일 키 재발급은 이전 토큰 무효(상이 scope 포함). read token만 발급하는 운영 격리 및 secret server 필요. 개인 계좌 신청·IP 제한 및 이용권한 세부, 비용·약관 실확인 필요.

### 2.4 비용/권리 대안 및 다른 AI 구현

- [Alpaca 공식 market data](https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api), [FAQ](https://docs.alpaca.markets/us/docs/market-data-faq): 명시한 feed·시간범위를 고정. 무료 IEX와 SIP 과거/15분 지연은 다른 목적. $99 월료 전 시장 실시간 옵션 검토, 실제 계정 적격성/계약·외부 AI 처리권 확인. $99/$5=19.8배, $99/$8=12.375배라는 **표시 요금** 비교만: KIS/Kiwoom 가격과 Alpaca/API의 서비스 정의/권한 미동일, 구매 근거로 직접 사용 금지.
- [Twelve Data 한국 거래소](https://twelvedata.com/exchanges?country=South+Korea), [가격](https://twelvedata.com/pricing), [EOD 권리](https://support.twelvedata.com/en/articles/12682324-end-of-day-eod-pricing-market-data): 한국 EOD 최소 Pro, 개인 상품 시작 $99 월 청구; 타 회사 시스템으로 EOD 전달 Enterprise+ 요건. 외부 AI에 넘기는 방식이면 별도 계약 질문. KRX [실시간](https://data.krx.co.kr/contents/RDC/DATAINFO/sub/realtime.jsp) 기업전용 라이선스와 [FSC V3](https://www.data.go.kr/data/15094808/openapi.do) D+1은 별개.
- LS [통합 TR 목록](https://openapi.ls-sec.co.kr/apiservice) 및 [국내 WS](https://openapi.ls-sec.co.kr/apiservice?api_id=9a2800c3-9bf2-4d67-8d83-905074f06646). 상세 API 동적 로딩 오류 있음. D1, 추가 조건 조사 가치 있음.
- [KIS AI extensions](https://github.com/koreainvestment/kis-ai-extensions/tree/104b87a8f0c2cd4c9e8073efa3de6ae46ff776a6) 실제 tree·README.md, shared/skills/kis-cs/SKILL.md, shared/skills/kis-team/SKILL.md 3파일 확인. README에 여러 AI 도구·전략 작성/백테스트·주문·secret/prod/log hooks와 로컬 백테스터 MCP. 이 기능 실제 실행/내부 백테스트·hooks 코드는 미검증, 루트 라이선스 파일 확인 못함. 이번에는 설계 참조만; 주문 기능 미연동. C3의 python-kis reconnect/restore는 별도 후보. OpenBB는 공급원 연결 계층이지 원천 데이터 권리 또는 최신성 증명이 아니므로 단일 외부 데이터 API로 취급하지 않는다.

## 3. 공시/뉴스/컨센서스도 API화: 단일 공급자 경계를 명확히 함

| 필요 | 우선 원천과 새로운 발견 | 한계 |
|---|---|---|
| 국내 기업 공시·실적 | OpenDART(접수·원본), KIND·기업 IR 원천 대조; KIS 제목 보조 | rcept_dt 날짜만, 최초 공개시각/정정 및 실제 수신 기측 필요 |
| 미국 실적·공시 | SEC EDGAR submissions+filing/acceptance, companyfacts+원본 IR, RSS | 공식 일반 업데이트 명세 이전 C3, API/SGML 실제 실패, 투자 시점 vintage |
| 금융 뉴스 | KIS 양국 제목, [NAVER 뉴스 API](https://developers.naver.com/docs/serviceapi/search/news/news.md) (REST, sort=date, max100/req, start≤1000, 검색 API 일 25,000회, originallink/description/pubDate는 공급시각), [Alpaca historical](https://docs.alpaca.markets/us/docs/historical-news-data) + [live WS](https://docs.alpaca.markets/us/docs/streaming-real-time-news): article id/created_at/updated_at/source/symbols, [REST news](https://docs.alpaca.markets/us/reference/news-3) 최근 15분 접근 여부는 권한별; [Benzinga](https://www.benzinga.com/apis/cloud-product/stock-market-news-api) 별도 계약 후보 | 제목/요약/기사 링크와 HTML 원문 권리는 별개. 검색 색인/제공 시각≠최초발표. 무료 전체 뉴스/실시간 보장 아님. 뉴스 전문 복제/외부 AI 전송 금지(계약 미확인). 한국 BigKinds 공식 104매체 과거 검색/메일링도 검토하되 API 권한 미검증 |
| 국내 예상실적/컨센서스 | [FnGuide FnSpace](https://fnspace1.fnguide.com/Customer/Info) 공식 검색색인 D0: 재무/컨센서스 API 패키지, 추정 실적 Fiscal/Daily, 투자 의견/목표주가, Academy/Professional/Startup 컨센서스 각각 월 7/35/98만원 표시. [DataGuide](https://help-dataguide.fnguide.com/ko/articles/DataGuide-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%86%8C%EA%B0%9C-24a3434a) 공식 소개 | FnSpace 직접 조회/find 4/4 실패, 개인 적격성/요금 유효·point-in-time revision·시간·권리 미확증. 자기 과거 컨센서스 원장 없이는 EPS surprise 복원 어렵다. 구매 제안/확정 아님; R2 후속 독립 깊은 검증 |
| 거시 | ECOS, FRED/ALFRED 공식 통계(이전 R2), 실시간 거래 FX/채권/지수는 KIS·기타 시세 경로 | 통계 빈티지/발표 vs 실시간 시장가격 분리; 지수/선물 옵션권한과 실제 지연 추가 |

## 4. 유량은 실제 성능이 아님 — 정량적 하한

사용자가 분석할 종목 수 미결정. 가상 100/500/1,000종목에 대해 현재가 한 회 순회량; 네트워크·요청 실패·집계/별도 조회·서버 지연 0인 이상적 하한, 측정 아님. ceil(N/batch)/rate. KIS 공식 30개 batch는 J/NX 국내만이며 유량 q 미확정. 키움 단건 조회 가정은 batch 미확인에 따른 보수적 계산일 뿐. 카카오 batch는 현재가 only, per-group 추가 요청과 rate headroom 필요.

| N | KIS 국내 30/요청 | Kiwoom 단건 5/s / 피크 US 3/s | Kakao 100/요청·10/s |
|---|---|---|---|
| 100 | 4/q 초 | 20 / 33.3초 | 0.1초 |
| 500 | 17/q 초 | 100 / 166.7초 | 0.5초 |
| 1000 | 34/q 초 | 200 / 333.3초 | 1.0초 |

키움 200종목 총 WS는 관심종목 군의 이벤트 수신에 적합할 수 있으나 1,000종목 전부 실시간 스트림 요구를 충족하지 않음. 따라서 전시장 저빈도 스크리닝(REST batch) → 선택된 종목 실시간(WS) → 중요한 이벤트 재분석을 검증할 구조. 목표 신선도/대상 수는 이후 사용자가 합의할 대상. API가 0.1~1초에 갱신된다는 의미가 아님.

## 5. 직접 구현 최소화 및 실제 시험 계획

1. 주/보완 공급원별 데이터 계약 확인(표시/비표시·자동 수집·로컬 저장 기간/재처리·생성 분석·클라우드 AI/제3자 전달·공유 여부·API 요금 및 유량·실시간/지연 전환·미국 통합 feed)과 정확한 개인 개발자 권한. **브로커 시세이용료 ≠ API 권한**, 거래 주문 권한/계좌 조회는 필요 없음. API key를 채팅/GitHub에 입력하지 않으며 local secret store/별도 시장 전용 worker·allowlist. 실제 구매, 주문, 계좌 연결 별도 승인.
2. 고정 SK하이닉스/KB/현대건설·NVDA/JPM/DHI 6종목×12/22~24 18 날짜 관측; 12/24 미국 조기마감 ET13시, 12/25 휴장, 12/27 일요일. 국내 KRX/NXT/통합 raw 각각, 미국 listing ticker/venue/SIP/IEX 또는 provider-defined feed·정규 세션 분리. KIS vs Kiwoom+공식 허용 원천 및 Alpaca SIP 비교. O/H/L/C/V 일치/정의 차, previous effective session, 수정 flag/분할, 2023~25 사건창 72개 검증, 2022 warm-up. 다른 정의를 정확성 실패 또는 일치로 잘못 계산하지 않는다.
3. 정상 영업일 장전/정규장 개시/장중/종료·마감 정정, 거래소 시간, DST, holiday, illiquid/halt, data_at vs event_time, delayed downgrade, WS ACK/reconnect/heartbeat/gap REST 회복, cursor 중복·누락, 429, 401, stale flag, 빈 응답. 문서상 상한보다 보수적 throttle로 시작하여 실제 허용 범위 측정; 부하·공격·주문 테스트 아님. 6종목 먼저, 이후 필요 시 30/100/200으로 확장.
4. 내부 표준화 계약 = instrument_id, provider, native_api_version/TR, venue/feed/MIC, local trade_date/session, quote/trade/bar/event type, source event/published/revision time, received_at, currency, raw/adj & volume_definition, final flag, delay/fallback & permission, pagination/source provenance. missing/unknown/partial vs stale/corrected 구분. 가격은 서로 다른 feed에서 필드별 혼합 금지. 표준 시간만 바꿔도 원천 시간 보존. 기업행위·공시·뉴스 고유 ID와 PIT vintage. 데이터 원본 보존은 권리 허용 로컬에서만. GitHub는 공개 가능한 스키마·검증 통계/코드·근거만.
5. AI는 하나의 내부 읽기 전용 facade(가격·바·시장 상태·공시/뉴스·거시·컨센서스) 호출, secret/증권사 직접 주문 도구 없음. 원천 SDK 어댑터/명세 검색·인증·reconnect를 최대 재사용하고, 자체 개발은 공급원별 정의 정규화/신선도·권한 게이트, PIT 정정/재수신, event dedup, fail-closed 전환, 감사 로그, 시점 정합성·업무별 수용시험. 실시간 스트림을 LLM이 매 tick 읽는 대신 승인된 로컬 데이터 수집 계층에서 처리, 사건 트리거/유효 snapshot만 AI에 제공(권리 확인).
6. R2-B1에서 KIS/Kiwoom 계약·피드 확인 및 실제 인증 여부 최소 조사, 뉴스/컨센서스 요구는 별도 세부 꼭지. 승인·권한 전에는 공개 공식 자료 조사를 지속하고 C4의 72분기/PIT/기업행위 독립 원문 검증은 병행. 전체 실증/제품 개발·실거래 승격 금지.

## 6. 실제 연구 경로·검증 한계

UDRP의 탐색 축: 국내 증권사/시장데이터/통합 피드의 공식 문서·권리/가격·호출 한도, 신규 SDK/MCP(키움 포털→공식 repo), KIS 공식 코드/AI extensions 및 별도 사용자 구현/이슈, 대량 시세 후보(카카오페이), 미·한 가격 유료 API(Ls/Twelve/Alpaca/KRX), 뉴스/컨센서스 공급원. 재현 검색 키워드: "KIS Open API 해외 미국 무료 실시간 통합 시세 유료 이용료 API 유량", "키움 REST API 미국 실시간 호출 제한 시세", "KakaoPay Securities Connect 시장 데이터 API", "Twelve Data South Korea exchange EOD pricing", "Kiwoom REST SDK MCP GitHub", "KIS AI extensions rate limit", "키움증권 해외주식 미국 실시간 시세 무료 통합 거래소 NASDAQ Basic 시세 이용료 Open API", "Alpaca market data API individual basic algo trader plus $99 SIP 2026 official pricing US equities", "LS증권 OPEN API 해외주식 시세 조회 실시간 요금 API 호출 제한 공식 github", "카카오페이증권 connect 시세 데이터 무료 미국주식 실시간 제공 약관 시세 Open API", "국내 주식 실시간 뉴스 API 네이버 검색 뉴스 API 개발자 공식 25000 calls 기사 원문 약관 2026 BigKinds API", "미국 주식 뉴스 API Alpaca historical real time news API Benzinga market data news documentation official 2026", "금융 투자 한국 애널리스트 컨센서스 데이터 API FnGuide DataGuide API WiseReport 공식". 처음 6개는 탐색 축 재현 표현(원 쿼리의 정확한 verbatim 로그가 아님), 마지막 7개 실제 검색문. 웹 검색/직접 열기·find를 여러 묶음 수행, 초기 개별 질의 총수는 완전한 로그를 복원하지 못하여 숫자 주장하지 않음. GitHub 외부 고정 파일 22개(키움 16 + KIS 3 + KIS extensions 3), 공식 repo 2개 tree 확인, KIS 이슈 검색 3회 결과 없음(부재 증명 아님); 이전 C3 소스는 이번 추가 22개와 중복 계산 안 함. API 명세 D1/소스 D2/인증 API D3/D4=0, 계산은 이론. FnSpace 직접 4회 실패, KIS 개인약관 및 공식 신규 유량/실시간 API 권리 미확증, 키움 약관 본문 접근 미확증, LS 상세 동적 오류. 구매/비용·권리/지연/정확성 최종 결정 불가. 공식 주요 원문과 추가 소스 감사로 우선순위는 개선했고, 남은 핵심을 인증·계약/현장 측정으로 좁혔으므로 이번 회차 종료.
