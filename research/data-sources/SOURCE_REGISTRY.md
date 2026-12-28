# 데이터 공급원 및 공개 구현 등록부 (living registry)

최초 작성: 2026-12-27 KST. 근거: [R2 원래 예비조사](AI_INVESTMENT_OFFICE_DATA_SOURCE_RESEARCH_v0.1_20261226.md), [R3-D3B2B1 실제 감사](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_DATA_ACCESS_R3D3B2B1_v0.1_20261227.md). 채택 확정 또는 실시간 보증이 아니다. D1 명세/문서, D2 실제 소스 검사, D3 일부 데이터 관측; 실제 서비스 응답/범위/권리는 별도.

| ID | 공급원·구현 | 용도 | 최신성/제약 및 검증 | 판단 |
|---|---|---|---|---|
| KR-01 | [KRX Open API](https://openapi.krx.co.kr/contents/OPP/MAIN/main/index.cmd) | 한국 시장 과거 데이터 | D1, 2026-12-24 20:00 신규 키 중단, 2027년 Q1 종료 예정 | 신규 구조 의존 금지, 이관 추적 |
| KR-02 | [FSC 주식시세 V3](https://www.data.go.kr/data/15094808/openapi.do) | 한국 일별 원시 OHLCV 등 | D1, 2020-01-02 이후; 다음 거래일 13:00 이후, KRX 거래량/NXT 제외. 인증 응답 미검증 | 과거 연구 후보, 장전 전일 종가와 당일 가격 불충족 |
| KR-03 | [OpenDART 원본 XBRL](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS003&apiId=2019019) | 공시 접수·정기 실적 원본 | D1, key/접수번호; 최초 공개 시간·정정 이력 확인 필요 | 국내 PIT 원천 후보 |
| KR-04 | [OpenDART 일괄](https://opendart.fss.or.kr/disclosureinfo/fnltt/dwld/main.do) | 다수 재무 레코드 | D1, 갱신/정정 재생성 가능, historical vintage 아님 | 원본 확인과 함께 과거 연구 보조 |
| US-01 | [SEC EDGAR](https://data.sec.gov/submissions/CIK0001045810.json) | filing/acceptance/financial facts | D1 경로, 본문 직접 접근 실패; CIK/accn/기간·공시시각 연결 필요 | 미국 PIT 원천 후보 |
| LIVE-01 | [KIS Developers](https://apiportal.koreainvestment.com/apiservice) | 국내/해외 시세 | D1 후보, 인증/지연/시장 세션/권리 미검증 | 당일 공급원 시험 최우선 후보 중 하나 |
| LIVE-02 | [Alpaca snapshot](https://docs.alpaca.markets/us/reference/stocksnapshotsingle) | 미국 current/오늘/전일 bar | D1, IEX/SIP/delayed SIP 피드·권한 별도, 인증 응답 미확인 | 미국 당일 공급원 시험 후보 |
| HUB-01 | [DartLab public hub](https://huggingface.co/datasets/eddmpython/dartlab-data) | DART/EDGAR/가격/거시/AI 재사용 | D2+D3: 일부 원시 데이터 시점 필드 확인, 정규화 SK하이닉스 공식 발표 불일치, NVDA 접수 ID 공백, 삼성 가격 23일 지연 화면 관측 | 가장 유관한 기존 프로젝트 중 하나; 원시·모듈 분리 검증 후 채택, 표준화 그대로 사용 금지 |
| OSS-01 | [DartLab code](https://github.com/eddmpython/dartlab) | 정규화·PIT·AI 연결 | D2, Apache-2.0 코드, strict EDGAR vs 공통 fail-open PIT 차이; 소스 버전 보고서 고정 | 벤치마킹 우선 |
| OSS-02 | [sec-pit-facts](https://github.com/arnavsharma0727/sec-pit-facts) | 공개 PIT 구현 | D1, 코드/권리 미해결 | 참고 후보 |
| OSS-03 | [finance-factor_inv](https://github.com/Choe-Useong/finance-factor_inv) | 국내 DART 일괄 TXT 파서 | D2, 금융업 제외, 시점/컬럼/권리 한계 | 부분 아이디어 참고 |
| OSS-04 | [FinanceDataReader](https://github.com/FinanceData/FinanceDataReader) | 과거 OHLCV 가격 교차 확인 | D2 NAVER adapter, 조정주가/서비스 계약/재배포권 미검증 | 독립 비교 후보 |
| OSS-05 | [dart-fss](https://github.com/josw123/dart-fss), [EdgarTools](https://github.com/dgunning/edgartools) | 공시 원본 추출 | D1, 실제 호출/권리 조건 미검증 | 어댑터 비교 후보 |
| NEWS-01 | DART/SEC·기업 IR·뉴스 원천 | 최초 공시/실적/뉴스 시각 | 여러 기업 공식 IR 소표본 확인; API 수집 지연·뉴스 범위·권리/정정 미검증 | 별도 연구 필요 |

## R3-D3B2B2A 신규 실제 감사 (2026-12-27)

[연구 원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2A_v0.1_20261227.md), 핵심 가격 파일 SHA·회계 변환 재현·권리/시점 한계 포함.

| ID | 공급원·구현 | 관측과 한계 | 판단 |
|---|---|---|---|
| KR-05 | [chanrran/stock_db](https://github.com/chanrran/stock_db) | D2+D3, SK/KB/현대건설 731일×3, 마지막 2026-12-24; pykrx 1.2.8 기본 NAVER adjusted, append 빈티지 혼합 가능성, 권리 미확인 | 수집/검사 설계 참고; C3 종가 불일치 반례로 격리(하단) |
| KR-06 | [FDR KRX cache](https://github.com/FinanceData/fdr_krx_data_cache) | D3 KOSPI 2022~2026 실제 파일 및 날짜 대조 | 시장 기준선 연구, 원천 권리 확인 |
| KR-07 | [FinancialFilings](https://financialfilings.com/) | D3 SK 공시 사본 연결 손익·누계 대조, DART 직접 접근 실패 | 공식 IR/원본과 대조하는 사본 후보 |
| US-02 | [Ntare2013](https://github.com/Ntare2013/SP500_Stocks_Prices_Returns) | D3 NVDA/JPM/SPX 752일, 배당 포함 수익에 가까운 후보, 2026-10-30 종료 | 연구 교차검산, 가격정의·권리·실시간 불충족 |
| US-03 | [securities-js/market-data](https://github.com/securities-js/market-data) | D3 JPM 752일+배당/분할; 시가 없음, legacy, DHI/NVDA 파일 미발견 | 기업행위 대조 |
| US-04 | [Nishikantsay H1](https://github.com/Nishikantsay/S-P-500-Stocks-Dataset-2025.ipynb) | D3 3종목 122일 시가/종가/거래량, DHI 630일 공백 | 샘플 검산 |
| OSS-06 | [Johnbrick123/sp500-data](https://github.com/Johnbrick123/sp500-data) | D2 query/adjust/verify 검사, 릴리스 parquet 미실증, 원천 CRSP 권리 주의 | 설계/품질 게이트 참고 |
| OSS-01 추가 | DartLab financeSource.ts/worker | D2+D3, 실제 음수 연간 손익에 누계 휴리스틱 적용해 B1 불일치 3/3 정확히 재현; Python backend와 배포 revision은 별개 | 해당 변환 자동 채택 금지, 원천·시점·분기 항등식 검증 |

## R3-D3B2B2B 신규 실제 감사 (2026-12-27)
[연구 원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2B_v0.1_20261227.md) — 3종목과 XNYS 파일 SHA256 독립 검산 및 실제 날짜·가격 비교.

| ID | 공급원·구현 | 관측과 제약 | 판단 |
|---|---|---|---|
| US-05 | [PlainBacktest market-data snapshot](https://github.com/Sixian-Li/plain-backtest/tree/36adf234a7b98e1bb30356350a9274d33e63f835/data) | D2+D3 DHI/NVDA/JPM 752×3, 251×3 warm-up, XNYS/hash 4/4; 2026-08-04 종료, split+dividend adjusted, vendor-adjusted volume, CC BY 4.0 명시/상류 계약 미확인 | 연구 가격 후보 우선, 실거래 원시 시가/거래량·실시간 불충족; 출처 표시/권리 검증 |
| OSS-07 | [PlainBacktest](https://github.com/Sixian-Li/plain-backtest) | D2 자연어 strategy Skills, 실험 lineage·immutable run, PyBroker+reference ledger, tests/gates, isolated shadow update. 자체 실행 미실시; MIT + PyBroker Commons Clause | DartLab과 함께 우선 벤치마크; 기능별 재사용·라이선스·실행 확인 |
| US-01 추가 | [DHI SEC 8-K index](https://www.sec.gov/Archives/edgar/data/882184/000088218425000018/0000882184-25-000018-index.htm) | D3 직접 원문/접수 시각(11:26:40) 및 EX-99.1 경로 2025-04-17 | PIT accession/acceptance 경로, IR 시각 분리 |
| LIVE-03 | [Twelve Data US](https://support.twelvedata.com/en/articles/9935903-us-stock-market-data) | D1 real-time 약 5% volume venue, EOD 전시장 ET 자정 이후; 인증 실제 응답 미검증 | 거래량/공식 open/close 대체 금지, 후보 |
| LIVE-04 | [Tiingo EOD](https://www.tiingo.com/documentation/end-of-day), [24x5](https://www.tiingo.com/documentation/equity-realtime-stock-data) | D1 EOD raw/adjusted, dividend/split, EST 17:30 대부분/20시까지 정정, derived 24x5 prevClose adjClose 및 prevDate=null fallback, tngoLast 조건부 mid. 인증·권리·지연 미검증 | EOD 기업행위 및 최신 가격 후보, field/session/정정 fail-closed |
| US-06 | [Macrosights](https://www.macrosights.com/data/dhi-stock-price), [Odin500](https://www.odin500.com/historical-data/dhi) | D1+D3 web preview 2026-12-24 close 확인 DHI, full dataset 도구 미취득, source vintage·가격 조정·권리 제한 | 현재값 교차 확인 및 데이터 후보, SLA 아님 |

## 운용/검증 규칙
- 원천별로 기준일, 실제 제공/최종 시각, 거래 세션, 지연, 호출 한도, 요금, 인증, 계약/라이선스, 조회 성공률, 필드, 버전, 독립 대조 결과를 갱신한다.
- 공식/원천의 사용권과 공개 소프트웨어 코드 라이선스, 공개 데이터셋의 선언 라이선스를 각각 분리한다. 권리 불확실 원시 자료·비밀키는 GitHub에 저장하지 않는다.
- 실시간/당일/이전 거래일의 가격은 별개의 데이터 계약이다. 정보 최신성이 부족하거나 확인할 수 없다면 경고 및 사용 차단; 과거 연구용 공급원으로 자동 대체하지 않는다.
- 업데이트는 새로운 근거 및 연구 회차 링크와 함께 한다. 기존 연구 보고서를 사후에 수정하여 당시 결론을 바꾸지 않는다.


## R3-D3B2B2C 신규 실제 감사 (2026-12-27)
[연구 원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C_v0.1_20261227.md)—72개 발표날짜 후보 및 시점/정의 감사.

| ID | 공급원·구현 | 관측과 제약 | 판단 |
|---|---|---|---|
| OSS-08 | [edgar-pit](https://github.com/broiisapro/edgar-pit/tree/4b13ed553e691643e27baf36bb82e784c8f0af3d) | D2 10개 소스/테스트/문서, MIT. SGML+UTC·정정 버전·DuckDB/dbt/cache provenance. 제공자 40 issuer와 header/API 차이 보고; 직접 API/SGML 대조 실패. split ratio 휴리스틱·imputation 한계 | 미국 PIT 우선 비교군; imputed/unknown 단기 차단, 기업행위 확인, 원천 KPI/한국 별도 |
| US-01 추가 | [SEC API](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) 및 SEC index/EX-99.1 | D1 공식 일반 지연 submissions <1초/XBRL <1분, 혼잡 예외. D3 JPM 12 접수시각 원문/EX-99.1, NVDA 2 index; JSON payload/SGML 직접 미확보 | 공시 이벤트 우선 직접 시험; 접수/배포/실수신 분리, 원천 대조, 실제 지연 검증 |
| US-06 | [NVIDIA IR](https://investor.nvidia.com/financial-info/quarterly-results/default.aspx), [JPM IR](https://www.jpmorganchase.com/ir/quarterly-earnings) | 12분기 NVDA 원문, JPM 12 SEC EX-99.1, 날짜/GAAP/분할 및 reported/managed 관측. 초기 실제 수신 시간 미확증 | 당시 IR/EX 원천 우선, split/정의·정정 별도 |
| KR-08 | [Samara KB 공시목록](https://samara.kr/company/00688996/disclosures), [현대건설 공시목록](https://samara.kr/company/00164478/disclosures) | D3 24개 사본 날짜 후보, 2 현대건설 DART 헤더·원문 표 사본; AI 요약/표 추출 오차·권리·실시간 미검증 | 후보 검증에만 이용, 원문·접수번호·최초시각 추가 확인 |
| KR-03 추가 | [OpenDART list](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019001), 회사 IR | D1 rcept_dt 날짜만/키/정정 포함 옵션; D3 현대건설 헤더 2 및 KB PDF 일부. 공식 현대건설 IR 게시 27/14일 후 | DART/KIND/IR 원천 대조·시각 및 실시간 수신 별도; 국내 24 전체 원문 미확증 |
| NEWS-02 | [SEC RSS](https://www.sec.gov/files/about/secrss.shtml), [structured RSS](https://www.sec.gov/data-research/structured-data/structured-disclosure-rss-feeds) | D1 latest/company/form, structured RSS 10분; 실시간 뉴스 전체/원문 수신 미검증 | 이벤트 백업 후보, 주 경로 실측 필요 |


## R3-D3B2B2C2 신규 실제 감사 (2026-12-27)

[연구 원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C2_v0.1_20261227.md) — 국내 24 공시 ID·사본·비교표 차이, 민간 시각 모순, 기업행위 및 공개 AI 도구.

| ID | 공급원·구현 | 관측과 제약 | 판단 |
|---|---|---|---|
| KR-08 추가 | 사말아! 실제 24 공시 표(원문 보고서 ID 표) | D3 24/24 ID·5항목×24, 동일 단위 53/105 차이, 공식 SEC 2×5 대조 일치; 사본 최초 vintage/권리 미확인 | 원천 대조 후보, 단독 확정 금지 |
| KR-09 | [KRX KIND 상세검색/공시 viewer](https://kind.krx.co.kr/disclosure/details.do?method=searchDetailsMain) | D3 DART ID→KIND 후보 9/24 공식 헤더, 본문 0/24, 시간·정정 미확인 | 공식 정상 UI/허용 경로 원천 후보 |
| OSS-09 | [krx-kind-data-api](https://github.com/beaten-by-the-market/krx-kind-data-api/tree/aa03c840b700e21de5cf185ea8cb45cb7c46ba80) | D2 parser/endpoint/iframe 문서; 시각·정정 원/후속 구분, long range 0건 문제 보고. 라이선스 명시 미발견 | 설계 참고/권리 확인·실제 호출 전 직접 재사용 유보 |
| OSS-10 | [krx-kind-py](https://github.com/jaepil-choi/krx-kind-py/tree/2ceecaee9e5f1ed29a427751cef2134722b5b14d) | D2 client/catalog/pagination/문서 refs, 제공자 실행보고 확인; 라이선스 명시 미발견 | 설계 참고, 권리·원천 접근 조건 검증 |
| NEWS-03 | [AWAKEPLUS](https://www.awakeplus.co.kr/data/view/20250718800158) | D3 16/24 표시 시각; 현대건설 2025Q2 기사보다 약 15분 늦음·순익 귀속 혼용 사례 | 최초 public clock/자동 normalized series 금지, 대조만 |
| KR-10 | [FSC 주식권리일정정보 V2](https://www.data.go.kr/data/15059609/openapi.do) | D1 REST JSON/XML, D+1 13시 이후, 공공누리 2유형; key 실응답 미검증 | corporate-action 이력 보조, 시의성/권리 제약 |
| KR-11 | [한국주식데이터 MCP/JSON](https://aikstockdata.com/ai), [시간 JSON](https://aikstockdata.com/data/public/dart_receipt_times.json), [장중 JSON](https://aikstockdata.com/data/public/disclosures_intraday.json) | D3 2 JSON 실제 관측: 시각 2026-07-20~12-24 109일 일부, 12/25 15:00 n0 complete=true, 12/27 화면 공시 12/24·가격 12/23, 비영리/출처표시/상업적 재배포 불허. D1 MCP 12도구 무인증 설명; 연결 미실시 | 공시/실적 보조 비교·과거 참고만; 실시간/전일 가격·2023~25 시각 미충족 |
| OSS-11 | [한국주식데이터 이벤트 스터디](https://aikstockdata.com/disclosure-impact) | D1/D3 제공자 실제 공개 집계 9,101건·1/5/20일 시장조정 중앙값; 당일 종가 시작, 인과/예측 아님, 실행/소스 권리 미검증 | R3-D3B2B3 baseline 비교 후보, 자체 PIT 검증 우선 |
| US-01 추가 | KB [2023Q2 SEC 6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312523192699/d444256d6k.htm), [2024Q4 SEC 6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312525020376/d908000d6k.htm) | D3 사본 10/10 일치; 한국 최초 public clock 아님. KB 배당 체계 2025 정관 변경 및 실제 지급일별 필드 | 교차상장 그룹 KPI/행위 독립 공식 대조 |


## R3-D3B2B2C3 신규 실제 감사 (2026-12-27)

[원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C3_v0.1_20261227.md) — KB 원천·가격 최신성/오류 및 KIS/MCP 감사.

| ID | 공급원·구현 | 실제 증거·제약 | 판단 |
|---|---|---|---|
| US-01 추가 / KR-08 | SEC KB group 6-K, 사말아! 국내 사본 | D3 12×5=60/60 공식 원문 대조, 15/15 연간 빈티지 불일치; SEC acceptance 2/12, 국내 민간 시각보다 늦음 | KB 과거값 증거 확보, DART 국내 최초시각/정정·별도 vintage 보완 |
| KR-05 재판정 | [stock_db](https://github.com/chanrran/stock_db) | D3 직접 3 blob/12-22~24 일치 0/9 종가, 9/9 각각 O/H/L, 6/9 volume, 수익률 부호 반전; 원인 venue/feed/session/정의 미확증 | **격리**: 해당 종가/수익률 분석 입력 금지, 원시 원천 교차 대조 후 재평가 |
| LIVE-05 | [StockAnalysis](https://stockanalysis.com/), 한국경제(3종목 chart), [StatMuse](https://www.statmuse.com/money) | D3 공개 화면 6/6 최신 12/24 정규장 시각 표시, KR 3/3 종가 비교 페이지 일치(거래량 불일치), NVDA OHLC 일치/volume 불일치; 원천 독립·권리·SLA 미확인 | 날짜/수치 교차 확인, 원시 가격/실시간 공급원 확정 금지 |
| LIVE-01 추가 | [KIS 공식 코드 고정 버전](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) | D2 11 REST/WS 시세/기업행위/뉴스 함수, KRX/NXT/통합 & 1 원주가, 국내 일봉 100/호출, KSD/ICE 권리·뉴스 제목. 루트 라이선스 미확인 API 인증/권리/latency 미검증 | 공식 읽기 전용 수집 시험 우선 후보 |
| OSS-10 | [KIS Code Assistant + Trading MCP](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/MCP) | D2 하위 MIT 각각, 실제 server/config/tools/base.py: 동적 main 코드 다운로드·subprocess, 주문 API 등록, pagination max_depth=1 기본 | 코드검색·schema 재사용 우선, Trading MCP 통째로 연동 금지; 고정 버전 read-only·주문 격리·페이지 검증 |
| OSS-11 | [python-kis](https://github.com/Soju06/python-kis/tree/3be3d012a4398cded24edf761351516a0d7d7083) | D2 MIT, raw 국내 flag 1 해외 0, reconnect/restore, KRX vs 해외 WS adapter 및 타입/길이 테스트; NXT/통합 확인되지 않음, 미실행 | 타입·재연결 참고/부분 재사용, 현재 공식 세션/venue 대조 |
| LIVE-06 | [Kiwoom REST](https://openapi.kiwoom.com/m/guide/apiguide/07/ka10081), [0B](https://openapi.kiwoom.com/guide/apiGuideContents/14/0B) | D1 국내 일봉 원주가 0 vs 수정 1, 기준일 권리효과, 3/sec chart TR, cont-yn/next-key, KRX/NXT/SOR, 국내·미국 총 200 WS 안내. 계좌/HTS 등록 필요 | KIS 독립 비교 후보; 키·권한/실응답 미확인 |
| LIVE-02 추가 | [Alpaca bars](https://docs.alpaca.markets/us/reference/stockbars), [FAQ](https://docs.alpaca.markets/us/docs/market-data-faq), [corporate actions](https://docs.alpaca.markets/us/reference/corporateactions-1) | D1 free live IEX vs SIP, historical explicit SIP end≥15분 과거 무구독 후보, raw/조정+pagination; asof는 symbol identity; corporate action complete/all 및 지연 무보증 | 미국 전일 원시 SIP 후보, 당일 실시간·권리/latency 실증 필요 |


## R2-B0 공급원 선택 심층 감사 (2026-12-27)
[연구 원문](AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B0_v0.1_20261227.md) — 주 공급원 KIS 우선 시험, 키움 독립 대조/대체, Kakao batch 보조, Alpaca SIP 보완. 인증 실응답 0, 최종 선정/권리 미확증.

| ID | 공급원·구현 | 관측 및 제약 | 판단 |
|---|---|---|---|
| LIVE-01 추가 | KIS [공식 코드](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0), [미국 시세 이용료](https://securities.koreainvestment.com/main/bond/research/_static/TF03ca050000.jsp) | D1+D2, 30종목 국내 J/NX 멀티시세, 지수/FX/국채/금선물, 무료 Nasdaq TotalView 약 50% vs 유료 전체거래소, HTS/MTS $5(2026-12-04 설명서); API 적용/유량/권리 미확증 | 주 공급원 1차 시험, feed 확인 후 결정 |
| LIVE-06 추가 | [Kiwoom 공식 SDK/CLI/MCP](https://github.com/Kiwoom-Securities/Kiwoom-REST-API/tree/9234fda16a6631588e210a608cabf66186dc40ef), [사용안내](https://openapi.kiwoom.com/intro) | D2 16 파일, Apache-2.0, 337 API/31 WS 설명, 주문 default off·read/account_read, CLI 소스 비공개 별도 패키지. KR 5/s & chart 3/s, US 5/s/피크3/s, 합200 WS. US 안내 $8/월 또는 전월 거래, API feed/권리 미확증 | 독립 대조/대체 우선, SDK 부분 재사용/주문 및 계좌 읽기 격리 |
| LIVE-07 | [KakaoPay Securities Connect](https://connect.kakaopaysec.com/docs) | D1 REST 한·미 100종목 batch, 10/s; 응답시각≠체결, 신규 미체결·정지 OK, 수정주가·국내 과거 OHLC KRX/volume KRX+NXT, 오늘 봉 세션 다름, US 무료 부분 feed | 스크리닝 시험 후보, 원시가격/실시간성/거래량 단독 금지 |
| LIVE-08 | [LS Open API](https://openapi.ls-sec.co.kr/apiservice) | D1 양국 REST/WS, g3101/g3103/g3203/GSC/GSH, 상세 동적 접근 제한 | 대체 탐색 후보, quota/권리/소스 확인 |
| LIVE-03 추가 | [Twelve Data 한국](https://twelvedata.com/exchanges?country=South+Korea), [EOD 권리](https://support.twelvedata.com/en/articles/12682324-end-of-day-eod-pricing-market-data) | D1 XKRX/XKOS/XKON EOD, Pro 최소 시작 $99/월, 타회사 시스템 EOD 전달 Enterprise+ | 한국 당일/장전 요구 부적합, 권리/AI 전송 별도 |
| LIVE-02 추가 | [Alpaca Basic/Plus](https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api) | D1 Basic free, 실시간 IEX/30WS/200min 역사 API/최근15분 제한, Plus $99/월 SIP/all exchanges/WS 무제한/10k min; 한국 미지원 | 미국 SIP 역사 대조·유료 조건부 |
| OSS-12 | [KIS AI extensions](https://github.com/koreainvestment/kis-ai-extensions/tree/104b87a8f0c2cd4c9e8073efa3de6ae46ff776a6) | README 및 2 skills/file tree 검토, 전략·백테스트·주문 MCP/hooks 안내; 실제 실행/코드 라이선스 미확인 | 설계 참고, 주문/직접 실행 금지 |
| NEWS-04 | [NAVER News](https://developers.naver.com/docs/serviceapi/search/news/news.md), [Alpaca news](https://docs.alpaca.markets/us/docs/streaming-real-time-news) | D1 max100/요청·일25k 검색·pubDate 제공시각, US WS/REST ID/created_at/updated_at/권한에 따른 지연 | 당일 뉴스 후보, 최초 공개/실제 수신·본문/AI 사용권 검증 |
| EST-01 | [FnSpace](https://fnspace1.fnguide.com/Customer/Info) | D0 공식 검색색인 컨센서스 패키지 Academy/Professional/Startup 월 7/35/98만원 표시, 직접 접근 4/4 실패; 개인 적격성/PIT/가격·권리 불명 | 독립 후속 연구, 구매 미확정 |


## R2-B1 실시간 공급원 심화 및 GitHub 재사용 감사 (2026-12-27)
[연구 원문](AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md) — 19 GitHub repo 검색, 10개 저장소 73파일 고정 원문 코드 감사, 공식 명세 및 권리; 실제 키/인증/테스트 실행 0. 이전 행의 역사적 판단을 보존하며 아래가 최신 후보 판단이다.

| ID | 공급원·구현 | 관측 및 한계 | 판단 |
|---|---|---|---|
| LIVE-09 | [Toss OpenAPI 1.2.32](https://openapi.tossinvest.com/openapi-docs/latest/openapi.json), [WS guide](https://developers.tossinvest.com/docs/connection), [약관](https://home.tossinvest.com/ko/terms/v2?id=752) | D1 REST 직접 200개 batch, 1m/1d 200 bars adjusted=false/raw option, reference/cash market calendar, sector/flow, WSS full-replace/ack; US feed coverage/lag/actual quota 미확증, lossy WS, 원천 시각·권리 확인 필요. 약관 색인 개인 자기 매매 목적/제3자 제공 금지, 직접 전문 동적 접근 실패 | KIS와 동급 1차 read-only 조사/검증, batch 우선; 저장·외부 AI 원자료 권리 확인 전 차단 |
| LIVE-01 추가 | [KIS 소스](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0), [#86](https://github.com/koreainvestment/open-trading-api/pull/86), [#87](https://github.com/koreainvestment/open-trading-api/pull/87), [#89](https://github.com/koreainvestment/open-trading-api/pull/89), [#91](https://github.com/koreainvestment/open-trading-api/pull/91) | D2 미국 무료 0분, 아시아 유료 및 legacy 토큰 설명 충돌; $5 UI 안내=API SIP 전 시장 보장 아님. auth seconds, dynamic main, pagination/시간 문서 위험, PR 4개 미병합 | Toss 동급 1차 시험. TR별 entitlement/SSL·TLS/유량/권리, pinned read-only 확인 전 연동 금지 |
| OSS-13 | [krsec](https://github.com/smallfish06/krsec/tree/5d5f8fdc60a161527c886b191627dafacc489b89) | D2 Apache-2, 11파일, 4증권 공통 broker, rate/cache/Toss 날짜별 close; 주문/계좌/raw proxy 포함, feed·session·raw 추가 필요. 테스트 미실행 | read-only 인터페이스·날짜/캐시/유량 패턴 부분 재사용 후보 |
| OSS-14 | [kis-agent](https://github.com/unohee/kis-agent/tree/b85a304b0f4efc307462ea72e9c612a3880add04) | D2 6파일, pyproject MIT 표시/루트 미확증, limiter 코드 15/s/800min vs README 18/900, 공식 quota 없음, WS replay 미증명 | 설계/테스트 참고 |
| OSS-15 | [KIS fork](https://github.com/leejongyoung/open-trading-api/tree/a66fd39398fbe5a0e7ac4b46b157f5777190efa2) | D2 5파일, token fp/timeout/refresh, pin/hash read-only allowlist, pagination tests, 미병합·read-only opt-in | 패턴 확인, whole MCP/실행/권리 유보 |
| OSS-16 | [paperflow-personal-hts](https://github.com/dblekw87/paperflow-personal-hts/tree/37b15a4e1faf4181145c414bb13283f2db6deb54) | D2 7파일, WS ACK/retry/stale·news·mock tests, 작성자 381분봉·372 테스트 보고, 직접 재현 없음, LICENSE 미발견, 일부 7월 구정보 | 검증 아이디어만 참고/직접 복제 유보 |
| OSS-17 | [korea-market-data-mcp](https://github.com/farmbit-mdk/korea-market-data-mcp/tree/40d0c247b484002660f0ffb57348fbebc414816a) | D2 8파일 MIT, allowlist, live opt-in, blocked, mock 차단; 실제 desktop 결과는 빈 template | read-only 기능 패턴/단위 테스트 참고 |
| OSS-18 | [market-lens-mcp](https://github.com/itsdanieldev/market-lens-mcp/tree/a4e37bd80c392a87bbffb263d6458336f07c6cf7) | D2 7파일 MIT DART recorded metadata 11/25, FSC synthetic V2, 장중/PIT TTL 부족 | schema/mock 참고, live 공급원 아님 |
| OSS-19 | [krx-news-rest-api](https://github.com/0xDaehyun/krx-news-rest-api/tree/52f73fc03338d3152dafe720bb3d07dcbd66c056) | D2 6파일 Apache-2, HTML scraping·naive datetime, scheduler | 권리/실시간 미확인; scheduler 방법만 |
| OSS-20 | [korea-stock-mcp](https://github.com/jjlabsio/korea-stock-mcp/tree/4a087095b1659ec73cd54724b3ce9c3871483dd8) | D2 5파일 ISC, KRX EOD sunset, DART pagination | DART 방법 참고, KRX 실시간 부적합 |
| OSS-21 | [tossinvest-skill](https://github.com/BEOKS/tossinvest-skill/tree/77fe4427a8ee84c1877f4cda57b3738985b9d33a) | D2 6파일, token mask/401/429/max200/mock, 공식 snapshot v1.2.14 구버전, live trading/generic effects 노출, LICENSE 미발견 | 계약/테스트 설계 참고, 설치·복제 및 live tool 금지 |
| NEWS-05 | [KIS 해외 뉴스 제목](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/overseas_stock/brknews_title/brknews_title.py) | D2 FHKST01011801 제목/조건/max100; empty dataframe 오류/없음 혼동, 실제 coverage/최초 수신 미검증 | 뉴스 보조 후보, 원문/PIT·정정·권리 별도 |
| EST-01 재판정 | [FnSpace 공식 정책](https://help-fnspace.fnguide.com/ko/articles/FnSpace-%EC%84%9C%EB%B9%84%EC%8A%A4-%EC%9D%B4%EC%9A%A9-%EC%9A%94%EA%B8%88-%EB%B0%8F-%EB%9D%BC%EC%9D%B4%EC%84%A0%EC%8A%A4-%EC%A0%95%EC%B1%85-%EC%95%88%EB%82%B4-1a2bb37e) | D1 정책 직접 월 7/35/98만원+VAT, 50/250/800k coins, DB 구축·제3자 제공 제한. D0/D1 색인 Daily hist/23시 갱신, 직접 세부 접근 실패 | PIT 일별 vintage 후보지만 별도 권리 계약 없이는 DB/외부 AI 원문 처리 차단. 구매 미확정 |
| EST-02 | [Finnhub API](https://finnhub.io/docs/api) | D1 색인 earnings actual/estimate·historical surprise, non-GAAP/추정 정의 및 무료 일정 과거 1개월; pre-release daily vintage 권리 미확증 | 미국 기대치 비교 후보, 백테스트 입력 유보 |


## R1-A Claude Pro 운용 및 기존 투자 시스템의 데이터 연결 감사 (2026-12-27)
[원문](../ai-operation/AI_INVESTMENT_OFFICE_CLAUDE_PRO_OPERATION_R1A_v0.1_20261227.md) — 10 repo 67파일 D1/D2, 실제 인증/실행 0. 신규 데이터권리/주문 승인 없음.

| ID | 공개 구현 | 관측과 한계 | 판단 |
|---|---|---|---|
| OSS-22 | [LangAlpha](https://github.com/ginlix-ai/LangAlpha/tree/43734df417c9f2d16a47bc0d1cc83fa80caa8424) | Apache-2.0, MCP data envelope/source/fallback, scheduler·Claude token custody; host dependencies/권리·주문 기능, issue #61 과거 빈 결과 | envelope/스케줄·local compute 구조 연구, 전체 채택 및 토큰 관리 도입 금지 |
| OSS-23 | [InvestSkill](https://github.com/yennanliu/InvestSkill/tree/4d61af4ae5545a8fae8a78642c4f1a56ea3a20ec) | MIT, earnings-preview/claim check/validator/eval CLI+별도 유료 API; 기억 기반 가격 fallback 및 임의 score | skill/eval 계약 참고, 데이터 보류 및 독립 실증 우선 |
| OSS-24 | [claude-equity-research](https://github.com/quant-sentiment-ai/claude-equity-research/tree/79543f4670087041fa4a2480f9805f377c0e3c41) | MIT, WebSearch/WebFetch 보고 방법; canonical feed/PIT 부족 | 절차 참고, 검색 시세 단독 사용 금지 |
| OSS-25 | [agentii investment intelligence](https://github.com/agentii-ai/agentii-investment-intelligence/tree/456589bea46f49b0d1c7337bbed36e52e4a7113e) | Apache-2.0, read adapter·skipped vs failed·stale degraded, version pins/earnings; MCP package/key 및 공식 별도 권리 필요 | 계약/스킬 참고, API 비용/권리·실응답 미확인 |
| OSS-26 | [TradingAgents 최신](https://github.com/TauricResearch/TradingAgents/tree/d25ed9596a620534371509bad36966af32d732e0) | Apache-2.0, 현재 TS router/context/evidence/skills; Anthropic API key, 기사별 증거·과거 가치평가 issue #1779/#1374(버전 다름) | compute/근거/route 설계, Pro 어댑터 그대로 아님 |
| OSS-27 | [PRISM-INSIGHT](https://github.com/dragon1086/prism-insight/tree/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9) | AGPL-3.0, KIS source retry, source chain, MCP as_of/observed_at/status, missing≠0; 자동매매 및 프록시 경로 포함 | **KIS 데이터 adapter 추가 감사 우선**, 코드 권리/공급원·시각·실제 조회 미확인, 전체 도입/자동주문·proxy 금지 |


## R1-A2 데이터 파이프라인 소스 및 Claude MCP 공급원 심층 감사 (2026-12-27)
[원문](../ai-operation/AI_INVESTMENT_OFFICE_DATA_PIPELINE_REUSE_R1A2_v0.1_20261227.md) — 고정 2 repo 60파일, 7 issue 원문, 가상 산술 4건. 실제 API 인증/응답/설치·주문 0.

| ID | 공급원/공개 구현 | 관측 및 한계 | 판단 |
|---|---|---|---|
| OSS-27 추가 | [PRISM-INSIGHT](https://github.com/dragon1086/prism-insight/tree/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9) | D2 26파일, KIS 국내 J/가격창 상한, 뉴스 제목·수급·DART 정정/body/pagination gate, 미국 split-adjusted 정의 및 가상 산술 반례; AGPL-3.0 | DART/수집·실패 계약 비교 우선, 라이선스·실응답·뉴스권리/원주가 미확증, 전체 도입 금지 |
| OSS-22 추가 | [LangAlpha](https://github.com/ginlix-ai/LangAlpha/tree/43734df417c9f2d16a47bc0d1cc83fa80caa8424) | D2 34파일, market protocol·source routing/lineage·partial·WS/REST·시각/캐시; 점 없는 한국 티커 오분류, 공개 issue #1063 #1130; Apache-2.0 | 데이터/실패 계약 참고, 국내 coverage·권리·주문 tool default-deny 입증 전 미채택 |
| LIVE-10 | [Financial Modeling Prep](https://financialmodelingprep.com/) | D1 공식 Claude MCP·가격·AI 정책; Basic EOD/250일일 호출, 상위 tier 조건; 구독 별도, 개인 AI 사용 조건부, 무허가 시스템 eval/development·독립 DB·재제공 제약 | 개인적 직접 조회 비교 후보, 평가/연구 DB·AI 시스템 개발에는 별도 권리 없이는 투입 금지. 인증/요금 결제/coverage 미확증 |
| NEWS-06 | [PRISM 뉴스 수집 소스](https://github.com/dragon1086/prism-insight/tree/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9) | D2 KIS 국내/해외 제목 feed, 4-page/종목·SQLite 같은 serial 정정/동초 cursor 경계 문제 | 원문/정정·수신시각·권리 미확증; 모니터링 후보만 |
| KR-12 | [PRISM DART 공시 수집 소스](https://github.com/dragon1086/prism-insight/tree/9c610bcb7458c67317ed6d5073fe8df2ae3e54b9) | D2 public filing catalog/정정·날짜-only·본문 coverage 차단 및 테스트 의도, 실제 DART 조회 0 | C4 공식 최초공개·정정 chain 교차 검증의 비교 구현, 미확인 실제 값 유보 |


## R3-D3B2B2C4 시세 정의 변경 및 거래대금 감사 (2026-12-27)
[원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4_v0.1_20261227.md). 신규 정규장/장후 가격 계약 반례. 2026-09-14 KRX 자체 after 16~20시 신설, 정규장 15:30 유지. NXT/통합 단순 원인 확정 금지.

| ID | 원천·구현 | 실제 관측과 한계 | 판단 |
|---|---|---|---|
| KR-05 재판정 C4 | [stock_db](https://github.com/chanrran/stock_db/tree/3de942c0487072f9d876b2baa684bd5f478ca2da), [pykrx v1.2.8](https://github.com/sharebook-kr/pykrx/tree/fb0d9b30332989bd30e3f88b8c3d3cf115217dbc) | D3 30/30 OHLCV AlphaSquare, StockAnalysis 종가 2/30, 방향 7/27 불일치, KRX 제도 경계 2/2→0/2, 2025 사건 7/7. D2 default adjusted NAVER fchart(no venue/session), 거래대금 근사·수급 결측 0. 근사 산식 2,193/2,193 연구기간·7,792/7,792 전체 | 격리 유지; regular close/last 별도, proxy notional/VWAP·결측 0 금지, 2025 표본 일치만 인정 |
| KR-13 | [KRX KIND 시장운영 공지](https://kind.krx.co.kr/external/2026/12/17/000119/20261216003059/99303.htm), [Npay 2026-09-14 KRX 애프터 안내](https://help.pay.naver.com/faq/content.help?faqId=18245) | D1 정규 종가·최종 체결가·고저 범위 구분, 16~20시 KRX after, 연말 예외 달력; 종목별 eligibility/원시 체결 미확증 | 날짜별 rule version 및 정규/장후 상태 계약 우선 |
| KR-02 추가 | [FSC 주식시세정보](https://www.data.go.kr/data/15094808/openapi.do), [KRX Open API](https://openapi.krx.co.kr/) | D1 FSC 공식 문서 실시간 표현에도 D+1 13시 명시; KRX 12/24 신규키 종료·2027Q1 공공데이터 이관 색인, 기존 API 약관 직접 | 연구 원시값 후보 FSC, live KIS/Toss/Kiwoom; 신규 KRX key 의존 금지, 권리/응답 검증 필요 |
| OSS-28 | [KXT](https://github.com/pumpkinredbean/kxt/tree/dcf59d3f744f403b1fd573181264e1bb4074093d) | D2 11파일 MIT(meta), KIS/Toss 공통 DTO/기능 capability/페이지 처리·mock, KIS daily J 한 페이지, session·source time 결측→now 및 OHL/zero 보정, Toss 반복 cursor guard 누락, order 포함 | 부분 계약/transport/테스트 참고, 전체 채택·주문 금지, 실제 응답/권리·정규장 세션 검증 |
| OSS-29 | [krx-openapi](https://github.com/seokhoonj/krx-openapi/tree/e2258d5f200cf26bcc45722cfee754787abab17d) | D2 6파일 MIT(meta), KRX day batch/field catalog/status/redirect key 차단/read-only Claude skill, 기존 종료예정 API 의존 | FSC 후속 adapter 설계 참고, 신규 키/기존 서비스 전체 설치 금지 |


## R3-D3B2B2C4B 국내 원공시·PIT 빈티지 및 공시 수집기 (2026-12-27)
[원문](../empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4B_v0.1_20261227.md). 12/12 현대건설 DART 공식 viewer/실제 iframe 문서 ID, 총 60+60 수치, 24/50 동일단위 비교값 차이. 공식 최초 공개시각 미검증.

| ID | 원천·구현 | 증거·한계 | 판단 |
|---|---|---|---|
| KR-12 추가 C4B | [OpenDART 목록](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019001), [원본](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019003), [약관](https://opendart.fss.or.kr/intro/terms.do) | D1 N 정정포함, date-only, I001/I002, 100/page, ZIP binary, 통상 20k 가변, 무료 원칙·한도/키 제3자 이용 금지; D3 12 공식 viewer body 별도 | 공식 API 우선 local receipt·원문 수집; 원문권리/시간/정정/키 승인 및 실제 응답 전 미채택 |
| KR-14 | [현대건설 DART](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20250122800166), [IR](https://newsroom.hdec.kr/kr/invest/irpt.aspx) | D3 12/12 공식 잠정 본문, D4 24/50 동일 단위 빈티지 차이, 11/12 IR 날짜 2 지연; 단위 공식 헤더 전수/최초시각/chain 미확증 | receipt별 값 보존, 날짜만으로 intraday signal 금지 |
| KR-15 | [FSS DART RSS 과거 이용 안내](https://www.klca.or.kr/KLCADownload/eBook/P8785.pdf#page=2) | D1 2015 관심사 5영업일·최근 50개, 현재 feed 응답/누락/시각 미검증 | 실시간 감지 보조 후보, list backfill·누락/지연 실측 후 |
| OSS-30 | [opendart-client](https://github.com/seokhoonj/opendart-client/tree/a8d0e2b30a37e78323ce916faba0857844dbb5be) | D2 7파일 MIT, typed errors/pagination/raw ZIP/key redaction, test fixtures; missing total_page→1, cap, snapshot consistency 부족 | 1순위 공식 transport 후보, 원장/페이지 completeness·권리 추가, 실행 미실시 |
| OSS-31 | [OpenDartReader](https://github.com/FinanceData/OpenDartReader/tree/7cae2d86ad05e34d4f6cc82d90a5651723288c8c) | D2 6파일 MIT, viewer single/multi/ZIP fixture, list status/timeout/first-file 한계 | 원문 resolver·fixture 보조 후보, 공식 API 우선 |
| OSS-32 | [VolumeQuant](https://github.com/VolumeQuant/quant_py-main/tree/81b4247f0e401e3f619e30439be8b1f96b640c59) | D2 실제 잠정실적 백테스트 3파일; latest-only ticker+period, raw numeric/단위 분리 미발견; 트리 조회 실패·license 미확증 | 반례 및 테스트 아이디어만, 직접 복제 금지 |
| OSS-33 | [OpenProxy MCP](https://github.com/MarcoYou/open-proxy-mcp/tree/ff55a47c352e0c201c4a1d8968e3e89195963b96) | D1 3파일 LICENSE PolyForm Noncommercial, 잠정실적/직전 주간 컨센서스 등 문서, runtime 소스/실응답 미확인 | 동형 제품 요구사항 참고, 채택/권리 미확정 |

## R3-DP0 신규 연구 평가 구현 (2026-12-27)
[연구 원문](../price-drivers/AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md) — P0~P3 중요도별 데이터·정확도 요구 및 기준선 증분 검증. 서비스 인증/시장 데이터 권리 미확증, 원자료 미적재.

| ID | 구현 | 확인 범위 | 판단 |
|---|---|---|---|
| EVAL-01 | [Qlib](https://github.com/microsoft/qlib/tree/8a165037314818e6d6b93dc165841e5582063a74) | D2 8파일, MIT, IC/RankIC·record/LightGBM·train perturbation, CSI300 및 benchmark 정의 차이 | 평가/기록 부분 재사용 우선 후보; 동일 타깃/비용/독립 OOS 그룹 시험·권리 별도 |
| EVAL-02 | [OpenSourceAP/CrossSection](https://github.com/OpenSourceAP/CrossSection/tree/9f053398c4995651d822e90d81526d0644c6f3e5) | D2 9파일, GPL-2, 달력 lag·SUE/Illiquidity/GP/사건창, fillna 및 warm-up 반례 | 수식/테스트 지식 참조; CRSP/Compustat/권리와 빈티지 조건, 직접 코드 편입 보류 |
| EVAL-03 | [DebraBeat partial replication](https://github.com/DebraBeat/Empirical-Asset-Pricing-Via-Machine-Learning/tree/5df850c95d7a9d87a096c57bf1db5bf745a4242d) | D2 6파일, 저장 OLS/NN 결과 및 고정비용, shift/label boundary·fold R²·hardcoded summary·라이선스 미발견 | 단순 기준선 반례 및 방법 참고만, 미실행/독립 재현 아님 |

## R3-DP1 핵심 데이터·달력 감사 (2026-12-27)
[연구 원문](../empirical-validation/AI_INVESTMENT_OFFICE_BASELINE_DATA_AUDIT_R3DP1_v0.1_20261227.md) — 6사/2022~25 5,940 날짜, KOSPI 977 날짜, 가격 라벨 및 시간 민감도. 인증 실응답 0, 원시 O/C/권리/전체 실증 미승격.

| ID | 구현/원천 | 확인 범위 | 판단 |
|---|---|---|---|
| CAL-01 | [exchange_calendars 4.13.2](https://github.com/gerrymanoim/exchange_calendars/tree/dbe38b1f6887434bbdd1a7d2df6ff8f1742a048a), [master](https://github.com/gerrymanoim/exchange_calendars/tree/eb6e13dbd430ab3dfc9770d19a419defa99b626f) Apache-2.0 | D2 XKRX CSAT 목록 4.13.2 2020까지, master 2025까지; XNYS 휴장/조기종료 | 공식 날짜별 clock override/현행 버전·venue 검산 후 사용, future schedule 확증 아님 |
| CAL-02 | [lo2cin4bt static](https://github.com/lo2cin4/lo2cin4bt/tree/0589169b1195118f58709302e6fc0dfb54d9ef2e/rust/lo2cin4bt_core/data/static_calendars) CC BY-NC 4.0 | D2/D3 XKRX/XNYS 파일·manifest·Rust, 날짜 5,940/5,940이지만 2025-11-13 9:00~15:30 vs 브로커 10:00~16:30 | UTC/manifest/coverage 설계 참고, 시간 오류/권리로 데이터 그대로 채택 금지 |
| DATA-QA-01 | [market-data-sanity-checker](https://github.com/pacocartones/market-data-sanity-checker/tree/0fdd6648e1e62734194721b78ab1ee249554776b) MIT | D2 5파일, 5 weekdays gap default·median/runs 차이, cumulative dividend factor 반례 | 검증 rule partial 후보, 단일 세션/tick·PIT 필수 검사 별도, 미실행 |
| KR-06 추가 | [FDR KRX cache 5d2db34](https://github.com/FinanceData/fdr_krx_data_cache/tree/5d2db34e08e9296105f98b2887ddb923bc53501a/data/index/year_ks11) | D3 2022~25 KS11 977/977 달력/형식, 2025-04 Countryeconomy close 22/22 | 시장 가격지수 후보, FDR raw rights 및 open 교차 검증 미완료 |
| KR-IDX-01 | [FSC 지수시세 V3](https://www.data.go.kr/data/15094807/openapi.do) | D1 2020+·3연산·무료 key·D+1 13시·index rename 2024-12-06·endBasDt < 명세·제3자 권리 | 과거 가격/업종 시장 확인 후보; real-time/전일 장전 불가, 인증·rights 미확증 |
| BENCH-01 | [FRED SP500](https://fred.stlouisfed.org/data/SP500) & [Countryeconomy](https://countryeconomy.com/stock-exchange/usa?dr=2025-04) | D3 2025-04 21/21 종가, 가격지수(배당 제외), 표 캡처 2026-12-23 최근 관측, 재배포 제한 | 설명용 price-index 기준선, 총수익/체결/실시간 대체 금지 |
| US-05 추가 | [PlainBacktest NVDA](https://github.com/Sixian-Li/plain-backtest/tree/36adf234a7b98e1bb30356350a9274d33e63f835/data) vs [StatMuse](https://www.statmuse.com/money/ask/nvda-stock-price-history-april-2025) | D3 21 일자 O→C 방향 일치, O/C/V exact 0/21 각각; raw price/rights 불명 | 제한적 ratio/산술 진단, 실거래 가격/량으로 사용 금지 |


## R3-DP1a/D4a price-action·시점 및 신호 배합 진단 (2026-12-27)
[원문](../empirical-validation/AI_INVESTMENT_OFFICE_SIGNAL_DATA_SENSITIVITY_R3DP1A_D4A_v0.1_20261227.md) — 4 repo 19파일, 후보 데이터 4,449 및 독립 대체 산술 6/6, 실제 인증 0/경제 성과 미확증.

| ID | 원천/구현 | 관측 및 한계 | 판단 |
|---|---|---|---|
| CAL-01 추가 | [KRX 2024 KIND](https://kind.krx.co.kr/external/2024/10/31/000086/20241031000185/99303.htm), [KRX 2026 KIND](https://kind.krx.co.kr/external/2026/11/05/000141/20261105000216/99303.htm), 2023 사본/2022 보도·브로커 | D1 2023/24/26 official hours, 2022/25 근거, 2026 after 17–20 | versioned override 후보, 실제 venue/시간·수신 검증 유지 |
| ACTION-US-01 | [OCC NVDA memo](https://infomemo.theocc.com/infomemos?number=54623#page=1), [TickerDB raw sample](https://tickerdb.com/blog/split-adjusted-vs-unadjusted-prices-backtest) | D1 10:1 ex-date, 2 raw bar vendor example vs 당시 보도 close 0.02 차이·2 raw open 독립 0; D3 후보 교란 | 기업행위 P0, raw trade vs total-return 분리. 실제 feed/원주가/권리 미확증 |
| US-EOD-01 | [TickerDB](https://tickerdb.com/docs/ohlcv), [status](https://tickerdb.com/docs/status), [PIT](https://tickerdb.com/docs/data-quality), [MCP](https://tickerdb.com/docs/mcp), [terms](https://tickerdb.com/terms) | D1 3 adjustment, max1000, cursor & null, history tier, daily snapshot cutoff D+1 04 UTC/final 통상 13:30 KST; 개인 분석/AI 조건부, public raw 금지, Pro quota 문서 충돌; 인증 0 | 미국 EOD/PIT 보조 우선 비교, 장중/한국 장전 금지. 데이터/API 비용·권리·source/vintage/실응답 별도 |
| US-RAW-01 | [Massive flat files](https://massive.com/docs/flat-files/stocks/overview?assetClass=stocks&license=personal&name=stocks_basic), [terms](https://massive.com/legal/market-data-terms-of-service) | D1 raw flat files, individual personal conditional; provider/AI restrictions & rights termination cache 삭제 정책, free 과거 2y 색인 | raw 독립 대조 조건부, local retention 및 권리 확인 전 다운로드/AI 전송·계약 금지 |
| OSS-34 | [zipline-reloaded](https://github.com/stefan-jansen/zipline-reloaded/tree/34c3ed763d682a1fde6b9ba9ffa1ff9958b73ff3) Apache-2.0 | D2 4파일 dividend factors/payout/previous session test | action 원장/시점 test 참고, 설치/실행 0 |
| OSS-35 | [yfinance](https://github.com/ranaroussi/yfinance/tree/76a51077463d0d493fd11c6dfb5790d26c01f5c3) Apache-2.0 | D1/D2 4파일 auto_adjust=False split-adjusted, repair 미래 calibration/flag exception | 원주가 대체 금지; 별도 revision provenance와 as-of gate |
| OSS-36 | [stock-indicators-python](https://github.com/facioquo/stock-indicators-python/tree/bb03c97d130f775a969d506cb40a7a3081b04931) Apache-2.0 | D2 5파일 ROC·stdev(price level, not return)·C# delegate·warmup tests | 지표 규격/테스트 참고, volatility return SD 별도; 실행 0 |
| OSS-37 | [tickerdb-python](https://github.com/tickerdb/tickerdb-python/tree/b7d635d8e47bc3429c3b9c9bd21681c238ac4468) MIT | D2 6파일 adjustment, paginated iterator, retry & rate/credits, mocked vs live tests, env key | local read-only SDK/transport 후보, repeat cursor/rights/cutoff/cost guard 별도; 인증 0 |

## R3-B3a/C4C 기대치·가이던스·가치평가 (2026-12-27)

[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_EARNINGS_EXPECTATION_AUDIT_R3B3A_v0.1_20261227.md) — 실제 provider vintage 적격 0/6, 인증 0; 원시 가격·권리·성과 게이트 유지.

| ID | 공급원·구현 | 관측/제약 | 판단 |
|---|---|---|---|
| US-EOD-01/EST 추가 | [TickerDB fundamentals](https://tickerdb.com/docs/fundamentals) | D1 8-K 일부 필드만 먼저 갱신, cash/debt fiscal vintage 혼재, analyst 실제 수집일부터·forward PE ~2026-09-11 및 revenue surprise 2026Q3; adjusted Pro/Commercial | 2023~25 기대치 backfill 금지, prospective EOD 후보; 실제 시점·권리/응답 검증 |
| EST-02 | [OHLC.io](https://ohlc.io/docs/analyst-estimates) | D1 /v2/estimates Pro capability 50 credits/symbol, collection effective_date vs publication as_of, 이미 발표된 period 제외, precise forecast ref time unknown | snapshot 및 vintage 비교 후보, coverage/basis/rights/cost 미확증 |
| EST-03 | [Eulerpool](https://eulerpool.com/financial-data-api/equity-estimates-history) | D1 old endpoint redirect, archived 2024-12-04~, weekday 2026-12-17~, paid PIT $250/mo addon 안내, 무료 색인과 직접 원문 차이 | 2023 전체 미충족, 부분 조사/새 데이터 조건부; 권리/실응답 비용 별도 |
| US-06 추가 | NVIDIA 공식 12 IR + 4/15 SEC 8-K | D3 11/11 매출 guide range 상회, margin 5/5/1, H20 정의 반전; actual company guidance ≠ analyst expectations | 사실·전망·기대·특별손익 개별 필드, 발표 전 immutable provider timestamp 필요 |
| OSS-38 | [gielsss/Post-earnings-announcement-drift](https://github.com/gielsss/Post-earnings-announcement-drift/tree/382a550c7794db4c3f6377ee62b125cbe0990a26) | D2 3파일, BMO/AMC CAR/FF3 + EPS/rev surprise, unknown timing BMO default 및 source 불일치 | 개념/decision log 참고; 권리·코드·실증 미통과 |
| OSS-39 | [dylan-jeon/earnings-surprise-analysis](https://github.com/dylan-jeon/earnings-surprise-analysis/tree/48777624b929b005ab93ff1ccd4e23dd9bf9afea) | D2 3파일, retrospective Yahoo, date normalization, current index, whole-sample winsorize | 연구 방법 참고, E01 PIT·승격 금지 |
| OSS-40 | [efesemerci/Earnings-Prediction-Engine](https://github.com/efesemerci/Earnings-Prediction-Engine/tree/223cf556a460db20616e84171731dff313d779ca) | D2 2파일, walk-forward 36m, forecast combination/IC, NaN→0 | 기준선/배합 연구 개념 참고, 권리·실행·결측 검증 필요 |

## R3-B3b/L 가치·위험 (2026-12-27)

[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_VALUATION_QUALITY_R3B3B_v0.1_20261227.md), 6사 공식 사례/8 산술 검사; 인증 0, 외부 코드 실행 0, 경제 실증 0.

| ID | 공급원/구현 | 관측 | 판단 |
|---|---|---|---|
| US-PIT-02 | [Sharadar fundamentals](https://sharadar.com/fundamentals), [terms](https://sharadar.com/terms) | D1 ARQ/ARY/ART vs MR, daily two ET updates/claimed 24h Form10; $19–39/mo, personal/AI excerpt/no train ≤30d, termination delete or Retained Copy | 미국 장기 PIT 후보, actual per-field availability/rights/Claude Pro 미확증; raw GitHub/AI 전송 금지 |
| US-PIT-03 | [Intrinio](https://product.intrinio.com/documentation/web_api/get_fundamental_standardized_financials_v2), [filing](https://docs.intrinio.com/documentation/web_api/get_filing_by_id_v2) | D1 8K disclosed time, filing/update date/signatures, pagination, Q/TTM/YTD | actual value-level vintage, revisions/price/rights/cost/response 검증 필요 |
| KR official add | [SK hynix KIND](https://kind.krx.co.kr/external/2025/05/15/002125/20250515004980/11013.htm), [현대건설 KIND](https://kind.krx.co.kr/external/2025/05/15/001196/20250515002819/11013.htm), [KB IR](https://m.kbfg.com/IR_new/2025_1/player/vod_kor.html) | D3 자체 산술; CFO/cash/연결/정상화 credit cost 및 CET1 구분 | date-only 및 정정 보존, API 실응답 없음 |
| OSS-41 | [FinanceToolkit](https://github.com/JerBouma/FinanceToolkit/tree/98a105e7c7fc27e7cb2f205cdfe39634da008350) MIT | D2 7파일, model/ratio/quality tests & Claude plugin hosted FMP key | 순수 계산·테스트 후보; hosted key 금지, 권리·runtime 검증 |
| OSS-42 | [StockValuation.io](https://github.com/stockvaluation-io/stockvaluation_io/tree/c506bc1785970fc5a9ad716b04265bde2016362f) Apache-2.0 | D2 10파일, evidence/claims/scenario/provenance validation 및 tests | gate/schema 참고, per-field PIT 미래 source date·Korea/금융 coverage 별도 |
| OSS-43 | [equity-research-skill](https://github.com/rollingSirius/equity-research-skill/tree/3d94e64ff53b325d866ea4bff69ad81a5adca8f5) MIT | D2 7파일, bank/semiconductor KPI 및 DCF/reverse/MC, output checker tests | 방법/계산 참고, capital/reinvestment·MC/threshold 미검증 |
| OSS-44 | [Deutsche-bank-equity-valuation](https://github.com/Chanakya-jamalla/Deutsche-bank-equity-valuation/tree/9e2f3dae481329324109c35c1f5046c31f674d34) MIT | D2 5파일, RI terminal growth 추가 곱; 별도 JS D3 128.5714 vs 129.3740 | 실제 코드 채택 금지, RI/DDM 교차 검산·capital bridge 추가 |

## R3-D4b-1 기술 분석·시점 (2026-12-27)
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_TECHNICAL_TIMING_R3D4B1_v0.1_20261227.md); 4,449 후보가격 기술 진단, raw price/rights gate 유지; 인증·실전 성과 0.

| ID | 공급원/구현 | 관측/판단 |
|---|---|---|
| LIVE-11 | [하나증권 분봉](https://developers.hanaw.com/apis/domestic-stock/quotes/get-candle-minute) | D1 bearer, 1/10/60m, KRX/NXT/SOR, adjusted default vs ORIGINAL, 전/당일, cursor, 진행봉 current; 누적 거래대금. 세션/시각·권리·response·quota 미확증, read-only 대조 후보 |
| LIVE-02 보완 | [Alpaca V2 bars](https://docs.alpaca.markets/us/reference/stockbars), [WS](https://docs.alpaca.markets/us/docs/real-time-stock-pricing-data) | D1 raw vs adjustment, SIP/IEX, asof symbol mapping, updatedBars/correction/cancel. V3 다른 비미국 feed와 혼용 금지. permission/latency·PIT revision 실응답 미확증 |
| TECH-API-01 | [Alpha Vantage RSI](https://www.alphavantage.co/documentation/#rsi) / [Twelve Data](https://twelvedata.com/docs/technical-indicators) | D1 지표 API 후보, raw basis/seed/시점·권리/실응답 미확증; 비교 진단만 |
| OSS-45 | [xgboosted/pandas-ta-classic](https://github.com/xgboosted/pandas-ta-classic/tree/b41de9d6bc17ea058ec3925226aac6f1db964a3a) | D2 5 files, MIT: 표시 vs 인과 shift; lookahead=False; RMA seed; 테스트 참고 |
| OSS-46 | [TA-Lib/ta-lib](https://github.com/TA-Lib/ta-lib/tree/38e2d860eb3e78b446fb041b5aa1a50604433f75) | D2 4 files, BSD-style: pinned main Ichimoku raw output + DisplayShift, RSI flat50; 배포 확인 필요 |
| OSS-47 | [bukosabino/ta](https://github.com/bukosabino/ta/tree/a890410710a6e483c9ba08da7f3dd5089e4b9dff) | D2 3 files, MIT: visual mean fill 및 min_periods, RSI 100/seed 차이; 그대로 채택 금지 |
| OSS-48 | [freqtrade/freqtrade](https://github.com/freqtrade/freqtrade/tree/6649ba69cc8067b7ac8e1ce5091e3cf7a9ca2c34) | D2 3 files, GPL3: lookahead·recursive 검증 설계 참고, 전체 bot/주문/코드 복사 제외 |
| OSS-49 | [GregoryMorse/trendln](https://github.com/GregoryMorse/trendln/tree/82dcb119a667f1a1ef5dd8e5a55624236e56973d) | D2 3 files, MIT: centered extrema, prefix/confirmation gate 필요 |
| OSS-50 | [facioquo/stock-indicators-dotnet](https://github.com/facioquo/stock-indicators-dotnet/tree/c97364b82190d337f417e4a0d4b2ed7363bcc6dc) | D2 2 files, 시리즈/stream 참고, Chikou chart-only, 라이선스 미조회 |
| OSS-51 | [ntalegeofrey/Implementing-the-Ichimoku-trading-strategy-with-Python](https://github.com/ntalegeofrey/Implementing-the-Ichimoku-trading-strategy-with-Python/tree/74f4621a29169a0724df6e3656c414895e97e1b8) | D2 1 files, 예제 반례, 원래 산식·체결 부적격, license 미확인 |
| OSS-52 | [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills/tree/225337af3d8e93b9b093999e91f5a480f6e86d96) | D2 4 files, MIT: Claude chart skill/weekly cutoff/gap validator/revision; arbitrary probability 미채택 FMP key/권리 검증 별도 |

## R3-D4b-1X 기술지표 전체 지도 (2026-12-27)
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_INDICATOR_UNIVERSE_R3D4B1X_v0.1_20261227.md), [전체 인벤토리](../empirical-validation/R3D4B1X_INDICATOR_CATALOG_v0.1.json). 개수는 목록의 원천별 레코드, 경제 증분 아님.

| ID | 공급원·구현 | 판단 |
|---|---|---|
| TECH-API-01 보완 | [Twelve Data](https://twelvedata.com/docs/technical-indicators), [Alpha Vantage MCP](https://mcp.alphavantage.co/), [FMP stable](https://site.financialmodelingprep.com/developer/docs) | D1 category & indicators endpoints, cross-check only, entitlement/가격basis/rights/latency actual unknown |
| LIVE-01 보완 | [KIS](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) | D2 7개 코드: KRX/NXT/통합 호가·체결 J/NX/UN, investor J/NX, 외국계 가집계 vs 외인·기관 추정; 실제 공개/정정/권리 미검증 |
| LIVE-02 보완 | [Alpaca FAQ](https://docs.alpaca.markets/us/docs/market-data-faq) | D1 free IEX single vs SIP, historical 15m delayed 조건, quotes/trades but L2 visibility unknown; raw rights/feed access verify |
| DERIV-01 | [Cboe daily stats](https://www.cboe.com/markets/us/options/market-statistics/daily), [VIX history](https://www.cboe.com/tradable_products/vix/vix_historical_data) | D1 effective 2026-12-14 OI same-day close vs prior date previous close; publication lag/rights separate. Put/Call equity/index/total distinctions and vol terms |
| OSS-45/46 보완 | pandas-ta-classic/TA-Lib | 245 top-level+60 submodules; 259 docs incl math/candles; lookahead & MACD-V/Fractal/CPR audit main release conditional |
| OSS-53 | [LEAN](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e) Apache-2.0 | D2 VP close-binning, tick vs bar VWAP, RVOL clock, breadth/IV/zigzag; price/flow proxy caution |
| OSS-54 | [talipp](https://github.com/nardew/talipp/tree/f65d5460d61e32ea3e3ae265d3b8fc4c664b06b5) MIT | D2 catalogue 57, add/update/remove/purge; streaming parity/correction test |
| OSS-55 | [Tulip](https://github.com/TulipCharts/tulipindicators/tree/be18abb13e075ba866898dcc7cb52399603302a6) LGPL3 | 104 C registrations; 36 math/simple; comparison only pending license/runtime |
| OSS-56 | [Finta](https://github.com/peerchemist/finta/tree/af01fa594995de78f5ada5c336e61cd87c46b151) LGPL3 | 92 uppercase source methods, permission/runtime/accuracy separate |
| OSS-57 | [technicalindicators JS](https://github.com/anandanand84/technicalindicators/tree/7740f17cf681a2b1ace3009f5f396c14cbadf1f1) MIT | Export 121 class/function entries; browser/node candidate, no direct trade |
| OSS-58 | [vectorbt](https://github.com/polakowo/vectorbt/tree/44f994f5a5a897a9fff6a9ae3b625a0c9ef91aea) Apache2+Commons Clause | Factory/research framework only conditional, commercial use restriction |
| OSS-52 보완 | [TraderMonty Claude Skills](https://github.com/tradermonty/claude-trading-skills/tree/225337af3d8e93b9b093999e91f5a480f6e86d96) | breadth/RS/top/exit 9 SKILL/source files. FMP key/rights, heuristic weights, missing reweight/estimated history not calibrated; reusable coverage/provenance/position state |

## R3-D4b-1Y 지표 계산 정의·국면 감사 (2026-12-27)
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_REGIME_INDICATORS_R3D4B1Y_v0.1_20261227.md) 및 [정량 진단](../empirical-validation/R3D4B1Y_REGIME_DIAGNOSTICS_v0.1.json). 기존 OSS-45/46/53 (pandas-ta-classic/TA-Lib/LEAN) 동일 pin, Keltner/Squeeze/SuperTrend/CHOP/ER 실제 source/문서 차이. TA-Lib main 신규 구현 배포 여부 미확인. 29 outputs independent diagnostics; data source rights/real API/financial performance not validated.

| ID | 소스 | 판단 |
|---|---|---|
| OSS-59 | [regime-detector](https://github.com/vivchar2002-cyber/regime-detector/tree/3f2bb8446bad14656637c1057112a4abdeecfbaf) | D2 7파일 MIT. ADX/BBW/Hurst 2/3 및 진단 인터페이스 참고, tie/insufficient stale/MTF availability·vol vs trend 문제; 전체 채택/실행 보류 |
| OSS-60 | [epfl-lasa/changepoint-detection](https://github.com/epfl-lasa/changepoint-detection/tree/4cac1ab497e08cd2f87af38f59c36655461b71c3) | D2 univariate online recurrence+MIT license. O(T²), constant hazard r0 상수의 함정, filtered run length 후보/모델 필요; 직접 실행 및 금융 성과 미검증 |
| OSS-61 | [Sakeeb91/market-regime-detection](https://github.com/Sakeeb91/market-regime-detection/tree/52b2aab9aa088af0f6c8334de9a46dedda43d05b) | D1 README/tree: 계획 위주, 엔진 코드/라이선스 확인 못함, 유보 |


## R3-D4b-2A 실제 수급·거래흐름 — 2026-12-27
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_FLOW_DATA_R3D4B2A_v0.1_20261227.md), [진단](../empirical-validation/R3D4B2A_FLOW_DIAGNOSTICS_v0.1.json), [독립 산술](../empirical-validation/R3D4B2A_FLOW_DIAGNOSTIC_METHOD_v0.1.mjs). D1/D2/D3 제한, API 인증 실응답 0, raw data 및 권리/경제 성과 미확증. 계층 합·실제/추정·stock/flow·체결/호가/거래소·시각·정정/PIT를 계약에 둔다.

| ID | 소스/원천 | 관찰 및 판단 |
|---|---|---|
| LIVE-01 보완 | [KIS 공식 공개 구현](https://github.com/koreainvestment/open-trading-api) — 보고서 pin/파일 참조 | FHPTJ04160001 일별 순매수 J/NX/UN, HHPTJ04160200 장중 추정, FHPTJ04400000 순위 잠정, trade/quote/program WS; H0NXCNT0 sample 62열 호가형 vs Go 46열 test. 실응답에서 field/shape/semantics 확인 전 NXT 체결 격리. |
| LIVE-06 보완 | [Kiwoom 공식 REST](https://openapi.kiwoom.com/) — 보고서 pin/파일 참조 | ka10059/63/66 투자자·장중·장마감; ka10051 업종 enum 차이; 0B trade, 0C price, 0D quote, 0w program, ka10025. 인증/시각/가집계/권리 대조 필요. |
| LIVE-02 보완 | [Alpaca](https://docs.alpaca.markets/docs/real-time-stock-pricing-data), [alpaca-py](https://github.com/alpacahq/alpaca-py/tree/7f6f4db0c728533ed5d0efb220030bb1bdae8ac5) | SDK IEX default; SIP/IEX 다른 coverage, latest trade odd-lot 제외, trade/quote/updatedBars 및 feed/condition/정정·권리 gating. 투자자별 분류 아님. |
| FLOW-01 | [Databento](https://databento.com/docs/schemas-and-data-formats), [SDK](https://github.com/databento/databento-python/tree/ecbe69f5259645d1bc126a330a0049bdecf4533d) | MBP-1/MBP-10/MBO·event time/receive, venue와 entitlement 조건; 비용/권리/가용성/API 미실측, true OFI/depth 조건부. |
| FLOW-02 | [SEC Form 13F](https://www.sec.gov/divisions/investment/13ffaq), [FINRA short sale volume](https://www.finra.org/finra-data/browse-catalog/short-sale-volume-data) | 보유 공개 지연과 거래량 데이터, short volume ≠ short interest; 외국인/기관 실시간 순매수 대체 불가. |
| OSS-62 | [pykrx](https://github.com/sharebook-kr/pykrx/tree/edc8a806874b394f7443088f7a6f1d196d546ab2) | D2 schema·D3 3 fixture산술, 78 identity/18 leaf/18 기관7; 집계+세부 중복 제거, current KRX 서비스/권리/시각 미확증. |
| OSS-63 | [bamjun/kiwoom-rest-api](https://github.com/bamjun/kiwoom-rest-api/tree/b31599093bf5f5598db10f2f81566f681b09f401) | D2 typed wrapper 후보; 공식 enum/response/continuation 및 실응답 교차 시험. |
| OSS-64 | [kenshin579/korea-investment-stock](https://github.com/kenshin579/korea-investment-stock/tree/e7c8440571907c9a5c45e30c07a617f7d7635960) | D2 Go WS schema/fixture, NXT trade 46 vs quote 65; official sample difference, version/payload 확인 필요. |
| OSS-65 | [GasparCoquet/order-flow-imbalance](https://github.com/GasparCoquet/order-flow-imbalance/tree/90ebf803b7f4f7b1b5246b339d492185e11c490c) | D2 OFI feature/test, ordered events·book scope 필수; 수익성 전이/실시간 신호 미검증. |
| OSS-66 | [Nicolas-Formenton/trade-classification-bars](https://github.com/Nicolas-Formenton/trade-classification-bars/tree/abad71088a85b58755c3da5a28bb7247a3657b56) | D2 trade classification 실증 구조 참고; 단순 tick-based proxy를 주체/true aggressor로 승격 금지, 채택 유보. |
| KR-05 보완 | [chanrran/stock_db](https://github.com/chanrran/stock_db/tree/3de942c0487072f9d876b2baa684bd5f478ca2da) | D2 loader detail→aggregate fallback alias/zero fill·D3 후보 2,193일: leaf identity, foreign alias/close×volume, 격리 및 raw 재배포 금지. |
| OSS-52/45 보완 | TraderMonty Claude Skills 및 pandas-ta-classic (보고서 pin) | D2 breadth schema, breakout denominator/coverage, OHLCV volume proxies; 별도 D4b-2B/PIT·증분 성과 gate. |


## R3-D4b-2B 시장 폭·상대강도·가격 분포/PIT (2026-12-27)
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md) 및 [진단](../empirical-validation/R3D4B2B_BREADTH_DIAGNOSTICS_v0.1.json), [검산](../empirical-validation/R3D4B2B_BREADTH_DIAGNOSTIC_METHOD_v0.1.mjs). 외부 16/GitHub 15 질의, 10 repo/52 파일, 4 파일 실패, auth/live results 0. Raw/rights/market session/economic effects unverified. 공급원·지표 선택은 비용/손익/위험·정확도 우선 및 독립 검증 후.

| ID | 실제 근거 | 관찰과 판단 |
|---|---|---|
| LIVE-01 보완 | [KIS FHPUP02100000](https://github.com/koreainvestment/open-trading-api/blob/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_stock/inquire_index_price/chk_inquire_index_price.py) | D2 상승/하락/상하한/보합 count. 해당 분류 포함 여부 및 index/venue/session 체결권리 검증 후 사용 |
| LIVE-06 보완 | [Kiwoom 공식 REST](https://github.com/Kiwoom-Securities/Kiwoom-REST-API/tree/9234fda16a6631588e210a608cabf66186dc40ef) | D2 ka20001 업종 count+value, ka10025 부분 매물대 시장 screening 50–300일/price band/거래소. full profile/actual VP 대체 금지, pagination/실응답 대조 |
| 기존 하나 공급원 보완 | [하나 업종 시간대별 등락종목수](https://developers.hanaw.com/apis/domestic-market/indices/get-index-advance-decline) | D1 cursor 및 정규/예상체결 구분, live/권리 확인 필요 |
| LIVE-02/FLOW-01 보완 | [Alpaca bars](https://docs.alpaca.markets/us/reference/stockbars), [Databento OHLCV](https://databento.com/docs/schemas/ohlcv) | D1 SIP/IEX/pagination/asof metadata not universal membership; actual trade value/volume/feed and corrections; OHLCV schema no full VP, exact trade feed conditional |
| PIT-BR-01 | [KRX 지수 정보](https://data.krx.co.kr/contents/RDC/DATAINFO/sub/indices.jsp), [정기변경 공지](https://data.krx.co.kr/contents/MMC/NOTI/noti/MMCNOTI003.cmd) | D1 index license/product and reconstitution/float notice listing, actual historical/published/availability time, rights separate |
| PIT-BR-02 | [Norgate](https://norgatedata.com/data-package-faq.php), [Algoseek](https://algoseek.com/dataset/us-equities-index-components/), [Siblis](https://siblisresearch.com/data/historical-component-changes/) | D1 PIT membership candidates; Norgate no announcement dates, Algoseek stated market/index scope & possible proxies, Siblis announcement/effective claimed. price/coverage/entitlement/actual fixture not verified |
| OSS-67 | [FinanceToolkit](https://github.com/JerBouma/FinanceToolkit/tree/98a105e7c7fc27e7cb2f205cdfe39634da008350) | D2 true breadth function and tests, own-close gap global bfill prefix issue; license paths not read. Definition/fixture comparison only |
| OSS-53 보완 | [LEAN](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e) | D2 6 files, tick vs HLC3/OHLC4 VWAP, close-bin VP; actual vs proxy and calendar/zero vol/tie |
| OSS-68 | [us-relative-strength](https://github.com/dopawire/us-relative-strength/tree/b189ce2d239011d8dc847eadf48e26f48e2a2851) | D2 MIT 8 files, existing sector/rank/breadth/regime/swing/track workflow, dated backfill uses current classification and missing delisted. Reuse ideas, no past scores adoption; PIT/freshness/rights |
| OSS-52 보완 | [TraderMonty Claude Skills](https://github.com/tradermonty/claude-trading-skills/tree/5e852317f0279f147a1d463060fb38710b1b8a7b) | D2 CSV provenance/coverage/latest health composite, auxiliary asof unverified. Weights and live rights not validated |
| OSS-69 | [n100tickers](https://github.com/jmccarrell/n100tickers/tree/e8eb37cb588733606e236d4e3045dfa04daef10d) | D2 code/test + D3 2026 12 event/17 adds/removes; MIT code date semantics, publication time/official/rights pending |
| OSS-70 | [deanfi-data](https://github.com/DeanFinancials/deanfi-data/tree/f7c91835a817b28c53c918e1bdda8f6f4700e8a2) | D3 public aggregate arithmetic 500/60 count-volume differences, rights/PIT/original unknown. Quarantine; schema reference |
| OSS-71 | [order-flow](https://github.com/kasyap1234/order-flow/tree/2776a7fc128daf559acbfb0e0de0d95912aa9e5b) | D2 dynamic rounded bins/tick direction; license inaccessible, no source reuse until verified. |
| OSS-72 | [skill-backtest-overfit](https://github.com/quantskills/skill-backtest-overfit/tree/c6c01622193d85340e156bd6fc5c16f1808f8a01) | D2 GPL3 code; DSR/PBO/PSR concepts, all trial log, OOS tie/nonfinite, synthetic fallback, orthogonal holdout. Reference only; no code copy; no real performance. |


## R3-D4b-3 파생상품/옵션 원천 보완 (2026-12-27)

[상세 근거·진단](../empirical-validation/AI_INVESTMENT_OFFICE_DERIVATIVES_R3D4B3_v0.1_20261227.md). 인증/실제 시간/권리/API/경제 성과 미확증.

| ID | 공급원·공개 구현 | 관측 및 조건 |
|---|---|---|
| LIVE-01 보완 | [KIS 공식 국내 파생 TR](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0/examples_llm/domestic_futureoption) | D2 board FHPIF05030100/05030200, expiry FHPIO056104C0, FHMIF10000000, 일/분 030201/030202, 4 WS 213/213 key set; OI asof, 실제 participant flow separate. HHDDB95030000 해외 미결제추이 수량/증감/기준일/CTS, 원천/정의 미확증. |
| LIVE-02 보완 | [Alpaca chain](https://docs.alpaca.markets/us/reference/optionchain), [SDK](https://github.com/alpacahq/alpaca-py/tree/7f6f4db0c728533ed5d0efb220030bb1bdae8ac5) | D1/D2 OPRA vs indicative; quote/trade/IV/Greeks snapshot와 OptionContract open_interest_date/expiry/style/mult/deliverables 별도, pagination/권리/quote alignment. |
| LIVE-11 보완 | [하나 국내 선물옵션 일봉](https://developers.hanaw.com/apis/domestic-derivatives/quotes/get-candle-daily) | D1 daily read-only 후보, 실제 옵션 체인/Greeks/주체/세션/권리 검증 필요. |
| FLOW-01 보완 | [Databento statistics](https://databento.com/docs/schemas/statistics), [symbology](https://databento.com/docs/conventions/symbology?lang=python) | D1/D2 ts_ref/event/receive, mapping interval, 전일 rank, OI publication lag, futures/options datasets 및 권리 별도. |
| DERIV-01 보완 | [Cboe daily](https://www.cboe.com/markets/us/options/market-statistics/daily), [OCC OI](https://www.theocc.com/market-data/market-data-reports/other-market-data-info/batch-processing/daily-open-interest), [VIX methodology](https://cdn.cboe.com/resources/indices/governance/Volatility_Index_Methodology_Cboe_Volatility_Index.pdf) | D1/D3 12/14 OI basis change; volume/OI PCR 분리, 3 subgroup discrepancy/date unknown, 격리. VIX 2019 sample 13.69, actual current value/rights 미검증. |
| DERIV-02 | [CFTC release 9336-26](https://www.cftc.gov/PressRoom/PressReleases/9336-26), [PRE TFF](https://publicreporting.cftc.gov/stories/s/TFF-Futures/98ig-3k9y/), [TFF static](https://www.cftc.gov/dea/futures/financial_lf.htm) | D1/D3 12/16부터 주2회·holiday schedule; asof 12/21 23행 21 exact/2 consolidated residue, multiplier normalization; 공개 시점·vintage·포지션과 flow 분리. 선정/실시간 아님. |
| DERIV-03 | [CME volume/OI](https://www.cmegroup.com/market-data/volume-open-interest.html), [continuous](https://www.cmegroup.com/market-data/cme-group-continuous-price-series.html) | D1 preliminary/final, raw/continuous and roll mapping, front vs active; source/rights/settlement timestamps. |
| DERIV-04 | [KRX 파생 통계](https://data.krx.co.kr/contents/MDC/EASY/main/MDCEASY011.jsp), [옵션 명세](https://open.krx.co.kr/contents/OPN/01/01040202/OPN01040202.jsp) | D1 spread/contract units, night trade-date rule, expiry/multiplier. 실제 API/외국인·기관 선물옵션 분류 접근 미확증. |
| DERIV-05 | [Cboe DataShop](https://datashop.cboe.com/option-quote-intervals) | D1 historical interval options/optional IV+Greeks, coverage/rights/purchase/latency unverified. |
| OSS-73 | [meixler/vix](https://github.com/meixler/vix/tree/5fc448b75016334b3cc41b978ce09626cc2ffec2) | D2/D3 past VIX fixture 313 strikes, 13.69; exact-F K0 strict defect, README MIT/actual LICENSE 404, code reuse hold. |
| OSS-74 | [vollib](https://github.com/vollib/py_vollib/tree/11f2058f709328339e3906d99cb04ff41af97776) | D2 MIT Black/BSM IV inverse/bounds+Greeks, fixture/test candidate; actual model/units dependency/market benchmark. |
| OSS-75 | [cot_reports](https://github.com/NDelventhal/cot_reports/tree/3a96210386e4523f4dccd90407b7e06f812e9a01) | D2 MIT historical API archive parser; legacy weekly doc now stale, release/vintage and duplicate guard. |
| OSS-76 | [Gammagrid](https://github.com/gammagrid/gammagrid/tree/8b7fedbc0986d8feea43f607207b2568599e349f) | D2 AGPLv3 core/collector/freshness/PCR/GEX shape; call+/put− assumption, actual dealer sign unknown. Definitions only; no code copy. |
| OSS-77 | [options-pricing-dashboard](https://github.com/joshuakarat/options-pricing-dashboard/tree/b00754822cc1342bad5dac76fe1fe756d3c50f0a) | D2 MIT model/test, yfinance fallback/data rights/actual timestamps unsuitable without validation. |
| OSS-53 보완 | [LEAN](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e) | D2 continuous raw mapping, rollover event, open-interest selection; execution raw vs analysis normalized; PIT mapping required. |

## R3-B3c/M1 매크로 외부 정보와 PIT (2026-12-28)

[상세 근거](../empirical-validation/AI_INVESTMENT_OFFICE_MACRO_PIT_R3B3CM1_v0.1_20261228.md) [진단](../empirical-validation/R3B3CM1_MACRO_DIAGNOSTICS_v0.1.json). 실제 인증/수신 시각/권리/경제적 증분 성과 미확증. API 공급원과 재사용 후보의 조건부 등록이다.

| ID | 공급원·공개 구현 | 관측 및 조건 |
|---|---|---|
| MACRO-01 | [FRED v1](https://fred.stlouisfed.org/docs/api/fred/series_observations.html), [ALFRED](https://alfred.stlouisfed.org/), [v2](https://fred.stlouisfed.org/docs/api/fred/v2/release_observations.html) | D1/D2 vintage/output_type/offset, date-only history; release != availability, v2 mixed generation, third-party rights. |
| MACRO-02 | [BEA](https://www.bea.gov/news), [BLS API](https://www.bls.gov/developers/), [RTDSM](https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/real-time-data-set-for-macroeconomists) | D1/D3 official archives/time, BEA Q2 revision +54d release delay case; actual receipt not measured. |
| MACRO-03 | [ECOS](https://ecos.bok.or.kr/api/), [KOSIS](https://kosis.kr/openapi/) | D1/D3 BOK 1.2→1.3 date-only, current observation query not PIT, archive capture, rights and completeness. |
| MACRO-04 | [관세청](https://www.customs.go.kr/), [공공데이터포털](https://www.data.go.kr/) | D1/D3 10/20d provisional, working-day adjustment, HS/country product links, corrections and rights. |
| MACRO-05 | [Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates), [H.10](https://www.federalreserve.gov/releases/h10/), [NY Fed SOFR](https://www.newyorkfed.org/markets/reference-rates/sofr) | D1 official rates/fx schedule, statistical end-of-day/weekly publication != live market quotes. |
| MACRO-06 | [EIA](https://www.eia.gov/opendata/), [BIS](https://data.bis.org/), [ECB](https://data.ecb.europa.eu/), [OECD](https://data-explorer.oecd.org/) | D1 structured data/SDMX and schedules; release vintage/rights/entitlements. |
| MACRO-07 | [TE PIT](https://docs.tradingeconomics.com/economic_calendar/point-in-time/), [GDPNow](https://www.atlantafed.org/cqer/research/gdpnow), [SF Fed USMPD](https://www.frbsf.org/research-and-insights/data-and-indicators/us-monetary-policy-event-study-database/) | D1/D3 docs sample; forecast vs model vs actual, pre-release timestamp not established (0/3 sample eligible), separate FOMC statement/press window. |
| OSS-78 | [fredapi](https://github.com/mortada/fredapi/tree/d0a0ba3001ebbbceafdcbdd3eb23828f0537cdff) | D2 asof returns multiple revisions; single HTTP page; Apache-2. Source file details in diagnostics; no execution or copy. |
| OSS-79 | [pyfredapi](https://github.com/gw-moore/pyfredapi/tree/6d924602bfa5e18af6630f4bb272fb5181268c0b) | D2 typed params/release; MIT; pagination/time verification. Source file details in diagnostics; no execution or copy. |
| OSS-80 | [PIT builder](https://github.com/louissll/us-macro-pit-database-builder/tree/318ee35e6fd8cbdf0f9156b5e23d0d2a92001581) | D2 DuckDB asof/date-only, pagination stop and release heuristic; MIT. Source file details in diagnostics; no execution or copy. |
| OSS-81 | [ECOS-MCP](https://github.com/MirDraco/ECOS-MCP/tree/8fc9a68904f255f33e995f989957db2e5436f559) | D2 100-row cap, default 24h cache, license pending. Source file details in diagnostics; no execution or copy. |
| OSS-82 | [R ecos](https://github.com/seokhoonj/ecos/tree/b2a0e5c97fbb11cfbf720fb252a4699bcc8dcbdf) | D2 table metadata, HTTP key risk, license pending. Source file details in diagnostics; no execution or copy. |
| OSS-83 | [Cluefin](https://github.com/kgcrom/cluefin/tree/d82f384bd81766a24ff74c58301b9ab5d5cb7ab0) | D2 HTTPS bounded pages, incomplete empty page guard, license pending. Source file details in diagnostics; no execution or copy. |
| OSS-84 | [k-skill](https://github.com/NomaDamas/k-skill/tree/7dc32b1d5399e9ab6b45d00091cb772bd8abb124) | D2 ECOS Claude wrapper, sample limit/rights pending. Source file details in diagnostics; no execution or copy. |
| OSS-85 | [nowcasting-kr](https://github.com/minkeymouse/nowcasting-kr/tree/cd95a323f9154ef9afac96888d924942d907b069) | D2 DFM and bfill/fit scope leakage tests. Source file details in diagnostics; no execution or copy. |
| OSS-86 | [fred-mcp-server](https://github.com/stefanoamorelli/fred-mcp-server/tree/cb1db30d6080df1ce24e6e6b193a67ea92a39fc2) | D2 AGPL, asof timing schema gaps. Source file details in diagnostics; no execution or copy. |
| OSS-87 | [Trading Economics SDK](https://github.com/tradingeconomics/tradingeconomics-python/tree/491eb5e26de0302416e2733ec709fc3bbeb58c45) | D2 GPL, calendar docs and historical forecast entitlement pending. Source file details in diagnostics; no execution or copy. |
| OSS-88 | [TraderMonty](https://github.com/tradermonty/claude-trading-skills/tree/9d63d606f18b5c76aaf521597ddaa461a88db3d5) | D2 MIT, schema/provenance reusable, fixed weights not evidence. Source file details in diagnostics; no execution or copy. |
| OSS-89 | [macro-nowcasting](https://github.com/jainammehta1215/macro-nowcasting/tree/e1826a235ead2b481b1dd1ea9e185c21666c544e) | D2 revised data and future interpolation; no adoption. Source file details in diagnostics; no execution or copy. |
| OSS-90 | [macro-regime-sector-rotation](https://github.com/shuklavaibhavv/Macro-regime-sector-rotation/tree/4d3d781191546056fcb6ba23c56b5edc34fb76e2) | D2 TLS verification disabled, revised data, reject direct usage. Source file details in diagnostics; no execution or copy. |
| OSS-91 | [situation-aware-llm-twins](https://github.com/jerrydzj/situation-aware-llm-twins/tree/b7e7d40c3060e93cc4a0d460b1f305bb6dbc7ae2) | D2 one ALFRED file, vintage chunk/pagination, license pending. Source file details in diagnostics; no execution or copy. |

## R3-B3c/M2 기업 노출·산업 구조·이벤트 (2026-12-28)

[연구](../empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_MACRO_EXPOSURE_R3B3CM2_v0.1_20261228.md) [진단](../empirical-validation/R3B3CM2_EXPOSURE_DIAGNOSTICS_v0.1.json). Actual API/market price/receipt, rights, economic performance unverified. D1/D2 official docs/code and D3 official fact arithmetic.

| ID | 공급원·공개 구현 | 관측 및 조건 |
|---|---|---|
| EXP-01 | [SEC XBRL](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) | Standard tag/whole entity companyfacts; original filing dimensions/custom/axis required. Keyless described; actual call not verified. |
| EXP-02 | [BOK IO](https://www.bok.or.kr/portal/bbs/B0000501/view.do?menuNo=201264&nttId=11064895), [ECOS](https://ecos.bok.or.kr/api/) | 2024 reference released 2026-09-21; official structural workbook link, not downloaded; vintage cutoff. |
| EXP-03 | [BEA I-O](https://www.bea.gov/itable/input-output), [API](https://apps.bea.gov/api/) | Make/use/import, direct/total requirements, annual updates, key/table/metadata; not firm-level or price sensitivity. |
| EXP-04 | [Census trade](https://www.census.gov/data/developers/data-sets/international-trade.html), [Korea Customs HS-country](https://www.data.go.kr/data/15100475/openapi.do) | Year-vintage official concordance, separate import/export/HS/NAICS; trade aggregate!=issuer revenue. |
| EXP-05 | [EIA jet fuel](https://www.eia.gov/dnav/pet/hist/leafhandler.ashx?f=m&n=pet&s=eer_epjk_pf4_rgc_dpg), [API dashboard](https://www.eia.gov/opendata/browser/petroleum/pri/spt) | 12/23 monthly publication latest November; Q3 equal-month mean vs DAL realized difference 13pp. Live spot/realized distinction. |
| EXP-06 | [FDIC BankFind](https://api.fdic.gov/banks/docs/) | Institution financial JSON/CSV, public key not required per docs, not consolidated BHC. |
| OSS-92 | [IndEcol/pymrio](https://github.com/IndEcol/pymrio/tree/0c491bbd66ad0e9fc7bffeecb190e245ac172243) | D2 LGPL3 IO math, zero handling/label alignment. |
| OSS-93 | [open-risk/leontief](https://github.com/open-risk/leontief/tree/71f62d0dd88aaa0240777f9cd8deead4c81f1a20) | D2 GPL3 C++ I/O, diagonal inverse and condition. |
| OSS-94 | [harvard-growth-lab/hscode-mapping](https://github.com/harvard-growth-lab/hscode-mapping/tree/cdbb054dee91bca70da632a6bb7b2064ea2b516a) | D2 MIT semantic HS retrieval, external model/DB, not official concordance. |
| OSS-95 | [LemaireJean-Baptiste/eventstudy](https://github.com/LemaireJean-Baptiste/eventstudy/tree/f2537304b6e3f8eff369bc493ab5a80fd19aac0f) | D2 GPL3 event study AR/CAR/date window, group/time gate. |
| OSS-96 | [0xfdf/toraniko](https://github.com/0xfdf/toraniko/tree/253ce7044ef33eb718e671e9f918a88ba5fa3350) | D2 MIT factor attribution, inner join retention/size/PIT. |
| OSS-97 | [dgunning/edgartools](https://github.com/dgunning/edgartools/tree/fae502bcbdf8d729dc8fa99dafc65c7484afd6bd) | D2 MIT segment/axis/signature/reconciling, original filing. |
| OSS-98 | [py-econometrics/pyfixest](https://github.com/py-econometrics/pyfixest/tree/a140616a9f5603eb055d8e629fa5a839c498faeb) | D1 MIT docs only, estimator paths failed. |
| OSS-99 | [bashtage/linearmodels](https://github.com/bashtage/linearmodels/tree/fce0e34a202d76ad61269b407d9c8507be2d8b58) | D2 BSD-style panel and clustered inference, time/identification. |
| OSS-100 | [cyanheads/secedgar-mcp-server](https://github.com/cyanheads/secedgar-mcp-server/tree/9b6369bbafec0b1579bfd89499fc1e1c7ae52c14) | D2 Apache2 filing facts MCP with grouping/pagination. |
| OSS-101 | [inferentica/business-kpi-extractor](https://github.com/inferentica/business-kpi-extractor/tree/5cb53d8fd98229b26a61f83810eb32a71127aef5) | D2 limited KPI checks, license unresolved, external DeepSeek, design only. |

## D4c-1 거래정책·실행 기술 감사 (2026-12-28)
[회차](../empirical-validation/AI_INVESTMENT_OFFICE_TRADE_POLICY_R3D4C1_v0.1_20261228.md) · [파일/버전/질의/합성 결과](../empirical-validation/R3D4C1_POLICY_DIAGNOSTICS_v0.1.json). 기존 registry ID 중복이 아닌 이번 용도별 cross-reference. 코드·권리·시장 rule/actual feed/실행/경제성과 gate 유지.

| ID | 원천/구현 | 이번 발견 및 이용 판단 |
| --- | --- | --- |
| EXEC-01 | [KIS 공식 REST/WS](https://apiportal.koreainvestment.com/apiservice), [전략 빌더](https://apiportal.koreainvestment.com/toolkit-strategy), [pinned 코드](https://github.com/koreainvestment/open-trading-api/tree/f098dc73cd418042d74f3c09c8dc6b80ee50f6a0) | D2 .kis.yaml/DSL/LEAN, daily adjusted J/WS tick quote·fills; 일봉 종가 stop/entry reference, 3 tick band 불일치와 latest image, license path 실패. 재사용 조건부; 실제 인증/권리/주문 미실시. |
| EXEC-02 | [KRX 호가단위](https://regulation.krx.co.kr/contents/RGL/03/03010100/RGL03010100T3.jsp), [단일가 배분](https://regulation.krx.co.kr/contents/RGL/03/03010202/RGL03010202.jsp) | 공식 rule 발췌, 2k/5k/20k/50k/200k/500k bands; 단일가 상/하한 예외. 기간·자산별 rule version 및 정규/시간외 분리 필요. |
| EXEC-03 | [SEC stop](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15), [Alpaca orders](https://docs.alpaca.markets/us/docs/orders-at-alpaca) | D1 gap, limit nonfill, bracket activate full fill, OCO race/partial sibling. 미국 규칙, 한국/다른 broker 확인 필요. |
| EXEC-04 | [QuantConnect/Lean](https://github.com/QuantConnect/Lean/tree/b8e3449b351389bdec58cd12b4c8995c02cef98e) | D2 Apache2 stop gap/quote/slippage, independent event candidate |
| EXEC-05 | [freqtrade/freqtrade](https://github.com/freqtrade/freqtrade/tree/f4941aaaa996008e721d07fa2319a82e1a92ee60) | D2 GPL3 crypto bar/exit assumptions; policy reference |
| EXEC-06 | [polakowo/vectorbt](https://github.com/polakowo/vectorbt/tree/10651f528223db7f843ffeb3040730846972d0c7) | D2 Apache2+Commons Clause portfolio stop/one-order, batch screening |
| EXEC-07 | [kernc/backtesting.py](https://github.com/kernc/backtesting.py/tree/ca2e2611621e472542ba90f7243a1fa06a7d7108) | D2 AGPL3 next-open/contingent ambiguity, small cross-check |
| EXEC-08 | [mementum/backtrader](https://github.com/mementum/backtrader/tree/b853d7c90b6721476eb5a5ea3135224e33db1f14) | D2 GPL3 gap/next open/filler, cross-check |
| EXEC-09 | [nautechsystems/nautilus_trader](https://github.com/nautechsystems/nautilus_trader/tree/837e7261b05f3161ab2bf9a5f2080ce219a42c2d) | D1/D2 LGPL3 bar/config heuristic; matching path fail |
| EXEC-10 | [edtechre/pybroker](https://github.com/edtechre/pybroker/tree/5bc95932303aaf2df8303ddcdcf1c522b7a39744) | D2 Apache2+Commons Clause stops/portfolio |
| EXEC-11 | [mchiuminatto/triple_barrier](https://github.com/mchiuminatto/triple_barrier/tree/2fc5f70abb3bd9b0910d14a35f3238cfe5e718e0) | D2 MIT first price/time barrier; ties |
| EXEC-12 | [baobach/mlfinpy](https://github.com/baobach/mlfinpy/tree/ab46f6447599d6d713578a9de5b825e5079e0a9f) | D2 MIT close paths labeling, not fill |
| EXEC-13 | [nkaz001/hftbacktest](https://github.com/nkaz001/hftbacktest/tree/5f3ec40b2afb764e0fea112f941ed85523ef4e88) | D2 MIT queue/partial replay, no impact |
| EXEC-14 | [marketcalls/vectorbt-backtesting-skills](https://github.com/marketcalls/vectorbt-backtesting-skills/tree/91b26b9e5e9d0be12132ebac39bc93d04fa32f6b) | D2 Claude Skill/shift examples, license unresolved |
| EXEC-15 | [charlieyanhx/exitkit](https://github.com/charlieyanhx/exitkit/tree/f265f773d185c812854c48f179f8df2b8fc8a2aa) | D2 MIT percentage/trailing exit |
| EXEC-16 | [yuyongkim/probably-alpha](https://github.com/yuyongkim/probably-alpha/tree/e6501b38e2a82e21677013471f6e117921d1bbfb) | D1 README code/license unresolved |
| EXEC-17 | [val1813/whichfirst](https://github.com/val1813/whichfirst/tree/6cdcd973783c3fe69044f74d06e9ac48e8c745c2) | D1 MIT ambiguity set; code search fail |

## R3-D4c-2 추가 — 체결/비용·검증 (2026-12-28)

[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_EXECUTION_VALIDATION_R3D4C2_v0.1_20261228.md) / [진단·원천 핀/검색기록](../empirical-validation/R3D4C2_EXECUTION_DIAGNOSTICS_v0.1.json). 실제 엔진/권리/API 실행 0. 기존 EXEC-01/04/07/08/12를 교차감사(정확한 커밋은 JSON). 새/변경 asset:

| ID | 원천·핀 | 판단 |
|---|---|---|
| EXEC-18 | [purgedcv](https://github.com/eslazarev/purged-cross-validation/tree/52b4f640245be8a527473c960104eb30d6121f62) | D2 MIT, _purge half-open/disjoint, walk-forward, PBO strict/average tie, DSR/PSR; 조건부 부분 재사용 우선. 실제 시행/라벨 availability/단위 및 dependency 권리 검증 필요 |
| EXEC-19 | [pypbo](https://github.com/esvhd/pypbo/tree/4d723f06498267a2a6280cb9d7d5649348e961d1) | D2 GPL3 average ranks inclusive; 참조만 |
| EXEC-20 | [skill-backtest-overfit](https://github.com/quantskills/skill-backtest-overfit/tree/c6c01622193d85340e156bd6fc5c16f1808f8a01) | D2 GPL3 PBO max tie rank/DSR fallback/자동 판정, AI workflow 참고만. Claude Pro 단독 계산/자동 승인 금지 |
| EXEC-21 | [KRX 현행](https://regulation.krx.co.kr/contents/RGL/03/03010100/RGL03010100T3.jsp) / [2023 호가단위 시행 안내](https://www.hanwhawm.com/main/common/common_file/fileView.cmd?category=1&dir=notice%2F2023%2F01&file=20230112092954506.pdf&store=20230112092954506.pdf) | D1 2023-01-25 effective tick, date+instrument+venue rule table, prior KOSDAQ/특수상품 미확인 |
| EXEC-22 | [세법 2026](https://www.law.go.kr/lsInfoP.do?lsiSeq=282431&viewCls=lsRvsDocInfoR) / [NABO](https://korea.nabo.go.kr/board/file/down.do?fid=33319156#page=421) | D1 2022–26 한국 일반 주식 sell tax, KOSPI 농특세 포함; 실제 brokerage fee separate |
| EXEC-23 | [SEC §31](https://www.sec.gov/rules-regulations/fee-rate-advisories/2026-2) / [FINRA TAF 4Q pause](https://www.sec.gov/files/rules/sro/finra/2026/34-106409.pdf#page=1) | D1 effective dates; 실제 소비자 pass-through 및 후속 공지 미확인 |
| EXEC-24 | [PBO](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf) / [DSR](https://davidhbailey.com/dhbpapers/deflated-sharpe.pdf) | D1 논문 원문, PBO/DSR 시간순 OOS 보완 및 trial ledger; 실제 경제성 근거 아님 |

KIS period FID_ORG_ADJ_PRC=0 수정 설명; daily endpoint/legacy 상충 → endpoint·TR ID별 raw split test. REST/WS actual capture·fees/rights 필요. LEAN generic Base customs EndTime 시간/always-open fallback/ImmediateFillModel, KIS runtime latest 미핀; D2 조건부 원천 가설 및 P0 trace 필수. 실제 시장 성과와 독립 arithmetic 18/18 분리. 

## R3-D4c-3A 역사자료 실증 1차 (2026-12-28)

[원문](../empirical-validation/AI_INVESTMENT_OFFICE_HISTORICAL_REPLAY_R3D4C3A_v0.1_20261228.md) / [원천 SHA·진단](../empirical-validation/R3D4C3A_HISTORICAL_REPLAY_AGGREGATES_v0.1.json) — 실제 historical adjusted OHLC 제한 replay 29 자산/6,032 tests, 원시 데이터 재배포 없음. 현재 시장 데이터/원주가 및 실행 적합성 미검증.

| ID | 원천 | 판단 |
|---|---|---|
| HIST-01 | [Kaggle Boris](https://www.kaggle.com/borismarjanovic/price-volume-data-for-all-us-stocks-etfs/) / [masaok pinned mirror](https://github.com/masaok/kaggle-boris-huge-stock-market-dataset/tree/3397c3fddd868ddf3d6539c302771dba2ccc788d) / [neo pinned mirror](https://github.com/neo-zhao/CMSC320_Final_Tutorial_Huge_Stock_Market_Dataset/tree/8c717d3e937d247f7c64918880b7e2cf49df280a) | 제공자 CC0 소유 주장, 29 primary files 실제 조회+3 mirror 동일 SHA, 2017-11-10 종료, split/dividend adjusted. 3 anomaly dates, survivorship·raw/권리 제한. 제한된 연구 only, 현행 자료 대체 불가 |
| HIST-02 | [Johnbrick123/sp500-data](https://github.com/Johnbrick123/sp500-data/tree/581cba13dd68e3aaa2f742123ab54b0eafed9e8c) | D1 README PIT membership/CRSP/vendor 조합 및 cross-check 접근, 원천 권리/정지 carry/raw basis 재검증 전 데이터 채택 유보 |
| HIST-03 | [Shiller data package](https://github.com/datasets/s-and-p-500/tree/397ffa818ccd9aa0fc50094b624488d04f0a31a7) / [French industry daily](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library/det_10_ind_port.html) | D1 월평균/산업 수익률 비교군, actual OHLC/미래 시점 실행 불가; 원천 권리/PIT 별도 |
| HIST-04 | [KRX Open API](https://openapi.krx.co.kr/contents/OPP/INFO/service/OPPINFO004.cmd) / [historical](https://data.krx.co.kr/contents/RDC/DATAINFO/sub/historical.jsp) / [license](https://openapi.krx.co.kr/contents/OPP/DATA/OPPDATA004.jsp) | D1 2010~일별 일부·유료 historical order/trade/수급, 실제 권리/응답 및 PIT universe gate; KIS REST/WS 보완 |
| HIST-05 | [Alpaca v2](https://docs.alpaca.markets/us/v1.4.2/reference/stockbarsingle-1) / [v3](https://docs.alpaca.markets/us/reference/stockv3bars) | D1 raw/adjusted 정책·feed/endpoints 별도, API 실제 승인/시각·coverage 후 최근 기간 시험 |
| HIST-06 | [SEC EDGAR bulk APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces) | D1 companyfacts/submissions bulk PIT accession·filing acceptance join, raw adjusted 가격 데이터와 A 독립 검증; 실제 bulk 대입 후 확정 |

## D4c-3B.1 복수 신호/청산 참고(2026-12-28)
[보고서 및 pin](../empirical-validation/AI_INVESTMENT_OFFICE_MULTI_SIGNAL_POLICY_R3D4C3B_v0.1_20261228.md) / [관측과 데이터 blob](../empirical-validation/R3D4C3B_COMBINATION_OBSERVATIONS_v0.1.json). Freqtrade guard/trigger, vectorbt combination/stops(기존), freqtrade-strategies GPL3·Multi-Strategy-Trading Apache2·NostalgiaForInfinity GPL3(새 후보): D2 문서/부분 소스 감사, 지표 정의와 시장/종목 차이, 실운영/라이선스 미확증, 방법 참조만. 기존 archival GitHub mirror 데이터 24 blobs 실제 접근; 수정 OHLCV·재배포/PIT 미확증. 실시간/API 채택 변화 없음.

## R3-D4S1 가격 구조·거래량 맥락 후보(2026-12-28)
[원문/코드 감사](../empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_STRUCTURE_R3D4S1_v0.1_20261228.md) 및 [blob/관측 기록](../empirical-validation/R3D4S1_PRICE_STRUCTURE_OBSERVATIONS_v0.1.json). phuazz/vcp-screener D2 ZigZag/leg-depth/dry-up(license 미확증), mrhustlex/minervini-vcp-scanner 및 Trading-Masters-Strategies MIT D2(검출 취약/불가능 Darvas 조건), trendln MIT, smart-money-concepts MIT D2(후행 pivot 등), olaxbt/ai-market-maker AGPL3 D2 crypto phase evidence 참고. 재사용 후보가 아닌 조건부 설계/검증 참고. 원시 수급/가격별 거래량/체결·정규장 세션 및 실제 피벗/공개 시간 필수, KIS·Alpaca·현재 registry API 실응답/권리 승인 게이트 그대로. 기존 데이터 24 blob pin; 원본 스크린샷 미게시.

## R3-D4S2 가격대·피벗/역할전환 심화 (2026-12-28)
[원문/고정 원천·반례](../empirical-validation/AI_INVESTMENT_OFFICE_CAUSAL_PRICE_LEVELS_R3D4S2_v0.1_20261228.md). Chung/Bellotti 2021 interval+entry freeze, TradingView Zigzag 잠정/확정. go-sr Apache2 D2(ConfirmedAtIndex/ATR at confirmation)·neurotrader MIT D2(conf_i/ext_i, prefix fit) 조건부 구조 참고. pytrendline MIT D2 anchor date 오류/끝점, day0market D2 centered rolling/TouchScorer min/권리 미확증, jbn endpoint hindsight; 전면 재사용 금지. 기존 HIST-01 24/24 blob SHA, 76,800행·576 prefix, 원시 가격/기업행위/실시간 API 실응답·권리 확증 없음. [집계](../empirical-validation/R3D4S2_CAUSAL_PRICE_LEVELS_OBSERVATIONS_v0.1.json)·[실행코드](../empirical-validation/R3D4S2_CAUSAL_PRICE_LEVELS_METHOD_v0.1.mjs).

## R3-XR1 개방형 금융경제 지식/팩터·거시 source (2026-12-28)
[보고서/검증](../investment-strategies/AI_INVESTMENT_OFFICE_AUTONOMOUS_RESEARCH_R3XR1_v0.1_20261228.md) / [집계·질의·blob](../investment-strategies/R3XR1_DISCOVERY_DIAGNOSTICS_v0.1.json). JKP (https://jkpfactors.com/data, https://github.com/bkelly-lab/jkp-data/tree/5795c66cb9296da342b1910a8a972808375be196) D2/D3 metadata 402/16/59, v0 153/13, WRDS 라이선스 필요/구성 코드 MIT·배포 data CC BY-NC 4.0/third-party 별도. precomputed factor/portfolio 연구 비교 only, current price 아님. OSAP https://www.openassetpricing.com/ 2024-10 lookahead 및 2026-10 split/lag 변경, D1 재감사, AQR Data Library D1 전체 과거 revision·약 2개월 lag/hypothetical. French EM size/momentum 2026-10까지 월별 D1, 한국 포함 USD total returns, individual point-in-time 아님. ECB 저자 shock https://github.com/marekjarocinski/jkshocks_update_ecb/tree/f7ffc821b0ade71dd38539e4044e25368dfb4dc1 D2/D3 312 historical events, CC BY 4.0/BSD3 README 선언; full-sample PCA+QR, contemporaneous sign, 2025-10-30 마지막 event; 사후 해석용, 실제 원천/시각·forward 변환 필요. KCMI/한국재무관리학회 및 BIS 원문 D1 지식 원천, 기존 broker/API 공급원 선정 변화 없음.

## R3-XR2 확률·시장 구조 및 risk source (2026-12-28)
[보고서](../investment-strategies/AI_INVESTMENT_OFFICE_PROBABILISTIC_MARKET_STRUCTURE_R3XR2_v0.1_20261228.md) / [진단](../investment-strategies/R3XR2_DECISION_OBSERVATIONS_v0.1.json). WFE https://focus.world-exchanges.org/issue/december-2026/market-statistics D1/D3 실제 표 2026-10 국내기업 시총 USD millions; 동일 정의 거래소 비교, 최신 시세 및 종목 유동성 아님. Cont et al. https://arxiv.org/abs/1011.6402 D1 50 NYSE 동시간 OFI/depth, 한국·미래 효과 검증 필요. FSC https://www.fsc.go.kr/eng/pr010101/84220 및 https://www.fsc.go.kr/po010106/86666 공식 조치, KRX 규정 직접 접근 일부 실패; FINRA short interest vs off-exchange short volume, SEC 13F disclosure lag/short 제외, Rule201/LULD 및 ETF daily reset/stop execution 공식 자료. 실제 거래장·상품·권리/시점/실응답 gate 유지. LEAN pin b8e3449b351389bdec58cd12b4c8995c02cef98e 3 risk files D2, per-security unrealized PnL vs high, portfolio targets/reset 및 trailing holdings-value 위험; empyrical pin 40f61b4f229df10898d46d08f7b1bdc543c0f99c stats.py/LICENSE D2 Apache2, MDD/CVaR/annualization 정의 조건부 참고. D4c-3A 기존 실제 집계 blob 35730c1cd1cc4e39d1824457c05fe5bf56ba0659 D3 제한 재집계; 실제 replay/수익 확증 아님.

## R3-D4S3 거래량/가격 구조 실제 증분 (2026-12-28)
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXECUTION_R3D4S3_v0.1_20261228.md) / [집계](../empirical-validation/R3D4S3_PRICE_VOLUME_OBSERVATIONS_v0.1.json). HIST-01 24/24 pinned blobs·76,800 valid rows D3, old adjusted survivor sample; 신규 raw/PIT 권리/API 없음. Gervais 및 Lee/Swaminathan 논문 D1 volume/turnover·기간 차이. VSA-Advanced 1838d8e7498be8058bdb797e54ff41c2c4c31758 MIT Pine 현봉 SMA D2, Guido664/Wyckoff-VSA-Screener e331e7341e3cc6ef00f8107fd56995a032e0d238 D2 synthetic fallback 혼입 금지, rvat-scanner d5057cd9992158a311bf7a447e3c8b4cee808af7 D2 actual intraday volume comparison 및 부호/시간 반례, 승인·권리 별도. 외부 코드 미실행. S3 168 자체 실제 역사 replay; 한국/신규 기간/호가/수급 별도 후속.


## R3-D4S5A 국내 수급 신규 최근 자료 (2026-12-28)
KR-FLOW-01: [K-Export Stars 고정 소스](https://github.com/james-brand/korea-market-data/tree/c06b5d6e921cc5dc8e09c46bba14a528dd145d6b) D3 100 CSV/254,664 rows, 파생 데이터 CC BY 4.0 James Ju DOI 10.5281/zenodo.21833374, KIS/KRX 원천 권리 별도; 내부 as-of와 폴더 53 불일치, 90 실제 date/10 누락/3 충돌·5일 광범위 필드 결측, latest 2026-12-24·~02 KST 주장, 수정 빈티지·발표시각 미검증. **연구 진단용/시세 운영 공급원 금지**, 실시간·당일 시가·실거래량 없음. [보고서](../empirical-validation/AI_INVESTMENT_OFFICE_KR_FLOW_TIMING_R3D4S5A_v0.1_20261228.md). OSS 국내 sugeupan pin 2c1393cda0ed4815755710cce32e40e87254e38f D2 5파일, 구현 아이디어 및 누출 반례, LICENSE 미발견; alphafolio_data/whaletracker/kiwoom-daily-gainers D1/트리 추가 심화 후보. 기존 KIS/공식 FSC/주 보완 공급원 게이트 유지.

## R3-D4S5B 청산 및 최신 원천 (2026-12-28)
[보고서](../empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXIT_R3D4S5B_v0.1_20261228.md) · HIST-01 same source 63/64 SHA; 최신 OOS 0. HIST-02 [verify.py](https://github.com/Johnbrick123/sp500-data/blob/581cba13dd68e3aaa2f742123ab54b0eafed9e8c/verify.py) D2 source audit; PIT membership, halt/no-trade/exit gap, coverage/benchmark checks 참고. raw parquet/rights 미확증/미접근. [benjaminpo/finance-dataset](https://github.com/benjaminpo/finance-dataset/tree/17ad879db707479939b9e543ef2566de7a45e29a) pipeline GPL3/Yahoo→Kaggle; 데이터권리·실사용 미확증. Pubmarks 2026 CSV 및 다른 Yahoo 미러 사용권/정의 미확증. Backtrader GPL3 pin b853d7c90b6721476eb5a5ea3135224e33db1f14 order.py/bbroker.py/LICENSE D2 gap and monotonic trailing, 개념 참고 only. R2-B2 승인 게이트 유지.

## R3-SF1 전략 선행 원천 (2026-12-28)
HIST-FF-01 [a91quaini/reproduceTFRP](https://github.com/a91quaini/reproduceTFRP/tree/a5ba25ace97100bb4a5ac26339f72ea43d05c4c6): French Data Library asset pricing replication (authors credit; package MIT, README data permission attribution), 3×25 value-weighted group portfolios+FF3, 4/4 SHA, 1963–2023 grid 726 months, independent own 96 allocations ×507+84 development/chronological same vintage, aggregate group return not issuer tape. Source actual PIT/constituents/transaction rights unknown; research only. [보고서](../empirical-validation/AI_INVESTMENT_OFFICE_STRATEGY_FIRST_R3SF1_v0.1_20261228.md). [Organtzoglou](https://github.com/eorgantzoglou/Development-of-a-Multi-Agent-Portfolio-Management-System-Using-LLMs/tree/0b6c3730c0bd1896d650b7be8fa13985a13ce0e3) D2 notebook full-year future universe/45d lag/samebar stop; FMP Premium data unavailable, results first-party same-sample. [seco/tradingagents](https://github.com/seco/tradingagents/tree/1394a3f72aa4393e1a98f51b382434c4b4c2d972) Apache2 D2 rating evaluation not actual portfolio, resolved cutoff tests; agent ablation comparison ideas only. No provider selection. [요구 역산](../investment-strategies/STRATEGY_DECISION_REQUIREMENTS_v0.1.md).

## R3-SF2 — SEC issuer cash/dilution history (2026-12-29)
HIST-US-FUND-01 [WeightedShares](https://github.com/weightedshares/sp500-buybacks-sbc-open-dataset/tree/d29e66e385516c19b3cf5c92be7ce0109d6fa67b): MIT repository, separate bridge CC BY4; annual-ledger SHA ba58062b4dd2274c746f8d46010488ffb852e441 verified 1,631,230B, 498 CIK/2,476 rows. D4 accounting diagnostic only, not vintage/market-return predictor; median filed lag769d and eligible0/1,122 clean cash pairs. Apple original 2022 accession and comparative 2024 source 7 matching values; source access/revision model gap. Do not copy raw data. HIST-US-FUND-02 [bofflord](https://github.com/bofflord/stock-screener/tree/3736f5b2140c75ca0fe7fe185ccff62ede883a24) D1 tree/README SimFin annual CSV; data license/current original vintage not established, no full data used. Official SimFin names.py latest restated values and publish date 10-K/Q only. [Ceta](https://github.com/ceta-research/backtests/tree/6f7460db3521f1a10bd5d9436018e73d4bb89a58) D2 event-source audit: earnings-beat streak entry pre announcement previous close, committed annual cap lag leakage acknowledged, provider historical data requires plan, not validated strategy. [SF2](../empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_CASH_DILUTION_R3SF2_v0.1_20261229.md).

### R3-SF3 실제 KR history 재평가 (2026-12-29)
- KR-11a [한국주식데이터](https://aikstockdata.com/data/public/s/005930_history.json), [repo fixed](https://github.com/na77tech-creator/aikstockdata/tree/463a79ab242da5817560eb490a6602d4f127d0f7): D3 real data access 12 stock JSON/20,554 valid daily OHLCV, 14 calendar gaps, 2 breaks/1 base change; snapshot 20261228-181352 latest 12-24, base check from 20251118; prior README 3 columns vs actual 6. [FSC source](https://www.data.go.kr/data/15094808/openapi.do) T+1 after13:00, KRX regular OHLC & broader volume, NXT excluded. aiksd-public-1.1 noncommercial attribution, official KOGL1 vs mirror KOGL4 upstream notice unresolved; no raw redistribution, no operating adoption. D4 limited historical replay only, [SF3](../empirical-validation/AI_INVESTMENT_OFFICE_KR_PRICE_VOLUME_R3SF3_v0.1_20261229.md) latest 87 signals/0 entry. Attribution: 자료: 한국주식데이터(aikstockdata.com) — 원천: 금융위원회 공공데이터포털.
- B pattern candidates: [Qullamaggie](https://github.com/VladPetrariu/Qullamaggie-breakout-scanner/tree/1567585dc1c30ad06a0bacb1615cdb97ebef8ad7) MIT, D2 six files — factor ideas but same-close forward or entry, gap fill and cost limitations; [sepa](https://github.com/alau1158/sepa/tree/f3c18b45b6417f103503e0ce58f81bc10a28b769) MIT, causal pivot candidate (audit not strategy proof), [swing-trading-strategies](https://github.com/sofus-nl/swing-trading-strategies/tree/1b7cf1ce3784c233f247b33b741e9c541693cbb6) D1/2 concepts, claimed rates unverified; [vcp-screener](https://github.com/sauravdhanuka/vcp-screener/tree/9385ca02450b7525a0c2916f8359b8823f7a3e84) D1 license unverified, no copy. Raw Yahoo-derived options not used (rights/PIT unclear).
