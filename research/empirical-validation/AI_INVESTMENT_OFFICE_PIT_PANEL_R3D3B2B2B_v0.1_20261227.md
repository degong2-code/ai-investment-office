# R3-D3B2B2B — 전 종목 일별 패널 후보 확보 및 공개 AI 투자 연구 엔진 감사

기준일: 2026-12-27 KST | v0.1 | 상위 B2(패널 취득·품질 게이트)
방법: [UDRP-alpha.4](../methodology/UDRP-alpha.4.md) 전문 및 [연구 운영 표준](../RESEARCH_OPERATING_STANDARD.md), [B2A](AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2A_v0.1_20261227.md) 읽고 적용. 동일 6개 사전 고정 코호트/실제 회계기간 종료 2023~25/2022 warm-up. 연구 목적은 결측·품질·시점 및 재사용 자산 검증, 투자 전략 결과 탐색 아님. 제품 구현·설치·유료 계약·키 발급·실제 주문 없음.

## 1. 새 결론
- GitHub 코드 검색 DHI.csv에서 source_snapshot.json, security_master.csv 발견 → [PlainBacktest](https://github.com/Sixian-Li/plain-backtest) commit 36adf234a7b98e1bb30356350a9274d33e63f835에 실제 장기 일봉 3종목 확보. DHI 630개 결측 채움; 한국 3×731 + 미국 3×752 = 4,449/4,449 날짜별 종가/가격 후보, 2022 warm-up 1,491/1,491. 미국 3종목 실제 adjusted OHLCV 원문. 날짜·값·OHLC 체크 통과, 독립 SHA256 4/4 일치. 아직 원시 가격/거래량·기업행위·전체 PIT/권리 검증은 통과하지 않았다.
- PlainBacktest는 자연어 → 에이전트 Skills → 동결 실험 → 데이터 게이트 → 명시 체결 규칙 → PyBroker 및 독립 원장 대조 → 재현성 보고/계보를 구현한 프로젝트. 단순 가격 데이터 외 R3-D4/D5/R4와 운영/자가발전 연구에 재사용 가치가 크다. 코드 MIT, 배포 데이터 CC BY 4.0 권리자 명시. 원천 구매 데이터의 권리 이전은 별도 확인; PyBroker 1.2.12 Apache-2.0+Commons Clause(판매 관련 제한) 별개.
- DHI 2023~25 실제 종료 기준 12개 발표 원문 및 거래일 연결, SK 포함 24/72개 발표일·원문 후보. DHI 분기 순주문 합계 FY24 및 FY25 2/2 일치. DHI 2025-04-17 SEC 8-K accession/수신시각 원문 확인 성공; 회사 IR 최초 발표 시각과 다름.
- 종가/총수익률/거래량 정의 실제 검증: DHI H1 121일 중 0.1%p 차이 2개가 배당락으로 확인되고 현금배당 산식을 적용하면 모두 0.1%p 이내. NVDA 10:1 분할일 연속가격 확인. 조정거래량의 소수점 레코드 727/2256 → 원시 체결량·유동성 모델에 부적합.
- 실시간 후보 Tiingo/Twelve Data 공식 API 문서에서 새로 확인: Twelve Data 기본 미국 real-time은 약 5% 거래량 venue 샘플, EOD 전시장 집계는 다음 거래일 ET 자정 이후. Tiingo EOD는 현지 EST 17:30경/20:00까지 정정; 24x5 derived feed의 prevClose가 수정주가이면서 공식 종가 부재 시 임시 가격/prevDate=null. 현재가나 정규장 시가·종가 대체를 자동 허용하지 않는다. 실제 인증 호출/피드 권한·지연 미검증.

## 2. 실제 가격·거래일·파일 해시 검증 (D3)
원천 고정: [commit 36adf234a7b98e1bb30356350a9274d33e63f835](https://github.com/Sixian-Li/plain-backtest/tree/36adf234a7b98e1bb30356350a9274d33e63f835). 직접 GitHub 파일 내용을 전부 조회함. 
| 경로 (data/processed/daily/equities/) | 원문 blob SHA | 전체 행/시작일 | 2023~25 | 2022 |
|---|---|---|---:|---:|
| DHI.csv | 6cdefe79da2983ef0438afaf798eefd0428f7ae1 | 8,588 / 1992-06-05 | 752 | 251 |
| NVDA.csv | 13576ff4e215037057c344b793494ec22e701fd5 | 6,925 / 1999-01-22 | 752 | 251 |
| JPM.csv | cc66b6a198ed4cff6778f902693d95a7eb2cd243 | 9,214 / 1990-01-02 | 752 | 251 |

모두 2026-08-04 종료. 거래일 [XNYS.csv](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/processed/calendars/XNYS.csv) blob 3f53ba33a2f557ef69a413d1c4f8067a03442db5, exchange_calendars 4.13.2 생성, UTC open/close 및 early-close 표시. 2023/24/25=250/252/250. 실제 기간 각 종목의 날짜 차집합 양방향 0, 중복/역전/수치(양수 OHLC, nonnegative volume)/OHLC 관계/종목오류 0. 2022 각 251일. 달력/데이터 동일 프로젝트 파생이므로 독립 거래소 수신 증거는 아님. B2A의 한국 KOSPI 731×3 및 warm-up 246×3 유지. 4,449/4,449 가격 후보 및 1,491/1,491 준비 구간 확보; 2026년 마지막 분기 발표 반응 조회 구간으로는 미국 8/4까지만 포함.
독립 JS SHA256 계산(abc 알려진 테스트 벡터 1/1 먼저 확인, ASCII 원문 전체 바이트) → [source_snapshot.json](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/backtest/docs/release/source_snapshot.json) 대조 4/4:
| 파일 | 계산 및 기록 동일 SHA256 | 바이트 |
|---|---|---:|
| DHI | 21cd3fb590eb8ff54f856e218a3b941403831911e0d25dfc06d12dbc30044d67 | 540025 |
| NVDA | 5b58c1fc69dc353b0ce807f5aba56160751255715347cd56b4d8fff20943a895 | 467336 |
| JPM | 16dad03eb34bb19b53ffaee009ffc33ed9eaa076eed5a6db24e03b47ffe198a1 | 577528 |
| XNYS | 08551fe647c2e7cdc7aa7ae00df6aa0c3446e4bdef5c8b624a5797ad8a25eac9 | 504886 |

[sp500 manifest](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/processed/universes/sp500/manifest.json) blob cd3fb5ed83f0843f81e226a26cd0d81f4ce54565, [registry](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/sp500_history_registry.json) blob 2d08913abda12a57754021c58c77f3a623326748: rethink 구매 ZIP(원본 미첨부)의 split_and_dividend_adjusted OHLC, adjusted volume, total return approximation; 원시 종가는 원래 감사용, canonical에서는 제거. [quality_report](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/processed/universes/sp500/quality_report.md) 전체 1,299 증권, 7,377,574 가격행, 역사 구성원 1,332 interval, 전체 형식게이트 통과라는 제공자 보고. 회원 기간 결측 14종목, 24거래일 공백, 17,265 일반 결측; boundary censoring, 분할/배당 이벤트 독립 원장 없음, 조정 거래량, 가격 이상치 등 명시. 실측 목표 3종목 소수점 거래량 DHI 562/752, NVDA 0/752, JPM 165/752, 총 727/2,256. 원시 거래량 아님을 관측에서도 검증.

### 독립 가격원천 비교
B2A와 동일 파일 다시 조회: [Ntare](https://github.com/Ntare2013/SP500_Stocks_Prices_Returns/blob/main/SP500_Stocks_Prices.csv) SHA 3c9089bbc02b93cafce00f45883483bd10b9d8f5, [2025 H1 sample](https://github.com/Nishikantsay/S-P-500-Stocks-Dataset-2025.ipynb/blob/main/sp500_2025_h1_wide_clean.csv) SHA 0070107c7ac6f3bbb4e4a8ad4dd3038d3057fe15. 2023~25 일일 종가비율 751쌍씩 Ntare 대비 최대 차 NVDA 0.003529%p, JPM 0.000058%p, 각 0.1%p 초과 0. 공급원 계보 독립 여부는 미확인.
H1 122일 종가/121일 수익률: DHI 0.1%p 초과 2일(2/7 +0.27909%p, 5/2 +0.32409%p), NVDA 0, JPM 2일(1/6, 4/4 배당일). DHI 회사 원문 [FY25 Q1](https://investor.drhorton.com/news-and-events/press-releases/2025/01-21-2025-113028149) 및 [Q2](https://investor.drhorton.com/news-and-events/press-releases/2025/04-17-2025-113034293) 각 주당 $0.40 record date 2/7, 5/2, [배당락 이력](https://stockanalysis.com/stocks/dhi/dividend/)와 일치. H1 가격에 (P_t+D_t)/P_prev−1 적용 후 PlainBacktest와 비교: 121개 중 0.1%p 초과 0, 최대 0.01466%p(이전 0.32409%p). 단순 배당수익 보정과 제공자 backward adjustment 방식의 차이 및 반올림 가능. 정확한 과세·재투자/현금 이벤트 원장 아님.
NVDA [SEC 8-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000113/nvda-20240522.htm), [effective amendment](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000144/nvda-20240607.htm) 10대1 분할 2024-06-10 장 시작 분할 가격. 실제 해당 adjusted close 6/7→6/10 변화 +0.74614%로 90% 허위 하락 없음. 전체 corporate-action ledger 및 원시 실행가 미확증.
시장 기준선은 가격 지수와 종목 배당 포함 수익을 혼용하지 않음. 총수익 기준선/ETF(분배금 반영, 비용 차이)와 가격 기준선 각각 목적별 별도 설계.

## 3. 기존 공개 AI 투자 연구 시스템(PlainBacktest) 재사용성 검증
README blob 53d40e53a1aeb9a31bc170a7c9decf16a7b95f90, [architecture](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/backtest/docs/architecture.md) c1badae81fe990c4c984a17e2bf84b3bc737aa59, [quant-backtest Skill](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/.agents/skills/quant-backtest/SKILL.md) 3cd0dfeae459a09a72c7524a4e96099393af50dc, [data-update Skill](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/.agents/skills/data-update/SKILL.md) abe24ba21fe23e52a7d19b503427fd46e98eee9c, quant-tidy Skill 25a1fcf4881071ce1c94970be19806f5c8a6b5d6. 83 실험 정의/3 계보와 immutable run, 코드·데이터·설정·환경 fingerprint, independent ledger, 중단/실패 분리, 최적 파라미터 외 전체 case 보존. 과거 run 일부와 원본 대량 파일 미첨부. 다음 실제 코드와 테스트 직접 읽음(D2):
| 경로 | blob SHA | 재사용 판단 |
|---|---|---|
| backtest/quantkit/execution.py | 351f3d399a30cbadbeb9e3d5a7a38fbbff2e30dc | ExplicitFillPolicy open/close, 양방향 adverse 비용, default MIDDLE 거부. 시간·수수료·세션 제약을 AI IV 태스크에 적용 |
| backtest/quantkit/reference.py | 2cacd93ecd7506118b5e4c2f8684597f96febde6 | 순서 독립 원장(공통 신호·정책 의존 한계); 현금/주식/주문/평가 비교 |
| backtest/tests/core/test_pybroker_golden.py | dde6fc53982c8e39dddc114c9f77c03a0ed3450f | close 신호→next-open, 당일 미래 close 금지, warm-up, adverse 비용, 두 종목 단일 cash 등 회귀 |
| backtest/scripts/data_update.py | 382e67bfa325a338d5f845b12504f554348f8db3 | shadow update, completed-session, resume raw archive, SHA, source overlap, rate limiter, quality status |
| backtest/tests/data/test_data_update.py | 17c2397d0932d213784438283c63a290e7c2f5fc | 생산 자동쓰기 금지, 장중 미완성 봉 차단, overlap 결측/조정 기준 변경 차단, 회복/검증 |
| backtest/tests/data/test_sp500_history.py | d5594dd4eeeedf5744797ba207f4b3fabd113ca1 | PIT 구성원 경계, 거래일·결측, 해시, 원본 부재 skip |

[제공자 검증보고](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/backtest/docs/release/verification.md) 2026-09-26 macOS/Python 3.13.9: 504 tests 중 498 pass/6 skip/0 fail, research 40 pass, QQQ·SPY 대조원장 예시. 당 회차 외부 엔진 설치/테스트 실행하지 않았으므로 이 숫자는 제공자 기록이지 AI IV 실행 결과 아님. 독립 검산도 회계산식·동일 입력의 일관성을 검증할 뿐 실제 시장 성과/예측력·데이터 오류를 보증하지 않는다.
[MIT](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/LICENSE) 및 [data README](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/README.md), [data LICENSE](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/LICENSE), [distribution.json](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/distribution.json) 실제 확인: 배포 권리자 2026-09-26 명시적 CC BY 4.0 승인 및 snapshot scope. upstream purchased rethink 원자료 권리 계약 전문은 미첨부, 그러므로 원시 데이터 재게시하지 않음. [third-party notices](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/THIRD_PARTY_NOTICES.md), 실제 [PyBroker license](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/backtest/docs/licenses/PyBroker-LICENSE.txt) Apache 2.0 with Commons Clause; 단순 MIT 전체 시스템 가정 금지. 판매 목적/배포권 법적 판단은 별도 확인.

Data: PlainBacktest market-data snapshot (2026-09-26), PlainBacktest data contributors. Licensed under CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ . Source: https://github.com/Sixian-Li/plainbacktest . Changes: only filtered date range and derived aggregate/validation statistics; original rows not republished. Pinned commit above.

판단: 기존 엔진 구현 자체는 유력 비교 대상이나 한국/미국 통합 fundamental PIT·뉴스·작동시점·매매 실행/실시간 권한을 충족하는 완성 제품 아님. 연구 lifecycle, 실험과 run 분리, 원장 이중 계산 및 회귀 테스트, 데이터 게이트/코드 경계 우선 참고. PyBroker 의존성 상업 제한 및 실제 성능/호환성 평가 후 모듈별 재사용 결정; 재사용이 확인될 경우 자체 백테스트 기초부터 중복 개발하지 않는다. 제품 설계·실행 승인 별도.

## 4. DHI 실제 12분기 공식 발표와 날짜 연결
DHI fiscal year ends Sep30; 2023년 3월 종료는 FY23 Q2, 12월 종료는 FY24 Q1. 2025-12-31 종료 FY26 Q1 포함. 공식 당시 IR에서 연결 매출·지배순익·세전마진·순주문·취소율 등을 확인. 아래 다음 세션은 date-only 보수적 사용시점이며 실제 발표 시각이 확보되면 수정 가능. 2025-04-18 휴장 → 다음 세션 4/21(2025-04-17 발표 장전 검증 사례와 구분).
| 실제 기간 끝 | 회사 분기 | 발표일(현지) | 보수적 다음 세션 | 공식 IR |
|---|---|---|---|---|
| 2023-03-31 | FY23 Q2 | 2023-04-20 | 2023-04-21 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2023/04-20-2023-113045164) |
| 2023-06-30 | FY23 Q3 | 2023-07-20 | 2023-07-21 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2023/07-20-2023-113034956) |
| 2023-09-30 | FY23 Q4 | 2023-11-07 | 2023-11-08 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2023/11-07-2023-113102902) |
| 2023-12-31 | FY24 Q1 | 2024-01-23 | 2024-01-24 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2024/01-23-2024-113041740) |
| 2024-03-31 | FY24 Q2 | 2024-04-18 | 2024-04-19 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2024/04-18-2024-113040879) |
| 2024-06-30 | FY24 Q3 | 2024-07-18 | 2024-07-19 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2024/07-18-2024-113040388) |
| 2024-09-30 | FY24 Q4 | 2024-10-29 | 2024-10-30 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2024/10-29-2024-103109072) |
| 2024-12-31 | FY25 Q1 | 2025-01-21 | 2025-01-22 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2025/01-21-2025-113028149) |
| 2025-03-31 | FY25 Q2 | 2025-04-17 | 2025-04-21 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2025/04-17-2025-113034293) |
| 2025-06-30 | FY25 Q3 | 2025-07-22 | 2025-07-23 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2025/07-22-2025-110041577) |
| 2025-09-30 | FY25 Q4 | 2025-10-28 | 2025-10-29 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2025/10-28-2025-103117295) |
| 2025-12-31 | FY26 Q1 | 2026-01-20 | 2026-01-21 | [원문](https://investor.drhorton.com/news-and-events/press-releases/2026/01-20-2026-113048753) |

원문 날짜 12/12 XNYS와 실제 DHI 파일 연결. FY24 순주문 18,069+26,456+23,001+19,035=86,561, FY25 17,837+22,437+23,071+20,078=83,423; 각 연도 IR 합계 정확히 일치. 단위 주택, orders vs closings, 취소율, 주문금액/마진, 매출 성장과 미래 매출의 선행성 পৃথ도 관리. 실제 2025 Q3 순주문은 전년 동분기 대비 유사하나 주문금액 -3%, 지배순익 -24% 등 실제 서로 다른 신호; 2026 Q1 순주문 +3%에도 순익 -30%, 세전마진 11.6%이며 과거 보증 비용 회수 효과 40bp 포함. YoY 주문 하나로 매출/수익성 예측 확정 금지.
[SEC DHI accession 0000882184-25-000018 원본 index](https://www.sec.gov/Archives/edgar/data/882184/000088218425000018/0000882184-25-000018-index.htm) 직접 열람 성공(2025-04-17 Accepted 11:26:40, 8-K item 2.02/9.01 및 EX-99.1 링크). SEC 접수 시각을 IR 최초 공개 시각으로 소급하지 않는다. EDGAR direct index는 앞선 companyfacts 요청 실패와 별개 실측 접근 경로. 각 분기의 accession, EX-99.1 숫자, acceptance/timezone, 최초 IR 시간, 정정·10-Q/K는 잔여. SK 12+DHI 12=24/72 원문 날짜, 다른 4기업 48분기 원문과 전체 PIT 레코드 게이트 진행 필요. 2022 warm-up 재무 별도.

## 5. 최신 정보 API 및 운영 계약
[PlainBacktest data_update_registry](https://github.com/Sixian-Li/plain-backtest/blob/36adf234a7b98e1bb30356350a9274d33e63f835/data/data_update_registry.json) 5e1ea80ffd42d3509ca248fbc7ff7b750d8536fd: primary Twelve Data adjusted; Tiingo 교차 비교, 45일 overlap, 10 거래일 최소/10 안정 tail, 수익률 차 0.001(0.1%p), 60일 cross check. 503회원 후보 shadow 및 archive replay, production_writes_enabled false, 승인 가격 promotion 미구현, scheduler 미설치, benchmark ETF shadow 미구현. 실제 구현 및 테스트 읽었지만 외부 API 이용하지 않음. 개별 필드의 공급자 변경/기업행위 있을 때 overlap 재확인; 기존 가격 자동 덧붙임/덮어쓰기 금지. 별도 금융 실시간 공식 원문 검사:
| 후보 | 공식 문서의 실제 확인 | 판단 |
|---|---|---|
| [Twelve Data US data](https://support.twelvedata.com/en/articles/9935903-us-stock-market-data) / [plan](https://twelvedata.com/pricing) | 기본 real-time 미 exchange-license venue 약 5% 전체 거래량. full-market consolidated 별도. EOD/역사 전시장 집계는 다음 trading day ET 자정 이후; basic부터 제공 명세 | 실시간 가격 연구 후보, 통합 거래량/정규장 공식 시가·종가 동일 가정 금지. 실제 응답 및 사용권 별도 |
| [Tiingo EOD](https://www.tiingo.com/documentation/end-of-day) | 원시 및 adjusted OHLCV, dividend exDate/split factor, 대부분 미국 주식 EST 17:30경, 20:00까지 정정 가능 | 기업행위·원시 가격/정정 provenance 비교 및 장마감 이후 EOD 우선 시험 |
| [Tiingo 24x5](https://www.tiingo.com/documentation/equity-realtime-stock-data) | 다중 venue/ATS/OTC derived feed; tngoLast는 last 또는 조건부 mid, prevClose는 EOD adjClose 및 이전/현재 거래일 전환 ET 20:00, 공식 종가 unavailable이면 임시 마지막 가격 및 prevDate=null; open은 자체 consolidated feed 산출 | 실주문용 last/primary open/공식 close와 구분. timestamp, prevDate, price_type, venue/session 필수. null/예상 거래일 mismatch/정밀도·지연 불명 시 차단 |

DHI 별도 공개 원문 [Macrotrends](https://www.macrotrends.net/stocks/charts/DHI/dr-horton/stock-price-history), [Odin500](https://www.odin500.com/historical-data/dhi), [Macrosights](https://www.macrosights.com/data/dhi-stock-price) 2026-12-24 close $131.49로 최신 일자 확인. Macrosights adjusted close 2026-12-25 파일 갱신 표시; 과거 연간 관측치 250/252/250 및 2022 251개. 전체 CSV 미취득, 같은 원천일 가능성, 실시간 SLA 아님. [Yahoo download help](https://help.yahoo.com/kb/SLN2311.html) Gold 구독 제한, [DataCedar](https://datacedar.com/markets/nyse/dhi) search 명세 free last year/API key, 직접 페이지 접근 오류; [HistoricalData.net](https://historicaldata.net/about.html) 유료. Odin500 데이터 UI와 Macrosights downloadable adjusted 단일 가격, API/권리 미확인. 기존 DHI 결측을 해결했으므로 더 이상의 동일 목적 후보 탐색은 후순위.
한국 KIS 및 DART 당일·전날 API, 미국 인증 API, KRX/NXT market flag 가용시점, 뉴스/공시 변경/지연 검증은 아직 미확증. 공급원 권리·비용/키 등 별도 승인. 장전/장중/마감/과거 연구 데이터 계약을 구분하고 최신성 실패를 대체 공급원으로 숨기지 않는다.

## 6. 다음 회차 B2C와 연구 운영 변화
1. 전체 가격 날짜 후보 4,449 완료, 이를 곧바로 백테스트 데이터 승격하지 않는다. raw OHLCV/독립 기업행위·거래소 세션·정정 및 원천권리 게이트; 수급/유동성은 한국 수급 필드·미국 raw volume 별도.
2. NVDA, JPM, KB, 현대건설 48분기 당시 IR/SEC/DART 원문, 실적/KPI, 공시 index acceptance, 정정/빈티지/공시시각 확인. SK/DHI 24개도 값과 빈티지 단위 레코드 완성 및 원본 대조. 2022 재무 warm-up와 2026 마지막 실적 발표 이후 가격 및 252일 타깃 관찰 범위 별도.
3. 미국·한국 기준선/업종(가능시 대상 종목 제외) 및 외부 요인 피처/자료 시차 검증. 가격수익/총수익 차등, 업종/사업 특화 피처, 시장 수준 통제. B2 완료 후 B3 사전 고정 시계열/증분 검증 진행.
4. 실험/실행/파라미터 case와 원장 일치 게이트를 채택 후보로 연구한다. 외부 프로젝트 테스트·코드·데이터 라이선스 및 실제 성능을 구분. 이전 검증 결과는 불변 원문 보존; 신규 회차가 상태 갱신. PlainBacktest와 DartLab를 양대 벤치마크에 추가, 그 외 출처 계속 폭넓게 조사.

실행 기록: GitHub 글로벌 code query 2 (DHI.csv, DHI US DHI.US.csv), PlainBacktest 직접 파일 7+9+9+6=31회, 비교 파일 3회, 실제 데이터 및 해시/통계/공시일 독립 JS 계산. 웹 검색 4+2+4+3=13개 개별 검색, 직접 open/click/find를 통해 DHI 공식 IR 12건 및 SEC 원본/문서/배당/최신 가격과 공급원 명세 확인. 일부 검색/툴 결과는 길이 제한으로 뒤쪽 원문 재조회, 후보 실패 명시. 이전 회차 report 저장 성공을 다시 읽고 인덱스/등록부/상태 복구 후 수행. 제3자 원본을 공개 repo에 전재하지 않음. 실증 전략·실계좌·인증 API 테스트는 이번 회차 미실시.
