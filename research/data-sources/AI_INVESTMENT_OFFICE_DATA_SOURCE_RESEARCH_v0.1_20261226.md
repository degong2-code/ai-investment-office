# AI Investment Office — R2 금융 데이터 공급 및 품질 설계 v0.1

기준일: 2026-12-26 (Asia/Seoul)
상위 정본: AI_INVESTMENT_OFFICE_PRODUCT_CANON_v0.2_20261226.md
상태: 공식 자료 및 공개 구현 조사 완료, 조건부 추천. 실제 인증 API 호출·데이터 품질·약관 적용 검증 미완료. 설치, 계좌 연결, 결제, 주문 없음.

## 1. 핵심 결론

하나의 AI가 실시간 금융정보를 인터넷에서 알아서 검색하는 방식은 제품의 핵심 데이터 공급 체계로 적절하지 않다. 시장 데이터의 수집, 정규화, 계산, 저장, 시각화는 모델과 독립된 로컬 엔진이 수행한다. AI는 허용된 자료에 한해 분석·반론·설명을 수행한다. 원본 데이터나 파생 데이터를 클라우드에 보낼 수 있는지는 공급원별 약관과 권한을 먼저 검증하며 기본값은 보내지 않음이다.

공급 구성 잠정 추천: KIS Developers -> 한국·미국 시세/장중 후보, KRX OPEN API -> 한국 일별 전시장 후보, OpenDART + SEC EDGAR -> 기업 공시/재무, ECOS + FRED/ALFRED -> 거시 및 환율 통계, Alpaca Basic -> 미국 과거 시세 대안, Massive Basic -> 미국 종목/일말/기업행위 교차검증 대안. Kiwoom REST API -> 한국 시세 대체 후보. KIS의 실제 무료 범위·해외시장 피드·호출량·계좌별 권한·약관은 재확인 필수. 유료 제공처를 필수화하지 않는다. 모든 무료 공급원을 사용한다는 의미가 아니라 기능을 기준으로 가장 작은 적합 공급원 집합을 선정한다.

## 2. 서로 다른 데이터 요구

| 기능 | 필요한 정보 | 허용 가능한 신선도/해상도(설계 후보) | 우선순위 |
|---|---|---|---|
| 장기 가치/재무 분석 | 재무제표·공시 원문·기업행위·주가·환율 | 일봉, 공시 공개시점, 분기/연도, 수정 이력 | 핵심 |
| 신규 투자 후보 탐색 | 거래대금·시가총액·재무·수익률·유동성 | 전시장 일말, 시점 일치 | 핵심 |
| 스윙 | 가격·거래량·변동성·이벤트 | 일봉, 필요할 때 분봉/최근 시세 | 핵심 |
| 장중 감시 | 관심 종목·보유 종목·체결/호가·이벤트 | 검증된 실시간 또는 명시적 지연, 1/5분 봉 및 시각 | 조건부 핵심 |
| 과거 전략 평가 | 당시 이용 가능 데이터, 거래 가능 종목, 분봉/일봉 | PIT, 정확한 세션·기업행위·중단·거래비용 | 핵심 |
| 장중 전시장 스캐너/HFT | 전시장 실시간 통합 피드, 체결·호가 | 피드 지연/처리량 별도 요구 | 확장 후보; 완료 기준으로 미확정 |

시장 가격과 기업 공시, 뉴스, 경제통계는 각각 시점의 의미가 다르다. 무료 실시간이라는 표시만으로 최신 종가/전체 시장 체결/호가라고 간주하지 않는다. 결측/거래정지/거래 없는 봉/조회 오류를 구분한다.

## 3. 직접 확인한 공급원과 제약

### KIS (한국투자증권)
- 공식 GitHub와 개발자 센터에 국내·해외 주식 기간별 시세, 국내 당일·과거 분봉 및 해외 분봉 등 구현 예제가 있다. 국내 주식 일별 분봉 샘플은 실계좌 한 호출 최대 120개, 서버 보관 최대 1년, 날짜 및 조회시간 지정, KRX/NXT/통합 시장 선택을 명시한다. 국내 API 함수 이름은 inquire_time_dailychartprice, endpoint /uapi/domestic-stock/v1/quotations/inquire-time-dailychartprice.
- 해외 dailyprice는 거래소/종목/일주월/기준일 등의 입력을 포함하고, 해외 inquire_time_itemchartprice는 분 간격·전일 포함·요청량·연속조회 등을 정의한다. 주간거래 분봉의 최대 1일 제한도 예제에 명시된다.
- 공식 포털에 웹소켓 연결과 시세 및 주문/계좌 기능이 함께 존재한다. 그러나 샘플 구현 확인이 공급 약속/권한/정확성/속도 검증은 아니다. 특히 해외 실시간이 전체 거래소 통합 피드인지, 정규장 외 세션, 가격/거래대금 정의, 실제 실계좌·모의계좌별 entitlement 및 호출·연결 제한은 보류한다. 인증키 발급/고객 계좌가 필요할 수 있다.
- 공개 코드는 API 호출 방법을 참고할 대상이며, 주문 기능·자격 증명 도구를 분석 AI에 통째로 노출하지 않음. 코드 라이선스·데이터 라이선스는 다른 문제다.
- KIS 개인 고객 약관 페이지는 찾았으나 본문 상세 조항 조회가 실패했으므로 클라우드 AI 사용 권한 및 보관 규칙은 미확인.

### KRX OPEN API
- 거래소의 API 목록은 한국 주식 유가증권/코스닥 일별 매매정보 등에 2010-01-04 이후 자료를 명시한다. 기준일 매매정보 endpoint는 날짜별 요청에 적합하므로 한국 시장 일말 스크리닝 초기 후보이다.
- 공식 약관: 인증키 신청 및 기본 1년 이용기간, 연장 신청; 하루 키당 10,000회 요청 제한; 화면에 거래소 통계정보 출처 표시; 제3자 정보 제공 금지 및 계약 종료 이후 사용 제한. 따라서 외부 모델에 원본(또는 허용 여부 미확인 파생자료) 송신, 외부 공개, 만료 뒤 계속 사용하는 설계는 승인 전 금지. 데이터 무료 여부 및 보관/파생 데이터 허용 범위는 별도 확인 필요.
- 원본·정규화·파생물 구분, 정책 증빙 및 만료/삭제/접근 차단 정책을 설계한다. 오늘 상장 종목 목록을 과거 전체 유니버스로 사용하지 않는다. 날짜별 실제 상장/상장폐지 및 기업행위 복원이 검증될 때만 전시장 과거 실험 신뢰성을 주장한다.

### OpenDART, SEC EDGAR
- OpenDART 공시 목록, 원문, 기업 고유번호 및 재무제표 API. 단일회사 전체 재무제표 명세상 2015년 이후, 연결/별도 식별, 보고서 종류, XBRL 계정 ID, 통화 및 금액. 제한 초과 오류의 일반적 기준은 20,000건이나 개별 설정이 다를 수 있다. 최초/정정 공시를 버전 관리하고 당시 공개 시점의 자료만 재현에 사용한다.
- SEC EDGAR Submissions / Company Facts XBRL API와 야간 재생성 bulk ZIP이 공식 제공된다. 공시 배포 시 API 갱신, 시차 발생 가능. 재무 API의 추출 범위와 누락/단위/기간/중복/맞춤 태그는 검증해야 한다. 파일링의 접수/공개 시각과 accession ID 및 원문에 연결한다.
- 분석용 표에 최신 정정재무 값을 과거 시점에 소급 삽입하지 않는다. 분기 누계와 개별 분기, 연결과 별도, 회계기간 및 통화 혼동 방지. 표준 태그 외의 의미 해석은 검증된 mapping과 원문 리뷰로 보완한다.

### Alpaca
- Basic 무료: 미국 주식/ETF, 실시간 IEX(단일 거래소), 웹소켓 30종목, 과거 2016년 이후, 200 요청/분. 공식 FAQ에서 무료 역사 SIP는 종료시점이 최소 15분 전이어야 가능함을 구체적으로 명시하며, 최신 SIP endpoints는 구독이 필요하다. 문서 간 표현 불일치가 있어 실제 테스트를 별도 수행한다. 명시적 feed 지정 없이는 원치 않는 IEX로 기본 설정되기 쉽다.
- 정규시장 통합 SIP 실시간 유료 플랜 문서상 $99/월. 이는 검토할 비용 기준이지 구매 추천/확정이 아니다. 한국 거주자 계정 개설·사용 자격과 데이터 약관·저장 범위는 미확인.
- Historical bars 명세의 adjustment, asof(티커 변경과 관련된 entity mapping)를 명시적으로 처리한다. API asof 파라미터만으로 재무 PIT/survivorship-free 전체 유니버스가 자동 보증되는 것은 아니다.

### Massive (별도 미국 데이터 후보)
- 공식 요금표 Basic $0/월, 5회/분, 2년 과거 기록, 일말, 전체 미국 시장 범위 표기, reference/corporate actions/minute aggregates 표기. 장중 최신 피드가 아니라 반복 검증·기업행위 대안 후보.
- Starter $29/월(5년, 15분 지연 표기), Developer $79/월(10년, 15분 지연), Advanced $199/월(20년 이상 표기, 실시간). 개인 대상 조건과 실제 사용권은 확인 필요. 무료 일말/분봉 기능의 데이터 제공 시점과 한도는 계정 테스트 전 확정하지 않는다.

### ECOS / FRED·ALFRED / Kiwoom
- ECOS API는 통계 및 인증키 제공. 한국은행 작성 통계와 다른 기관 작성 통계에 이용정책 차이가 있고 출처 표시 필요. 각 통계별 정책 확인. 원/달러 등 통계 기준 환율은 실시간 체결/환전 가격이 아니다.
- FRED/ALFRED real_time 기간 및 vintage date를 통해 경제통계가 원래 알려졌던 당시 수치를 요청할 수 있다. 시리즈별 자료 제공·정정 이력 차이와 권리 확인.
- Kiwoom REST API 공식 국내 일봉·분봉 endpoint 및 연속조회, KRX/NXT/SOR 표기를 확인했다. 범위와 한도, 수정주가 방식, 실시간 데이터 권한은 별도 테스트한다.

## 4. 설계: 데이터 엔진

Broker/Exchange/public filings/public statistics -> provider adapter -> raw/event store (권한·보관 만료) -> normalized feature store -> validation + policy gate -> local analytics/risk/screening/PIT backtest -> approved evidence packet -> Claude/GPT adapter -> human-review advice.

- AI에게 종목 전시장의 원본 가격 CSV를 입력하는 방식을 기본으로 하지 않는다. 로컬에서 계산해 후보를 좁히고, 모델에는 공급원이 외부 전송을 허용하는 정보만 전달한다. 이용 제한이 불명확한 데이터의 통계/파생값도 자동 송신 금지. 공개 원문 링크, 사용자가 제공한 합법 자료, 검증된 허용 결과에 한해서만 AI 증거 묶음 생성.
- 주식/ETF를 공통 instrument_id로 식별하되 거래소/MIC, ticker history, provider symbol, 거래통화, 상장/폐지일을 분리. ETF 보유종목은 가격/지표와 별개 데이터로, 발행사 공식 보유내역 및 공시 기준일/공개시점 확인. 다른 자산은 자산별 의미와 데이터를 추가 조사한 뒤 지원.
- 가격 원본/raw OHLCV와 수정주가/총수익률을 분리. 배당·분할·병합·권리 등 기업행위를 유효일/알려진 시점/취소·정정과 함께 기록. backtest 주문 가격은 당시 거래 가능 가격을 사용한다.
- 시장 구분(SIP/IEX/KRX/NXT/통합 등 실제 정의 확인; 표준 코드 강제 추정 금지), 거래 세션, 타임존, UTC와 현지 거래일, 공급원 시간/수신시간/공개시점/유효시점을 분리. 서로 다른 소스의 거래량·OHLC, 세션, 수정 정의를 동일한 값처럼 합치지 않는다.
- 필수 provenance: instrument_id, provider, endpoint, feed, currency, interval, session, event_time, available_at, retrieved_at, raw_id, adjustment_basis, data_version, rights_policy_id, quality_state.
- 공급원 capability registry: 대상 시장/자산, 데이터 종류, 해상도, live/delayed/EOD, 보관 범위, 권한/비용, 허용 사용, 클라우드 전달, 보관 만료, 호출 제한, 연결 상태. 제한 정책은 verified/unknown/denied로 나눈다. 미확인 권한은 차단한다.
- 결측/지연/오류/데이터 불일치 시 대체 데이터는 명시적으로 정합 등급을 판정한다. 통합 SIP가 끊기면 IEX를 이름만 그대로 사용하지 않는다. 장중 신호는 실제 운영 시점의 품질 조건이 충족되지 않으면 보류하고 사용자에게 이유 표시.
- 공시/뉴스 이벤트를 수신하는 일과 AI가 분석하는 일은 분리한다. 원문 또는 공식 링크, 최초 공개 시점, 수정 이력, 관련 종목 및 중복 ID를 보존. 광범위 뉴스와 애널리스트 컨센서스는 범위·가격·권한 미확인. 일단 공식 공시/발행사 IR 및 허용된 데이터 기반으로 설계.
- 개발 구현 후보: 각 공식 REST/WebSocket adapter + 로컬 SQLite ledger와 원본 파일/컬럼형 저장소(필요하면 DuckDB/Parquet). 규정에 맞게 저장된 스냅샷과 raw provenance/재현 가능한 변환을 유지. OpenBB는 공급원 연결 편의 계층이 될 수 있지만 그 자체가 데이터 권한 또는 품질을 보증하지 않는다.
- 로컬 개발 환경 및 환경 파일에 비밀을 분리하고 GitHub에는 코드/문서/가상 테스트 자료만 넣는다. 인증키, API 응답 원문, 실제 거래·보유내역, 이용 제한 자료는 제외한다.

## 5. 실측 검증 계획 (아직 미실시)

| 게이트 | 검증 |
|---|---|
| D01 권한/비용 | 본인 사용/로컬 보관/클라우드 AI 제공/파생물/만료/한국 거주자 자격/요금 및 취소 정책 확인 |
| D02 종목/세션 | 한국·미국 대표 주식/ETF, KRX/NXT, 정규/시간외 세션, 거래일/휴장/DST, 통화, 종목명 변경 |
| D03 일봉 | 동일한 세션·기준·조정 조건으로 2개 출처 대조; 불일치 원인 분류, 누락/중복 감지 |
| D04 분봉 | 1/5분, 과거 가장 이른 확인일, 연속조회, 실거래 없는 봉, 당일 재수신/보정 |
| D05 라이브 | timestamp 기반 실제 지연·손실·재연결·권한·관심 목록 확장, 비용과 호출 한도 내 운용 |
| D06 기업행위 | 현금 배당/분할/병합, adjusted/raw/총수익 설정 및 지급·효력일 검증 |
| D07 PIT | 공시 정정, 시리즈 빈티지, 상장폐지/티커 변경, 당시 공개되지 않은 지표 접근 차단 |
| D08 운영 | 장애·공급원 교체·만료·차단·권한 부족·공급원별 provenance 재현, 스냅샷 고정 |
| D09 재현 | 사용된 데이터 버전·시점·분석 규칙·모델/프롬프트 기록; 동일 조건의 로컬 계산 재현 |
| D10 안전 | 모델에서 증권계좌/주문 키 접근 금지, 권한 미확인 시 외부 송신 차단, restricted data 삭제·접근 차단 테스트 |

표본 및 허용 오차는 데이터 종류와 실제 공급원 정의를 비교한 뒤 정한다. 모든 시장의 모든 정보 동기화가 목표가 아니다. 시세를 그대로 주문 가격으로 간주하지 않으며, 실제 실행은 HTS/MTS 사용자 확인으로 남긴다.

## 6. V1.0 범위에 대한 R2 잠정 제안

1. 한국·미국 주식/ETF 장기 및 스윙 분석: 시장별 일별 시세, 재무·공시·기업행위·거시 데이터의 확인된 범위를 핵심으로.
2. 장중 분석: 우선 개인 보유/관심/선별 목록의 검증 가능한 피드 및 이벤트를 핵심 후보로. 전세계/전시장 초단기 통합 장중 모니터링은 실측·권한·경제성 판단 후 확정.
3. 데이터 검증 실패를 제품 실패로 구분하되 미지원 기능을 임의로 성공 판정하지 않는다. 데이터 미확인 또는 미권한인 경우 명시적 보류 및 사용자가 확인하는 흐름.
4. AI 구독 외 신규 데이터 구독은 위 무료 후보의 실제 결과 확인 후, 중요한 결손을 해결하는 경우에만 비용 대비 효익을 평가. 현재 결제 제안 없음.
5. R2 확인으로 R3 투자 분석 논리 복원 시 공급원/시장/시간/출처/가용권을 전제로 해야 한다. 데이터 미비로 특정 평가 기법이 작동하지 않으면 분석 논리를 변화시키거나 V1 범위를 조정한다. 다음 단계 R3에서는 장기 가치/스윙/단기 분석의 실제 업무 절차, 입력과 결과의 품질 기준, 반론 및 하지 말아야 할 분석을 기존 연구와 공개 구현에 대조한다.

## 7. 근거 원문 (모두 문서 조사; 실제 API 호출 아님)
- KIS API 포털: https://apiportal.koreainvestment.com/apiservice-summary
- KIS 국내 과거 분봉 샘플: https://github.com/koreainvestment/open-trading-api/blob/main/examples_llm/domestic_stock/inquire_time_dailychartprice/inquire_time_dailychartprice.py
- KIS 국내 당일 분봉: https://github.com/koreainvestment/open-trading-api/blob/main/examples_llm/domestic_stock/inquire_time_itemchartprice/inquire_time_itemchartprice.py
- KIS 해외 기간별 시세: https://github.com/koreainvestment/open-trading-api/blob/main/examples_llm/overseas_stock/dailyprice/dailyprice.py
- KIS 해외 함수: https://github.com/koreainvestment/open-trading-api/blob/main/examples_user/overseas_stock/overseas_stock_functions.py
- KIS 개인 고객 약관: https://file.koreainvestment.com/Storage/customer/guide/regards/openAPI_service_customer.html (본문 세부 검색 실패)
- KRX API 목록: https://openapi.krx.co.kr/contents/OPP/INFO/service/OPPINFO004.cmd
- KRX 이용약관: https://openapi.krx.co.kr/contents/OPP/INFO/OPPINFO002.jsp
- OpenDART 공시: https://opendart.fss.or.kr/guide/main.do?apiGrpCd=DS001
- OpenDART 재무: https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS003&apiId=2019020
- SEC APIs: https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- Alpaca 요금/범위: https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api
- Alpaca FAQ: https://docs.alpaca.markets/us/docs/market-data-faq
- Alpaca historical data: https://docs.alpaca.markets/us/docs/historical-stock-data-1
- Alpaca bars: https://docs.alpaca.markets/us/reference/stockbars
- Massive 요금표: https://massive.com/pricing?product=stocks
- ECOS API: https://ecos.bok.or.kr/api/
- ECOS 통계 정보 및 이용 안내: https://ecos.bok.or.kr/
- FRED real-time periods: https://fred.stlouisfed.org/docs/api/fred/realtime_period.html
- ALFRED: https://fred.stlouisfed.org/docs/api/fred/alfred.html
- Kiwoom 차트: https://openapi.kiwoom.com/m/guide/apiguide/07/ka10080

## 8. 미해결 및 변경 통제
- KIS 실제 API rate/entitlement, 계정별 실시간 범위, 자료 보존 및 모델 전달 허용, KRX 데이터 권한과 가격, Alpaca 한국 사용 자격 및 SIP 과거 호출, ETF 보유내역과 종목 변경/폐지 PIT, 수정주가/거래량 일관성에 대한 실측 없음.
- 이번 회차는 후보 공급원의 능력과 계약상 제한을 발견한 설계 결과이며 데이터 검증 게이트 통과가 아니다. 전시장 역사/실시간 지표를 완전 지원한다고 확정하지 않으며, 현 v0.2 canon은 변경하지 않는다. 다음 연구 결과와 함께 잠정 V1 범위를 정본에 반영한다.
