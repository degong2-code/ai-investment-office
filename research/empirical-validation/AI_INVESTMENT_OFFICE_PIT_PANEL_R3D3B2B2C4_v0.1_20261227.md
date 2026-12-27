# AI IV — 국내 일봉 시세 정의 변화·거래대금 감사 R3-D3B2B2C4 v0.1

- 기준일: 2026-12-27 KST. 목적: 등록부 KR-05의 종가 불일치 원인 규명, 실제 수익률/거래대금 영향 검증, 공식 대체 공급원·기성 구현 감사.
- 상위: [C3](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C3_v0.1_20261227.md), [R2-B1](../data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md), [R1-A2](../ai-operation/AI_INVESTMENT_OFFICE_DATA_PIPELINE_REUSE_R1A2_v0.1_20261227.md).
- [UDRP-alpha.4](../methodology/UDRP-alpha.4.md) 전문과 [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md)을 읽고 수행. 제품/Claude Pro 기본 방향 유지. 실제 인증·계정·유료 데이터·설치·주문 없이 공개 원문과 고정 코드/공개 관측값의 계산 비교만 허용. 새 원자료 재배포 권리 미확증; 공개 보고서에는 URL, 식별자, 집계, 비교 차이만 기재.

## 1. 판정 변화

**2026-09-14 KRX 애프터마켓 신설이 국내 종가 불일치의 중요한 분기점이라는 강한 증거를 확보했다.** 단순히 NXT 거래 때문에 생긴 문제로 판단하면 안 된다. KRX 자체도 16~20시에 거래한다. 기존 KR-05 stock_db의 2026-12-11~24 3종목 30행은 AlphaSquare의 오후 20시 직전 표시값이 포함된 일봉 OHLCV와 150/150 필드가 정확히 일치하지만 StockAnalysis의 15:30 표시 계열 종가와는 2/30만 일치한다. KRX 15:30 종가가 아니라 장후 최종가를 종가로 취급했을 가능성이 매우 높다. 그러나 stock_db의 원천 NAVER fchart 자체 실제 응답/정확한 세션/venue/갱신 시각과 공식 KRX 체결 원자료는 미확보이므로 공급원 원인 확정이나 전 종목 일반화는 금지.

**추가 결함: 모든 사용 가능 거래대금이 실제 거래대금이 아니다.** 코드가 거래대금 누락을 종가×거래량으로 채우고, 고정 3종목 blob의 양의 거래량 행 7,792/7,792 및 2023~25 연구기간 2,193/2,193이 그 산식과 정확히 같다. 검증된 실제 notional이 필요한 유동성, 평균 체결단가, VWAP, 거래대금 증분 신호에 해당 값 사용 금지. 가격과 수급 출처도 혼합될 수 있고 미수신 수급을 0으로 치환한다.

기존 날짜 후보 4,449/4,449 및 발표일 후보 72/72 변경 없음. 2025년 기존 사건 전후 공개 정규장 종가를 일부 교차 검증하니 7/7 일치한다. 따라서 2023~25 전체 가격이 틀렸다고 단정하지 않는다. 2026-09-14 이후와 그 이전을 분리하여 재검증하며, 2023~25 raw/권리/기업행위/이벤트 시각은 여전히 미확증. D4 전체 모델/전략 실증 승격 금지.

## 2. 현행 시장 운영: 2026년 바뀐 규칙 직접 확인

| 구분 | 공식/서비스 근거 및 확인 내용 | 적용 |
|---|---|---|
| NXT 출범 | [2025 FSC 본인가/거래 제도](https://fsc.go.kr/no010101/83953?curPage=65&srchBeginDt=&srchEndDt=&srchCtgry=&srchKey=&srchText=), [Npay ATS 설명](https://help.pay.naver.com/faq/content.help?faqId=17103) 직접 조회. 2025-03-04 출범, 종목별 거래 가능 날짜 다름. KRX 시종가 단일가의 대표성 유지, NXT 전·후 시장 분리 | 2025-03-04 전후 및 종목별 대상 변경일 테스트 |
| KRX 2026 신설 | [Npay 현행 안내](https://help.pay.naver.com/faq/content.help?faqId=18245), [카카오페이증권 9/3 공지](https://www.kakaopaysec.com/customer/notice/dynamicBoardPageDetail.do?id=7452), [KRX KIND 12/17 기타시장안내](https://kind.krx.co.kr/external/2026/12/17/000119/20261216003059/99303.htm) 직접 조회. **2026-09-14**, 정규 09:00~15:30 유지; KRX 시간외 종가 15:40~16:00, 시간외 접속매매 16:00~20:00 신설(16~18 기존 단일가 폐지) | 15:30 공식 종가와 최종 체결가를 별도 저장. KRX도 20시 가능; NXT와 혼동 금지 |
| 데이터 정의 | Npay 현행 안내: 정규장 시가, 정규장+애프터 고저가, 15:30 종가, 당일 최종 체결가 각각 구분; 지수는 정규장 기준 | OHLCV라는 표 이름만으로 단일 세션 정합성 판정 불가; 종목 종가와 지수 기준 시각 일치 |
| 달력 | 같은 KRX KIND 공지: 2026-12-30 마지막 거래일, 12-31 휴장, 2027-01-04 개장 10:00, 정규장 15:30 종료. 연말 배당기준일 기업에 12-29 배당락 안내; 모든 종목의 배당일 적용 아님 | 날짜별 규정 버전·예외 달력 사용; 실제 종목의 기준일/권리 별도 |
| NXT 원천 | [거래제도](https://www.nextrade.co.kr/menu/transactionSys.do), [종가매매 종목](https://www.nextrade.co.kr/menu/transactionStatusClosing/menuList.do) 검색 색인에 종가매매의 가격은 KRX 종가라는 설명. 직접 열기 2/2 실패 | D0 보조; NXT 사이트 실제 일별/개별 체결·권리 미확보. 현재 KRX/NXT 거래 가능 종목과 세션 실제 계약 확인 |

출범 당시와 현재 서비스 안내의 NXT 애프터 개시 표기가 다르므로 초기 문서를 현재 전체 운영 시간으로 적용하지 않는다. 현행 Npay 안내 15:40~20:00 NXT 애프터, 15:30~15:40 단일가 구간 표시; NXT 공식 최신 세부 규칙 재확인 필요. 증권사 표시 15:30~16:00은 접수/거래가 구분된다. KRX 규정 페이지 직접 열기 실패; KIND 공지와 증권사·Npay 직접 자료로 확인.

## 3. 실제 관측: 고정 기간과 재현 방법

데이터 소스: [stock_db HEAD](https://github.com/chanrran/stock_db/tree/3de942c0487072f9d876b2baa684bd5f478ca2da) (meta license null). C3 당시 고정 blob SK 7fe242872fb7eac078ebb3d91becc2b5b9de32da, KB 44e5c347fbfc23b47e93cac044c49af90cf01916, 현대건설 a09330dd51b6be4fc7cdb22d548bf1fba302f948. 3개 원문 직접 다시 조회. GitHub blob API는 이 경우 decoded CSV 텍스트 반환. JSON 예상 첫 파싱 오류 수정 후 3/3 성공. 대상 10거래일=12/11,14,15,16,17,18,21,22,23,24 (모두 2026) 및 2023-01-01~2025-12-31 연구기간. 양의 거래량 별도 필터. 당일 마감 보도와 15:30/20:00 표시를 독립 경로로 확인하되 공통 상류 원천 가능성 반영.

### 3.1 동일 일자 30행 다중 공급자 비교 (JS 실제 계산 D3, 사용자 데이터 수집 시스템의 실시간 실행 아님)

- AlphaSquare 종목별 직접 원문 [SK](https://alphasquare.co.kr/home/stock-summary?code=000660), [KB](https://alphasquare.co.kr/home/stock-summary?code=105560), [현대](https://alphasquare.co.kr/home/stock-summary?code=000720), 각 10개 일별 표. 12/24 현재가 및 기준시각은 각각 19:59:59/19:59:49/19:59:57 표시, 현재가와 일별 종가 일치. 서비스 표시 '정규장', KRX·NXT 거래 가능. 그러나 KRX 15:30 정규장과 동일 정의 아님. 정확한 공급 경로/원천별 체결 시각 미확증.
- StockAnalysis 직접 [SK](https://stockanalysis.com/quote/krx/000660/history/), [KB](https://stockanalysis.com/quote/krx/105560/history/), [현대](https://stockanalysis.com/quote/krx/000720/history/) 12/24 15:30 KST, S&P Global MI 표, 일별 갱신/분할 조정. 각 10행 비교, Close와 Adj. Close 구분. 원주가 및 세션 전체 volume 확증 아님.
- 방법: 텍스트에서 날짜·OHLCV·(AlphaSquare 실제표시 거래대금) 숫자 추출, 쉼표 제거, 날짜 key join. 각 필드 exact equality. 날짜 정렬 후 각 종목 연속 9쌍 종가수익률 방향 sign(C_t−C_{t−1}) 대조(0도 별도 분류). 누락 없이 일치 수 집계. 발표 당일 기사와 소스는 가격의 비교 지표이지 계약·정식 raw 환산 자료가 아니다.

| 필드 | stock_db vs AlphaSquare | stock_db vs StockAnalysis |
|---|---:|---:|
| O | 30/30 | 30/30 |
| H | 30/30 | 29/30 |
| L | 30/30 | 29/30 |
| C | **30/30** | **2/30** |
| V | 30/30 | 27/30 |
| 거래대금 | **0/30** | 표 없음 |

SK/KB/현대 각각 10건 중 StockAnalysis 종가 일치 1/1/0건. 전체 27개 연속 수익률 방향 비교 20 일치, **7 불일치(0 포함)**. 종가 차이 최대 절대값 29,000원(SK); KB 2,900원; 현대 1,200원. 시세 방향 오류를 단순 보정치로 해소 불가. 12/24 세 종목 거래량 차이 StockAnalysis−stock_db +118,689/+48,662/+18,296. 종가 차이뿐 아니라 필드별 산출 범위/집계도 달라질 수 있다.

12/24 [연합뉴스 KOSPI200 15:40 시세](https://en.yna.co.kr/view/AEN20261224006300320?section=k-biz%2Fstocks) SK/현대 두 값이 StockAnalysis 15:30과 일치하고 stock_db와 불일치. [12/23 SK](https://en.yna.co.kr/view/AEN20261223006000320?section=k-biz%2Findex), [12/22 SK/현대](https://en.yna.co.kr/view/AEN20261222006700320)도 직접 동일한 대조. 합계 5/5 보도와 StockAnalysis 일치/stock_db 불일치. KB 12/24의 [15:30 1분봉 검색 표시](https://giris.tradingforaliving.co.kr/stocks/KR/105560) 거래량 48,662 차이가 일치하는 흥미로운 D0 가설이나 3종목 직접 find 실패(2건 no matching text, 1건 URL 실패). 종가 동시호가 누락이라고 단정하지 않는다. [6ix 현대 일별표](https://6ix.com/stock/krx-000720/hyundai-engineering-and-construction) 12/22~24 close는 StockAnalysis와 3/3, 거래량은 모두 다른 등의 원천 차이도 존재(12/24만 stock_db와 일치). 원시 거래량의 단일 정답 미확보.

### 3.2 제도 변경 전후의 실제 검산

2026-09-11(신설 직전 거래일), 2026-09-14(신설일) 날짜와 SK/현대 2종목을 제도 변경 경계 사례로 선택. [09-11 15:40 마감 보도](https://en.yna.co.kr/view/AEN20260911007300320)와 [09-14 15:40 마감 보도](https://en.yna.co.kr/view/AEN20260914007400320) 원문 및 동일 고정 CSV 직접 비교.

| 날짜 | 종목군 | stock_db 종가 - 정규장 마감 보도 (원) | 일치 |
|---|---|---|---|
| 2026-09-11 | SK / 현대 | 0 / 0 | 2/2 |
| 2026-09-14 | SK / 현대 | -14,000 / -2,700 | 0/2 |

제도 변경 날짜와 불일치 시작 표본이 맞물린다. B2B2C3의 12/22~24 0/9 불일치와 이번 10일 확대 및 오후 20시 표시 일치까지 함께 보면 세션/최종가 정의 변화가 대표 설명이다. Npay는 공식 정규장 종가와 최종가를 구분한다고 명시했으므로 NAVER fchart의 label/actual payload 변경, 또는 stock_db backfill 시점의 공급 변경 등을 직접 검증해야 한다. 날짜 4개 관측만으로 exact change point 전체 및 인과성 확정 금지; NXT 거래 가능 종목, KRX 자체 애프터, 통합/단일 feed 각 권리·실응답 필요.

### 3.3 2025년 기존 사건창 가격의 독립 검산 (7/7)

C2/C3/파일럿에서 이미 지정한 2025Q1 사건(원천 날짜 4/24 SK/KB, 4/29 현대) 주변 공개 원문:
- [4/23 연합뉴스](https://en.yna.co.kr/view/AEN20250423007300320): SK/현대 2건
- [4/24 연합뉴스](https://en.yna.co.kr/view/AEN20250424009900320): SK/현대 2건
- [4/24 연합뉴스 KB](https://en.yna.co.kr/view/AEN20250424010200320): KB 1건
- [4/29 연합뉴스](https://en.yna.co.kr/view/AEN20250429008000320): SK/현대 2건
- [4/30 미래에셋 현대 보고서](https://securities.miraeasset.com/bbs/download/2135933.pdf?attachmentId=2135933#page=1) 비교 후보 PDF 직접 열림, 검색 표시 4/29 현가가 보도와 동일. 별도 독립 집계에 넣지 않음.

7건 모두 stock_db 종가=당시 15:40/41 마감 보도 (차이 0). SK 사건 첫 수익률의 방향 역시 일치. 이미 사용자 파일럿에서 본 날짜를 이용했으므로 새 무작위 대표 표본 아님. 이전 2023~25 raw 전체/권리/배당·정정·52주 기업행위 미통과, KB 사건 이후·현대 5/9 결측 해결 및 2023/24 이전 사건창 전체는 후속. '2025년에는 정상' 과잉 일반화 금지. 채택이 아니라 검증 우선순위 분리.

## 4. 주가 외 데이터 결함과 실제 산술 확인

- [stock_db utils.py L191~245, L272~310](https://github.com/chanrran/stock_db/blob/3de942c0487072f9d876b2baa684bd5f478ca2da/scripts/utils.py): OHLCV와 수급을 date로 left join, 누락 컬럼/변환 실패 0, 거래대금 전체가 0이면 종가×거래량 대입. API 오류를 0으로 합법화하면 무거래/누락 구분 불가.
- [requirements.txt](https://github.com/chanrran/stock_db/blob/3de942c0487072f9d876b2baa684bd5f478ca2da/requirements.txt) pykrx 1.2.8. 실제 v1.2.8 tag [fb0d9b30332989bd30e3f88b8c3d3cf115217dbc](https://github.com/sharebook-kr/pykrx/tree/fb0d9b30332989bd30e3f88b8c3d3cf115217dbc): `pykrx/stock/stock_api.py L195~245` default adjusted=True, NAVER branch, False KRX branch. `pykrx/website/naver/core.py` URL http://fchart.stock.naver.com/sise.nhn, symbol/timeframe/count/requestType=0, **venue/session selector 없음**. `naver/wrap.py` XML date/OHLCV와 종가끼리 등락률 산출, 거래대금 필드 없음. HTTP(HTTPS 보장 없음), 실제 응답 미호출. [issue #270](https://github.com/sharebook-kr/pykrx/issues/270) (1.2.3, closed) 수정/비수정 과거 가용 범위 차이 사례이며 현재 애프터마켓 원인에 대한 증거는 아님. '애프터마켓', 'NXT' issue search 0, 발견 실패이지 버그 부재 증거 아님.
- [daily_update.py](https://github.com/chanrran/stock_db/blob/3de942c0487072f9d876b2baa684bd5f478ca2da/scripts/daily_update.py) 기존 last_date+1 append, 날짜 중복 최신 수치 우선, 예외/결측 처리 유의. [check_consistency.py](https://github.com/chanrran/stock_db/blob/3de942c0487072f9d876b2baa684bd5f478ca2da/scripts/check_consistency.py) 스키마·정렬·null 검사이나 종가 정의/실제 거래대금 검증 없음. [.github/workflows/daily_update.yml](https://github.com/chanrran/stock_db/blob/3de942c0487072f9d876b2baa684bd5f478ca2da/.github/workflows/daily_update.yml) 주석에 16시/자동 실행, 이 고정 파일 실제 trigger는 workflow_dispatch; 주석만으로 자동 실행·실제 조회 시각 확증 금지. config 시간대 KST. historic blob을 어느 시점에 어떤 job에서 수집했는지 미확증.

산술: 양의 거래량 행에서 `trading_value == close*volume` exact 비교. 원천 코드 산식과 결합해 실제 체결금액이 아니라 근사 필드라는 강한 근거.

| 범위 | SK | KB | 현대 | 합계 |
|---|---:|---:|---:|---:|
| 전체 고정 CSV 유효 volume | 2,598/2,598 | 2,597/2,597 | 2,597/2,597 | **7,792/7,792** |
| 2023~25 유효 volume | 731/731 | 731/731 | 731/731 | **2,193/2,193** |

AlphaSquare의 별도 거래대금 표시와는 0/30 일치. 단위 원, 모두 양의 volume 기반. 이것을 실제 거래대금이라고 부르지 말며 `notional_kind=close_x_volume_proxy`로 별도 분류. 20시 가격과 수급 시간 범위가 동일하지 않을 수도 있다. 12/22~24 AlphaSquare 외국인 합계는 stock_db foreign + other_foreign와 일치하는 사례가 있으나 수급 전체 검증·원천 동일성·정규/통합 여부 확증 아님. 결측/오류 때 0 치환 금지.

## 5. 공식 대체 API 및 GitHub 재사용 심층 감사

### 5.1 공식 후속 경로(권리 및 시점)

- [KRX Open API 유가증권 일별매매정보](https://openapi.krx.co.kr/contents/OPP/USES/service/OPPUSES002_S2.cmd?BO_ID=JvJFzlAENzZlPBDNGAWC) 원문 2026-01-16 수정, 2010-01-04 이후, AUTH_KEY 요구. 서비스 명세에 TDD_CLSPRC 등 필드 색인. 직접 페이지의 표/동적 입력 필드 전량 미노출. 거래소 정식 값 우선 비교하되 신규키 종료.
- [KRX 공지](https://openapi.krx.co.kr/) 검색 색인에 2026-12-24 20:00 신규키 발급 중단, 2027Q1 서비스 종료/공공데이터 일원화 재확인. 원문 직접 0 readable lines. 신규 의존성으로 선정 불가. [KRX 이용약관](https://openapi.krx.co.kr/contents/OPP/INFO/OPPINFO002.jsp) 원문 2025-12-26 시행, 종전 API 10,000회/일, 제3자 제공 제한, 종료 후 정보 이용 제한. [데이터수신방법](https://openapi.krx.co.kr/contents/OPP/DATA/OPPDATA003.jsp)/[라이선스](https://openapi.krx.co.kr/contents/OPP/DATA/OPPDATA004.jsp) 색인 내 개발/상업/배포는 별도 계약과 사용 구분. 신규 개발은 기존 API에서 공공데이터로 이동할 계획 유지, 기존 키/권리 있다고 가정 금지.
- [FSC 주식시세정보](https://www.data.go.kr/data/15094808/openapi.do) 직접: 문서 서두 '실시간' 표현과 달리 같은 공식 명세가 갱신 D+1 영업일 13시 이후라고 명시. 4연산, KRX 일별 원시 OHLCV 연구 비교 후보. 이전 연구 공공누리 제1유형 및 NXT 제외 조건 재확인 필요. 인증키 호출 0. 전일 장전 종가·당일 시가/시세 요구와 불일치. 일별 당일 즉시 수집은 KIS/Toss/Kiwoom, 보완/검증은 FSC 등으로 이원화. 
- KIS FHKST03010100 J/NX/UN, raw flag 1, 공식 100개 cap 및 Kiwoom ka10081 원주 flag 0와 suffix, Toss candle adjusted=false 등 기존 R2 명세 유지. **거래소 selector만 지정해도 15:30 vs 20:00 산출 범위가 정의되는 것은 아니다.** 2026-09-14 이후 실제 응답의 session/price_kind·close/last/volume 구분과 API 계약 확인. KIS/Toss/키움 공식 read-only 우선 비교, 독립 공급원·상류 데이터 구분. 실제 인증·응답/2026 현재 권리/비용 미검증.

### 5.2 기성 다브로커 통합 SDK KXT (신규 활용 후보)

[pumpkinredbean/kxt 고정 dcf59d3f744f403b1fd573181264e1bb4074093d](https://github.com/pumpkinredbean/kxt/tree/dcf59d3f744f403b1fd573181264e1bb4074093d), GitHub metadata MIT. 실제 11 파일 README, models/enums.py, models/market_data.py, requests.py, clients/capabilities.py, clients/kis/{client,parsing}.py, clients/tossinvest/{client,parsing}.py, tests/{test_tossinvest,test_kis_analysis}.py (src/kxt 하위). D2. KIS+Toss 공통 DTO, provider capability, OAuth/mock tests, Toss batch quote, period/minute aggregation, KIS WS 지원 구조. 실제 SDK 실행 0.

- 가격 세션 축: Venue enum KRX 등, NXT가 Venue enum에 없고 MarketScope에는 KRX/NXT/TOTAL. SessionType REGULAR/NIGHT/UNKNOWN으로 2026 한국 세션 세분화 미흡. KIS `_fetch_period_bars` client.py L1984~2012 한 번의 J 요청(100개 cap), raw=1 / adjusted=0 올바른 명세후보, 기간 커서 루프 없음. `get_bars` L652~670 session 미전달, 응답 cursor는 마지막 봉 시작 시각일 뿐 완전성 보증 아님. raw request에서 J를 사용한다고 15:30 의미 증명 아님. Toss `_fetch_candles` L767~815 200개 count/nextBefore, start boundary/empty 종료 구현 참고; 동일 nextBefore 반복 시 별도 진행 guard 없음. get_bars에 session 전달되지 않음. `Bar` 변환 notional/venue/provenance 누락.
- KIS `parse_quote_snapshot` L398~409, Toss `_quote_snapshot_from_row` L77~83 timestamp 누락 시 now(UTC) 대입. 누락 source time을 최신 체결 시각처럼 보일 위험. KIS `_parse_period_bar` L1061~1069 결측 trade_date→현재 UTC 날짜, close/volume→0, OHL→close로 대체하는 동작. quote/일봉 payload에서 missing≠0, received_at ≠ market_time = 사용자 정본상 실패게이트. 직접 코드 실행으로 재현하지는 않았으며 단순 정적 반례. 테스트는 mock/auth/시세 구조이며 실제 시각/venue 적합성 검증 아님.
- **판정:** 투자 시스템에 적합한 기존 두 브로커 통합 패턴으로 유력. 공식 명세가 맞는 기능·DTO·transport/모의 테스트 부분 재사용/확장 후보. 전체 도입·자동주문/계좌/Toss OAuth 연결 금지. 세션/지연/가격 유형, identity·timestamp·revision, pagination guard의 독자 계약 구현 필요. API 버전 및 최신 문서, 공급 권리 별도.

### 5.3 공식 KRX 일봉 클라이언트 + Claude skill (이관 시 재사용)

[seokhoonj/krx-openapi 고정 e2258d5f200cf26bcc45722cfee754787abab17d](https://github.com/seokhoonj/krx-openapi/tree/e2258d5f200cf26bcc45722cfee754787abab17d), meta MIT. 실제 README.md, src/krx_openapi/{client,session,catalog}.py, plugins/krx/skills/fetch/SKILL.md, tests/test_live.py 6파일 D2.
- 날짜+시장별 snapshot, 순수 문자열 원천 보존, 열 레지스트리, HTTP 200 내부 실패/권한 및 429 분리, redirect 차단으로 AUTH_KEY 누출 방지, live test는 opt-in 환경변수로 기본 skip. 거래일별 전종목 조회와 오류 구분을 Claude skill로 노출하는 좋은 설계.
- 그러나 인증키/서비스별 승인, 원래 KRX Open API 의존. skill 내부 기존 신규키 발급 및 08시 제공 설명은 현재 신규키 종료 공지로 운영 방향에 맞지 않는다. 2026-12-27 신규 가입·키 발급을 전제로 추천하지 않음. 공개 샘플 endpoint가 존재하나 이번 호출·우회 없음. data.go.kr 클라이언트로 contract/registry/오류처리/읽기 전용 skill을 이전하는 방법만 참고. 키 보관이나 계정 설정은 하지 않는다.

관련 추가 발견 [raccoonyy/pykrx-openapi](https://github.com/raccoonyy/pykrx-openapi/tree/febc8034f84f4d33ef5e66a982fdf657cb895a5e) 및 [kyo504/krx-cli](https://github.com/kyo504/krx-cli/tree/d8adf3643ce0c8f453c988edde2c972b29a22256) 각각 meta MIT 및 파일 tree, client/converters/rate_limit/test, CLI/MCP/cache/range-fetch/test 등의 파일명 확인. 이번 회차 파일 원문/실행 미검증, D0/구조만 확인. KRX 종료 대응 우선순위로 선택 보류. NXT 전용 영어/국문 repo 발견 질의 결과 0 또는 동명이인; 공개 GitHub 공급원 부재 의미 아님.

## 6. 현재 차단 규칙 및 다음 검증

1. **거래소×세션×가격종류×시장규정 버전**을 별도 식별. instrument_id, listing_venue, execution_venue/feed_scope, venue eligibility, exchange_local_date/timezone, regime_id (2025-03-04 / 2026-09-14 및 종목/휴장별), session/window, price_kind=regular_close_1530 / session_last / last_trade / raw / adjusted(별도 조정축), O/H/L/vol 범위, source_time(unknown 허용), received_at, revision, entitlement, finalized/partial. 단일 source payload에서도 필드 범위가 다르면 구분.
2. 기본은 **15:30 KRX 정규장 종가**의 사건 수익률 및 KOSPI 정규장 기준선. 20:00 최종 체결가는 별도 after-session 피처와 다음날 gap으로 사용, user trade needs 별도로 정의; 타임스탬프/가용 시각 없는 값·장후 정보의 당일 15:30 피처 삽입 금지. NXT/통합 가격의 별도 의미는 API 실제 계약 확인 뒤 설정. 현재 KR-05 전체 실증 승격 차단, 2025 7/7 일치 표본만 근거로 기록.
3. 원시 가격, 2026-09-11/14 및 12/11~24 30건, 2025 7개 사건 재대조를 **승인 후** KIS/Toss/Kiwoom 3사와 FSC D+1(사용권·공식 응답)으로 검증. 거래량 범위/종가 경매 포함 여부 12/24 diff, 비대상/정지/휴장/12-29~1-04 예외, 2023~25 무작위·사건별, 2022 warm-up 및 2026 관찰. raw/adj·권리·빈티지 분리. 실시간 실측은 열린 장에서만, 현재 일요일. 테스트 통과는 실제 데이터 계약/권리/품질·원천 검증 후.
4. 거래대금 actual vs proxy, 결측 원인과 0 분리. 실제 거래대금은 sum(price×executed qty) 또는 공식 source field를 정의·세션·단위 확인 후 받는다. 기존 proxy로 VWAP·유동성·실제 notional 신호 승격 금지; 수급 필드도 관측 범위/foreign 계열 확인. 신규에는 누락 소스 시각을 received_at으로 대신하지 않으며 캔들 날짜/가격을 임의 보정·합성하지 않는다.
5. 다음 R3-D3B2B2C4B는 현대건설 12분기 공식 원문/최초공개·revision 및 KB 실질 최초 공개 시각, 장전/정규/애프터 각각 정보 가용 time 복원; R2-B2 공시/뉴스·컨센서스 및 권리. R1-B Claude Pro 승인 전 가상/권리 승인 자료만 사용. 사용자 인증/결제/실행/설치/계좌·주문 금지 유지.
6. 방법론 개선 **후보**: 단순 날짜/가격 일치 시험에 공적 시장제도·데이터 schema 변경 경계 직전/직후 표본, 파생필드 산식·직접 관측 태그, 방향(sign) 검사를 반드시 후보에 넣고 독립 소스/기간에 반복 검증. 이번 원인 탐색에서 유효했지만 UDRP 원문/전역 운영 표준을 변경하지 않고 후속 검증 후 별도 버전 제안. 위 프로젝트 가격 차단은 현행 품질정책 적용이며 방법론 전체의 검증 완료 아님.

## 7. 실행 및 제한 기록

- 웹 검색 개별 질의 23회(4+5+4+5+3+2): 12/24 3종목 종가/NXT/KRX API/stock_db; Yonhap 날짜별/AlphaSquare/pykrx fchart; KB 3일 및 KRX 이용약관; 2025 사건/5월9일 및 NXT 출범; KRX 2026 거래시간 연장/Npay/공식; 09-11/14 마감. 직접 open/find 요청 42회(11+4+8+2+3+7+4+3, 동일 페이지 다른 line/find 포함). 일부 검색 결과에 목표 없음; NXT 직접 2 실패, KRX API root 읽을 line 0, 현행 KRX 규정/영문 페이지 직접 제한, KB 장중봉 사례 직접 3/3 실패(2 no match/1 URL error), 5/9 현대/4/25 KB 직접 목표 미확보. 공식 KIND/Npay/증권사 및 Yonhap 공개 마감 대조로 전환. 원문 미확인인 색인은 원문 검증으로 세지 않음.
- GitHub repo 발견 9 질의 (6 고유, 3 재조회): NXT/KRX 주식 일별, nextrade historical, KRX market data open api python stock daily 모두 zero; nextrade/KRX openapi/korea stock data KRX 결과 12개씩, 각 검색 결과 구조 확인 재조회. 신규 4 tree 조사(2개 원문), 기존 stock_db/pykrx tag tree. 실제 관련 파일 stock_db 6, pykrx 3, 신규 KXT 11, seokhoonj 6 = 26 소스/문서/테스트 및 data blob 3; repo issue 3 질의, 1 issue 원문. 소스 테스트 실행은 0.
- V8 JS로 공개 조회 텍스트 parse, 날짜 join, equality, 정규/장후 비교 및 notional 산식; 이 수들은 실제 관측에서 계산, 테스트/패키지 실행 아님. D3 공개 샘플/원본 비교, D2 소스, D1 직접 명세, D0 색인. 전체 학습/백테스트 성능·실거래·인증 live API·설치·비용·권리 계약 0. GitHub에는 원시 시계열 또는 키·개인정보 저장하지 않음.
- 종료 이유: 핵심 0/9 문제에 대해 구체적인 제도 변경 경계 및 산식 결함이 확인되어 다음 판단이 명확. KRX/NXT/통합의 직접 체결 원본과 NAVER upstream 세션 의미는 인증과 적법한 접근 전 확정 불가. 추가 무인증 웹 가격만 반복 수집해도 계약 수준을 넘지 못한다. C4B 및 R2-B2로 계속 진행.
