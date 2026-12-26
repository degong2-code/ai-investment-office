# R3-D3B2B1 — 한·미 PIT 데이터 접근 및 공개 구현 감사

기준일: 2026-12-27 KST | 연구 초안 v0.1 | 상위: R3-D3B2A → R3-D3B2B
방법론: [UDRP-alpha.4](../methodology/UDRP-alpha.4.md), [AI IV 연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md).
범위: 반도체·은행·건설의 한·미 6개 기업 패널로 이어지기 위한 데이터 원천·재사용 후보·실제 접근/정합성·신선도 감사. 제품 개발, 유료 계약, API 키 생성, 주문, 전체 패널 실증은 실시하지 않았다.

## 1. 새 결론 및 판단 변경

1. 한국 KRX 자체 Open API는 2026-12-24 20:00 신규 인증키 발급 중단, 2027년 1분기 종료 예정이라는 공식 공지가 있다. 향후 공공데이터포털의 금융위원회 API로 전환하는 경로를 우선 검토한다. 단, 주식시세 V3는 다음 거래일 13:00 이후 제공이므로 장 시작 전 전일 종가 및 당일 시가를 공급하는 실운용 원천으로는 부적합하다.
2. DartLab은 한국 DART·미국 SEC·가격·거시 데이터 및 AI 연계까지 구현한 매우 유관한 기존 프로젝트다. 단순 라이브러리를 넘어서 별도 벤치마킹 가치가 있다. 공개 데이터 허브에서 실제 일부 레코드를 확인했으나, 표준화 실적의 공식 IR 대비 부호 반전, 미국 표준화 자료의 공시 ID 결측, 한국 시세의 지연 사례를 확인했다. 원시 자료/변환 로직/표준화 출력/시점 일치 검증을 분리하고, 표준화 수치를 그대로 매매 신호나 백테스트에 쓰지 않는다.
3. 과거 공시 원본을 기반으로 공시 시점을 보존하는 재무 데이터 계층과 장중/당일 별도 공급 계층이 필요하다. 시점 미확인 또는 지연 허용 범위를 초과하는 신호는 이용 불가로 처리한다.
4. 본 회차는 접근/품질 감사이며 전체 6종목 12분기 패널, 조정주가·업종 가격, 수익률/예측력 계산은 아직 확보 또는 완료되지 않았다.

## 2. 데이터 접근 실측 (공개 화면, 키 없는 환경)

| 관측 | 확인한 결과 | 범위/한계 |
|---|---|---|
| DartLab DART SK하이닉스 000660 원천 finance | 화면 총 13,050행, 27열; 첫 12행 접수번호 14자리 12/12. fs_div, bsns_year, reprt_code, sj_div, account_id, 당기/전기/누적금액, 통화 등의 필드 | 전체 행 및 정정 전후 보존 여부 미검증; 접수번호 20160516001896 예시. 접수번호와 최초 공개시각을 별도 확인해야 함 |
| DartLab NVDA 표준화 financeStmt | 화면 총 4,738행, 11열; 첫 12행 rcept_no 공백 12/12; 원본 기간 시작/종료, 발표 시각, 통화 열 미표시 | 이 표면의 자료는 독립 PIT 부적합. 프로젝트의 다른 원천에 해당 근거가 없다는 뜻은 아님 |
| DartLab SK하이닉스 공공가격 | 화면 총 4,166행, 14열; 첫 12행 확인. 첫 날짜 2010-01-04; OHLCV, 시총, 상장주식수 포함 | FSC V3의 공식 자료 시작 2020-01-02와 범위 차이; 이전 자료 결합/출처 계보와 기업행위 조정 여부 미확인. 최신일 미확인 |
| DartLab 삼성전자 priceInd | 화면 마지막 날짜 2026-12-04 | 기준일 대비 23일(달력일) 차이. 'live API' 표시가 시세 실시간성을 증명하지 못함. 다른 시계열은 별도 검사 |
| SEC submissions API | NVDA CIK 0001045810 URL을 조회했으나 JSON 본문 추출 불가 | companyconcept 조회 실패; 실제 응답 내용 검증 아님 |
| 공개 CSV 직접 조회 | SK하이닉스 가격 및 NVDA 재무 CSV 2개 URL 직접 조회 실패 | 데이터 허브 화면 접근과 CSV 실다운로드를 구분 |
| 로컬 네트워크 | HF API·SEC submissions·공공데이터포털 3개 HTTP 직접 요청 DNS/호스트 해석 실패 | 환경 제약; 서비스 전체 장애로 해석 금지. 인증 API는 미호출 |

데이터 화면: https://eddmpython.github.io/dartlab/data
데이터 카드: https://huggingface.co/datasets/eddmpython/dartlab-data
파일 후보(전체 다운로드 미실시):
- https://huggingface.co/datasets/eddmpython/dartlab-data/resolve/main/dart/finance/000660.parquet
- https://huggingface.co/datasets/eddmpython/dartlab-data/resolve/main/edgar/financeStmt/NVDA.parquet
- https://huggingface.co/datasets/eddmpython/dartlab-data/resolve/main/gov/prices/company/000660.parquet
- https://dartlab-data-csv.eddmpython.workers.dev/v1/gov/prices/company/000660.csv?tail=250
- https://dartlab-data-csv.eddmpython.workers.dev/v1/edgar/financeStmt/NVDA.csv?head=250

데이터 카드의 라이선스 CC-BY-4.0 및 일일 업데이트 표시는 선언으로 기록하며 원천별 권리나 신선도를 보증하지 않는다. 전체 보고 크기 약 1.43 TB이므로 개별 파일만 대상으로 한다. 소수 관측/검증 결과만 공개하며 전체 원시 데이터 재배포는 하지 않는다.

## 3. 공식 발표 대조 및 품질 게이트

SK하이닉스의 표준화 분기 손익 화면은 2016Q1–2026Q3 43개 분기였다. 화면상 영업이익과 매출총이익-판관비의 차이가 표시 단위 0.01을 넘는 분기는 6개(계정 정의 차이 가능, 진단용). 더 강한 독립 검증으로 동시대 공식 IR 영업손익과 대조:

| 분기 | 표준화 화면의 영업손익 (조원, 표시 스케일에서 추론) | 공식 당시 발표 (조원) | 차이 (조원) |
|---|---:|---:|---:|
| 2023Q2 | +0.520218 | -2.8821 | +3.402318 |
| 2023Q3 | +1.090123 | -1.7920 | +2.882123 |
| 2023Q4 | -5.938352 | +0.3460 | -6.284352 |

세 분기 부호 모두 반대. 공식 당시 발표는 잠정/발표 기준이므로 변환 오류의 정확한 원인, 정정 및 연결/별도/계정 범위를 아직 확정하지 않았다. 화면 전체 또는 프로젝트 전체 부정이 아니다. 원시 레코드 → 접수번호별 연결 손익 → 당분기/누적 → 단위 → IR 대조가 후속 필수 검증이다. 공식 원문:
- https://news.skhynix.com/en/sk-hynix-reports-third-quarter-2023-financial-results/ (Q2/Q3)
- https://news.skhynix.com/en/sk-hynix-reports-fourth-quarter-2023-financial-results/ (Q4)

## 4. 공개 구현 재사용 검토

검증 수준: D1 문서/명세, D2 실제 해당 소스 내용 검사, D3 실제 일부 데이터 관측(전체 실행·성능검증 아님).

| 후보 | 증거/확인 | 재사용 또는 유보 |
|---|---|---|
| [DartLab](https://github.com/eddmpython/dartlab) | D2 소스, D3 위 화면. README 및 Apache-2.0 코드 라이선스 확인. DART/EDGAR 공통 인터페이스, 데이터 허브, CLI/MCP/AI 연계 | 기존 제품/모듈 벤치마킹 1순위. 원시 DART, EDGAR strict state, 공통 schema/AI 연계 후보. 품질·시점·라이선스 검증 후 채택 |
| [sec-pit-facts](https://github.com/arnavsharma0727/sec-pit-facts) | D1 README: as-of CIK/filed cutoff, 기간/unit/accession/date, manifest. 코드 검색 결과 없음 | 사용법 후보, 구현/라이선스 및 정확도 미검증 |
| [finance-factor_inv](https://github.com/Choe-Useong/finance-factor_inv) | D2 README 및 코드/1_txt_정리_병합.py (blob 58460cafce0bb7e7df7653c899d25ba65426aa3c). cp949 TXT→Parquet. 당기 열까지 자르며 탭 분할·패딩 | 일괄 파싱 참고. 금융업 제외 및 연 단위 7월 리밸런싱, 시점/스키마 한계. 은행 및 PIT 그대로 적용 불가, 라이선스 미확인 |
| [FinanceDataReader](https://github.com/FinanceData/FinanceDataReader) | D2 src/FinanceDataReader/naver/data.py blob a8c08d6664817494a9405a43ccfa4d0485b8d87e. Naver OHLCV, 정렬, 변화율, 30일 warm-up | 가격 교차 검증 후보. 공식 공급 계약·조정 기준·권리 미검증 |
| [dart-fss](https://github.com/josw123/dart-fss) / [EdgarTools](https://github.com/dgunning/edgartools) | D1 문서에서 DART/EDGAR 공시·재무 접근 경로 확인 | 원본 추출 adapter 후보. 본 회차 실행 없음; OpenDART 키/SEC 접근 조건 필요 |

DartLab 확인 커밋: fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef. 다음 링크는 이 커밋으로 고정한 소스:
- [공통 PIT](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/src/dartlab/gather/transforms/pit.py) D2: business_time 및 knowledge_time 모두 있을 때 필터링. knowledge_time 없을 시 기간 기준으로 대체; 잘못된 cutoff 또는 날짜 열 없는 경우 원본 반환 → 단독 최종 PIT 게이트로 쓰면 안 됨(fail-open).
- [EDGAR strict PIT](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/src/dartlab/analysis/financial/edgarPitState.py) D2: namespace/tag/unit/val/form/filed/start/end/accn 필수, 정기 10-K/Q(정정 포함), filed 날짜 cutoff, 기간 단위 및 accession 근거, 분기 flow와 Q4 차분. intraday acceptance timestamp 및 8-K/IR 발표시각 별도 필요.
- [DART 독립분기](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/src/dartlab/providers/dart/finance/pivotStandalone.py) D2: 누적→당분기, Q4 연간-3분기 누적, 이전 누적 결측 시 결측. 화면 실측 불일치 원인이나 실행 경로는 미확정.
- [EDGAR 표준화 출력](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/src/dartlab/providers/edgar/finance/terminalStmt.py) D2: rcept_no 빈 문자열, 분기 1~3 및 연간 형태 출력. 표준화 결과 단독으로 filing 추적 불가.

소스 검사에서는 동작의 일부 조건만 판단했고 독립 설치/테스트는 하지 않았다. 타 프로젝트를 통째로 채택하기보다 각 계층에 대해 별도 합격 기준을 적용한다.

## 5. 공식 API 및 최신성 판단

- [KRX 공지](https://openapi.krx.co.kr/contents/OPP/MAIN/main/index.cmd): 12/24 20:00 신규 키 발급 중단, 기존 키 이용기간 연장 가능, 2027년 1분기 종료 예정(정확한 날짜 추후 공지). 공공데이터포털 이관 설명 및 출처 표기/활용 유형, 포맷 변경. 변경 전 R2 보고서는 역사적 기록대로 보존.
- [금융위원회 주식시세 V3](https://www.data.go.kr/data/15094808/openapi.do), endpoint https://apis.data.go.kr/1160100/GetStockSecuritiesInfoService_V3 : 일반 정규장 OHLC, 다음 거래일 13:00 이후, 2020-01-02 이후 제공, KRX 전체 거래량(NXT 미포함). 키 필요, 실제 API 미호출. 당일 시가/장전 전일 종가 불충족. 권리 조건은 실제 개별 자료별 확인.
- [OpenDART 일괄 다운로드](https://opendart.fss.or.kr/disclosureinfo/fnltt/dwld/main.do): 개별 정정 등으로 재생성 가능. 다운로드 시점의 최신 재무와 과거 당시 공개된 자료를 혼합 금지. [원본 XBRL 명세](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS003&apiId=2019019): key/접수번호/보고서코드. 문서의 접수번호 길이와 실제 14자리 예시 간 차이 실응답 검증 필요.
- [SEC submissions](https://data.sec.gov/submissions/CIK0001045810.json) + companyfacts/원문: acceptanceDateTime/accn을 사용해야 함. 본문 접근 실패, 실제 재무 행 매핑 미검증.
- [한국투자증권 KIS Developers](https://apiportal.koreainvestment.com/apiservice): 한국·해외 현재가/시세, 인증 및 실시간 조건 확인 대상. 명세/응답·시장 전체성·권한 미검증.
- [Alpaca stock snapshot](https://docs.alpaca.markets/us/reference/stocksnapshotsingle): 최근 trade/quote, minute bar, daily bar 및 previous daily bar 명세. sip/iex/delayed_sip 피드 구분, 권한 및 지연 실제 확인 필요. 인증 미실시, 무료 전체 거래소 실시간 가격으로 간주 금지.
- 공시 및 당일 뉴스: 정기 재무 공시 시간과 최초 IR/보도 시각/정정 시각을 분리. 향후 DART, SEC/기업 IR 그리고 뉴스 API와 원문 링크에 대한 최신성·권리 실측을 수행한다.

운용 데이터는 공급원·시장/세션·거래/공시 원천 timestamp·수집 timestamp·as-of·지연·휴장 여부를 기록하고, 전일 종가·오늘 시가·현재가를 각각 독립 필드로 관리한다. 장전/장중/장후 세션과 미국/한국 타임존을 명시한다. 날짜 필드만 있으면 장중 결정에 사용하지 않는다.

## 6. 다음 작은 단계 R3-D3B2B2: 패널 구축 및 품질 통과

이 시점까지 확인한 자료를 바탕으로 다음 테스트 대상을 먼저 고정한다(이전 관측 이후의 계획, 사전등록 성과 주장 아님).
- 코호트: SK하이닉스 000660 / NVIDIA NVDA, KB금융 105560 / JPMorgan JPM, 현대건설 000720 / D.R. Horton DHI. 업종 대응이 완전 동일하지 않으므로 비교의 한계를 명시한다.
- 대상 기간: 결산 기간 종료일 2023-01-01~2025-12-31의 각 회사 실제 회계분기 최소 12개. 2022년 warm-up. 서로 다른 회계연도는 실제 시작/종료일로 정렬하고 수치/통화/계정/연결범위를 기록.
- 원천 최소 행 규약: source/document accession, fiscal start/end, value/unit/currency, reported_at 또는 최초 확보 가능한 공시일, retrieved_at, revision/version 및 evidence URL, 데이터 이용권.
- 최초 발표(IR/공시)와 정기 신고에 의한 복원값 분리. 발행 이후 최초 매매 가능 세션으로 시간 정렬. 날짜 단위만 있으면 해당일 발표 이후 다음 가능한 정규장 등 보수적 규칙 및 불확실성 표시.
- 거래 원시 OHLCV와 수정주가(배당·분할 포함 여부 구분)를 별도 유지. 거래일, 시장/섹터 가격, 환율 및 벤치마크도 동시점/전일 기준 주의. 원본 및 두 번째 원천의 표본 대조와 기업행위 검산이 필요.
- 1/5/20/60/252 거래일 이후 수익률 중 관측 가능한 기간만. 종료 시점 때문에 252일 미래 수익률 미확보 시 right-censor. 인샘플/시간순 walk-forward 구분, 결과 보기 전 기준선 및 대상 종목/기간 고정. 6종목 소표본은 성과 일반화 불가.
- 파일 다운로드가 가능한 환경에서 우선 원천 per-symbol 파일을 최소량 확보, 정확한 접수/시각 및 3분기 공식 수치 재현을 확인. 결측은 추정으로 채우지 않으며 통과 이후에만 내부 실적/외부시장 증분 설명·예측력, 이어서 기술/수급 R3-D4로 진입. 인증 접근/계약/비용 필요성이 확인되면 별도 의사결정.

## 7. 관측·실패 기록 및 연구 표준의 개선

외부 웹 검색 12개 질의, web open/find/click 요청 28개(반복·실패 포함), 별도 GitHub 코드검색 5개(0건 검색 포함), 외부 GitHub 파일 13건(README 4 및 소스/라이선스 9). 브라우저 공개 데이터 화면 접근; 별도 직접 CSV 요청 2건 실패, 로컬 HTTP 요청 3건 DNS 실패. 재무 표준화 NVDA 및 SK하이닉스 원천, 가격 화면 미리보기 성공. NVDA 원천 companyfacts 표면의 잘못된 ticker 경로와 초기 UI 선택 전환 404는 데이터 자체 부재 증거가 아니다. 모든 행 다운로드/검사, 인증 API 응답, 권리 검증, 모델 실증 없음.

검색 주제: SEC EDGAR PIT/공시 접수·정정, OpenDART 원본/XBRL/일괄, 공개 PIT 프로젝트, KRX/pykrx/FDR 가격, 미국 시세/Alpaca, KIS/장중 최신성, KRX 이관 공식 공지, 국내 재무 파서/Naver OHLCV, SK하이닉스 2023Q2 및 Q3/Q4 공식 발표. GitHub 검색 소재: sec-pit-facts filed, DartLab point-in-time/rcept_no/HuggingFace/thstrm_add_amount. 다음 회차는 중복 검색보다 해당 원문/데이터의 검증 깊이를 높인다.

연구 운영에 추가할 실무 교훈: (1) README의 데이터 최신성보다 실제 마지막 레코드 시각 (2) 표준화 데이터의 회계항등식과 독립 공식 발표 대조 (3) 최초 공개시점·정정·결측 시 fail-closed (4) 공급원 계보와 권리 구분 (5) 재사용 데이터 변환 로직의 실제 검증과 버전 고정. [공급원 등록부](../data-sources/SOURCE_REGISTRY.md)에 후속 갱신할 사항을 기록한다.
