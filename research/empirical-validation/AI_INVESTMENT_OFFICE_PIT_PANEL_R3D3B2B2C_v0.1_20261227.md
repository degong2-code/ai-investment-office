# AI IV — R3-D3B2B2C: 6기업 실적 발표 날짜 패널 및 SEC PIT 구현 감사

기준일 2026-12-27 KST. 정본 main 시작 HEAD cab6e285f94dad7feb459913c51a7adde97724c1. 연구만 수행(설치/서비스 인증/유료 계약/자동매매/제품 코드 변경 없음). [UDRP-alpha.4 원문](../methodology/UDRP-alpha.4.md)과 [운영 표준](../RESEARCH_OPERATING_STANDARD.md)을 읽고 적용. 선행 B2B/현재 상태/정본/품질·완성 기준·인계·공급원 등록부를 독립 복원. 고정 6 종목, 실제 종료일 2023~25 12분기씩, 2022 warm-up. 데이터 기준일과 분석 가능 시점은 별도다.

## 1. 이번 회차 관측 결과

- 이전 SK/DHI 24개 IR 원문 날짜를 보존. NVIDIA 12개 당시 회사 발표 원문과 실적, JPM 12개 당시 SEC 8-K index 및 EX-99.1 원문, KB/현대건설 각 12개 공시 목록 후보 날짜를 신규 확보. 총 날짜 후보 72/72; 미국 24/24 신규 실제 자료, 국내 24/24 사본 목록 수준(일부 공식 IR/공시 헤더/발표자료 대조). 국내 모든 분기의 접수번호/본문/최초 시각 및 72개 전체 PIT 행 완성 아님.
- 48/48 신규 날짜는 실제 달력 후보상 거래일에 해당했고 모든 다음 세션을 산출. B2B 가격 4,449/4,449 및 2022 가격 warm-up 1,491/1,491 유지. 이번에는 달력만 재조회·연결했으며 종목별 가격 파일 재검산/수익률 회귀 미실시.
- 미국 JPM 실제 장전 SEC 접수 12/12, SEC NVDA 시각 2건(실적 및 분할), 한국 공시/IR 게시일 오차 2건, EPS 분할 불일치, 국내 연결순익·지배기업순익 차이. 기존 공개 PIT 구현 edgar-pit의 소스/테스트 10개 파일 및 MIT 라이선스 직접 검사.
- 첫 발표 날짜의 관측은 최초 공개 초 단위 증명이나 실시간 API 검증을 대신하지 않는다. 출처 권리·원시 가격·기업행위·예측 성과 미완료. 가격/재무의 대량 원자료 공개 금지; 아래 공식 발표 숫자는 감사 근거로 필요한 한정 관측값, 단위/시점 명시.

## 2. NVIDIA — 회계기간, GAAP 및 분할

공식 당시 IR 원문 12건. 매출/영업이익 USD million, EPS GAAP diluted USD/share (발표 당시 단위 그대로). 마지막 열은 주식분할 전후가 섞여 있으므로 그대로 수익률 계산 금지. next session은 날짜만 확인된 보수적 후보; 실제 시각은 별도.

| 기간 끝 | 회계분기 | 발표일·원문 | 다음 세션 | 매출 | 영업이익 | 희석 EPS |
|---|---|---|---|---:|---:|---:|
| 2023-01-29 | FY23 Q4 | [2023-02-22](https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2023/default.aspx) | 2023-02-23 | 6,051 | 1,257 | 0.57 |
| 2023-04-30 | FY24 Q1 | [2023-05-24](https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2024/default.aspx) | 2023-05-25 | 7,192 | 2,140 | 0.82 |
| 2023-07-30 | FY24 Q2 | [2023-08-23](https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2024/default.aspx) | 2023-08-24 | 13,507 | 6,800 | 2.48 |
| 2023-10-29 | FY24 Q3 | [2023-11-21](https://investor.nvidia.com/news/press-release-details/2023/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2024/default.aspx) | 2023-11-22 | 18,120 | 10,417 | 3.71 |
| 2024-01-28 | FY24 Q4 | [2024-02-21](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2024/default.aspx) | 2024-02-22 | 22,103 | 13,615 | 4.93 |
| 2024-04-28 | FY25 Q1 | [2024-05-22](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2025/default.aspx) | 2024-05-23 | 26,044 | 16,909 | 5.98 |
| 2024-07-28 | FY25 Q2 | [2024-08-28](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2025/default.aspx) | 2024-08-29 | 30,040 | 18,642 | 0.67 |
| 2024-10-27 | FY25 Q3 | [2024-11-20](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2025/default.aspx) | 2024-11-21 | 35,082 | 21,869 | 0.78 |
| 2025-01-26 | FY25 Q4 | [2025-02-26](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2025/default.aspx) | 2025-02-27 | 39,331 | 24,034 | 0.89 |
| 2025-04-27 | FY26 Q1 | [2025-05-28](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2026/default.aspx) | 2025-05-29 | 44,062 | 21,638 | 0.76 |
| 2025-07-27 | FY26 Q2 | [2025-08-27](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2026/default.aspx) | 2025-08-28 | 46,743 | 28,440 | 1.08 |
| 2025-10-26 | FY26 Q3 | [2025-11-19](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2026/default.aspx) | 2025-11-20 | 57,006 | 36,010 | 1.30 |

실제 JS 산술 검산: FY24 매출 7,192+13,507+18,120+22,103=60,922, FY25 26,044+30,040+35,082+39,331=130,497; 공식 FY 매출과 2/2 일치. FY24 영업이익 32,972 일치, FY25 분기 합 81,454 vs 공식 연간 81,453(USD million, 1 차이). 표시 정밀도/정산 가능성은 있으나 원인 미확증, 후속 원문 XBRL 확인. 강제 보정하지 않음.

분할: [발표 당시 8-K index](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000113/0001045810-24-000113-index.htm) 2024-05-22 16:21:29 ET(20:21:29 UTC), item 2.02/8.01/9.01 및 EX-99.1; [효력 관련 8-K index](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000144/0001045810-24-000144-index.htm) 2024-06-07 16:19:34 ET, [amendment](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000144/nvda-20240607.htm). 6/10 개장부터 10:1 분할 거래. 5/22 Q1 EPS 5.98→8/28 Q2 EPS 0.67 단순 비교 −88.80%, 8/28 원문 내 분할 반영 비교 기준 Q1 0.60으로 계산하면 +11.67%, 5.98/10=0.598로 계산하면 +12.04%; 공시 QoQ +12%와 일치(표시 반올림). 기존 기록 유지, 기업행위의 announcement, effective/session, 확인시각과 basis를 별도 버전화한다. 실제 split 원장 없이 숫자 비율만으로 분할 판단 금지. 2025-05-28 H20 제약 재고·구매 약정 비용 $4.5bn 및 GAAP GM 60.5%, non-GAAP 61%, H20 제외 non-GAAP 71.3%: 서로 다른 정의, 분리 보존. 2025-08-27에는 $180m 재고충당 환입, Q3 전망 $54bn(±2%)과 실제 Q3 매출 57.006bn은 시점이 다르므로 전망값을 실제값으로 대체 금지. NVIDIA 회계연도는 달력 연도와 다름(2025-10-26이 FY26 Q3).

## 3. JPMorgan Chase — 12개 접수시각/원본 실적

SEC CIK 0000019617. 매분기 item 2.02 8-K index 및 EX-99.1 본문 직접 조회, 원본 당시 headline 값. ET 표시, 접수는 IR 최초 공개/실사용자의 수신시각과 구별. 매출은 reported(미달러 십억), 순익은 reported(십억), EPS USD, CET1 standardized %. 12/12 원문 접수 모두 달력상 09:30 정규장 이전. 날짜 한정 이용이라면 next session 보수적 후보, 장전 전략은 아래 공개 접수 시각 + 실제 수신/처리 지연·권한 검증 후 동일 거래일 개장 가능. 접수번호의 period of report는 사건 날짜이며 회계 기간말과 다르다.

| 회계 기간말 | SEC 접수(ET) | accession | 보수적 다음 세션 | reported 매출 | 순익 | EPS | CET1 |
|---|---|---|---|---:|---:|---:|---:|
| 2023-03-31 | [2023-04-14 06:48:57](https://www.sec.gov/Archives/edgar/data/19617/0001628280-23-011546-index.html) | 0001628280-23-011546 | 2023-04-17 | 38.3 | 12.6 | 4.10 | 13.8 |
| 2023-06-30 | [2023-07-14 06:46:08](https://www.sec.gov/Archives/edgar/data/19617/000001961723000425/0000019617-23-000425-index.html) | 0000019617-23-000425 | 2023-07-17 | 41.3 | 14.5 | 4.75 | 13.8 |
| 2023-09-30 | [2023-10-13 06:47:21](https://www.sec.gov/Archives/edgar/data/19617/000001961723000508/0000019617-23-000508-index.htm) | 0000019617-23-000508 | 2023-10-16 | 39.9 | 13.2 | 4.33 | 14.3 |
| 2023-12-31 | [2024-01-12 06:47:22](https://www.sec.gov/Archives/edgar/data/19617/000001961724000049/0000019617-24-000049-index.html) | 0000019617-24-000049 | 2024-01-16 | 38.6 | 9.3 | 3.04 | 15.0 |
| 2024-03-31 | [2024-04-12 06:45:53](https://www.sec.gov/Archives/edgar/data/19617/000001961724000315/0000019617-24-000315-index.htm) | 0000019617-24-000315 | 2024-04-15 | 41.9 | 13.4 | 4.44 | 15.0 |
| 2024-06-30 | [2024-07-12 06:46:30](https://www.sec.gov/Archives/edgar/data/19617/000001961724000446/0000019617-24-000446-index.htm) | 0000019617-24-000446 | 2024-07-15 | 50.2 | 18.1 | 6.12 | 15.3 |
| 2024-09-30 | [2024-10-11 06:46:16](https://www.sec.gov/Archives/edgar/data/19617/000001961724000555/0000019617-24-000555-index.htm) | 0000019617-24-000555 | 2024-10-14 | 42.7 | 12.9 | 4.37 | 15.3 |
| 2024-12-31 | [2025-01-15 06:46:01](https://www.sec.gov/Archives/edgar/data/19617/000001961725000040/0000019617-25-000040-index.htm) | 0000019617-25-000040 | 2025-01-16 | 42.8 | 14.0 | 4.81 | 15.7 |
| 2025-03-31 | [2025-04-11 06:45:50](https://www.sec.gov/Archives/edgar/data/19617/000001961725000332/0000019617-25-000332-index.htm) | 0000019617-25-000332 | 2025-04-14 | 45.3 | 14.6 | 5.07 | 15.4 |
| 2025-06-30 | [2025-07-15 06:30:58](https://www.sec.gov/Archives/edgar/data/19617/000001961725000518/0000019617-25-000518-index.html) | 0000019617-25-000518 | 2025-07-16 | 44.9 | 15.0 | 5.24 | 15.0 |
| 2025-09-30 | [2025-10-14 06:30:57](https://www.sec.gov/Archives/edgar/data/19617/000162828025044845/0001628280-25-044845-index.html) | 0001628280-25-044845 | 2025-10-15 | 46.4 | 14.4 | 5.07 | 14.8 |
| 2025-12-31 | [2026-01-13 06:41:09](https://www.sec.gov/Archives/edgar/data/19617/000162828026001902/0001628280-26-001902-index.htm) | 0001628280-26-001902 | 2026-01-14 | 45.8 | 13.0 | 4.63 | 14.5 |

각 index의 EX-99.1에서 확인한 수치. 예: Q2 2024 순익 18.1bn에는 Visa 관련 gain 7.9bn와 재단 기여 및 유가증권 손실이 혼재, 특별 항목 제외 순익 13.1bn이며 일반 성장으로만 해석 금지; Q4 2023 reported EPS 3.04와 조정 3.97, FDIC 특별부과 2.9bn. Q4 2025 보고 순익 13.0bn vs 제외 14.7bn, CET1 14.5%; 지표 정의를 은행업용으로 유지. GAAP/managed revenue, NII, NIM(정의 차이), provisions, charge-offs, reserve build, CET1/ROTCE, 대출·예금·시장민감도 등을 분리한다. 예고 [2025 일정](https://www.jpmorganchase.com/ir/news/2024/jpmc-announces-conference-calls-to-review-first-quarter-second-quarter-third-quarter-and-fourth-quarter-2025-earnings) 06:45 예정이나 2025 Q2/Q3 SEC 각각 06:30:58/06:30:57. 예정시각≠공시 접수. 실제 수신시각 미측정.

## 4. 국내 — KB/현대건설 24개 날짜 후보, 원천 대조

[KB 공시 사본 목록](https://samara.kr/company/00688996/disclosures) 그룹 연결 잠정 실적 행만 추출(자회사 공시 제외). [KB 공식 IR 뉴스 일정](https://www.kbfg.com/kor/ir/news/list.jsp) 및 [공식 경영실적 PDF 모음](https://www.kbfg.com/kor/ir/mgt-performance/list.jsp); [2023Q1 당시 회사 발표](https://www.kbfg.com/kor/pr/press/view.htm?B=8&CONTENT=3770), [2023Q3 당시 발표](https://www.kbfg.com/kor/pr/press/view.htm?B=8&CONTENT=14242), [2025H1 당시 회사 발표](https://www.kbfg.com/kor/pr/press/view.htm?B=8&CONTENT=14772) 교차 확인. 현대건설 [공시 사본 목록](https://samara.kr/company/00164478/disclosures), [회사 IR 아카이브](https://newsroom.hdec.kr/kr/invest/irpt.aspx), [이전 페이지](https://www1.hdec.kr/kr/invest/irpt.aspx?PageNo=1&SearchOpenYear=). 목록은 사본 후보, AI 요약이므로 원자료 전량 검증 아님. 공식 원문 확보한 일부만 구분. 다음 세션은 일자-only 보수적.

| 기간말 | KB 공시일 후보 | 다음 세션 | 현대건설 공시일 후보 | 다음 세션 |
|---|---|---|---|---|
| 2023-03-31 | 2023-04-27 | 2023-04-28 | 2023-04-21 | 2023-04-24 |
| 2023-06-30 | 2023-07-25 | 2023-07-26 | 2023-07-21 | 2023-07-24 |
| 2023-09-30 | 2023-10-24 | 2023-10-25 | 2023-10-20 | 2023-10-23 |
| 2023-12-31 | 2024-02-07 | 2024-02-08 | 2024-01-23 | 2024-01-24 |
| 2024-03-31 | 2024-04-25 | 2024-04-26 | 2024-04-19 | 2024-04-22 |
| 2024-06-30 | 2024-07-23 | 2024-07-24 | 2024-07-19 | 2024-07-22 |
| 2024-09-30 | 2024-10-24 | 2024-10-25 | 2024-10-22 | 2024-10-23 |
| 2024-12-31 | 2025-02-05 | 2025-02-06 | 2025-01-22 | 2025-01-23 |
| 2025-03-31 | 2025-04-24 | 2025-04-25 | 2025-04-29 | 2025-04-30 |
| 2025-06-30 | 2025-07-24 | 2025-07-25 | 2025-07-18 | 2025-07-21 |
| 2025-09-30 | 2025-10-30 | 2025-10-31 | 2025-10-31 | 2025-11-03 |
| 2025-12-31 | 2026-02-05 | 2026-02-06 | 2026-02-04 | 2026-02-05 |

현대건설 2025Q2 실제 [DART 헤더](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20250718800158) 7/18 및 [사본 원문 표](https://samara.kr/disclosure/20250718800158), 3Q [DART 헤더](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20251031800229) 10/31 및 [사본 표](https://samara.kr/disclosure/20251031800229). DART 두 건 헤더만 읽힘(본문 렌더 실패). IR 아카이브 기재일 8/14 및 11/14로 각각 27일(19 거래일)/14일(10 거래일) 뒤. 7/18 13:15 [동시대 보도](https://www.yna.co.kr/view/AKR20250718086500527)로 이미 공시가 공개된 상한 확인(최초 시각 아님, 뉴스 원문 재배포 안 함). 2026-02-04 [4Q25 공시 사본](https://samara.kr/disclosure/20260204800840)까지 후보. 회사 IR 제목에 표시된 게시일로 과거 사건일 자동 확정 금지.
현대건설 Q2 2025 사본 표 연결 전체 당기순익 1,586억원 vs 지배기업 소유주지분 945억원; Q3 678 vs 436억원. KB 2025Q2 [공식 IR PDF](https://www.kbfg.com/common/jsp/fileDownUtil.jsp?filepath=/data/ir_presentation/2025_1HPT_KOR.pdf) p.6–7(0-based page 표시) 그룹 순익 지배기업지분 기준, 회사 발표 1조7,384억원 vs 사본 목록의 연결순익 1조7,475억원(차 91억원). 같은 회사/분기의 '순이익'이라고 동일 필드로 합쳐서는 안 된다. 상세 원문으로 두 값의 조정/연결 귀속을 전부 확인하는 작업은 잔여. KB [2025Q3 사본](https://samara.kr/disclosure/20251030800460), [2025Q4 사본](https://samara.kr/disclosure/20260205800646) 접수번호 후보. 두 DART 직접 접속 실패. 국내 전체 원문/접수번호/정정/첫 시각 및 업종 KPI 미완료.

달력 실제 재조회: [XNYS.csv](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/processed/calendars/XNYS.csv) blob 3f53ba33a2f557ef69a413d1c4f8067a03442db5 및 [KOSPI 연도별 CSV](https://github.com/FinanceData/fdr_krx_data_cache/tree/master/data/index/year_ks11), B2A와 2023~26 4/4 blob 일치. JS의 date comparator로 발표일 포함 여부 48/48, 최초 date>발표일 산출 48/48. XNYS는 exchange_calendars 파생, 한국 KOSPI 행 달력 후보(거래소 독립 원본 인증 아님). 데이터 권리 미확인 가격/원시시세 재배포하지 않음.

## 5. 기존 공개 구현 심층 감사: edgar-pit

[broiisapro/edgar-pit](https://github.com/broiisapro/edgar-pit/tree/4b13ed553e691643e27baf36bb82e784c8f0af3d), 고정 commit. 아래 10개 실제 파일 직접 읽음(D2), 실행 미실시. MIT code 라이선스, 자료 upstream 권리와 별개.
| 실제 파일 | blob SHA | 판단 |
|---|---|---|
| [README.md](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/README.md) | c34e87164f8e803e20ee52296b57a361a9a0bbc7 | PIT·정정·API/SGML 분리, 범위와 예시 |
| [LICENSE](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/LICENSE) | 7843d79fc9698e81cdbc4541ebbd96b9a3799977 | MIT |
| [edgarpit/ingest/headers.py](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/edgarpit/ingest/headers.py) | 8661d11039f0348381b10e3154fc2b38462f44f6 | SGML parser, DST, 시각 보완 정책 |
| [edgarpit/ingest/submissions.py](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/edgarpit/ingest/submissions.py) | b4d407a7b55694705fc3e26f92d7fa63c44e9193 | API 행·접수번호, header-only ingestion |
| [tests/test_headers.py](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/tests/test_headers.py) | f73c312f85d10eaba29522dc7a5a7607aff6e96b | 시간대/누락/실패/보완 경계 테스트 |
| [tests/test_ingest_filings.py](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/tests/test_ingest_filings.py) | c1369c6c50f8365b1d1bf46e19780e6b6f99a26b | 제공자 fixture API/header 차이 테스트 및 누락 |
| [docs/architecture.md](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/docs/architecture.md) | f6daf2b31ebc3d6cb053727fc89cff3840b1d491 | raw cache→Polars→DuckDB/dbt→API |
| [docs/epic-02-integration.md](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/docs/epic-02-integration.md) | 7b642d122406e4302c3044e0c53a43d80d2a8b14 | 실행보고, 시각/분할 휴리스틱 |
| [tests/test_query_asof.py](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/tests/test_query_asof.py) | c507615200033462e2ba8c80f9164809170ca534 | 시점/재작성 경계 테스트 |
| [tests/test_companyfacts.py](https://github.com/broiisapro/edgar-pit/blob/4b13ed553e691643e27baf36bb82e784c8f0af3d/tests/test_companyfacts.py) | 35a0d917e10c7ff2502d546d2f92f597eae2cade | companyfacts 개념/단위/기간/접수번호 flatten 테스트 |

우수 요소: SEC 원천 JSON/SGML 원본 캐시, 접수번호 및 UTC timestamp 버전, 최초 및 정정 데이터 병존, as-of 쿼리, FX 공개시점과 결합, raw→DuckDB/dbt→query/API, cache-only 빌드·manifest 재현, 시간대 DST 겹침/존재하지 않는 시간 처리. 2026-10-21 제공자 보고 40 issuer, headers 11,647개, header 기반 API와 60초 초과 차이 8,410건, 418,637 imputed filing rows, 581 pre-2001 header without acceptance, 81 cross-issuer duplicate. 이 숫자는 프로젝트 보고이지 당 회차 독립 실행 결과 아님. **API 자체의 현재 시각 불일치는 확인 못함**: 실제 NVDA submission endpoint 웹 JSON 1-line 응답 표시되었으나 payload/필드값 미확보, SGML 직접 URL 실패. index 시각만 실제로 관측. 다음 단계 동일 accession의 API/SGML/index 3원천 대조 및 timestamp boundary test.

주의 및 AI IV 채택 조건:
- SGML header time이 있어도 접수≠최초 배포≠클라이언트 수신. source-specific clock 및 실제 receipt를 분리. 결측 시 edgar-pit은 max(filing day EOD NY, API+6h), flag imputed. 이것은 경험 기반 보완이고 API 없는 날 또는 역사적 지연에도 항상 안전하다는 보장은 아님. 우리 시스템은 as-of 단기 신호에서는 imputed/unknown 차단, 날짜-only 분석은 격리 별도 허용. 더 느린 데이터가 자동으로 전체 시간을 정확화하지 않는다.
- split 분류는 주당값/주식수 단위에서 0.5% 이내 정수 비율 휴리스틱. NVDA 실제 10:1 사례와 일치할 수 있으나 우연히 숫자 비율이 맞는 회계정정 배제 불가능. 실제 기업행위 ID/effective session/기준 단위와 결합 의무.
- SEC 표준 companyfacts는 회사 고유 KPI/실적 발표 EX-99.1, 최초 IR, 뉴스, 애널리스트 기대치, 한국 DART 모두를 완전히 대체 못함. 8-K 이벤트/text는 적용 후보, 숫자 추출의 정확한 원문 mapping 별도. 후속 실제 데이터/코드 평가 비교군에 edgar-pit, DartLab, PlainBacktest 유지. 기존 엔진의 중복 기능 신규 구현 금지 원칙, 재사용 허용 검증은 별도.

## 6. 최신 데이터/API 실제 명세

[SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces): Submissions는 보통 1초 미만, XBRL API는 보통 1분 미만 처리 지연이라는 공식 명세(혼잡 시 길어질 수 있음); 대량 ZIP은 매일 밤 재컴파일. [SEC Developer Resources](https://www.sec.gov/about/developer-resources) 요청 한도 모든 machine 합쳐 10/s 및 실제 서비스 규칙, [SEC RSS](https://www.sec.gov/files/about/secrss.shtml) latest/company/form 필터, [structured XBRL RSS](https://www.sec.gov/data-research/structured-data/structured-disclosure-rss-feeds) 10분 업데이트, 모든 news/8-K numerical data 즉각 포괄 아님. 실시간 API 실제 수신 측정은 미실시. SEC 무료 원천 우선 시험, 사용자 승인 전 유료 API/키/주문 미수행.
[OpenDART 공시검색](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019001): list.json/xml, 키 필수, 날짜 필터, rcept_no 및 rcept_dt(날짜만; 시분초 없음), last_reprt_at 기본 N은 정정 포함, page_count 최대 100. 따라서 API 날짜로 실시간/장중 최초 공개 판단 금지. 원천 DART/KIND 및 IR와 병렬 대조; ingest observed_at, event_time(est/live), clock precision, original/revision, content hash, source, market session, known_at, availability_status, licence, local timestamp 및 UTC 보존. 공시/뉴스 수신 지연·누락·중복·권한 시험 후 승격. 주가 실시간은 B2B 후보 KIS/Alpaca/Tiingo/Twelve Data 별도. 현 회차 공시 탐지 명세 신규 확보이며 API 인증/실시간 응답·무료 허용 범위/권리 보증 아님.

## 7. 다음 C2 및 판정

1. 국내 KB/현대건설 24 접수번호/공시 본문·발표 원문/정정과 지배·전체 순익 및 금융/건설 KPI. SK/DHI/NVDA/JPM 포함 72분기 원천 ID, 최초 공개/접수/정정, 원천/단위/시각 정합성. 2022 warm-up 재무와 2026 타깃 관측 구간. 
2. SEC 실제 API vs SGML/index 동일 accession; 원천 출처/정확성·권리·시간 승인, 기업행위 원장 및 원시 OHLCV. API key/비용 필요한 경우 승인 요청. KOSPI/XNYS 실제 세션 검증, 이번 신규 날짜의 가격 파일 연결 재검산.
3. 최신 정보 수집의 3-way: 공시/IR/뉴스 event vs received clock, 전일 종가 및 당일 장전·시가·장중 feed; 실제 지연 분포 및 outage/stale 발생 모의. 해외/국내 교차 세션(utc); 입수 불확실 시 해당 신호 불가. 원천 정정 backfill은 과거 as-of를 변경하지 않음. 
4. 전체 PIT/원시가격/권리 게이트 통과 후만 R3-D3B2B3(업종 외부/내부 요인의 독립 증분 검증). D4 기술·수급, D5 통합.
5. 수익성·스코어 가중치·모델 우열은 이 단계에서 결론 내리지 않는다.

검증 기록: 공식 NVDA 12/12 IR 본문, JPM 12/12 SEC index 및 EX-99.1 본문 일부 필드, 현대건설 2 DART 헤더/2 사본 표·KB 1 원문 PDF 및 일부 회사 보도자료·24개 국내 후보 목록, 달력 CSV 5개(과거 blob 일치) 및 48건 JS date join, 4개 FY 매출/영업이익 항등식 중 3 일치/1 단위차, split EPS 산술 검산. 웹 공개 검색/개별 원문 열람, GitHub 소스 직접 확인; 실패: SEC SGML/JSON payload, JPM 1 alternate URL 실패(다른 원문 주소 성공), KB DART 2 직접 실패, 국내 과거 archive pagination 시도 실패. 설치/API 인증/실거래/실제 라이브 데이터 시험 없음. 결과는 날짜 후보 패널 완료, **실증 패널 승격 아님**.