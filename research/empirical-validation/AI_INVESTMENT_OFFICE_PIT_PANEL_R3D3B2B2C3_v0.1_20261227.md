# AI IV — R3-D3B2B2C3: KB 공식 실적 전량 대조·시세 최신성 반증·증권사 API/MCP 감사

기준일: 2026-12-27 KST (일요일). 시작 HEAD d87278cd34a3cfb94f59c22bf1aa61d39031c9e7. [UDRP-alpha.4](../methodology/UDRP-alpha.4.md) 전문 및 [운영 표준](../RESEARCH_OPERATING_STANDARD.md), [C2](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C2_v0.1_20261227.md)와 선행 A/B/C를 복원. 목표는 공식 당시 실적/빈티지 검증, 최근 거래일 실제 시세·시각/정의 검증, 실시간/당일 데이터에 재사용할 기존 API/AI 구현을 결정하는 것. 기존 6개 기업·2023~25 72개 사건·4,449 가격 날짜 후보 유지. 투자 성과 분석, 계좌 연결, API 계약/키 발급, 설치·외부 코드 실행 및 제품 개발은 하지 않았다.

## 1. 새 판단

- KB금융 12/12 분기 그룹 연결 잠정실적을 회사가 SEC에 직접 제출한 영문 6-K 원문에서 확인(종전 2/12에서 12/12). 기존 국내 공시 표 사본의 해당 분기 5개 수치 **60/60** 일치. 다른 국가 감독기관의 공식 등재 원문을 통해 국내 DART 본문 접근 실패를 부분 보완. 그러나 국내 정정 chain/최초 공개시각은 미확인.
- **15/15** 연간 항목에서 해당 연도 4개 당시 개별 분기 발표값의 합계와 4Q 발표 시점의 연간 누계가 다름. 뒤늦은 빈티지와 분기 당시 빈티지를 분리하지 않으면 실제 과거 아는 정보가 달라진다.
- 6종목 모두 웹 표에서 최신 실제 거래일인 **2026-12-24**의 장마감 시세를 관측. 12/27은 휴장일, 미국 12/24는 13:00 ET 조기마감. 국내 3사 12/22~24의 기존 stock_db 후보 vs StockAnalysis 표 가격·거래량 직접 재대조: 시가/고가/저가 각각 9/9 일치, **종가 0/9 일치**, 거래량 6/9 일치. 국내 세 종목 12/24 종가는 한국경제 별도 표시 페이지에서 StockAnalysis와 3/3 일치. SK하이닉스 일간 수익률은 기존 후보 -1.01% vs 비교 페이지 +0.08%로 부호 역전. 다른 두 소스의 공통 상류 독립성·KRX/NXT·세션 원천 미확증. 기존 stock_db 가격 **실증 게이트 FAIL**, 과거 2,193일 후보의 신뢰를 자동 확정하지 않는다. 4,449/4,449는 날짜 커버리지일 뿐.
- KIS 공식 코드 11개 시세·권리·뉴스 함수, 공식 KIS Code Assistant/Trading MCP의 실제 서버/실행기·설정, python-kis 독립 래퍼(5 파일)를 D2 감사. 특히 Trading MCP는 실제 주문도 제공, 동적 main 코드 다운로드와 subprocess 실행 및 연속조회 기본 1회. 통째로 AI에 연결하지 않는다. 코드 검색 MCP/고정 읽기 전용 어댑터·재연결 논리 재사용 후보.
- Kiwoom REST 공식 ka10081은 원시/수정주가와 KRX/NXT/SOR 선택, 초당 3회 TR, 기준일 이후 권리로 과거 수정가격이 달라짐을 명시. Alpaca historical SIP는 인증된 사용자라도 무료 실시간 IEX와 구별되며 end가 15분 이전이면 무구독 조회 가능하다는 명세(실측 아님). 기업행위 API 자체 지연 무보증. 실시간/당일 인증 응답 0건이며 원천 사용권 미결정.

## 2. KB 12분기 공식 source crosswalk

SEC 6-K 본문의 첫 그룹 consolidated table, 각 항목의 **Specified Quarter** 첫 수치만 추출(은행/보험/카드 자회사 표·누계·전분기·YoY 제외). 단위 KRW million; 영업수익은 제조업 매출과 다른 정의. 영업수익/영업익/법인세차감전익/전체 순익/지배주주 귀속 순익 순서. 국내 사본 표의 같은 행 첫 당해 분기 값과 숫자 일치 비교(괄호 음수 및 쉼표 제거, SEC wrap된 Specified / Quarter 처리). 비교에는 직접 다시 본 원문 12건 + 사본 12건 사용. 수치 전체를 공개 저장하지 않는다.

| 분기 | 국내 공시 접수번호/사본 | 회사 제출 SEC 원문 | 비교 |
|---|---|---|---|
| 2023Q1 | [20230427800427](https://samara.kr/disclosure/20230427800427) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312523119832/d440999d6k.htm) | 5/5 |
| 2023Q2 | [20230725800233](https://samara.kr/disclosure/20230725800233) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312523192699/d444256d6k.htm) | 5/5 |
| 2023Q3 | [20231024800240](https://samara.kr/disclosure/20231024800240) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312523261147/d497874d6k.htm) | 5/5 |
| 2023Q4 | [20240207800510](https://samara.kr/disclosure/20240207800510) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312524025897/d756766d6k.htm) | 5/5 |
| 2024Q1 | [20240425800392](https://samara.kr/disclosure/20240425800392) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312524111389/d823501d6k.htm) | 5/5 |
| 2024Q2 | [20240723800279](https://samara.kr/disclosure/20240723800279) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312524182597/d874599d6k.htm) | 5/5 |
| 2024Q3 | [20241024800264](https://samara.kr/disclosure/20241024800264) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312524242221/d887512d6k.htm) | 5/5 |
| 2024Q4 | [20250205800475](https://samara.kr/disclosure/20250205800475) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312525020376/d908000d6k.htm) | 5/5 |
| 2025Q1 | [20250424800422](https://samara.kr/disclosure/20250424800422) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312525092121/d911203d6k.htm) | 5/5 |
| 2025Q2 | [20250724800303](https://samara.kr/disclosure/20250724800303) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312525163757/d145023d6k.htm) | 5/5 |
| 2025Q3 | [20251030800460](https://samara.kr/disclosure/20251030800460) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312525257305/d69715d6k.htm) | 5/5 |
| 2025Q4 | [20260205800646](https://samara.kr/disclosure/20260205800646) | [6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312526038410/d68254d6k.htm) | 5/5 |

- 2023Q1 SEC 원문에는 2023-01-01 K-IFRS 1117 적용에 따른 2022 비교수치 소급 재작성 명시. 2022 원래 시점의 과거 발표를 2023Q1 비교값으로 덮으면 안 됨. 2023년 이후에도 재작성/수정 수치 발생.
- 동일한 정의·빈티지의 연간 누계와 4개 분기값 합은 원칙적으로 같아야 한다(반올림 허용). 아래는 **분기 발표 합 − 4Q 당시 누계**, 백만원, 3년 × 5 항목(계산된 차이만 공개):

| 연도 | 영업수익 | 영업익 | 세전익 | 전체 순익 | 지배 귀속 순익 |
|---|---:|---:|---:|---:|---:|
| 2023 | -167289 | -195 | -195 | +17 | +18 |
| 2024 | -51 | +19 | +20 | +15 | +15 |
| 2025 | -5 | -5 | -5 | -4 | -4 |

모두 불일치(15/15). 숫자 차이만으로 정정공시/회계 오류 단정 금지. 같은 해 원천의 잠정·재작성·반올림·확정 시간 순서의 차이. TTM은 시점별 당시의 소스 snapshot·동일 accounting definition으로 계산하고 as-released 합계와 이후 누계를 별도 필드로 두어야 함.

- SEC index attempts 12, 실제 접근 2/12, 나머지 10 접근 실패. [2025Q3 index](https://www.sec.gov/Archives/edgar/data/1445930/000119312525257305/0001193125-25-257305-index.htm) accepted 2025-10-30 06:07:11 ET(19:07:11 KST); [2025Q4 index](https://www.sec.gov/Archives/edgar/data/1445930/000119312526038410/0001193125-26-038410-index.htm) 2026-02-05 06:17:37 ET(20:17:37 KST). C2 AWAKEPLUS 표시시각 15:22:28 / 15:50:49보다 각각 3:44:43 / 4:26:48 늦다. SEC 접수는 국내 최초 공개시각의 대체가 아니라 별도 US receipt. 또한 민간 표시값도 최초시각으로 확정 금지. KRX 당일 신호에 SEC 시각을 이용하지 않으며, 해외 세션 분석에서도 실제 정보 수신 path에 따라서 구분.
- SK/DHI/NVDA/JPM 48 및 KB 12 당시 공식 발표/제출 원천 **날짜 및 문서 후보 60/72**; 그 중 본 회 참고는 KB 5 필드 전수 대조. 현대건설 12분기 DART 공시 사본·일부 공식 IR/헤더 확보는 유지하되 이번 공식 본문 신규 전량 확보 실패(공식 회사 IR 검색 추가 경로도 목표 원문 미확보). 미국 48 수치·정정·시각 각각의 검증 수준을 상위 회차와 구분. 72분기의 동종 KPI/단위/시각/전체 revision chain 완성 아님.

## 3. 최신성을 실제 데이터로 반증: 날짜를 충족해도 가격이 틀릴 수 있음

StockAnalysis 원문(직접 find 6/6): [SK](https://stockanalysis.com/quote/krx/000660/history/), [KB](https://stockanalysis.com/quote/krx/105560/history/), [현대건설](https://stockanalysis.com/quote/krx/000720/history/), [NVDA](https://stockanalysis.com/stocks/nvda/history/), [JPM](https://stockanalysis.com/stocks/jpm/history/), [DHI](https://stockanalysis.com/stocks/dhi/history/). 6개 모두 날짜 12/24, open/high/low/close/adj close/volume 표시. 데이터 제공처 S&P Global Market Intelligence, 일일 업데이트·분할 조정 과거 가격, 12/24 last updated/12/26 last checked. 현 조회 12/27(정확한 최초 게시·수신 시각 미측정). 국내 15:30 KST 표시, 미국 13:00 EST(12/25 03:00 KST) 마감 표시; 정규장과 장후 시세 구분. [NYSE/ICE 공식 조기마감 달력](https://ir.theice.com/press/news-details/2025/NYSE-Group-Announces-2026-2027-and-2028-Holiday-and-Early-Closings-Calendar/) 12/24 ET 13시, 성탄절 12/25 휴장. 이 웹 표시로 현재 실시간 tick/정규장 전체-volume 권한/실제 반영 속도를 확정할 수 없음.

기존 stock_db 원본 blob을 직접 고정 조회: SK 7fe242872fb7eac078ebb3d91becc2b5b9de32da, KB 44e5c347fbfc23b47e93cac044c49af90cf01916, 현대건설 a09330dd51b6be4fc7cdb22d548bf1fba302f948. 12/22,23,24 각 3종목 9행을 같은 일자에 맞춰 5항목 비교. 현 공개 자료 재배포권을 확인하지 못했으므로 전체 수치는 공개본에 기록하지 않고 차이/판정만 남김.

| 필드 | stock_db vs StockAnalysis 일치/대조 |
|---|---:|
| Open | 9/9 |
| High | 9/9 |
| Low | 9/9 |
| Close | **0/9** |
| Volume | 6/9 |

12/24 종가 차이(stock_db − StockAnalysis, KRW): SK -3,000, KB +200, 현대 +300. 종가수익률 계산 100×(C24/C23−1): SK -1.01095% vs +0.08496%, KB +0.55983% vs +0.56062%, 현대 -1.30435% vs -0.98468%. 실제 신호 방향 반전 1/3. StockAnalysis와 [한국경제 SK](https://markets.hankyung.com/stock/000660/chart), [KB](https://markets.hankyung.com/stock/105560/chart), [현대건설](https://markets.hankyung.com/stock/000720/chart) 별도 12/24 직접 표시 종가 **3/3 일치**, 한국경제 검색 표시 거래량은 StockAnalysis 및 stock_db와 3/3 불일치. 페이지 원문에 무단배포 금지 명시. 공통 상류 공급원 가능성 및 시장·세션 정의 차이가 있으므로 이를 정규장 원천 진실로 단정하지 않는다.
미국 NVDA [StatMuse](https://www.statmuse.com/money/ask/nvidia-stock-price-historical-dec-2026) 직접 표 12/24 OHLC 4/4 일치, 거래량 불일치. 12/23 종가는 같으나 고가·거래량은 다름. Yahoo NVDA 검색 표·DHI 검색 헤더 종가 일치 후보, Yahoo 3개 history 직접 접근 실패 3/3; JPM 독립 재검증 미완료. 이미 C2에서 무인증 한국주식데이터 12/23까지라는 stale 결과와 별개로, StockAnalysis는 latest-date를 만족했으나 조회 SLA/원시값/권리까지 충족한 것이 아니다.

**바뀐 판정:** KR-05를 조정가격 연구 후보에서 '격리; 종가 원천/거래소와 세션 대조 전 유효성 분석 입력 금지'로 격상 차단. 단지 NXT, 복합 세션 차이라는 설명은 아직 가설이다. 시가/고저가가 일치한다고 종가를 추정 보정하거나 타 출처 종가와 거래량을 혼합 저장하지 않는다. 원시 가격을 확보하고 과거 2023~25 사건창 및 2022/2026 warm-up/관찰도 다시 비교한다. 2026 최근 샘플은 기존 2023~25 수치가 모두 틀렸다는 증거가 아니며, 그 패널의 승격을 막는 반례다.

## 4. 공식 API 및 기존 투자 AI 프로젝트: 구현 재사용 감사

### 4.1 한국투자증권 KIS

[공식 사이트](https://apiportal.koreainvestment.com/apiservice), [공식 저장소 고정 HEAD](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0), commit 2026-11-30. examples_llm의 함수 11개 원문 실제 조회 D2 (요청/페이지네이션/결과 DataFrame). 문서는 API 계약이 아니며 실제 키/권한·서비스 지연·호출량·과거 범위·보관/재배포권 미확인. README 앱키+secret 인증, 토큰 발급/한도 초과 처리 안내. 루트에는 LICENSE 미발견, 저장소 메타데이터 license null. 아래 MCP 하위는 별도 MIT 라이선스.

| 함수 경로(examples_llm 하위) | 검증된 구현/계약 후보 |
|---|---|
| domestic_stock/inquire_daily_itemchartprice | FHKST03010100, /uapi/domestic-stock/v1/quotations/inquire-daily-itemchartprice, 100개/호출, 날짜 범위, J=KRX/NX=NXT/UN=통합, FID_ORG_ADJ_PRC 1 원주가/0 수정 |
| domestic_stock/inquire_price | FHKST01010100, 현재가, 동일 시장 selector |
| domestic_stock/ccnl_krx, ccnl_nxt, ccnl_total | H0STCNT0 / H0NXCNT0 / H0UNCNT0 WebSocket 구독별 분리 |
| domestic_stock/news_title | FHKST01011800, news-title, 제공업체 및 페이지네이션; 기사 내용·공시 최초 공개 보증 아님 |
| domestic_stock/ksdinfo_dividend | HHKDB669102C0, /uapi/domestic-stock/v1/ksdinfo/dividend, KSD 배당 및 조회기간, 연속조회 |
| overseas_stock/dailyprice | HHDFS76240000, /uapi/overseas-price/v1/quotations/dailyprice, EXCD/SYMB/BYMD/GUBN/MODP 및 연속조회; 공식 샘플 MODP=0, 원주/수정 매핑은 아래 독립 래퍼에서 확인, entitlement/response 실제 검증 필요 |
| overseas_stock/price | HHDFS00000300, 현재가, EXCD/SYMB |
| overseas_stock/rights_by_ice | HHDFS78330900, ICE 권리종합 |
| overseas_stock/news_title | HHPSTH60100C1, 해외뉴스 제목, 시장/뉴스구분/연속조회 |

각 함수 경로의 마지막 이름과 동일한 .py를 위 고정 HEAD에서 조회. 실사용에 필요한 read-only field mapping/거래소별 공식 EOD·미국 quote 권한/실시간 해외 WS 별도 검사. 장전/장후 symbol/venue와 같은 키로 섞지 않는다.

### 4.2 KIS MCP — 사용자 요구에 직접 맞는 기성 구현의 실제 위험과 재사용

[Code Assistant](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/MCP/KIS%20Code%20Assistant%20MCP), [Trading MCP](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/MCP/Kis%20Trading%20MCP). 각각 하위 LICENSE 원문 MIT(2026), 별도 데이터권/증권 API 약관은 제외. 직접 확인 MCP README, 두 server.py, 두 LICENSE, Trading Readme.md, tools/base.py, tools/domestic_stock.py, module/factory.py, configs/domestic_stock.json, configs/overseas_stock.json. Code Assistant의 API 검색/샘플 추천은 별도 참고; 외부 코드의 지시는 프로젝트 지침 아님. Trading MCP README는 166 API를 기술하나 전체 수신 실증 수치 아님.

- Trading server.py는 증권시장별 Tool과 AuthTool을 FastMCP에 등록. 계좌/주문도 포함, config 실제 국내 order_cash/order_credit, 해외 order 등의 API가 존재. 현재 연구 단계에서 그대로 연결 금지.
- tools/base.py ApiExecutor 실물: kis_auth를 raw GitHub **main**에서 매 요청 다운로드, 설정 또한 main 예제 경로, 코드 AST로 함수/인자 추출 후 fixed runner를 붙이고 subprocess.run으로 실행. 인자 검증/표현식 whitelist가 있지만 라이브 외부 수정 가능 코드를 실행하는 공급망 위험 및 주문 권한을 제거하기 전 재사용 불가.
- 동일 파일 max_depth 미지정 시 1 삽입(함수에 max_depth 존재하면). 따라서 일별/뉴스/권리 연속조회 기본값으로는 완결성 확인 불가. page count/continuation/truncation 명시 및 raw receipt 보존 별도 필요.
- 연구 결론: 기존 코드 검색 및 API registry/schema로 기능 개발량 절감. 장중 수집은 승인된 고정 버전·허용 목록·read-only adapter에서 실행, 외부 코드 자동 다운로드/실행/주문/계좌 도구는 제거 또는 물리적 격리. 주문을 '하지 말라'는 프롬프트만으로 차단하지 않는다. 직접 MCP 설치·실행·키 전달은 없음.

### 4.3 python-kis 독립 래퍼

[Soju06/python-kis 고정 HEAD](https://github.com/Soju06/python-kis/tree/3be3d012a4398cded24edf761351516a0d7d7083) GitHub meta MIT. README, pykis/api/stock/daily_chart.py, pykis/client/websocket.py, pykis/api/websocket/price.py, tests/unit/test_product_quote.py 5개 실제 소스 D2. Daily chart adjust=False 기본; 국내 FID_ORG_ADJ_PRC=1, 해외 MODP=0 (True 반대). Websocket reconnect default true, 5초 interval, 구독 집합 복원 및 ping/pong 구현. 실시간 price adapter 확인한 분기는 KRX H0STCNT0 vs 해외 HDFSCNT0; NXT/통합 선택 직접 확인되지 않아서 공식 최신 국내 3개 feed를 그대로 대신할 수 없음. 테스트는 객체 유형/일봉 기간 등 구조적 검증을 포함하나 이번 실행 0, 데이터 원천 정합성 검증 아님. 재연결/타입/페이지 처리 부분 재사용 후보; 구독 공백 복구와 현재 시장 명세 별도 실증.

### 4.4 Kiwoom/Alpaca — 독립 대체 후보

- [Kiwoom ka10081](https://openapi.kiwoom.com/m/guide/apiguide/07/ka10081) POST /api/dostk/chart, API ID, bearer, TR 3/sec, cont-yn / next-key, base_dt, stk_cd (KRX 기본/NXT _NX/SOR _AL), upd_stkpc_tp=0 원주가, 1 수정. **KIS와 flag 반대**. 분할 권리일 전후 base_dt에 따라 과거 수정주가 바뀐다는 공식 사례; 조정 vintage 고정 필수. [0B WS](https://openapi.kiwoom.com/guide/apiGuideContents/14/0B) venue suffix·REG/REMOVE, 가격/체결 목적; [이용안내](https://openapi.kiwoom.com/intro) 국내·미국 주식, 계좌+HTS ID 필요, 실서버 미접속 3개월 단위 자동해지 가능, 서비스 총 WS 시세 200종목 국내·미국 합산(공식 문서 안내). 6개종목 실험 후보; 단일 TR 한도와 전체 한도 구분. 인증·요금 및 권리 실측 없음.
- [Alpaca FAQ](https://docs.alpaca.markets/us/docs/market-data-faq): free live IEX 한 거래소 대 SIP 전시장; latest SIP(snapshot 포함)은 구독, historical SIP는 end가 15분 이상 과거일 때 무구독 가능(인증 필요). [bars](https://docs.alpaca.markets/us/reference/stockbars) GET /v2/stocks/bars, symbols/timeframe/start/end/feed/adjustment, next_page_token(전체 심볼 합산 limit 최대 10,000; 실제 더 적을 수 있음), raw/split/dividend/spin-off/all 구별. asof는 symbol identity lookup 날짜이지 역사적 가격의 수정 빈티지 보증이 아니다. 따라서 전일 정규장 원시 3종목을 feed=sip/adjustment=raw로 조회하는 경로 우선 후보, 공식 종가인지 independent check. 목요일 조기마감 사례도 누락되지 않게 local ET calendar. [corporate actions](https://docs.alpaca.markets/us/reference/corporateactions-1) /v1/corporate-actions, data_quality=complete vs all, 필드 미완성 이벤트 조기 조회 가능하지만 creation/processing latency 무보증, 최초 발표 source SEC/IR 대조 필요. API 호출 인증/유료 구독 미실시.
- 공급원별 권리·비용/호출한도·장중 지연·전체 거래소 여부·정규장 거래량·정정 처리 실제 측정 전 공급원 확정 금지. KIS/Kiwoom 인증 계좌의 거래 권한과 읽기 전용 별도 여부는 미확증; 권리 확인 이후 최소 read scope/명시 허용만 시험.

## 5. 다음 검증 규칙 및 연구 발전

1. **서로 다른 가격 정의를 실패 게이트로 명시:** 고정 instrument_id, market MIC/venue(feed), session_type, exchange trade_date/timezone, timestamp, received_at, source/version, raw/adjust flags, finalized/partial, revision, entitlement, exact currency. raw open/high/low/close/volume는 단일 동일 범위 원천의 묶음; 여러 공급원은 별도 행. 날짜·OHLC 범위·volume 검사와 source equality 모두 필요. 신규 discrepancy 시 해당 필드·원천별 quarantine. 장중 신호는 확인 불가 시 보류.
2. 읽기 전용 API 승인 시 고정된 6종목 날짜 12/22~24로 **KRX/NXT/통합 분리, 미국 SIP/IEX 분리** 각각 실제 조회. 그 후 날짜/시각/가격/거래량 및 기업행위 raw·adj cross-check. 공식 KRX/KIS/키움 수치 원인 확인; NYSE 조기마감, 시간외, 휴장일, 재연결/누락을 독립 회귀 사례로 포함. 실시간 실측은 열린 장에 별도 수행(12/27은 Sunday; 현재 세션 없다).
3. KB 최초 시각·국내 원천 정정 chain 및 현대건설 12 공식 원문 표, SK/DHI/NVDA/JPM 48 KPI/원천 전체·기업행위·2022 재무 warm-up, 2026 관찰 구간과 가격 권리 게이트. 승인 전에는 공개 원천/회사 IR/공시·공식 추출/기존 공개 구현을 계속 조사. 당일 뉴스는 KIS title API 후보 외 기사 원천·실제 첫 timestamp 및 뉴스 수신 latency 별도.
4. 당초 부문·시장·거시 외부 패널 연구 지속. R3-D3B2B3 증분 실증은 사전 정한 타깃/검증 기간대로 데이터 검증 통과 범위에서만 실시; 날짜 후보 숫자로 데이터 충분하다고 간주하지 않음.
5. 방법론 개선 후보: 원천 접수 접근 실패 시 동일 발행사 타국 규제 공시로 확인(원천 시각은 별개), 패널 최신 날짜 표본을 추가해 수치/수익률 방향/venue 정의까지 교차 비교, 기존 MCP는 실행 방식·기본 페이지네이션·실거래 권한까지 코드로 점검. 다음 독립 종목·기간에서 반복 검증 후 운영 표준 변경 검토(UDRP 변경 아님).

## 6. 실행 로그 및 한계

- 검색 경로/질의: KB 연도/분기/SEC 6-K/preliminary operating results 검색 10개; KIS API/공식 시세 코드/키움 원주가·실시간·Alpaca SIP/권한; 6종목 StockAnalysis 최신 일별 자료 날짜 별 검색, 한국 3종목별 종가, 미국 Yahoo/StatMuse 최신값, 공식 NYSE 2026 12월 조기마감, 현대건설 2024~25 IR, 키움 이용안내. 가격 확인의 3묶음은 5+5+4개 개별 웹 검색, 추가 키움 1개. 실제 KB 12건의 SEC 원문 find/사본 12건, index 12 attempts (2 성공); 6종목 직접 price find 6/6, 한국경제 3/3 표시, Yahoo history 0/3 직접(검색 일부 성공). GitHub 외부 repo/branch/dir 및 고정 원문: KIS 공식 11 함수+README+MCP 주요 11 자료, 독립 python-kis 5 파일, 기존 stock_db 3 blobs 실제 조회. 검색/접근 실패는 위 판단에 반영.
- JS로 숫자 추출·일치·분기 합·OHLCV 필드 equality·종가변화 계산. 외부 프로젝트 설치·실행 0, 실제 인증 API/stream 0, 실제 거래 0. 공식 코드 D2, 공개 자료 관측·비교 D3(일부), 제품 실제 운용/수익성 D4 아님. 공개 저장 범위는 링크·식별자·검증 집계·파생 차이/실패 기록. 원자료 재배포·개인정보·계좌·인증 정보 없음.
- 근거에 따른 좁은 우선순위 추가 연구이며 가격 정합성 및 승인 게이트 미완료. 72/72 발표일 후보와 4,449/4,449 날짜 후보는 변경 없이 보존. 파일럿 외 전체 모델/백테스트 성과 미검증.
