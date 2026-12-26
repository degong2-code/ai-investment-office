# R3-D3B2B2A — 실제 PIT 패널 원천 확보 및 재무 변환 오류 재현

기준일: 2026-12-27 KST | v0.1 | 상위: R3-D3B2B1 → B2(패널 확보·품질 게이트)
방법론: [UDRP-alpha.4 전문](../methodology/UDRP-alpha.4.md), [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md), [선행 B1](AI_INVESTMENT_OFFICE_PIT_DATA_ACCESS_R3D3B2B1_v0.1_20261227.md). 코호트 고정: SK하이닉스/NVDA, KB금융/JPM, 현대건설/DHI. 실제 회계기간 종료일 기준 2023~2025년 12분기/기업, 2022 warm-up, 일별 가격 및 시장·업종 대조. 이번 회차는 B2의 부분 연구이며 전체 72개 PIT 재무 관측치·기업행위·업종 피처·권리·거래 시점 검증 및 실증은 미완료. 신규 유료 계약/설치/인증 API/주문 없음.

## 1. 결론과 변경된 판단
- DartLab 공개 CSV와 공식 실적의 2023Q2~Q4 영업손익 불일치: 원본 공시 사본의 독립분기 금액에 실제 shared frontend/worker 코드의 누적 판정식을 적용하자 오류 3/3이 백만원 단위로 정확히 재현됨. 순손실인 연도의 부호에 취약한 휴리스틱이고 미래 연간 실적을 참조한다. 연간 합계 검산만으로는 발견 불가. 코드/원천을 구분해 활용, 해당 변환 결과의 자동 채택 금지.
- 일별 종가: 한국 3종목 × 731거래일과 미국 NVDA/JPM × 752거래일 전체, DHI 122/752(2025 H1). 총 3,819/4,449(85.84%) 후보 관측. 한국 3종목에는 OHLCV·거래대금·투자자별 순매수도 포함. 원천·기업행위·이용권 미검증이므로 아직 검증된 백테스트 패널 아님.
- 선행 소표본의 KB/현대건설 이후 5일 결측을 공개 CSV로 채우고 6종목 사건 반응 교차 확인. 정규장 가격과 데이터 조정 규칙 불완전하므로 잠정.
- JPM 동일 기간 751일 수익률 비교: 가격수익만 비교하면 12개 배당락일 차이가 0.1%p 초과; 배당 포함 산식은 0개. 수익률 정의가 성과를 바꿀 수 있음. 가격 레벨/분할/배당/총수익의 분리 필수.
- SK하이닉스 12분기 회사 당시 보도자료 날짜와 실적 확인, 일별 가격 후보와 12/12 일자 연결. KB 공시의 실제 소급 재작성 확인. 최초 발표 당시 수치와 나중의 수정 값을 별도 빈티지로 저장.
- 국내 공개 파일은 12/24까지 직접 읽고 확인했지만 실시간 API가 아님. 당일 호가/시가/전 거래일 종가 SLA 및 발표·뉴스 지연은 여전히 미검증.

## 2. DartLab 오류 원인 검증 (D2 소스 + D3 실제 수치 재현)

원천: [2023 반기보고서 사본](https://financialfilings.com/filings/sk-hynix-inc/interim-quarterly-report/2023/8297083/) (DART 20230814002376), [3분기보고서 사본](https://financialfilings.com/filings/sk-hynix-inc/interim-quarterly-report/2023/8255383/) (20231114002574), [사업보고서 사본](https://financialfilings.com/filings/sk-hynix-inc/annual-report/2024/8174413/) (20240319000684). 연결 손익계산서의 단위 백만원. DART XBRL 직접 접근은 실패: 접수번호 및 뷰어 목록 확인, 원문 direct 경로 접근 및 브라우저 HTTP2 오류. 따라서 공시 사본(2차 제공)과 별개 공식 [2Q23 IR](https://news.skhynix.com/en/sk-hynix-reports-second-quarter-2023-financial-results/), [3Q23 IR](https://news.skhynix.com/en/sk-hynix-reports-third-quarter-2023-financial-results/), [4Q23 IR](https://news.skhynix.com/en/sk-hynix-reports-fourth-quarter-2023-financial-results/) 비교. 사본과 공식 IR의 반올림 수치/방향 일치.

| 기간 | 연결 실제 독립분기 | 원천 누계 | B1 표준화 관측 | 계산 재현 |
|---|---:|---:|---:|---:|
| 2023Q1 | -3,402,302 | -3,402,302 | — | — |
| 2023Q2 | -2,882,084 | -6,284,386 | +520,218 | +520,218 |
| 2023Q3 | -1,791,961 | -8,076,347 | +1,090,123 | +1,090,123 |
| 2023Q4 | +346,034 (=FY−9M) | -7,730,313 | -5,938,352 | -5,938,352 |

독립 검산: 2Q 매출총손익 -1,177,828 − 판관비 1,704,256 = -2,882,084; 3Q 매출총손익 +64,126 − 판관비 1,856,087 = -1,791,961; FY 매출총손익 -533,448 − 판관비 7,196,865 = -7,730,313. 분기 오류는 3개 모두 실제와 부호가 반대. Q4 수치는 같은 회계정의의 FY−9M이고 독립 보도자료와 일치.

실제 코드 (commit fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef): [financeSource.ts](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/ui/packages/runtime/src/adapters/public/sources/financeSource.ts) blob a41ed001f3e1b73253f8296294cc2a271ffaaf0a, L201–290; [worker.js](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/infra/workers/dataCsv/worker.js) blob 8bf32daaa0d28b7b3c77ce4f30776af903f7179f. 해당 worker의 변환 CSV에서 공유 bundleFromRows 사용. 코드의 DART 3개월/누계 분리 주석, thstrm_amount 로딩, dualColumn의 CF 조건 및 IS/CIS의 ytdKnown 휴리스틱 확인.
- 실제 구현에서 q1+q2+q3 > annual*1.05 이면 YTD 판정. 본 사례는 -8,076,347 > -8,116,828.65 이므로 독립분기임에도 누계로 잘못 판정. 재차 차감 q2−q1, q3−q2, FY−q3의 값이 위 관측 오류 3/3과 정확히 같다(JS 독립 산술 실행; 차이 [0,0,0]).
- 잘못된 분기들도 합하면 연간 -7,730,313으로 정확히 맞는 telescoping 오류. 연간 합계·부호 하나로 품질 판정 금지.
- 연간 수치를 사용해 과거 분기 판정 또는 전 3개년 휴리스틱 대체는 미래정보 오염 가능성/회계정의 변화 위험.
- [Python pivotStandalone.py](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/src/dartlab/providers/dart/finance/pivotStandalone.py) blob b309fb840ca17192274f383e9a73a4c1883cae1c 및 [테스트](https://github.com/eddmpython/dartlab/blob/fe5f86b0c002280a0f4a0abd21b57fa0fcded8ef/tests/providers/dart/finance/test_pivotStandalone.py) blob 0a01c75e3f3388f0748d5f1f20b50091a6fdd75b는 thstrm_add_amount 등의 처리·그룹·결측을 고려하는 다른 구현. 원본 전체 parquet/실서비스 배포 revision/엔진 실행·테스트 실행은 미검증. 따라서 공개 CSV 오차를 재현한 매우 강한 소스상 원인 증거이지 전체 DartLab/Python 결과의 동일 오류 주장 아님.

AI IV 품질 게이트(설계; 미구현): 명시적 기간 시작/끝 및 원천 필드 의미 우선; IS/CIS 3개월 vs YTD, CF 누적 구분; Q4는 동일 연결 범위/통화/회계정의/빈티지 FY−9M만; 과거 빈티지에 미래 보고서 사용 금지. 기간 의미 불명/누계·전기 값 결측/재작성 불일치 시 NA+사유. 필수 회귀 케이스: 음수 FY, 혼합 분기/누계, 분기 누락, 회계기준·통화·연결 범위 변경, 정정, 과거 시점에 annual 미공개, 매출총손익−판관비와 공식 IR 대조. 단순 합계 테스트는 보조 검사.

## 3. 실제 시계열 확보 및 검산

### 국내
[chanrran/stock_db](https://github.com/chanrran/stock_db) 직접 파일 조회 (원문을 GitHub에 복사하지 않음):
| 종목 | CSV 경로 | blob SHA | 전체 레코드 | 2023–25 |
|---|---|---|---:|---:|
| SK하이닉스 | data/000660_SK하이닉스.csv | 7fe242872fb7eac078ebb3d91becc2b5b9de32da | 2,598 | 731 |
| KB금융 | data/105560_KB금융.csv | 44e5c347fbfc23b47e93cac044c49af90cf01916 | 2,597 | 731 |
| 현대건설 | data/000720_현대건설.csv | a09330dd51b6be4fc7cdb22d548bf1fba302f948 | 2,597 | 731 |

시작 2016-05-25/26, 종료 2026-12-24; OHLC, volume, 거래대금, 변화율 및 12개 투자자 순매수 필드 포함. KOSPI의 2023/24/25년 245/244/242, 총 731 거래일과 각 종목 날짜집합 정확히 일치. 2022 warm-up 246일 및 2026 12/24까지 241일 각 종목. 전체 파일 날짜 중복/역전, OHLC 관계 위배, 수치 오류 검사 0건; 기간 내 누락/추가 0건. 종가변화율 재계산 0.2%p 초과 오류 0건(내부 일관성, 독립 원본 검증 아님).
KOSPI 원천 [FinanceData/fdr_krx_data_cache](https://github.com/FinanceData/fdr_krx_data_cache/tree/master/data/index/year_ks11) 직접 CSV 조회:
2022 blob 9b1c1d6c1094f4d1c7d4491fc52897c2bbbb525c; 2023 17de21b6086d67a84205a04d1bfab7e40494a13a; 2024 2b4faadcb3a345f8615d73ef235d7c711b8d7f25; 2025 1509154cb72dad0bd19743b6d50212fc12228dec; 2026 75e87a991c9821432c6a971f11bad37784800f1f.

실제 수집 구현 [utils.py](https://github.com/chanrran/stock_db/blob/main/scripts/utils.py) blob 4ff84d5c5c9192f19e320f3432e826ac1e08ebac, [daily_update.py](https://github.com/chanrran/stock_db/blob/main/scripts/daily_update.py) blob 7ea61b31e56b9e125a15d44a18814a0f0a3f44cd, [check_consistency.py](https://github.com/chanrran/stock_db/blob/main/scripts/check_consistency.py) blob 5502ba8dc52fec13aa53d7e8220931f79a2425e3, requirements pykrx 1.2.8. [pykrx v1.2.8 stock_api.py](https://github.com/sharebook-kr/pykrx/blob/v1.2.8/pykrx/stock/stock_api.py) blob e1a499709cbd2d14623e6377bea12cdbdf5463fb: adjusted=True 기본값은 NAVER adapter, false는 KRX adapter. stock_db가 adjusted 인자를 지정하지 않으므로 문서의 KRX 데이터 설명과 가격 소스/정의 차이 주의(수급은 별도). 추가 날짜만 수집/붙이는 구조이므로 기업행위 시 기존 수정가격과 새 빈티지 혼합 가능성. 실제 혼합 발생 여부 미확증. LICENSE 파일 조회 404, 원천 권리 미확인. 연구 재현 참고 후보이지 거래용·재배포 채택 아님.

### 미국
| 후보/실제 파일 | 실제 확보 | 한계 |
|---|---|---|
| [Ntare2013/SP500_Stocks_Prices_Returns](https://github.com/Ntare2013/SP500_Stocks_Prices_Returns/blob/main/SP500_Stocks_Prices.csv), blob 3c9089bbc02b93cafce00f45883483bd10b9d8f5 | 2013-01-03~2026-10-30 3,478일. NVDA/JPM/SPX 2023~25 각 752 양수 종가, 날짜 중복 0 | DHI 없음, OHLCV 미제공, 조정주가 정의/권리 README 미확인; 최신성 부족 |
| [securities-js/market-data](https://github.com/securities-js/market-data/tree/main/us/symbol/JPM), JPM 2023/24/25 JSON 7603dd7ceb6475fe2a80245ec07e143fa631d029 / 483213a1111d442cb091a45b2f65a9c9b9220138 / ca4b9357ac6d4e78c0a080a96e3152e59585b78f; events 931185dd8bd2965a2801c957810a25a992a3dedb | JPM 752일 고·저·종가·거래량, 배당/분할 사건 | 시가 없음; provenance legacy, 선언 CC BY 4.0 ≠ 원천 권리 확증; DHI/NVDA 해당 경로 404 |
| [Nishikantsay 2025 H1](https://github.com/Nishikantsay/S-P-500-Stocks-Dataset-2025.ipynb/blob/main/sp500_2025_h1_wide_clean.csv), blob 0070107c7ac6f3bbb4e4a8ad4dd3038d3057fe15 | NVDA/JPM/DHI 각각 122일 시가/종가/거래량, 2025-01-02~06-30; DHI 122/752(16.2%) | 나머지 630일과 고/저 없음; 가격·권리 미확증 |
| [Johnbrick123/sp500-data](https://github.com/Johnbrick123/sp500-data) | query_remote.py blob ffb4391fef3b7ac2630b913ea253a5c4455bece7; compute_adjusted.py e48cea1b75f6c07e910a3f6da58dd79be1f6dd00; verify.py 615faf63204c82e948046a5885e72d3b19b9a48b 직접 검사 | 릴리스 parquet 외부 binary 실제 읽기 실패/미실증. DuckDB HTTP 범위 조회, 원시 OHLCV/기업행위, 과거 지수 구성종목 및 PASS/FAIL/UNVERIFIED 검사 설계 참고. CRSP 등 원천권리 별도, 라이선스 확인 전 실제 데이터 채택 금지 |

JPM 독립 산술 비교: Ntare 비율 수익률 vs securities-js legacy 종가/이벤트, 2023~25 751 공통 인접 날짜 변화, 배당일 12. 가격수익 r=P_t/P_prev−1, 배당 포함 r=(P_t+D_t)/P_prev−1 (0.1%p 기준). 가격수익 차이 >0.1%p 12/751 (모두 배당일), 최대 0.77984%p; 배당 포함 차이 >0.1%p 0/751, >0.01%p 2/751, 최대 0.04582%p. Ntare가 배당을 반영한 조정수익에 가까움을 지지하되 공급원·정확한 조정 알고리즘/독립성 미확정. NVDA 2024 split과 전체 국내/미국 기업행위 검산 별도. 실제 가격수익/총수익/환산수익과 시장지수 동일 정의, 거래가능 시가를 분리. 종가 수준을 서로 섞지 않는다.

### 선행 사건 파일럿 결측 보완·비교(2025년)
C0/C1/C6 일자 고정: [R3-D3B2A §2](AI_INVESTMENT_OFFICE_EMPIRICAL_PILOT_R3D3B2A_v0.1_20261227.md). r0=100*(C1/C0−1), r5=100*(C6/C1−1), 차=종목−동기간 시장. 국내 stock_db, 미국 H1 CSV 각각 직접 조회 및 계산. 미국 H1 실제 사건 날짜 NVDA 5/28→5/29→6/5; JPM 4/10→4/11→4/21; DHI 4/16→4/17→4/25.

| 종목 | r0 % | r5 % | r5 시장 차 %p |
|---|---:|---:|---:|
| SK하이닉스 | -1.49 | +4.32 | +2.83 |
| KB금융 | +2.72 | +7.71 | +6.63 |
| 현대건설 | 0.00 | +0.12 | -0.34 |
| NVIDIA | +3.25 | +0.57 | +0.12 (선행 시장 비교) |
| JPMorgan | +4.00 | -3.05 | +0.77 (선행 시장 비교) |
| D.R. Horton | +3.16 | +2.73 | -1.86 (선행 시장 비교) |

새로운 r5 결측 2/2 보완, 선행 반응/미국 사례 재현. 과거 정규장 가격 후보가 일치했지만 가격 정의/원천 계약/기업행위 검증 전 잠정 수치, 인과·알파·수익성 판단 금지. SK 공식 발표 날짜의 보수적 미래 데이터 정렬(아래)과 이 사례에서 검증한 장전/장후/장중 분류는 별개.

## 4. 최초 공개 시점과 PIT 재무 패널

SK하이닉스 회사 당시 IR의 2023~25년 12개 발표 직접 검토(매출/OP/순이익 확인, 원문 정밀도 보존; 이후 공시의 정밀한 값으로 소급 대체하지 않음). 보도자료 사이트 헤더와 본문 Seoul 날짜가 하루 차이 사례 존재(예: 2024Q1 헤더 4/24, 본문 4/25). 정확한 시각을 확증하지 않은 날짜 자료는 날짜 이후 첫 확인된 시장 거래일을 보수적 유효시점으로 시험(실시간 시가 제공 확인 아님); 실제 KOSPI 날짜/종목 날짜 12/12 연결.

| 기간 | Seoul 현지 발표일 | 보수적 다음 거래일 | 공식 IR |
|---|---|---|---|
| 2023Q1 | 2023-04-26 | 2023-04-27 | [원문](https://news.skhynix.com/en/2023-first-quarter-financial-results/) |
| 2023Q2 | 2023-07-26 | 2023-07-27 | [원문](https://news.skhynix.com/en/sk-hynix-reports-second-quarter-2023-financial-results/) |
| 2023Q3 | 2023-10-26 | 2023-10-27 | [원문](https://news.skhynix.com/en/sk-hynix-reports-third-quarter-2023-financial-results/) |
| 2023Q4 | 2024-01-25 | 2024-01-26 | [원문](https://news.skhynix.com/en/sk-hynix-reports-fourth-quarter-2023-financial-results/) |
| 2024Q1 | 2024-04-25 | 2024-04-26 | [원문](https://news.skhynix.com/en/sk-hynix-announces-1q24-financial-results/) |
| 2024Q2 | 2024-07-25 | 2024-07-26 | [원문](https://news.skhynix.com/en/sk-hynix-announces-2q24-financial-results/) |
| 2024Q3 | 2024-10-24 | 2024-10-25 | [원문](https://news.skhynix.com/en/sk-hynix-announces-3q24-financial-results/) |
| 2024Q4 | 2025-01-23 | 2025-01-24 | [원문](https://news.skhynix.com/en/sk-hynix-announces-4q24-financial-results/) |
| 2025Q1 | 2025-04-24 | 2025-04-25 | [원문](https://news.skhynix.com/en/sk-hynix-announces-1q25-financial-results/) |
| 2025Q2 | 2025-07-24 | 2025-07-25 | [원문](https://news.skhynix.com/en/sk-hynix-announces-2q25-financial-results/) |
| 2025Q3 | 2025-10-29 | 2025-10-30 | [원문](https://news.skhynix.com/en/sk-hynix-announces-3q25-financial-results/) |
| 2025Q4 | 2026-01-28 | 2026-01-29 | [원문](https://news.skhynix.com/en/sk-hynix-announces-fy25-financial-results/) |

SK 2023~25 원문 발표 OP의 반올림 연간합(십억원) 2023 -7730, 2024 23467.3, 2025 47206.4; 원문 연간 -7730, 23467.3, 47206.3. 회계기준·빈티지 고정 후 정밀 원본 필드 검증 별도. 정기 공시 접수일과 먼저 공개한 IR 시간 분리. 이 자료는 12개 원문·날짜 연결 검사이며 완전 PIT 재무 레코드 저장/검증 완료 아님.

KB: [KB금융 IR 자료](https://www.kbfg.com/Eng/ir/irPresentation/list.jsp)에서 2024 4Q presentation과 2026 Q1 FactBook 비교; 2022~24 K-IFRS 17 소급 재작성 명시. 2024 Q3 지배순익 2024 4Q 당시 1,614bn KRW vs 2026 Q1 FactBook 1,619.7bn, Q4 683 vs 684.1bn(표시 정밀도 차이 존재). 2025 4Q 발표 자료도 2023 일부 분기 수정 명시. 최신 FactBook은 과거 당시 알고 있었던 재무제표를 대체할 수 없다. 2023 Q4 PDF 표 일부 누락/파싱 한계, 채우지 않음.
NVDA 공식 IR 검색에서 2023 Q4 FY2023(기간 종료 2023-01-29), 2023 Q2/Q3 FY2024, 2024 Q4 FY2024 및 FY2025 Q1/Q2/Q3, FY2025 Q4, 2025 FY2026 Q3 발표 확인 경로 발굴; [회사 공식 실적 발표](https://investor.nvidia.com/financial-info/financial-reports-and-sec-filings/default.aspx) 기준 각 실제 종료일·동일 정의·10-Q/10-K accession/시각 확인 필요. 회사 FY 라벨을 달력 분기로 소급하지 않는다. DHI 회계연도 9월 종료, [분기 발표](https://investor.drhorton.com/financial-information/quarterly-results), [JPM 공식 IR](https://www.jpmorganchase.com/ir/quarterly-earnings), 현대건설 IR의 발표 자료 확인 경로 및 KB FactBook 사용 가능성만 확인; 나머지 다섯 기업 60분기의 원본 값·시점 체계 미완성.

PIT 레코드 설계: security_id, issuer_id, jurisdiction, fiscal_period_start/end, fiscal_label, statement_scope, currency/unit, measure, period_kind, initial_observed_value, published_at_local/UTC/date_precision, accession/IR_source, observed_at, revision_id, valid_from/to, provenance/hash, confidence, calculation lineage. 가격: market/venue, session, bar timestamp, ingested_at, price_kind(raw/split_adjusted/TR), adjustment_version, event_id. 시각 부족 시 세션 보수화/사용 불가 flag, 단순 forward-fill·최신값 소급 금지. 2025년 마지막 실적의 공개일이 2026년일 수 있으므로 기간 끝과 실제 사용 가능 시간 분리.

## 5. 신선도·재사용 및 접근 실패
- 2026-12-27(일) 현재 국내 파일/KOSPI 마지막 관측 12/24. 실제 자료의 날짜 확인과 서비스 보장/시장세션/원시주가/실시간 접근은 다름. 2026-10-30까지의 미국 wide, H1 2025 파일은 장전·당일 대체 금지. pykrx 무료 라이브러리의 소스/권리 문제와 공공 API의 D+1 13시 제공(선행 공식 공지) 별개. 당일 시가/시세/전거래일 종가 API(KIS 등), 미국 feed(Alpaca 등), 공식 발표/뉴스의 오늘 가용 시각·지연·권한·응답은 다음 시험. 자동 수집 cron/README만으로 실시간 보장 금지.
- 실제 접근 실패: DART 원본 direct/브라우저(HTTP2), 전체 DartLab 원시 parquet/배포 버전 미확인, Johnbrick parquet 릴리스 원문 다운로드 미실증, DHI full 630일 결측, AlanWangyl 및 parksondow 개별 경로/market-data DHI·NVDA 경로 404, 일부 README/LICENSE 조회 404. choosunsick/Korea_Stocks SK 파일은 2021-04-16 종료 및 일부 OHLC 일관성 취약: 배제. DataPorium key 필요. 404가 프로젝트 자체 부재를 뜻하지 않음.
- 향후 재사용: stock_db의 일별 수집/무결성 검사, DartLab의 원천 스키마/PIT 분리와 Python 전환 테스트, Johnbrick의 기업행위·historical membership·명시적 PASS/FAIL/UNVERIFIED 패턴, securities-js의 이벤트/시계열 분리. 재사용 권리 및 조건 확인 후 모듈별 평가; 코드를 그대로 전재/실행하지 않음.

## 6. 다음 실행 순서 (B2B)
(1) DHI 일별 630일 공백 및 2022 warm-up, NVDA/JPM 및 DHI 일별 raw OHLCV/기업행위 확보. 한국 원시 OHLCV/수급·기업행위 독립 대조. 라이선스 및 회계의 실제 PIT 원천/API 우선; 필요한 인증·비용은 승인 전 진행 금지. 
(2) 다른 5기업 12분기씩 최초 IR/공시 본문, 실제 회계기간 및 시각/수정·단위·업종 KPI 확보, SK 12개와 전체 원본 PIT 게이트 통과. 
(3) 시장/업종/FX/금리·원자재·선물·옵션·장전 시차 및 데이터 제공시간 패널 구축, 동일 가격정의 및 안전한 결측 처리. 실전 API 신선도는 별도 조사로 병행. 
(4) B2 통과 후에만 B3 시계열 기준선→내부→외부→기술/수급의 증분 설명·표본외 예측 비교. 2025 사례는 탐색 사례이지 전략 선택/수익성 근거 아님. 
(5) 추가 실증 전 대상/분할/타깃(1/5/20/60/252 거래일 등) 고정, 대표성·상폐·다중검정·수수료·거래가능시점 검증. 원시 자료 재배포권 불확실로 본 공개 문서에는 집계/검산치, 원천 경로/파일 SHA, 계산법·실패만 저장. 원시 로우 파일은 이 회차에 GitHub 저장하지 않음.

## 7. 연구 실행 기록 및 방법론 개선
UDRP 전문/프로젝트 정본/선행 연구를 먼저 읽고, 실제 공식 원문/공시 사본 및 소스/CSV/JSON을 확보한 후 재현·반증했다. 이번 회차 웹 검색 43개 개별 질의, 원문 open/find 34개(직접 접근 실패 포함), 외부 GitHub 파일 조회 48회(실패 포함, 반복/탐색 포함), 저장소 검색 2회·코드 검색 4회, 별도 DART 브라우저 접근 오류. GitHub 파일 내용과 blob 버전은 본문에 재현 가능한 핵심 자료만 기록. 데이터 직접 취득/JS 산술 및 날짜·OHLC 비교 실제 수행, 원시 API 호출/거래 및 프로젝트 설치 없음. 
방법론 개선: (a) 원천, 변환 코드, 실제 배포 revision을 별도 증거로 관리 (b) 회계 부호·회계 항등식·PIT 시각 및 가격/기업행위의 각기 독립 교차검증 (c) 파일을 읽었다는 사실과 재사용 권리·실시간 SLA·대표성의 분리 (d) 결측·미확인·실증 실패에 대한 fail-closed 기준 추가. 전체 데이터/전략 완료 아님.
