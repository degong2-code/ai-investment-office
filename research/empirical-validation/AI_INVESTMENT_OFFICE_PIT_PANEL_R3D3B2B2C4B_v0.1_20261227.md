# AI IV — R3-D3B2B2C4B: 현대건설 원공시 12건과 공시 수집기·PIT 빈티지 심층 감사

기준일 2026-12-27 KST. 시작 HEAD f2794974255aefd3d9bcaaa3d83ba0b365fd0cba. [UDRP-alpha.4 전문](../methodology/UDRP-alpha.4.md), [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md), [C2](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C2_v0.1_20261227.md), [C4](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4_v0.1_20261227.md)를 읽고 연속 수행. Claude Pro 기본 가정(유료 LLM API 필수화 금지), 6사 72분기·4,449 가격 후보·2022 warm-up 고정. 이번 목표는 기존 사본→공식 당시 제출번호의 본문 복원, 시간/정정과 원단위, 공개된 동일 과제 코드의 실제 재사용 가능성. 가격·기업행위·뉴스 전체 실증 및 사용자 키/설치/계약/매매는 이번 미실시. 공개 repo에는 사실 지표·식별자·비교 집계·소량의 반례만 보존, 원본 PDF/XML/전체 재무표/뉴스 DB 미적재.

## 1. 새 판정

- 현대건설 2023Q1~2025Q4 DART 공식 공정공시 본문 **12/12 직접 조회 성공**. 각 5개 당해 값 및 전기 값 총 120개 수치 직접 확인, receipt 번호뿐 아니라 12개 문서 ID 확보. 기존 검색 도구의 원문 실패를 정상 브라우저의 iframe 렌더링으로 해결. 과거 당시의 실제 파일 해시·원본 보존/정정 chain·접수 시간은 미확인. 현재 해당 고유 접수번호에서 읽힌 본문임을 정확히 구분.
- 11 인접분기×5 비교 중 동일 단위 10쌍×5=50에서 **24/50 값 비동일, 7/10 분기쌍 차이**; 15/50은 1백만원 초과, 10/50은 10억원 초과. 단위 전환 5/5 차이는 반올림 범위 내. 공식 현재 연도 요약 vs 각 조사 대상 접수번호 당해값 합계 2023/24 각각 4/4 반올림범위 초과, 2025 4/4 범위 내. 단순 최신 정규화/연간자료로 대체하면 시점오염.
- 12개 접수일 확인, 공식 IR 게시일 11/12 목록(9 동일, 2 늦음: +27/+14일), 2025Q4 목록 미확보. IR PDF 원문 KPI 미취득. 공식 최초 공개 시각 0/12; 민간 9/12 표시 시간 후보 유지, 뉴스 송고 시각은 상한의 후보이고 최초정보·우리 수신과 다름. 시간 미확정인 장중 백테스트는 금지.
- 실제 GitHub 구현 2개 MIT 클라이언트, 별도 목표 동일 백테스트 코드 3파일, 상용/비상용 조건부 문서전용 MCP를 고정 버전에서 감사. OpenDART 공식 목록/원본파일 API, 오류/정정/약관 직접 확인. **OpenDART + 얇은 local PIT 원장 + 독립 시간 관측**을 우선 시험 구조로 추천; 유료 MCP를 기본 의존성으로 넣지 않는다. 인증된 API 응답과 코드 실행 0.

## 2. 공식 공시 재현 경로 및 시각 증거

각 DART main URL을 실제 정상 UI에서 확인하고, iframe의 렌더링 표(당해·전기·전년동기)를 조회. 12/12 iframe SRC 형식 `/report/viewer.do?rcpNo=...&dcmNo=...&eleId=0&offset=0&length=0&dtd=HTML` 관측. 문서 내용·일자/회사/연결/잠정 유형 일치 확인. 아래 dcmNo는 실제 DOM 속성 관측, 단위는 C2 사본 표의 라벨 및 공식 직접 표본(2023Q1 백만원, 2025Q2 억원), 나머지 단위의 공식 표 머리 별도 재확인 필요. 금액의 크기/인접 비교와 사본 단위는 일관. KST 민간 표시값은 C2의 AWAKEPLUS 후보 그대로(새 재조회 X). 공식 IR 목록은 [1쪽](https://newsroom.hdec.kr/kr/invest/irpt.aspx), [2쪽](https://newsroom.hdec.kr/kr/invest/irpt.aspx?PageNo=1&SearchOpenYear=) 페이지 및 브라우저 확인.

| 분기 | DART receipt/원문 | dcmNo | 원단위 | 민간 표시시각 후보 | IR 게시일 대조 |
|---|---|---|---|---|---|
| 2023Q1 | [20230421800218](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20230421800218) | 9241187 | 백만원 | — | 동일 |
| 2023Q2 | [20230721800191](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20230721800191) | 9357088 | 백만원 | — | 동일 |
| 2023Q3 | [20231020800205](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20231020800205) | 9465467 | 백만원 | — | 동일 |
| 2023Q4 | [20240123800157](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20240123800157) | 9584771 | 백만원 | 13:48:45 | 동일 |
| 2024Q1 | [20240419800265](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20240419800265) | 9907513 | 백만원 | 13:46:29 | 동일 |
| 2024Q2 | [20240719800199](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20240719800199) | 10032190 | 백만원 | 13:35:49 | 동일 |
| 2024Q3 | [20241022800153](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20241022800153) | 10152205 | 백만원 | 14:09:05 | 동일 |
| 2024Q4 | [20250122800166](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20250122800166) | 10272161 | 백만원 | 13:00:10 | 동일 |
| 2025Q1 | [20250429800262](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20250429800262) | 10620313 | 백만원 | 12:11:08 | 동일 |
| 2025Q2 | [20250718800158](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20250718800158) | 10727430 | 억원 | 13:30:08 | 2025-08-14 (+27일) |
| 2025Q3 | [20251031800229](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20251031800229) | 10860544 | 억원 | 13:23:16 | 2025-11-14 (+14일) |
| 2025Q4 | [20260204800840](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260204800840) | 10998515 | 억원 | 16:30:33 | 목록 미확인 |

- 2025Q2 DART 7/18 실적, IRGO 자료 목록 7/21(일정 공고 7/11), 현대건설 IR 8/14. [IRGO](https://m.irgo.co.kr/IR-COMP/000720)와 [공시](https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20250718800158)에서 관련 공시 링크 7/11(20250711800103) 확인. 세 목록 날짜/실제 최초공개는 별개. 2025Q3 DART 10/31 vs 회사 IR 11/14. 다른 연도/자료실에서도 게시일 정확성 추정 금지. 자료실 PDF 다운로드 버튼에 직접 href 없음; PDF 데이터는 미확보.
- 2023Q1 및 Q2 contemporaneous 기사 색인에 동일 일자 14:05/14:28 송고 표시(최초 기사 여부·실제 공개 미확증: [Q1](https://www.yna.co.kr/view/AKR20230421076100003), [Q2](https://www.yna.co.kr/amp/view/AKR20230721084251527)); 2024Q1 [시각 13:50](https://en.yna.co.kr/view/AEN20240419005600320)과 [후속 15:42](https://en.yna.co.kr/view/AEN20240419005652320) 표시. 기사 본문을 데이터셋에 저장/AI 학습하지 않음. 시각은 색인 및 공개 메타데이터 대조용 한정. C2의 2025Q2 13:15 기사/13:30:08 민간 시각 모순 유지. 2023Q3 기사시각 미확보. 분 단위 보도는 earliest public time을 확정하지 않으며 장중 체결/PIT에는 미승격.
- 원문 중 정보제공 시점 표기는 수시제공 또는 빈/다른 표형이고 공식 게시 시간(시:분:초)을 확인하지 못함. 접수번호 앞 8자리 또는 IR 예상일만으로 판단 금지. 원문 수치와 접수시각 등 증거 수준 분리.

## 3. 독립 빈티지 반례 (직접 공식 수치에 대한 D3/D4 제한적 검산)

5항목 순서: 연결 매출, 영업익, 세전 계속사업익, 총당기순익, 지배기업 소유주 순익. 다음 접수번호의 전기값 − 해당 분기 접수번호의 당해값, 백만원 환산, JS 산술. 단위는 표의 배율(억원→100백만원)을 사용. 숫자 확인은 공식 UI, 대상 표의 두 버전 차이는 실제 계산. 전체 원시표 대신 파생 차이를 기록. 
| 비교 대상 분기 | 원단위 동일 여부 | 매출 Δ | 영업익 Δ | 세전익 Δ | 총순익 Δ | 지배순익 Δ |
|---|---|---:|---:|---:|---:|---:|
| 2023Q1 | 동일 | 0 | 19 | 19 | 19 | 19 |
| 2023Q2 | 동일 | 0 | 0 | -1 | -1 | -2 |
| 2023Q3 | 동일 | 238,339 | -1,604 | -1,601 | -1,544 | -10,538 |
| 2023Q4 | 동일 | 0 | 0 | 0 | 0 | 0 |
| 2024Q1 | 동일 | 0 | 1 | 1 | 0 | 0 |
| 2024Q2 | 동일 | 0 | 0 | -1 | -1 | 0 |
| 2024Q3 | 동일 | 0 | -1 | 1 | 1 | 0 |
| 2024Q4 | 동일 | -24,117 | -42,535 | -43,289 | -29,842 | -29,854 |
| 2025Q1 | 변경 | 21 | 4 | 16 | -42 | -40 |
| 2025Q2 | 동일 | 0 | 0 | 0 | 0 | 0 |
| 2025Q3 | 동일 | 0 | 0 | 0 | 0 | 0 |

- 2023Q3 매출 +238,339백만원, 영업익 -1,604백만원, 지배순익 -10,538백만원. 2024Q4 영업손실 -1,733,392→-1,775,927백만원(손실 +42,535백만원 = 425.35억원). 수치 영향 크므로 latest-only 수집/수정 덮어쓰기 차단. 차이 모두 정정공시를 뜻하지 않는다. 분석 시점별 vintage, 재작성/감사 확정/정밀도/범위 변화 등 원인 별도.
- 2025Q1→Q2 단위 변경 차이 절대 4~42백만원, ±50백만원 내. 예: 213,696백만원→2,137억원(후속 비교값); 라벨 추출 실패로 동일 배율 적용할 경우 100배 오류.
- 2025Q2 전체 순익 1,586억원, 지배순익 945억원, 차이 641억원(공식 직접 확인; C2 사본 사례와 일치). 이전 C2 사본 전체 60개 대조 자료는 이 회차 전체 1:1 독립 비교 미실시, 일부 대표 반례만 대조.
- 회사 [현재 연도별 손익](https://newsroom.hdec.kr/kr/invest/finance_01.aspx)과 **4개 접수번호의 당해값 합** 차이(현재 표시−합, 백만원, 순서 매출/영업/세전/총순익): 2023 +237,982/-2,014/-1,127/-1,806; 2024 -24,385/-42,115/-43,571/-29,621; 2025 +121/+4/+216/-42. 현재 요약의 십억원 정밀도 허용 ±500백만원. 2025 전부 범위 내, 2023/24 전부 초과. 범위/원인 및 확정보고서 정정 chain 미확증; 현재 요약을 as-released label로 사용 금지.
- [현재 신규수주·잔고](https://newsroom.hdec.kr/kr/invest/performance.aspx)는 연도별 표이며 미래의 확정/재작성값 혼입 가능. 분기 KPI 원본 별도 필요. 수주 흐름/잔고 스톡/분기·누계/연결·별도 정의도 별도 필드.

## 4. 공식 API 계약과 실제 최신성

[OpenDART list.json/list.xml](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019001), [document.xml](https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS001&apiId=2019003), [이용약관](https://opendart.fss.or.kr/intro/terms.do) 직접 확인.
- list는 개인 신청 40자리 키, `corp_code` 생략 시 최대 3개월, page_count ≤100. `last_reprt_at=N` 명시하여 정정 포함. I001 수시공시, I002 공정공시, I003 시장조치/안내(잠정치 전체 단일 코드는 아님); title/scope/period/firm ID 분류 별도. `rcept_dt` YYYYMMDD이며 시간 없음. `report_nm` 기재/첨부정정 등 접두, `rm` 정/철 등 상태. 공시 식별자/정정 부모/철회/문서-content ID 별도. page total/count 및 고유 ID·재조회 중 변경/중복 검증 필요.
- document는 같은 접수번호 ZIP binary. 파일 수, encoding, CRC/내용 해시, 안전한 unarchive size/경로, 본문/첨부 구분, 단위·표 scope, JSON/XML 오류 처리. 013 no-data, 014 no file, 020 quota, 800 maintenance, 900 unknown; 020 설명은 통상 20,000 요청 기준이나 계정별 설정 다름. 미인증 실제 quota/SLA/지연은 미검증.
- 약관 제10/11/16/19/23조: 원칙 무료와 24시간(점검·변경·예외), 과도한 요청 제한/허용량 변경, 저작권·정보 정확성 비보장, 회원 키 제3자 이용 금지. **키는 로컬 수집 서비스만 보유**, Claude Pro는 검증되고 허용된 결과만 읽음; 키·인증정보 prompt/원격 MCP 전송 금지. 원문·가공물의 AI 처리/보관·외부 재제공 권리 개별 확인. 무료=무제한·재배포 자유가 아님.
- [KLCA의 FSS 2015 RSS 안내](https://www.klca.or.kr/KLCADownload/eBook/P8785.pdf#page=2) 관심사 5영업일, 최근 50건. 현재 실제 RSS 응답/coverage/시각/갱신/갭 복구 미확인(옛 문서 D1, 현재 자료로 승격 X). RSS/KIND는 새 공시 감지/독립 원천 시계 후보, list.json으로 승인된 backfill 및 완전성 대조. 전역 최근 50건만 수집하면 폭주 시 누락 가능. Websocket 같은 보장 없음. 시장 개장 실제 30/60초 등 폴링 주기·유량·오류·누락 실측 전에 실시간성 보장 금지.
- 후보 실행량 단순 산술(실측 X): 개장/15:30 정규 세션 6.5h에 60초 단위 전역 목록 390회(페이지/상세 호출 제외), 30초 780회, 12회/분 같은 기업별 fanout은 피함; 정규 장후·야간 회수 필요. 실제 quota, 이용 조건 및 피크 페이지 수 검증 후 설정.

## 5. GitHub 재사용 감사 및 반례

검색 축: `dart 공시 알림 telegram`, `dart disclosure rss`, `opendart provisional earnings parser` repo 검색 3개 0건; 단순형 `dart-notification`, `dart-rss`는 언어 Dart를 다수 반환해 제외, `dart-disclosure`, `dart 공시`에서 관련 후보 각 최대 10건. 코드 질의 `document.xml provisional_earnings`로 동일 목적 실제 백테스트 파서 발견. 일반 웹 GitHub 검색은 OpenDartReader/CLI/MCP/잠정실적 통합 대안. 고정된 3 repo 트리·branch 확인 및 아래 파일 원문 16개, 별도 고정 code search 3개 본문(대형 트리 조회 transport closed; 파일 직접 조회 성공). 19파일, 설치·test 실행·endpoint 호출 없음.
 
| 자산·고정 버전 | 검토·재사용 판단 |
|---|---|
| [seokhoonj/opendart-client](https://github.com/seokhoonj/opendart-client/tree/a8d0e2b30a37e78323ce916faba0857844dbb5be) MIT D2 (7파일) | `src/opendart_client/disclosure.py` 완전 페이지 기본 및 명시적 cap, `document` raw bytes; `session.py/errors.py` typed errors/ZIP 검사/키 redaction/timeout; tests/test_disclosure.py, test_hardening.py 3 pages/no-data/오류 XML/wide encoding 테스트, search SKILL. **1순위 전송·목록·원본 adapter 후보**. missing total_page 기본 1 처리, page_count clamp, max_pages 절단이 결과 metadata로 노출되지 않음; 중복/total_count 일치/페이지 변화 확인 우리 게이트 필요. 키/원문 전달 금지. 실제 서비스/테스트 미실행. |
| [FinanceData/OpenDartReader](https://github.com/FinanceData/OpenDartReader/tree/7cae2d86ad05e34d4f6cc82d90a5651723288c8c) MIT D2 (6파일) | `dart_list.py` list final=False /100 pagination, ZIP 첫 정렬 파일 및 document_all. JSON 비정상 status print 후 빈 frame 가능, timeout 명시 X, 첫 파일 가정/실패 decoding·정정·권리 주의. `dart_utils.py`, `tests/test_dart_utils_viewer.py` single-document viewDoc 작은따옴표/큰따옴표 및 multi-doc, ZIP 첨부, 없는 본문 오류. 브라우저에서 관측한 actual iframe URL 형식과 동일. 원문 resolver 설계·회귀 fixture 참고, API 공식 우선. `dart.py`, test_basic.py, LICENSE 확인. |
| [VolumeQuant/quant_py-main](https://github.com/VolumeQuant/quant_py-main/tree/81b4247f0e401e3f619e30439be8b1f96b640c59) D2 (3파일) | [collect](https://github.com/VolumeQuant/quant_py-main/blob/81b4247f0e401e3f619e30439be8b1f96b640c59/backtest/step_b1_collect_provisional.py) L105~111 동일 ticker+base_date 최신 rcept_dt만 남김; PIT 오염 위험. [parse](https://github.com/VolumeQuant/quant_py-main/blob/81b4247f0e401e3f619e30439be8b1f96b640c59/backtest/step_b1_parse_provisional.py) L53~102 및 [reparse](https://github.com/VolumeQuant/quant_py-main/blob/81b4247f0e401e3f619e30439be8b1f96b640c59/backtest/step_b1_reparse_missing.py) first matching numeric, 당해/당기 문자열, 매출 0 스킵/지배순익 제외/단위 정규화 미관측. **실제 똑같은 과제의 구현이 존재하지만 그대로 도입 불가**. 2025Q1/Q2 단위 100배 반례, 2023Q3/2024Q4 vintage 반례를 회귀 테스트로 사용. 트리 fetch transport closed, rights/license 및 전체 실행 미확증, 코드 복제 금지. |
| [MarcoYou/open-proxy-mcp](https://github.com/MarcoYou/open-proxy-mcp/tree/ff55a47c352e0c201c4a1d8968e3e89195963b96) D1 (3파일) | LICENSE PolyForm Noncommercial 1.0.0; docs/features/provisional-earnings.md, wiki/tools/provisional_earnings.md. 현재 공개 tree에서 Python/TS/JS runtime source 미발견. 잠정실적·단위·연결/별도·발표직전 주간 consensus와 비교/없으면 생략하는 기능 설명을 확인, 실제 코드/응답 미확증. 동형 제품 UX·요구조건 참고; 데이터 라이선스/과거 빈티지/계약/실시간 미확인, 제품 기본 의존성·유료 API 불필요. |

이전 C2 KIND resolver와 R1-A2 PRISM/LangAlpha는 비교 기준 유지. 실제 최초공개 시각, correction ancestry, 원문 archive 및 날짜별 세션이 빈약한 공통 공백이다. 좋은 transport/formatter는 재사용하되 PIT 원장은 독립. seapy/dartcli, korean-dart-mcp, dart-alert-bot, openKINDart 등은 D0 후보로만 남기고 다음 발견 축에 검토(코드 감사한 것 아님).

## 6. 변경된 실행 계획 및 다음 회차

1. **국내 공시 1순위 설계 (조건부)**: 로컬의 공식 OpenDART list+raw ZIP transport → immutable receipt/version/field lineage → 시각/원단위/연결·별도·총순익/지배순익/당해·누계 parser → 공시/IR/보도/KIND 시간 증거 원장 → gate를 통과한 facts only → 사용자 Claude Pro 분석. 공식 API로 원문을 가져올 수 있어 별도 브라우저 scraping은 정상 UI 교차 확인 또는 예외 수작업에만. 수집은 Claude 세션에 종속되지 않는 독립 스케줄.
2. 과거 원문 확인은 해당 receipt의 현재 visible body임. `first_published_at` nullable, `source_receipt_date`, `source_time_precision`, `source_available_at`, `first_independent_public_evidence_at`, `observed_at_utc`, `document_id`, `version_id`, `supersedes`, `correction_reason`, `withdrawn`, source URL/hash+unit/scope/period/metric, rights/quality status. 최초 날짜만 있는 경우 당일 장중/시가 신호는 금지, 날짜 단위 분석에도 다음 적격 거래 세션을 보수적 후보로만 설정. 시각·정정·세션 검증 전 수익률 검증 승격 금지.
3. **다음 C4C**: 국내 KB 12 DART 직접 본문과 official SEC 6-K 60/60 대조 재검증, 현대건설 12/12 공식 단위 header 별도 확인/분기별 건설 KPI 원천(공식 IR PDF·정기 공시) 및 정정 chain, 나머지 48개 KPI source-vintage. 동일 receipt의 원본 bytes/hash, 모든 공시 별 정정 원본·시간 메타데이터 원장, 실제 release 시각과 국내 세션. 원시 가격/기업행위(C4 격리)·2022 warmup, 2026 observation, 전체 72/72 게이트 유지. 본문 검증 성공≠실증 완료.
4. **R2-B2 병행**: DART 개인 키는 승인 이후 사용자 로컬에서만; 최신 거래일/오늘 장중 KIS·Toss·Kiwoom, RSS/KIND/list 및 뉴스 공급원 시간 독립 실측, latency p50/p95/max·누락·회복·quota/권리. 2026-12-27 일요일 직전 거래일 12/24. 보조 원천이 주력 시간 신뢰도를 대체할 수 없음. FnSpace/FMP 등 사용권 및 컨센서스 pre-release vintage 게이트 유지.
5. UDRP 개선 기록: 검색/웹 직접 실패 → 정상 공식 viewer iframe 렌더링→12/12 해결, 실제 ID·표 라벨 및 빈티지 차이로 반례 도출→구현 식별자 코드검색으로 직접 기존 백테스트 3파일 발견→final-only+raw-unit 오류를 신규 수락조건으로 설정. 제품 구현 전 기준선 검증, 라이선스 통과 후 부분 재사용. 

## 7. 실제 조회 및 미해결

웹 질의 14개(4+4+4+2), open/click 10회(동일 원문 위치 재조회 포함); 정상 브라우저 DART 12개 고유 본문(재조회 없이 기존 번호 사용, 최초 2025Q2 별도 접근), 회사 IR 목록 직접 UI 및 검색 자료. 12개 dcmNo, 5항목×2시점×12=120 수치, 인접 차이 55개와 연도합 12개 수치 비교. GitHub repo 질의 7개, code 질의 1개, 고정 tree/branch 3개씩, 4번째 tree 실패/직접 3파일 성공, 총 19 파일 원문(라이선스/문서/테스트 포함). D1 공식 명세/약관/IR 및 메타데이터, D2 관련 구현/테스트, D3 공식 UI 읽기, D4 제한적인 공식 당시 접수번호의 빈티지 차이 검산. 외부 프로그램 설치·실행/인증·API key/주문 0. 
미해결: 실제 최초 공개/수신 시각 0/12, 민간 시각 근거 9/12, 원본 ZIP/hash·정정 ancestry·분기별 KPI/단위 전수·공시/뉴스 및 합법적 데이터 취득·보관·AI 처리 권리, IR PDF 버튼 경로 및 2025Q4 목록, GitHub 대형 저장소 트리, 공식 API 인증 실응답, 72 패널의 원시 가격/권리/시세·2026 관찰, 뉴스/컨센서스/외부시계열. 현재 국내 종가·권리 격리 해제 없음. 종료는 이번 원문 복원 목표 달성 및 D2 감사 단위 완료, 실제 시스템/수익성 완성 아님.
