# AI IV — R3-DP1 핵심 가격/거래일/비교군 데이터 계약과 실측 감사 v0.1

기준일 2026-12-27 KST · 시작 HEAD 60c215ba2aab85292ab2bdd430b4dcf0f2c7ac2a. [UDRP-alpha.4 전문](../methodology/UDRP-alpha.4.md), 운영 표준 v0.2·정본·상태·로드맵·품질·수용·인계·색인 및 [R3-DL1 판단계약](../investment-strategies/AI_INVESTMENT_OFFICE_DECISION_CONTRACT_R3DL1_v0.1_20261227.md), [C4](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4_v0.1_20261227.md), [B2B](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2B_v0.1_20261227.md), [D3B2A](AI_INVESTMENT_OFFICE_EMPIRICAL_PILOT_R3D3B2A_v0.1_20261227.md), [R2-B1](../data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md), 등록부 직접 확인. 목표: DL1의 9개 시험 가설 중 가격/T/S/시장 기준선에 필요한 P0 근거부터 확인. 기존 6종목(한국 SK하이닉스·KB금융·현대건설/미국 DHI·NVDA·JPM) 2023~25, 2022 warm-up 보존. 공개 원문·고정 파일 및 독립 JS 계산만 실시. 제품 설치·실제 인증·유료 계약·개인 계좌·거래·수익성 검정 0. Claude Pro 운영 기본 가정 유지. 원시 데이터 권리 미확인, 재배포 가능한 집계·출처·방법만 저장.

## 1. 핵심 결과 — 데이터 양보다 판단 정의를 먼저
- 2022~25 양국 6종목의 고정 데이터 5,940/5,940 날짜(연구 4,449, warm-up 1,491)와 새 공개 달력의 차집합 양방향 0; KOSPI 지수 후보 977/977 날짜·O/H/L/C 형식검사 통과(연구 731 + warm-up 246). 가격 원천, 거래량·세션·기업행위, 권리 또는 PIT가 통과한 뜻이 아님.
- **달력 버전 오류를 실제 발견**: exchange_calendars 4.13.2 기반 static XKRX는 2025-11-13의 9:00~15:30을 그대로 표시하지만 당시 KIS·KB 공지는 10:00~16:30. 해당 태그의 CSAT 예외 목록은 2020년에서 끝나고 master는 2025년까지 추가. 2022/23/24/25 네 수능일 static 시간 모두 동일 기본값; 2025에 공식 브로커 공지를 독립 대조, 나머지 3일은 최신 소스의 근거 링크가 있으나 날짜별 공식 원문 미대조. 잘못된 timestamp 사용 금지. 달력 날짜 통과만으로 세션 시각 확정 금지.
- 한국 731세션 중 미국 동일 현지 날짜 XNYS 세션 706일(96.58%), 모두 한국 정규장 종료 후 종가 형성. 25일은 동일 날짜 미국 세션 없음. 한국 개장 전 가장 가까운 완료 미국 세션은 현지 date 차이 1일 561, 2일 11, 3일 139, 4일 20. 실제 시장 시각과 공급원 수신 시각은 별개. 동일 날짜 join 금지.
- 실제 기존 가격 후보 4,449개에서 전일 종가→당일 종가 vs 당일 시가→당일 종가 부호가 반대 770/4,449 (17.3073%), 0과 비0 차이 139건 추가. 평균 절대 수익률 차이 0.9781%p. 이는 같은 자료의 가격 정의 민감도 D3 계산으로, 매매 전략·예측 성능이 아니며 원시 실행가라는 주장 금지. KR-05 격리 유지.
- 2025-04 KOSPI FDR 캐시 vs Countryeconomy 종가 22/22, SP500 FRED vs Countryeconomy 종가 21/21 일치. 두 지수 모두 price index이지 총수익/매수 가능한 ETF 체결가 아님. NVDA 21일 StatMuse vs PlainBacktest 절대 O/C 일치 0/21 각각, O→C 방향 21/21, 거래량 0/21. 제공 계보 독립성/조정방식·권리 확증 아님. 경제적 연구는 raw·권리·비용 확인 전 보류.
- **다음 집중점: 정규 원주가·권리·실측 시점의 작은 승인 시험**. 기존 가격 후보의 수량을 계속 늘리기보다 최소 qualifying 범위를 명시 후 D4a에 넘긴다. 인증하지 않은 공개 자료를 실시간 API 또는 원시 가격 대용으로 승격하지 않는다. 72 발표일 후보 및 전체 PIT gate 미완료 유지.

## 2. 거래일·달력 실제 감사

### 2.1 고정 원문과 검사
기존 원문을 다시 조회: stock_db [고정 commit](https://github.com/chanrran/stock_db/tree/3de942c0487072f9d876b2baa684bd5f478ca2da) blobs SK 7fe242872fb7eac078ebb3d91becc2b5b9de32da, KB 44e5c347fbfc23b47e93cac044c49af90cf01916, 현대 a09330dd51b6be4fc7cdb22d548bf1fba302f948. PlainBacktest [고정 commit](https://github.com/Sixian-Li/plain-backtest/tree/36adf234a7b98e1bb30356350a9274d33e63f835/data) blobs DHI 6cdefe79da2983ef0438afaf798eefd0428f7ae1, NVDA 13576ff4e215037057c344b793494ec22e701fd5, JPM cc66b6a198ed4cff6778f902693d95a7eb2cd243. 원문 CSV 6개 전체 직접 읽음. 교차 달력 [lo2cin4bt 고정](https://github.com/lo2cin4/lo2cin4bt/tree/0589169b1195118f58709302e6fc0dfb54d9ef2e/rust/lo2cin4bt_core/data/static_calendars), XKRX.csv blob 3a1f4cc019c728eb9c2d74743ca8c2e301bd1e50, XNYS.csv blob 8538bb54b9ae925db3a417a381b9366a88252707, manifest.json blob 69c0ec887fe2a9d74e41dffe22362b4b9e93b926. Manifest source exchange_calendars-4.13.2(1990~2035), UTC timestamp/duration/early_close and embedded hash. 실제 행 전체 파싱·날짜 비교, 별도 hash 계산 시도는 입력 store 소실로 미완료(이전 B2B의 해시 검증과 혼동 금지). PlainBacktest도 동일 4.13.2 기반으로 미국 캘린더의 독립 원천이 아님. NVDA는 Nasdaq 종목, XNYS는 공동 미국 주식 휴장 proxy이고 실제 XNAS 거래일/venue/정지 보증 아님.

| 년도 | XKRX 날짜 수 | 국내 3주식 각 | XNYS 날짜 수 | 미국 3주식 각 | KOSPI 지수 |
|---|---:|---:|---:|---:|---:|
| 2022(warm-up) | 246 | 246 | 251 | 251 | 246 |
| 2023 | 245 | 245 | 250 | 250 | 245 |
| 2024 | 244 | 244 | 252 | 252 | 244 |
| 2025 | 242 | 242 | 250 | 250 | 242 |
| 연구 기간 합 | 731 | 731 | 752 | 752 | 731 |

전체 6주식×4년 및 지수×4년, 기간별 날짜 양방향 차집합/중복 0. KOSPI 비정상 OHLC(양수/유한, high>=max(O,C), low<=min(O,C))도 0. [FinanceData/fdr_krx_data_cache 고정 5d2db34e08e9296105f98b2887ddb923bc53501a](https://github.com/FinanceData/fdr_krx_data_cache/tree/5d2db34e08e9296105f98b2887ddb923bc53501a/data/index/year_ks11) 실제 2022.csv, 2023.csv, 2024.csv, 2025.csv 전부. KOSPI 캐시의 가격/거래대금/거래량 정의와 주식 stock_db의 종가×거래량 proxy는 별개. 날짜 형식 통과는 데이터 정확성의 필요조건만.

### 2.2 실제 예외와 원인 확인
- XNYS 2025-01-09 행 없음, [NYSE 2024-12-30 공식 보도자료(나스닥 게재)](https://www.nasdaq.com/press-release/new-york-stock-exchange-will-close-markets-january-9-honor-passing-former-president) 국가 애도일 휴장과 일치. 2025-04-18 행 없음(FRED 결측 ' . ' vs 4/17/21 값). XNYS 2025 7/3·11/28·12/24 및 2026-12-24 13:00 ET 종료 표시; 해당 달력의 관측이며 날짜별 독립 venue 공지 확인은 별도. 한국 2025-01-02 10:00~15:30, 2027-01-04 10:00~15:30 표시(C4의 2027 KRX KIND 공지와 일치). 
- [KIS 2025-11-10 공지](https://securities.koreainvestment.com/main/customer/notice/Notice.jsp?cmd=TF04ga000002&num=45644) 및 [KB증권 2025-11-07 공지](https://www.kbsec.com/go.able?idt=20251107&linkcd=s060901010000&seq=10009203) 직접 열람: 2025-11-13 KRX 정규장이 10:00~16:30, NXT 별도. KB 본문 일부 2023 날짜 오기와 별도로 명시 실제 변경일 2025-11-13/KIS와 일치. 그러나 static XKRX 2025-11-13은 09:00~15:30. 장중 공개 시점/체결 마감/당일 종가 availability 오류.
- [exchange_calendars 정확 태그 4.13.2](https://github.com/gerrymanoim/exchange_calendars/tree/dbe38b1f6887434bbdd1a7d2df6ff8f1742a048a) 실제 xkrx_holidays.py L1346~1379 마지막 CSAT date 2020-12-03. exchange_calendar_xkrx.py L189~217은 CSAT 예외 1h 적용 로직 있음. [master 고정 eb6e13dbd430ab3dfc9770d19a419defa99b626f](https://github.com/gerrymanoim/exchange_calendars/tree/eb6e13dbd430ab3dfc9770d19a419defa99b626f) xkrx_holidays.py L1394~1398에 2021~2025 추가, XKRX class L181~217 offsets, XNYS class의 adhoc holidays/early-close. 해당 library Apache-2.0. static 결과는 2022-11-17, 2023-11-16, 2024-11-14, 2025-11-13 모두 09:00~15:30; master의 CSAT 예외 기준상 10:00~16:30이어야 함. 2025 외 3일 broker/KRX 원문 전수 대조는 다음 우선 필요. 2026-11-19 static 09:00~15:30 및 master CSAT 구간은 2025 종료 → 2026 actual 별도 확인 필요, 해당 날짜의 실제 예외 여부 이번에 단정하지 않음. 전체 코드 설치/런타임 검증 0.
- 판정: 날짜 enumerator + 공식 공지 기반 versioned override의 조합. 검증된 market hours가 없으면 진입/공시시점 활용 보류. 누락 시 이력 fill/보정 추측 금지. holiday/early close/shifted open & close/거래정지/시장 제도 개편은 각 상태. 미래 2035 coverage는 공식 future schedule 보증 아님. 2025 수능 사실은 공식 2개 증거 및 장전 as-of 예외로 회귀 테스트. 생성/공식공지/수신 시각과 effective date 별도; official override는 우선 적용 전 원문과 timestamp 검증.

## 3. 실제 데이터 정의 민감도

### 3.1 6개 종목 라벨 비교(정규 시가/종가 후보로 계산, 체결 의미 미승격)
2023–25 전체 4,449개, 2022 마지막 세션을 직전 C로 사용. per symbol 날짜 정렬, 동일 행 O,C와 직전 행 Cprev 양수/유한. R_oc=C/O−1; R_cc=C/Cprev−1; opposite는 부호 곱 <0, zero mismatch는 둘 중 하나만 0. 차이=100*abs(R_cc−R_oc), 원시값 저장/거래비용·권리 반영 없음. 실제 원래 연구 고정 범위, 신호 성과나 시뮬레이션 아님.
| 종목 | n | 엄격한 방향 반대 | 0/비0 추가 | 평균 절대 차이(%p) |
|---|---:|---:|---:|---:|
| SK | 731 | 158 | 32 | 1.5385 |
| KB | 731 | 122 | 49 | 0.9171 |
| 현대 | 731 | 94 | 51 | 0.7617 |
| DHI | 752 | 130 | 4 | 0.8201 |
| NVDA | 752 | 154 | 1 | 1.3207 |
| JPM | 752 | 112 | 2 | 0.5181 |
| 합계 | 4,449 | 770 (17.31%) | 139 | 0.9781 |

KOSPI 가격지수 별도 731개 중 170일 엄격 반대, 1일 zero mismatch, 평균 0.5687%p. 지수 O/C는 표기 지수 점수이지 체결 가격이 아님. 909/4,449(20.43%) 부호가 다름(0 포함). 해당 차이는 gap/timing의 영향이고 조정·기업행위·가격 결함도 혼재할 수 있음. 실제 원주가/기업행위/당시 거래 가능성 확인하지 않은 값을 진입 수익률로 해석 금지. 사용자 DL1의 T01은 다음 가능한 정규 시가에 진입해서 그날 종가로 끝나는 **별개의 라벨**임을 강제; 주간/월간 동일 기준. Funding/거래비용/미체결 추가.

### 3.2 지수 및 NVDA 외부 표시 원문 대조
- 한국 [Countryeconomy KOSPI 2025-04](https://countryeconomy.com/stock-exchange/south-korea?dr=2025-04) 22/22 close FDR 2025 캐시와 동일(0 최대 차). 미국 [S&P500 price index FRED](https://fred.stlouisfed.org/data/SP500) 실제 표 2025-03/04 레코드, 4/18 결측, [Countryeconomy S&P500 2025-04](https://countryeconomy.com/stock-exchange/usa?dr=2025-04) 21/21 close 동일. 공급 상류 계보는 별도, 단순 동일 numerical display. FRED metadata 이번 표에는 2026-12-23 마지막 날짜/19:02 CST update 표시. 12/24 XNYS early-close 후보일에도 해당 캡처 12/24 값 없음; 웹 캡처 갱신 시각과 실제 FRED API latency 동치 아님. FRED 원문 S&P 재배포 제한 및 배당 미포함 명시. 공통 가격 지수 설명용, ETF total-return 및 실행 대조와 분리.
- [StatMuse NVDA 2025-04](https://www.statmuse.com/money/ask/nvda-stock-price-history-april-2025) 21일 직접 표시와 PlainBacktest 21일 전체 일자 연결. exact O 0/21, C 0/21, V 0/21, 후보 source relative max absolute O diff 0.27662%, C 0.27657%, O→C return difference max 0.01276%p, O→C direction 동일 21/21. 둘의 price adjustments/기준일/venue 차이 가능; O와 C 같은 조정 배수라면 ratio는 취소되나 전날 C와 오늘 C는 배수 변화할 수 있음. 실제 split·dividend 조정계수/정규 raw·거래량 증명 아님; 해당 작은 O/C ratio의 제한적 arithmetic 진단만. StatMuse 자체 upstream/권리· as-of 미확인. JPM/DHI 같은 경로 direct open 실패, 한국 historical StockAnalysis custom URL direct 실패. 각 분야 actual raw open 독립 검증 **이번 회차 0건**.
- B2B의 독립 재무/기업행위 기존 사례 DHI 2025 2/7 및 5/2 배당락 0.40달러, NVDA 2024-06-10 10:1 split, JPM 배당 반례를 유지(선행 원문, 이번 신규 event 원장 미확보). 한국 권리 전수·미국 기업행위 전수·raw/adjusted factor vintage는 여전히 미확증. DHI/KB 등을 포함 배당·자사주/분할 공시와 ex date·effective open·pay date를 구분.

### 3.3 시차 join 오류의 실측 영향(2025-04 이미 본 검증 창)
XKRX의 UTC open/close와 XNYS daily close from static schedule. 2023~25 한국 731일 동일 날짜 미국 706/706 모두 한국 마감 이후, 25 없음. 한국 장전 as-of로 latest US market close strictly before open을 고르면 calendar-label gap 분포 1:561, 2:11, 3:139, 4:20; 0 없다. **이는 거래소 정보 형성의 하한이지 실제 FRED/브로커 피드 가용 시점 증명 아님.**
실제 4월 22 한국 세션의 FRED SP500 직전 완료 현지 US close-to-close 수익률 (3월 말 buffer), 따라서 22개 mapping 21 unique US session(4/18 휴일 직전 값 재사용 포함). 같은 현지 날짜 naive join은 21개 매칭/1개 없음, 21개 모두 실제 한국 장후 값. as-of vs naive 두 미국 수익률은 21개 모두 수치가 다르고, 부호 차이 8/21(38.10%). 4/17, 4/21, 4/22 등. 정확한 관측 시각·broker feed freshness 확인 전 투자 신호 사용 금지. 중복된 미국 관측을 한국 날짜 2개에 매칭하는 것은 운용 snapshot으로 가능하나 통계 독립 표본으로 별도 집계 금지; D3B2A의 unique-first 회귀와 구분. 동일 날짜 시장 비교는 한국-한국 또는 미국-미국 같은 실행 window에서 outcome 설명용으로 사용할 수 있으나 **한국 시점의 미국 동일일 값 예측 변수로 금지**. 수익률 값 원자료는 재게시하지 않음.

## 4. 기존 구현 심층 탐색과 재사용 판단
| 기존 자산(실제 고정 소스) | 재사용 가치 | 발견한 반례·제약 |
|---|---|---|
| [exchange_calendars 4.13.2/master](https://github.com/gerrymanoim/exchange_calendars/tree/eb6e13dbd430ab3dfc9770d19a419defa99b626f), Apache-2.0, 6파일(두 버전 XKRX/holiday, master XNYS/LICENSE) | UTC exchange schedules, local tz·holiday·DST·shortened session·ad hoc offset; underlying library 우선 조건부 후보 | 4.13.2 CSAT 2020까지만, master 2025. 최신 공식 예외·XNAS/NYSE 실제 venue에 match, version/hash와 override audit. 패키지 설치/실행 0 |
| [lo2cin4/lo2cin4bt 0589169...](https://github.com/lo2cin4/lo2cin4bt/tree/0589169b1195118f58709302e6fc0dfb54d9ef2e), 5파일 XKRX/XNYS CSV, manifest, static_exchange_calendars.rs, LICENSE(CC BY-NC 4.0) | precompiled schedule + pinned manifest/coverage/gap·UTC/빠른 검색 패턴. D3 파일 파싱·날짜/시각 대조 | 정적 표에 구버전 오류 그대로; 코드 L192~292 parse/manifest, embedded data integrity와 경제적/실제 시간 정확성 구분. 라이선스 noncommercial, 변환/재배포 권리 별도; 포함/전체 채택 대신 설계 참고 |
| [pacocartones/market-data-sanity-checker 0fdd664...](https://github.com/pacocartones/market-data-sanity-checker/tree/0fdd6648e1e62734194721b78ab1ee249554776b), 5파일 src/rules/calendar.ts, price/bar-missing.ts, compare/rules/close-divergence.ts, corporate/div-not-adjusted.ts, LICENSE(MIT) | 원천 간 종가 차이·일자·조정 정책·currency/venue mismatch의 품질 규칙, dividend cumulative factor 진단 등 D2 | bar-missing default 5 weekday gap(단일 실제 세션 누락 미탐지 가능), core no exchange calendar. close divergence default median 0.5% min10, run 5일 per-date 2%로 단일 결정 영향 놓칠 수 있음. corporate/div-not-adjusted 주석 L22~32 cumulative adjustment factor는 개별 누락 배당 판단 불가. 보고서 warning과 P0 pass 별개; 거래일 exact set 및 tick/critical field 검사 독자 추가; 실제 test/execute 0. |

새 구현을 모두 다시 작성하지 않고 exchange calendar library + rule checker 부분 재사용 후보; 가상 회귀/원천 독립 비교는 별도 작업. 새 공개 구현은 3 repo 16 실제 파일(두 버전 합); 포함 2 calendar CSV. 기존 직접 데이터 10파일(6가격/4지수). 후보 선택 search 12개 질의: 웹 7(가격/시장 달력/KRX/FSC/수능 예외 포함) + GitHub repo 3(달력, KOSPI CSV, raw OHLC corporate-action) + code 2(KOSPI.csv, XKRX.csv). external 직접 조회 49개 시도(웹 14: open/find, GitHub 35: branch/ref/tree/파일), 대표 실패: Yahoo history/StockAnalysis custom historical/FRED CSV/JPM·DHI StatMuse 5, exchange_calendars v4.13.2 raw 및 tag 404 2→정확 4.13.2 태그 접근 성공. 아울러 내부 정본 및 관련 원문 16개, 중간 확인/저장 직전 5개 재조회. 직접 적용한 JS 산술은 D3 후보값/일치 및 데이터 논리 감사, 예측 성능 D4 미완료. Manifest checksum 독립 추가 계산은 세션 저장 데이터 소실로 미완료. 이번 추가 공개 데이터 API 실제 인증 조회 0. 검색/추가 원문은 획득 가치 기준 선택; 해당 가격 계약의 중대 미확정은 권리 및 실응답.

## 5. DP1 최소 baseline 계약 및 API 우선순위
### 5.1 record 및 data gates
- 키: source/provider/feed/venue/MIC/instrument stable ID/ticker+revision currency/timezone + local session_date/session_type (REGULAR, OPEN_AUCTION, CLOSE_AUCTION, PRE, AFTER, 기타 정의) 및 price_kind (raw traded O/H/L/C, official close, adjusted total-return, display last, proxy, benchmark price/total return), corporate-action basis (split/unit factor vintage 및 배당 원장), bar finalized flag·trading status.
- 시간: source event/session_scheduled_open/close_utc vs official adjusted/actual session time; publication/observed/provider_as_of/received_utc, revision_id & supersedes, timezone tzdb version/calendar package commit + override effective provenance. close time은 availability 하한; unknown/same cutoff/no order margin→신호 보류. timestamp 결측을 now로 채우지 않음. 장전 직전 완료 세션의 공식 종가(날짜 명시), 장중 시가/quote/거래상태, 장후 확정 정규종가 vs extended final 구분.
- 각 record의 field status: candidate, matched_numeric, definition_verified, rights_cleared, time_verified, executable, quarantined; 별도 필드 gate, 절대 종합 평균으로 하드 게이트 상쇄 금지. O/C 동일 정의 raw native tick에서 exact(원천 명시 precision 차이 분리); 시장지수 source native precision 동일. 거래정지·실제 무체결과 결측, split/배당/상폐, calendar exception, FX/commission 데이터 포함. 필요한 비용/rights/point-in-time 없다면 해당 claim 보류. KOSPI/FRED 가격 지수 참조 vs total-return benchmark/실제 투자 가능한 ETF 분배금·가격 조정 분리.
- minimum P0 우선: (a) 정규 raw O/C, prior close/venue/time/currency, (b) session calendar/official exception/as-of, (c) action effective factor/dividend cash·record, (d) benchmark 동일 시간·정의, (e) 실제 fee/risk/rights. volume/spread/유동성은 실행 정책에 따라 P0, 독립 기술 신호는 P1. S02 업종 비교는 PIT 섹터 membership/asset benchmark 확보 전 보류. 시장/업종 데이터 추가 지표는 그룹 증분 효과 확인 이후. API latency 실측 없이 timing SLA 숫자 확정 금지.

### 5.2 공급원/구체 시험
| 목적 | 우선 원천 | 이번 판단과 다음 요청 |
|---|---|---|
| 국내 과거 독립 기준 | FSC [지수 V3](https://www.data.go.kr/data/15094807/openapi.do) 및 [주식 V3](https://www.data.go.kr/data/15094808/openapi.do), 공식 KRX 자료 | 지수 V3 신규 원문 직접 확인(2026-12-17 수정): REST/JSON/XML, 2020부터, 3 연산, key/free, D+1 영업일 13시 이후, 2024-12-06 일부 index rename, beginBasDt >=, endBasDt < 라고 명세 표시(실응답 확인), pageNo/numOfRows/idxNm. 제3자 권리 포함 표시, 사용권 계약/상류 확인 전 재배포 금지. 주식시세/권리 선행 D1. 과거 감사 보조만, 장전 최신·당일 시가 용도 금지. |
| 국내/미국의 실제 최신 정규 가격 | KIS와 Toss 읽기전용 동급 우선, Kiwoom 국내/Alpaca US 독립 대조 | R2-B1 기존 명세: KIS 국내 일봉 J/KRX·raw flag 1·100개 cap 등, 실제 15:30 vs 20:00 검증 필요; Toss GET /api/v1/candles adjusted=false, 200 count/pagination; /api/v1/market-calendar/KR,/US; 지수/섹터는 별도. KIS/Alpaca 미국 feed/SIP/entitlement, Toss US feed 및 용도/사용권 별도. 인증 응답 0. |
| 시장 및 섹터 | KR-06 FDR, FSC index V3, KIS/Toss index 및 market indicators; US FRED/SOX/NASDAQBANK 및 지수/권리 API | KOSPI 경로 977일, 표본 close 22/22; FRED SP500 21/21. 지수 price-only. 동일 venue/일자/가격종류 및 충분한 PIT 동종업종 지수·total return benchmark 필요. FRED 원시 제공권 제한, 캡처 시점 12/23 last date이므로 실시간 대체 아님. |
| 기업행위 및 공시 | 공식 SEC/IR·KRX KIND/DART, FSC 권리일정/증권사 권리 조회 | 과거 6사 72개 후보 중 중요한 action/date·split unit/EPS·배당·권리. 당일 발생 공시 원천 시각·정정, KIS/Toss 뉴스의 실제 timestamp, latency/권리 R2-B2. 전체 판정 필요. |

선정 우선 검증 small batch: 6개 고정 종목 2025-04-17~30(기존 5사 사건), NVDA 2024-06-07/10 split, DHI 2025-02-07/05-02 배당(선행 반례), 국내 2026-09-11/14 제도 경계 및 12/22~24 latest; 달력 2025-11-13/2025-01-09/4/18/미국 조기 종료/2027 개장 예외. 원천/독립 source same field native precision 및 보유 rights 비교. 실제 2026 열린 장에서 open 전 prior completed close, open after actual first value/quote, pre-close provisional, post-close official, after-session final, 다음날 FSC 결과에 대한 비교. 날짜 window는 연구 가설 검증·승인 시험의 사전 계약이며 단일 소표본 수익성 최적화 목적 아님. API 키·개인계좌·권리·비용은 **별도 사용자 승인 및 실제 구독 조건 확인 후**. 안전 read-only endpoint allowlist 및 auth isolated, 키를 Claude로 보내지 않고 원장→권리 허용 evidence packet만 분석. 100/200개 cap·반복 cursor·내부 오류·missing no zero·exchange calendar mismatch를 regression. 전체 수익성, P0 원가/체결/metadatum·PIT 게이트를 수치 표본 통과만으로 제거하지 않음.

## 6. 종료 및 다음 순서
DP1에서 실제 날짜·시각·가격 정의의 오류 규모와 기존 재사용 후보, 최소 API 계약을 확립했으나 fully qualified raw O/C 확보 및 rights/fee/time verification은 아직 없다. **D4a는 조건부 기술 진단**부터(공개 자료의 허용 범위 안에서 계산법/정보 영향·비용 민감도 및 시간순 귀속 구분; 실제 순수익/alpha 판정 금지). 먼저 R3-DP1a/R2-B2에서 허용된 원천(특히 시장/업종 및 공식 action·원주가/rights)과 2025~26 예외 달력을 검증, API 실제 인증은 별도 승인. D4a의 실제 성과는 최소 raw/rights/benchmark/거래비용 통과 범위만; 폭넓은 calendar/가격 검사를 반복하는 대신 작은 고가치 검증/영향에 집중. 사용자 고정 6사/72 사건/2023–25는 엔지니어링 및 반례용, OOS/대표 성과 불가. B3a/C4C 실적·기대·기업 핵심 위험, D5 통합 및 R1-B Claude Pro 별도 승인 유지. 모든 연구 결과/제약·우선순위를 계속 누적한다.

[DP1 집계 검산 JSON](DP1_DATA_AUDIT_AGGREGATES_v0.1.json). 실제 데이터값/시계열 원자료 및 개인/인증정보 미저장.
