# AI IV — R3-D3B2B2C2: 국내 24분기 잠정실적 사본·공시 시각·기업행위·MCP 감사

기준일: 2026-12-27 KST. 시작 HEAD 58bd761af81a1b3bb1c135ff198f142e4ca8f0ab. [UDRP-alpha.4 원문](../methodology/UDRP-alpha.4.md) 및 [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md)을 읽고 적용. 상위 [C](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C_v0.1_20261227.md), 기존 6개사 72 발표 사건 및 4,449일 가격 후보/2022 warm-up 고정. 이번 단계의 우선순위는 국내 24개 실제 공시 ID/표, 당시에 알 수 있었던 값과 이후 값의 차이, 시각 증거, 기업행위/API 및 기존 AI 구현이다. 매매·인증 API 키·비용 계약·설치·코드 실행/제품 개발은 미착수. 공개 저장소에는 식별자·링크·검증 집계 및 소량의 대조 사례만 기록하고 재배포권 불명확 원시 패널과 뉴스 원문은 적재하지 않는다.

## 1. 판정 요약

- KB금융·현대건설 2023Q1~2025Q4 **24/24** 그룹 연결 잠정실적 공시 접수번호 및 공개 사본 표를 확보. 매출(금융업 정의 별도), 영업익, 세전익, 총당기순익, 지배주주 귀속 순익 5항목×24행 = 120 당해 분기값 및 전기 비교값 관측. AI 요약 아닌 표의 당해실적 사용. 이것은 현시점에 조회한 공시 사본으로서 진짜 최초 버전/시각 확증이 아님.
- 공식 KIND viewer 헤더 9/24(나머지 15 접근 실패); 이번 DART main 직접 열기 1/24 헤더(23 실패; 이전 회차에서 일부 별도 헤더 접근 성공), 본문 직접 취득 0/24. KB 2023Q2, 2024Q4 공식 SEC 회사 6-K로 당해 5항목 **10/10** 일치, 2025Q2 공식 IR 지배 순익 반올림 교차 대조. 24건의 최초 발표시각/정정 전후/권리는 아직 미승인.
- 22개의 인접 분기(두 회사 각 11)의 동일 단위 비교 21×5=105쌍 중 **53쌍 숫자가 다름**, 14/21 인접 분기에서 ≥1 차이. 나머지 1쌍의 단위 변경은 반올림 가능. 차이 모두가 정정공시인 것은 아니며 재작성·미세조정·정밀도 변화를 분리해야 함.
- 민간 AWAKEPLUS 공개 시각 16/24 확보, 나머지 8 접근 실패. 독립 보도보다 약 15분 늦은 시각 사례 1건 관측: 첫 공개시각 또는 당시 AI 수신 시각으로 채택 금지.
- 기존 국내 공시 parser/문서 resolver 2개 공개 저장소 D2 검사. 신규 무인증 MCP/JSON 서비스 실제 JSON 관측 D3: 2026-12-27 발행 화면 공시 12/24까지, 가격 12/23 종가, 12/24 거래일 값 미반영. 장전 요구에 부적합. 과거 통계/대조 연구 후보.
- 6기업 전체 72 PIT 및 원시 가격/권리 게이트는 유지(실증 승격 없음). 수익성이나 모델 가중치 추정 미실시.

## 2. 국내 접수번호와 시각 후보

DART 접수번호 링크는 사말아! 복제 페이지의 원문 표와 공식 DART 링크에서 관측한 식별자. 공식 KIND 후보는 접수번호 9번째 문자 8→0 가설(9/24 헤더 확인); 확인은 원문 숫자·공개시각 확인을 뜻하지 않는다. 미확인 번호를 실제 KIND ID로 확정하지 않는다. 표의 시각은 AWAKEPLUS의 표시값(KST로 해석), 원천 receipt/최초 공개/실제 수신 아님. URL https://www.awakeplus.co.kr/data/view/ + 표의 DART ID. 2023Q2, 2024Q4, 2025Q2 KB는 검색에서 자회사만 걸렸으나 사본의 과거/같은 날 관련 링크를 따라 그룹 공시로 해결.

| 기업 | 분기 | DART rcpNo 및 표 사본 | 원단위 | KIND 헤더 | 민간 표시 시간(KST 후보) |
|---|---|---|---|---|---|
| KB금융 | 2023Q1 | [20230427800427](https://samara.kr/disclosure/20230427800427) | 백만원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20230427000427) | — |
| KB금융 | 2023Q2 | [20230725800233](https://samara.kr/disclosure/20230725800233) | 백만원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20230725000233) | — |
| KB금융 | 2023Q3 | [20231024800240](https://samara.kr/disclosure/20231024800240) | 백만원 | 미확인 | — |
| KB금융 | 2023Q4 | [20240207800510](https://samara.kr/disclosure/20240207800510) | 백만원 | 미확인 | 15:15:13 |
| KB금융 | 2024Q1 | [20240425800392](https://samara.kr/disclosure/20240425800392) | 백만원 | 미확인 | 15:22:49 |
| KB금융 | 2024Q2 | [20240723800279](https://samara.kr/disclosure/20240723800279) | 백만원 | 미확인 | 15:24:29 |
| KB금융 | 2024Q3 | [20241024800264](https://samara.kr/disclosure/20241024800264) | 백만원 | 미확인 | — |
| KB금융 | 2024Q4 | [20250205800475](https://samara.kr/disclosure/20250205800475) | 백만원 | 미확인 | 15:34:12 |
| KB금융 | 2025Q1 | [20250424800422](https://samara.kr/disclosure/20250424800422) | 백만원 | 미확인 | 15:12:30 |
| KB금융 | 2025Q2 | [20250724800303](https://samara.kr/disclosure/20250724800303) | 백만원 | 미확인 | — |
| KB금융 | 2025Q3 | [20251030800460](https://samara.kr/disclosure/20251030800460) | 백만원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20251030000460) | 15:22:28 |
| KB금융 | 2025Q4 | [20260205800646](https://samara.kr/disclosure/20260205800646) | 백만원 | 미확인 | 15:50:49 |
| 현대건설 | 2023Q1 | [20230421800218](https://samara.kr/disclosure/20230421800218) | 백만원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20230421000218) | — |
| 현대건설 | 2023Q2 | [20230721800191](https://samara.kr/disclosure/20230721800191) | 백만원 | 미확인 | — |
| 현대건설 | 2023Q3 | [20231020800205](https://samara.kr/disclosure/20231020800205) | 백만원 | 미확인 | — |
| 현대건설 | 2023Q4 | [20240123800157](https://samara.kr/disclosure/20240123800157) | 백만원 | 미확인 | 13:48:45 |
| 현대건설 | 2024Q1 | [20240419800265](https://samara.kr/disclosure/20240419800265) | 백만원 | 미확인 | 13:46:29 |
| 현대건설 | 2024Q2 | [20240719800199](https://samara.kr/disclosure/20240719800199) | 백만원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20240719000199) | 13:35:49 |
| 현대건설 | 2024Q3 | [20241022800153](https://samara.kr/disclosure/20241022800153) | 백만원 | 미확인 | 14:09:05 |
| 현대건설 | 2024Q4 | [20250122800166](https://samara.kr/disclosure/20250122800166) | 백만원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20250122000166) | 13:00:10 |
| 현대건설 | 2025Q1 | [20250429800262](https://samara.kr/disclosure/20250429800262) | 백만원 | 미확인 | 12:11:08 |
| 현대건설 | 2025Q2 | [20250718800158](https://samara.kr/disclosure/20250718800158) | 억원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20250718000158) | 13:30:08 |
| 현대건설 | 2025Q3 | [20251031800229](https://samara.kr/disclosure/20251031800229) | 억원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20251031000229) | 13:23:16 |
| 현대건설 | 2025Q4 | [20260204800840](https://samara.kr/disclosure/20260204800840) | 억원 | [확인](https://kind.krx.co.kr/common/disclsviewer.do?method=search&acptno=20260204000840) | 16:30:33 |

DART 직접 시험 URL https://dart.fss.or.kr/dsaf001/main.do?rcpNo= + rcpNo. DART/공식 KIND viewer의 스크립트/iframe, web 도구 색인·열람 한계로 원문 수치 재확인 실패. KIND 경고 문구는 템플릿일 수 있으므로 그것만으로 정정 여부 결론 금지. 사본 페이지들은 2026-11 등의 내용 갱신 표시가 있어 원문 최초 버전과 동일하다고 가정하지 않는다. 자회사, 별도/연결, 당해/누계, 지배/전체, 정정 원본과 최신판을 각각 분리한다.

### 실제 대조 및 계산 (D3 일부)
- [KB 2023Q2 회사 SEC 6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312523192699/d444256d6k.htm)와 [사본](https://samara.kr/disclosure/20230725800233), [KB 2024Q4 회사 SEC 6-K](https://www.sec.gov/Archives/edgar/data/1445930/000119312525020376/d908000d6k.htm)와 [사본](https://samara.kr/disclosure/20250205800475): 당해 연결 5수치 각각 일치. SEC 제출·국내 최초 배포의 시간은 별도. 2023Q2 6-K는 2022 비교값에 IFRS17 소급 적용을 명시. 금융 매출은 이자·수수료·보험·재보험·공정가치 손익 등 여러 수익 합계로 제조업 매출과 직접 비교 불가.
- 비교 방법: 원문 표 사본의 당해 분기/전기 5개 라벨, 쉼표 제거, 부호 유지, 원단위 백만원=1/억원=100(백만원 기준). 동일 기업 다음 발표의 전기값 − 해당 분기 당시 표의 당해값. 22쌍×5, JS 산술 집계. 동일 단위 21쌍에서 53/105 값 비동일(14/21 분기쌍). 단위 변경 현대건설 2025Q1→Q2는 5/5 숫자차지만 절대차 4~42백만원으로 1억원 반올림 허용범위(±50백만원) 내. 범위·시점이 다른 값을 덮어쓰지 않아야 함. 
- KB 2023Q1 당해 매출 24,594,584백만원([당시 표](https://samara.kr/disclosure/20230427800427))과 2023Q2 SEC의 전기 24,761,770백만원: +167,186백만원. 2024Q1 비교표는 2023Q4 변동수수료모형(VFA) 반영 등을 명시; 2025Q1 비교표는 IFRS17 질의회신 반영 소급 재작성을 명시. 값 차이와 회계 정의/수정 사유 보존.
- 현대건설 2024Q4 [당시 표](https://samara.kr/disclosure/20250122800166) 영업손실 -1,733,392백만원, [2025Q1 비교표](https://samara.kr/disclosure/20250429800262) -1,775,927백만원: 손실 42,535백만원 증가. 2025Q4 전년동기 -17,759억원은 후자와 정밀도 범위 일치. 최신 데이터로 역사적 잠정 실적을 덮어쓰면 2025-01-22 시점 신호 왜곡.
- 현대건설 2025Q2 [공시 사본](https://samara.kr/disclosure/20250718800158) 당기순익 1,586억원과 지배 순익 945억원; AWAKEPLUS 같은 페이지의 순익 945억원, 전기 1,667억원은 동일 공시의 전체 순익(지배 1,204억원)과 일치. 같은 요약의 순익 계열에 두 개념 혼용 가능. 차이 641억원(전체 대비 40.4%); [당시 연합뉴스](https://www.yna.co.kr/view/AKR20250718086500527)는 전체 순익과 영업익 일치 및 13:15 송고. 민간 표시 13:30:08은 적어도 보도 시각보다 늦다(분 정밀도, 약 15분). 이 시각이 KRX/DART 접수 자체로 틀렸다고 확정하지는 않으나 최초 정보 가용 시각으로는 부적합. 기사 원문 재배포 없음. 기사 예상치와 민간 예상치도 공급자·관측시점이 다르므로 consensus 버전 필요.

## 3. 금융·건설 업종 KPI 및 기업행위

- [KB 2025 1H 공식 IR 발표 transcript](https://www.kbfg.com/IR_new/2025_2/player/vod_eng.html) 2Q 지배 순익 약 1,738.4십억원(사본 1,738,422백만원), 상반기 ROE 13.03%, 6월 말 CET1 13.74%, 상반기 RWA 증가 약 2.4%, 원화 대출 372조원. 13.5% 초과 자본 활용 계획. 지배순익·NIM(은행/그룹 별도)·ROE(기간 연율화 정의)·CET1/RWA(기준일)·대손 비용/비율·배당/자사주를 일반 매출·이익과 분리. 12개 전분기의 분야별 KPI 원문은 아직 미완성.
- [현대건설 공식 경영실적](https://en.hdec.kr/kr/invest/performance.aspx)은 K-IFRS 연결 연도별 신규수주(2025 33,439십억원)/수주잔고(95,039십억원), 현재 표는 당일 잠정 발표와 동일한 vintage라는 보장 없음. [2026-02-04 당시 기사](https://www.yna.co.kr/amp/view/AKR20260204136351527)의 2025 수주잔고 95조896억원과 현재 IR 표의 95조390억원: 차이 506억원, 단위 반올림만으로 설명되지 않음. 원자료 정의/확정 과정 원인 미확인. 수주 flow, 잔고 stock, 매출/원가·공사손실·인도 일정, 해외/국내 연결 범위 구분. 공시의 신규 수주 항목은 2025Q4 등에서 관측; 나머지 과거 IR 원본 표 필요.
- [KB 2024 연말 배당 회사 IR](https://www.kbfg.com/eng/ir/news/2025_record_1.htm)와 위 2025-02-05 SEC 6-K: 제안/이사회 2025-02-05, 기준일 2025-02-28, 주당 804원, AGM 승인 별도. 사본 [배당결정](https://samara.kr/disclosure/20250205800605) 지급 예정일 미정. 당시 결의 금액을 지급 완료로 처리 금지.
- [KB 2026년 6-K 최신 기업지배구조 진행 보고서](https://www.sec.gov/Archives/edgar/data/1445930/000119312526350220/d135448d6k.htm) §1.5.1: 2025-03-26 정관 변경 전 분기 기준일은 3/6/9월 말; 이후 이사회가 분기 종료 후 45일 내 결정하고 2주 전 공고. 2024Q1 기준일 03-31, 배당 확정 04-25; 2025Q1 기준일/양 조건 충족일 05-12. 2024 연말 기준일 2025-02-28, 양 조건 충족일 03-26. 확정일은 이사회/주총 결의와 기준일이 모두 지난 시점이라는 각주. 따라서 분기 말로 배당락 자동 추정 금지. [KB 2024Q3 회계검토자료](https://m.kbfg.com/common/jsp/fileDownUtil.jsp?filepath=%2Fdata%2Feng%2Fir%2Freport%2Faudit%2F__attachFile%2FKBFG_FY24_3Q_Consolidated+Interim+Financial+Statements.pdf#page=109) 실제 지급 2024-05-09(784원), 08-08(791원), 11-07(795원); 기준일·확정·지급·배당락 날짜 별 필드.
- [2025-02-05 KB 주식소각결정 사본](https://samara.kr/disclosure/20250205800598): 5,695,509주 계획, 5,200억원 예정, 전일 주가로 추정. 실행/완료 수량은 정정 및 후속 공시 별도. 원시 OHLCV와 corporate action ledger 연결 필요. 6개사 전 기업행위 및 KRX 실제 ex-date cross-check 미완료.

## 4. 기존 국내 공시 구현 D2 감사

1. [beaten-by-the-market/krx-kind-data-api](https://github.com/beaten-by-the-market/krx-kind-data-api/tree/aa03c840b700e21de5cf185ea8cb45cb7c46ba80), HEAD 고정. 실제 패키지/테스트/시나리오/문서 트리 및 [parsers.py](https://github.com/beaten-by-the-market/krx-kind-data-api/blob/aa03c840b700e21de5cf185ea8cb45cb7c46ba80/krx_kind_data_api/parsers.py) L150~218, [endpoints.py](https://github.com/beaten-by-the-market/krx-kind-data-api/blob/aa03c840b700e21de5cf185ea8cb45cb7c46ba80/krx_kind_data_api/endpoints.py) L905~947 및 [본문 해석 문서](https://github.com/beaten-by-the-market/krx-kind-data-api/tree/aa03c840b700e21de5cf185ea8cb45cb7c46ba80/docs) 확인. 상세 검색에서 시간/접수번호/정정·이후정정 필드를 분리. 기본 latest-only 위험, 원본·정정 다 포함 옵션; 장기 조회가 오류 없이 0건 나오는 사례를 제공자가 보고(우리 실행 아님). iframe 본문은 receipt뿐 아니라 문서 content ID/서식이 별도이고 동일 번호의 정정 후보 선택 주의. 예전 차단 판단을 개발자가 form 호출 오류로 정정한 이력 자체가 유용. 공식 UI 정상 허용 접근과 이용 조건을 확인할 경우만 시험.
2. [jaepil-choi/krx-kind-py](https://github.com/jaepil-choi/krx-kind-py/tree/2ceecaee9e5f1ed29a427751cef2134722b5b14d), [client.py](https://github.com/jaepil-choi/krx-kind-py/blob/2ceecaee9e5f1ed29a427751cef2134722b5b14d/src/krx_kind_py/client.py) L180~300, [실행보고](https://github.com/jaepil-choi/krx-kind-py/blob/2ceecaee9e5f1ed29a427751cef2134722b5b14d/docs/validation-2026-09-24.md). 모든 페이지 총수/중복/정지 여부 확인 후 catalog 교체, 원본/정정·첨부 문서 참조 각각, 서버 응답의 경로 해석 시 임의 JS 평가 안 함. 보고된 249 필터·3,123 서식 및 문서 5개 시험은 제공자 관측, 직접 실행 아님. 현행 taxonomy가 과거 시점 taxonomy라는 가정 금지.
3. 이번 두 저장소 루트에서 명시적 LICENSE 파일 미발견. 공개 접근≠재사용 허가; 소스 복제/제품 편입 유보. 권리·접근·변경 안정성 확인 후 비교 테스트. 유용한 설계 패턴: 전체 버전 수집, 원본/정정 참조, session clock, pagination 완전성, 실패 표시, snapshot/version. 직접 호출/우회/설치 없음.

## 5. 최신 데이터/API/AI 도구 — 신규 직접 관측

| 원천 | 실제 확인 | 판단 |
|---|---|---|
| [금융위 주식권리일정정보 V2](https://www.data.go.kr/data/15059609/openapi.do) | D1 REST JSON/XML, base https://apis.data.go.kr/1160100/GetStocRighScheService_V2, 배당/증자/감자 등 권리 일정; 무료 신청, 개발계정 10,000, 영업일 D+1 13시 이후, 공공누리 2유형(출처·비영리, 상업용 KSD 계약) | 기업행위 과거 검산 후보, 장중 정보원 아님. API 실응답 미실시 |
| [한국예탁결제원 주식정보서비스 GW](https://www.data.go.kr/data/15157413/openapi.do) | D0 검색 색인, 상세 열기 실패. ISIN·배당 순위 등 검색 | 보조 후보, 구체 권리/실응답 미확인 |
| [OpenDART 공시검색](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019001) | 날짜 단위 rcept_dt(이전 공식 D1), 키 필요; KIND 상세 검색/최근 DART 목록의 시각 후보를 별도 보존 | 당일 공시 탐지 후보; 최초공개·수신 지연 실측 필수 |
| [KIND 오늘 공시](https://kind.krx.co.kr/disclosure/todaydisclosure.do?method=searchTodayDisclosureMain) | 실제 UI/검색·RSS 메뉴, 이번 목록의 역사적 24건 시간 원본 미확보 | 공식 목록·RSS 후보, 라이브 실측 필요 |
| [한국주식데이터 AI/MCP](https://aikstockdata.com/ai) | 무인증 원격 MCP https://mcp.aikstockdata.com/mcp, 서비스 설명상 12개 도구(시세·실적·공시·캘린더·과거·시장조정 통계). MCP 연결 미실시. D3 공개 JSON 두 파일 직접 관측 및 메타데이터 비교 | 비용/가입 없이 자료 교차 확인/사건 연구 참고; 실시간·전일종가 충족 불가; 상업적 재배포 제한 |
| [한국주식데이터 공시 접수시각 JSON](https://aikstockdata.com/data/public/dart_receipt_times.json) | 실제 schema 1.1, as_of 2026-12-24, generated 2026-12-26 15:03, 제공 범위 2026-07-20~12-24, 109일, DART 최근목록에서 시:분 수집 설명; 분류된 공시/최근 7일 일부만 | 과거 2023~25 시각을 채울 수 없음. 현재 원천 시각 보조, 재배포 금지 |
| [같은 서비스 장중 JSON](https://aikstockdata.com/data/public/disclosures_intraday.json) | 실제 as_of 2026-12-25, 생성 15:00, 발행 2026-12-27 01:08, n=0, complete=true; 휴장일 관측. 15:00 cutoff, 저녁 전체판 18:30 전후·일부 유형, 실패 error/status. 화면 실제 가격 기준일 12-23, 공시 12-24까지 | 미래 장중 신호에는 연속 feed 아님. 빈 목록과 실패를 구분; 최신 발행시각과 가격 기준일 별도 |

자료: 한국주식데이터(aikstockdata.com) — 원천: 금융감독원 DART · 금융위원회 공공데이터포털. 서비스의 공개 데이터 이용조건 비영리/출처표시/상업적 재배포 불허; 가격의 upstream 공공누리 4유형 제약도 설명. 메타데이터/검증 결과만 기록, 원시 공개 데이터 복제하지 않음. 현재 2026-12-27 일요일 기준 직전 거래일 12-24. 12-23 가격은 한 거래일 오래되어 장전 기준 충족 안 함. 당일 가격·실시간 증권사 피드 미검증. 
- [동일 서비스 이벤트 스터디](https://aikstockdata.com/disclosure-impact): 9,101 공시, 유형별 최소 n20, 접수일 종가 기준 1/5/20 거래일 뒤 종목 수익률 − 동일 기간 KOSPI/KOSDAQ 수익률, 중앙값 및 95% 구간. 5일 정기보고서 n=3,870. 이들은 제공자 집계, 독립 검증 아님. 현재 회차의 R3-D3B2B3 설계와 상당히 유관하므로 비교군 등록. 당일 종가는 공시 후 정보일 수도 있고 장후 접수라면 이전 가격임; 장중 반응 일부 누락, 공시 최초공개 불확실, 시장/업종/요인 통제·공시 겹침·종목 표본/생존 편향·권리 검증 필요. 유형별 시장조정 단순 baseline 참고, 인과/예측력 검증 아님. 
- [방법론](https://aikstockdata.com/methodology), [공시 시각 출처/페이지](https://aikstockdata.com/disclosures), [AI 도구](https://aikstockdata.com/ai) 직접 조회. 엔드포인트를 사용자의 앱에 설치하거나 연결하지 않았다. 실제 MCP 도구 실행·연결 지원 플랜은 별도 승인/확인.

## 6. 달라진 설계 판단 및 다음 C3

1. 이미 있는 두 KIND 구현 및 AI/MCP 서비스에서 수집·표준화·공시 유형/시장조정 baseline 방법을 참고한다. 라이선스 미확정 코드/가공 값 그대로 복제 금지. 기존 솔루션이 실제 제공 못 하는 source-vintage, clock provenance/수신 지연, 분야별 KPI 정의·기업 행위·독립 검증 및 원자료 권리를 별도 게이트로 둔다.
2. **시간 세 개 이상**: source submission/availability, earliest independent public evidence, own observed/received time; 각각 timezone/precision/source와 original|revision, receipt/doc ID, source unit/scope/form, field normalization+vintage, content hash/권리. source clock 불명·추정·승격 실패 시 intraday/장전 단기 신호 차단. 2026 이후 KRX/NXT 세션 변경 등 실제 venue/calendar별 판단 필요. 
3. **실증의 다음 선결조건**: 72개 중 나머지 원문/KPI/수정·SEC index/API/SGML 동 accession 비교, 24 국내 원문+정정 chain 우선(정상 공식 UI/라이선스·승인된 API 후기). 2022 재무 warm-up, 2026 관찰 구간, 국내/미국 원시 OHLCV·실제 ex-session 및 권리; 시장/업종 외부 시계열. 인증·요금 승인 전 실제 검증 불가라면 명확히 요청. R3-D3B2B3 분석 모델을 앞당겨 미래정보 혼입 금지.
4. 최신성 별도 우선 연구: 실제 장전 직전 거래일 종가, 당일 시가, 당일 뉴스·공시/IR, 수신 clock/30초~분 지연·누락 시험. 무인증 대조원 vs KIS/Alpaca 공인 API를 구분. 주말/휴장/세션별 단순 stale, 권리, 공급자 지연 및 오류 상태. 
5. UDRP 적용 개선 근거: 검색 3개 그룹 ID 실패 → 관련 공시 링크 순회로 3/3 해결; 문서형 UI/사본/SEC 대조, 서로 독립 원출처 여부 확인, 동일 라벨 및 후속 vintage 비교 추가. 유효한 접근은 운영 표준을 변경하지 않고 재현 규칙에 기록. 정량 효과/실시간 SLA는 미검증.

## 7. 실제 탐색·검증 범위

- 검색 축: 공시 날짜×회사별 잠정실적/접수번호(24개), KIND/DART 접수·시각·본문·정정, 국내 공개 KIND Python/MCP/이벤트 연구 구현 및 원문 파일, KB SEC 6-K/기업 IR/KPI/배당, 현대건설 수주, FSC/KSD 배당·권리 API, 민간 접수시각 및 공개 JSON, 관련 공시 경로. 검색 실패한 3개 모기업 공시는 사본 링크 재탐색 성공.
- 24/24 공시 표 사본 직접 열람(이 중 3건 관련 공시 링크), 24 각 AWAKEPLUS(16), KIND viewer(9), DART 직접(1 헤더); 2 SEC 정식 회사 제출 본문 5×2 비교, KB 공식 IR/배당 관련 수시 공시/PDF, 현대건설 공식 연간 표, 뉴스 송고 시각 대조 1건, 공개 JSON 실제 2건/스냅샷 메타데이터, 이벤트 스터디 설명. GitHub 2개 저장소 고정 commit의 트리 및 관련 5개 파일(위 링크), README/관련 설명 확인; 외부 code 실행/권리 확보 없음. JS 단순 parse·차이 계산 110 비교, 시간값 누락 및 ID 매핑 계산. 공개 데이터 전체를 GitHub에 적재하지 않음.
- 접근 실패 및 미해결: KIND 15/24·DART 23/24 직접 접근, 본문 직접 0/24, 민간시각 8/24, KSD GW 상세 접근 실패, 독립 첫 공개시각/실수신 미검증, 전체 기업행위/SEC JSON/SGML/72 KPI/원시 가격/계약 및 실시간 미검증. 원천 권리와 필요한 인증 없이 다음 운용 성과를 주장하지 않는다. 이번 종료는 국내 자료 및 후보 확인 회차 완료일 뿐 전체 실증 준비 완료 아님.
