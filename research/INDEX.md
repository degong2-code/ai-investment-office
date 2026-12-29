# 연구 색인

기준일: 2026-12-29 (KST). 원문별 관측·검증 한계와 다음 연구를 반드시 함께 읽는다. 아래 8건은 2026-12-26 연구 결과를 이관한 것이다. 정본은 향후 변경 이력을 추적하고, 연구 보고서는 작성 시점의 근거/한계를 보존한다. 제품 정본 외 7건의 연구 보고서는 확정된 매매 전략이 아니다.

| 날짜 | 문서 | 내용과 검증 범위 |
|---|---|---|
| 2026-12-26 | [AI_INVESTMENT_OFFICE_PRODUCT_CANON_v0.2_20261226.md](../docs/PROJECT_CANON.md) | 제품 정본 v0.2 — 사용자 합의 방향·후보 설계·가상 조건 테스트. 실제 운영 미검증 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_DATA_SOURCE_RESEARCH_v0.1_20261226.md](data-sources/AI_INVESTMENT_OFFICE_DATA_SOURCE_RESEARCH_v0.1_20261226.md) | R2 — 공급원 예비 연구; 실제 접근/가격/권한 미검증 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_STRATEGY_RESEARCH_R3A_v0.1_20261226.md](investment-strategies/AI_INVESTMENT_OFFICE_STRATEGY_RESEARCH_R3A_v0.1_20261226.md) | R3-A — 전략 연구 지도; 문헌·코드 검토, 실증 미완료 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_LONG_TERM_METHODS_R3B1_v0.1_20261226.md](investment-strategies/AI_INVESTMENT_OFFICE_LONG_TERM_METHODS_R3B1_v0.1_20261226.md) | R3-B1 — 장기 가치/팩터 방법론과 가상 검산 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_PRICE_DRIVERS_R3D1_v0.1_20261226.md](price-drivers/AI_INVESTMENT_OFFICE_PRICE_DRIVERS_R3D1_v0.1_20261226.md) | R3-D1 — 주가 영향 요소·가설 지도 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_CORPORATE_INDUSTRY_R3D2_v0.1_20261226.md](fundamental-analysis/AI_INVESTMENT_OFFICE_CORPORATE_INDUSTRY_R3D2_v0.1_20261226.md) | R3-D2 — 기업·산업·실적/기대 분석 규약, 가상 계산 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_CROSS_MARKET_SECTOR_R3D3A_v0.1_20261226.md](macro-analysis/AI_INVESTMENT_OFFICE_CROSS_MARKET_SECTOR_R3D3A_v0.1_20261226_public.md) | R3-D3A — 외부시장·업종 실증 문헌과 미국 소표본 검산; 원시 관측값 44행 비공개 |
| 2026-12-26 | [AI_INVESTMENT_OFFICE_SECTOR_FUNDAMENTAL_R3D3B1_v0.1_20261226.md](sector-analysis/AI_INVESTMENT_OFFICE_SECTOR_FUNDAMENTAL_R3D3B1_v0.1_20261226.md) | R3-D3B1 — 업종별 기업 내부 실적 영향, 실제 발표 사례 및 후보 KPI |

## 연구 방법론 (모든 회차 공통)
- [UDRP 0.1.0-alpha.4 원문](methodology/UDRP-alpha.4.md) — 사용자 제공 전문. 방법론 후보 자체의 성능은 미검증.
- [AI IV 연구 운영 표준 v0.6.2](RESEARCH_OPERATING_STANDARD.md) — 각 꼭지의 기존 성과·데이터/API 발굴 및 감사, 실시간/당일 정보 최신성, 회차 기록과 방법론 개선 규칙. 2026-12-27 도입 및 v0.2 중요도 비례/높은 공통 품질 하한, v0.3 A/B 독립 판단 원칙 추가; 실제 적용 효과는 후속 회차에서 검증.

## GitHub 정본 신규 회차

| 날짜 | 문서 | 실제 관측과 한계 |
|---|---|---|
| 2026-12-27 | [AI_INVESTMENT_OFFICE_EMPIRICAL_PILOT_R3D3B2A_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_EMPIRICAL_PILOT_R3D3B2A_v0.1_20261227.md) | 6개 공시 사례 첫 반응 및 4개 이후 5일, 미국 FRED 21개 변화와 KOSPI 시차 20개 실제 계산; 패널/표본외 실증 미완료 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_DATA_ACCESS_R3D3B2B1_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_DATA_ACCESS_R3D3B2B1_v0.1_20261227.md) | R3-D3B2B1 — KRX API 이관 공지, 기존 DartLab/PIT 소스·데이터 일부 실측, 공식 발표 대조 및 시세 최신성 감사; 전체 패널 미확보 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2A_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2A_v0.1_20261227.md) | R3-D3B2B2A — 가격 후보 3,819/4,449, SK 12 IR 날짜, DartLab 변환 오류 3/3 재현, 기존 사건 결측 2/2 보완; 완전 PIT·가격/권리·실시간 게이트 미충족 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2B_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2B_v0.1_20261227.md) | R3-D3B2B2B — 4,449/4,449 가격 후보, SHA256 4/4, DHI 12 IR, PlainBacktest 실행/데이터 소스 감사 및 Tiingo/Twelve Data API 명세; 원시 가격/전체 PIT·실시간 미검증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C_v0.1_20261227.md) | R3-D3B2B2C — 72/72 발표일 후보, NVDA 12 IR/JPM 12 SEC index+EX-99.1, 국내 24 사본 목록, 48 달력 연결, 분할·순익 정의·게시일 오류, edgar-pit 소스 감사/API 명세; 전체 PIT·권리·실시간 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C2_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C2_v0.1_20261227.md) | R3-D3B2B2C2 — 국내 24/24 그룹 공시 사본 표/ID, 16 시각 후보, KIND 9 헤더, SEC 10/10, 동일 단위 53/105 비교값 차이; KB 배당/소각·FSC 권리 API·KIND 구현 2·AI/MCP 공개 JSON 실제 관측, 최초시각/원천/권리/실증 미완료 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C3_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C3_v0.1_20261227.md) | R3-D3B2B2C3 — KB 12 공식 SEC 원문 60/60, 연간 빈티지 15/15 차이, 최신 6종목 웹 표시 및 기존 국내 종가 0/9 일치; KIS 공식 코드/AI MCP·python-kis·Kiwoom·Alpaca 검사. 가격 후보 격리, 권리·실시간 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B0_v0.1_20261227.md](data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B0_v0.1_20261227.md) | R2-B0 — KIS HTS/MTS 무료/통합 피드·$5 권리 불명, 키움 SDK 16 파일·시세/주문 격리, KIS 추가 3 및 AI extensions 3 파일, Kakao 100개 batch·조정/세션 반례, Alpaca 비용·권리/뉴스/컨센서스; 인증 실응답 0, 주/대체 후보와 R2-B1 시험 계획 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md](data-sources/AI_INVESTMENT_OFFICE_API_PROVIDER_DEEP_RESEARCH_R2B1_v0.1_20261227.md) | R2-B1 — Toss REST 1.2.32 200 batch/원주가/수급·WS, KIS feed 모순/4 미병합 PR/fork, GitHub 19 검색·10 repo 73파일 D2, FnSpace 권리·가격 확인; 인증 실응답 0/최종 선정 유보 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_CLAUDE_PRO_OPERATION_R1A_v0.1_20261227.md](ai-operation/AI_INVESTMENT_OFFICE_CLAUDE_PRO_OPERATION_R1A_v0.1_20261227.md) | R1-A — Claude Pro SDK/CLI 구독·bare와 API key 비용 반례·권한/한도 정책, 11 GitHub repo 질의·10 repo 67소스/8 issue, 기존 금융 워크스페이스·스킬·수집기 재사용 판단; 실제 로그인·호출 0, R1-B 승인 필요 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_DATA_PIPELINE_REUSE_R1A2_v0.1_20261227.md](ai-operation/AI_INVESTMENT_OFFICE_DATA_PIPELINE_REUSE_R1A2_v0.1_20261227.md) | R1-A2 — PRISM/LangAlpha 고정 2 repo 60파일·7 issue, KIS 시세/뉴스/수급/DART·PIT 및 source lineage/correction/권한 반례; FMP 공식 Claude MCP·조건부 AI 권리·요금, 가상 산술 4건·인증 0 |
| 2026-12-28 | [AI_INVESTMENT_OFFICE_SOCIAL_LEADS_REUSE_R1A3_v0.1_20261228.md](ai-operation/AI_INVESTMENT_OFFICE_SOCIAL_LEADS_REUSE_R1A3_v0.1_20261228.md) | R1-A3 — 영상 3단서, 공식 Claude 스킬/반복 검증/모의운용 6 repo 71파일 및 제3자 원장 701행/698행동 산술, exact trading-loop 미확인, 앱 모의, holdout/시점/갭 반례, 신규 전략 성과 미검증; [증거](ai-operation/R1A3_DISCOVERY_EVIDENCE_v0.1.json) |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4_v0.1_20261227.md) | C4 — KRX 2026-09-14 장후 제도 변경 전후 2/2→0/2, 30행 OHLCV 대조/종가 2/30·방향 7/27, 2025 사건 7/7, 거래대금 proxy 7,792/7,792, KXT/KRX skill·pykrx/stock_db 소스 26파일 감사; 인증 0·원시/권리/전체 PIT 미승격 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4B_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_PIT_PANEL_R3D3B2B2C4B_v0.1_20261227.md) | C4B — 현대건설 공식 DART 12/12 본문/dcmNo, 60+60 수치, 동일 단위 24/50 및 연간 2023/24 8/8 차이, IR 목록 11/12, 최초 시각 0/12; 4 repo 19파일 D1/D2, OpenDART API·약관 및 local adapter 후보; 인증 0/전체 PIT 미승격 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md](price-drivers/AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md) | DP0 — 투자 결정 중요도·정확도 비례; 6사 사건·24/50 빈티지 차이 재계산, 3 repo 23파일 D1/D2 감사, 운영 표준 v0.2 및 우선순위 재정립. 실제 전략/가중치/API/전체 실증 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_DECISION_LOGIC_R3DL0_v0.1_20261227.md](investment-strategies/AI_INVESTMENT_OFFICE_DECISION_LOGIC_R3DL0_v0.1_20261227.md) | DL0 — 판단 논리/정보 결합 범위, 학술 결합의 상이한 결과·3 repo 23파일 감사/가상 산술 및 8/8 조건 테스트. 전략·가중치·실증 미확정 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_DECISION_CONTRACT_R3DL1_v0.1_20261227.md](investment-strategies/AI_INVESTMENT_OFFICE_DECISION_CONTRACT_R3DL1_v0.1_20261227.md) | DL1 — L/S/E/T/P 상세 연구 사전 계약, 진입/청산/비중 검토·9개 시범 신호·거래 가능 타깃 및 P0 필드/비용/OOS 비교. 3 repo 10 원문, [가상 검산 25/25](investment-strategies/DL1_SYNTHETIC_CONTRACT_CHECKS_v0.1.json), 전략/실증/API 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_BASELINE_DATA_AUDIT_R3DP1_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_BASELINE_DATA_AUDIT_R3DP1_v0.1_20261227.md) | DP1 — 6사 5,940/5,940 거래일, KOSPI 977/977, O/C vs C/C 반대 770/4,449, 미국 동일일 706/731 미래정보, 수능일 4.13.2 시간 오류, KOSPI/SPX 22/22·21/21, NVDA O/C 방향 21/21·절대 0/21, 3 repo 16파일 및 [집계 JSON](empirical-validation/DP1_DATA_AUDIT_AGGREGATES_v0.1.json); raw·권리·인증·실증 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_SIGNAL_DATA_SENSITIVITY_R3DP1A_D4A_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_SIGNAL_DATA_SENSITIVITY_R3DP1A_D4A_v0.1_20261227.md) | DP1a/D4a — 2023/24/26 KRX 직접·2022/25 보완, NVDA 공식 split/2 raw sample·1/5/20 창 반전, 4,449 후보 lag·M20/lowvol 순위 민감도·6/6 대체 검산, TickerDB/Massive 및 4 repo 19파일, [집계 JSON](empirical-validation/DP1A_D4A_SENSITIVITY_AGGREGATES_v0.1.json); 원주가/권리/인증·경제 성과 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_EARNINGS_EXPECTATION_AUDIT_R3B3A_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_EARNINGS_EXPECTATION_AUDIT_R3B3A_v0.1_20261227.md) | B3a/C4C — NVDA 12 공식 전망/11 비교(매출 11/11 상, GM 5/5/1), 6 pre-date 후보·0 E01, split TTM 혼합 3/9, 3 repo 8 파일 및 TickerDB/OHLC.io/Eulerpool API 명세; [집계](empirical-validation/R3B3A_EARNINGS_DIAGNOSTICS_v0.1.json), 경제 실증 미승격 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_VALUATION_QUALITY_R3B3B_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_VALUATION_QUALITY_R3B3B_v0.1_20261227.md) | B3b/L — 6사 고정 원문(비금융 4·금융 2), CFO/FCF 정의·분기/연결·CET1/위험 검산, 8/8 산술 검사, 4 repo 29파일 고정 SHA·RI 이중 성장 반례, Sharadar/Intrinio 후보; 실제 가격·권리·경제적 실증 미확증. [집계](empirical-validation/R3B3B_VALUATION_DIAGNOSTICS_v0.1.json) |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md](investment-strategies/AI_INVESTMENT_OFFICE_DUAL_DECISION_CONTRACT_R3DL2_v0.1_20261227.md) | DL2 — 사용자 확정 A 투자 대상 선정 vs B 실제 거래 판단 독립 핵심, 전략별 중요도, 현재가/차트/수급/파생·보유/청산, A-only/B-only/A+B 증분 검증 및 D4b-1 우선. 설계 개정·성과/API/가중치 미검증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_TECHNICAL_TIMING_R3D4B1_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_TECHNICAL_TIMING_R3D4B1_v0.1_20261227.md) | D4b-1 — 6사 4,449 기술 검산, 현재/향후 cloud 1,249, RSI 30/60 초기화 190/22, Chikou 4,293 누수, 8 repo 25파일 D2, [집계](empirical-validation/R3D4B1_TECHNICAL_DIAGNOSTICS_v0.1.json); 하나/Alpaca API 후보, 경제 실증/실응답 미검증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_INDICATOR_UNIVERSE_R3D4B1X_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_INDICATOR_UNIVERSE_R3D4B1X_v0.1_20261227.md) | D4b-1X — 전체 기술지표 17계열/367 이름·방법 표기 및 [1,271 소스 레코드](empirical-validation/R3D4B1X_INDICATOR_CATALOG_v0.1.json); 13 repo 66파일; 43 OHLC 피처/903쌍 중 36 모든 6사 abs r≥.90, VP/VWAP 가상 반례, KIS·Cboe·Alpaca 데이터 후보; [집계](empirical-validation/R3D4B1X_INDICATOR_REDUNDANCY_v0.1.json); 예측력/수익성/권리/API 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_REGIME_INDICATORS_R3D4B1Y_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_REGIME_INDICATORS_R3D4B1Y_v0.1_20261227.md) | D4b-1Y — 29 출력/12 합성 경로/4,449 후보, ADX 높은 상태 중 ER 낮음 532/1820, squeeze 405일 불일치, prefix 483,720 안정·Aroon scale tie 34, 6 repo 34 파일, [집계](empirical-validation/R3D4B1Y_REGIME_DIAGNOSTICS_v0.1.json); 경제 실증/권리/API 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_FLOW_DATA_R3D4B2A_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_FLOW_DATA_R3D4B2A_v0.1_20261227.md) | D4b-2A — KRX 3 fixture/78 identity, 3사 2,193 격리 후보, OBV/실제 주체 non-substitution, KIS NXT schema 불일치·Kiwoom/Alpaca/Databento, 12 repo/74파일; [집계](empirical-validation/R3D4B2A_FLOW_DIAGNOSTICS_v0.1.json), [독립 계산](empirical-validation/R3D4B2A_FLOW_DIAGNOSTIC_METHOD_v0.1.mjs); actual API/권리/경제 실증 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_BREADTH_RS_PROFILE_R3D4B2B_v0.1_20261227.md) | D4b-2B — 사용자 확률적 손실/이익/승률 방향, 승률 vs expectancy/위험. 10 repo 52파일, 500 A/D·60 volume 공개 후보, N100 12 change events, FinanceToolkit prefix, LEAN VP/VWAP, PIT/RS·PBO tie, KIS/Kiwoom/Hana API; [진단](empirical-validation/R3D4B2B_BREADTH_DIAGNOSTICS_v0.1.json)·[독립 산술](empirical-validation/R3D4B2B_BREADTH_DIAGNOSTIC_METHOD_v0.1.mjs); 실제 API/권리/성과 미확증 |

| 2026-12-27 | [AI_INVESTMENT_OFFICE_DERIVATIVES_R3D4B3_v0.1_20261227.md](empirical-validation/AI_INVESTMENT_OFFICE_DERIVATIVES_R3D4B3_v0.1_20261227.md) | D4b-3 — CFTC 양주간 발표·Cboe OI 기준 변경, 23 TFF 합계/계약승수, 4 PCR 범주, VIX 13.69, K0 tie, GEX/OI·raw roll/basis, KIS WS 213/213, 9 repo/66 files; [진단](empirical-validation/R3D4B3_DERIVATIVES_DIAGNOSTICS_v0.1.json)·[독립 계산](empirical-validation/R3D4B3_DERIVATIVES_DIAGNOSTIC_METHOD_v0.1.mjs); 실제 API/권리/성과 미확증 |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_MACRO_PIT_R3B3CM1_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_MACRO_PIT_R3B3CM1_v0.1_20261228.md) | B3c/M1 — A/B 매크로 PIT/API, BEA GDP 3→3.3→3.8 및 54일 지연, BOK date-only gate, 10/10 시간 경계·최신 통관 잠정치, 기대치 사전 timestamp 0/3, FRED/ECOS·14 repo 63파일; [진단](empirical-validation/R3B3CM1_MACRO_DIAGNOSTICS_v0.1.json)·[독립 산술](empirical-validation/R3B3CM1_MACRO_DIAGNOSTIC_METHOD_v0.1.mjs); 실제 원시시세·API/권리/경제 성과 미확증 |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_RELEASE_REVISION_EVENTS_R3B3CM1A_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_RELEASE_REVISION_EVENTS_R3B3CM1A_v0.1_20261228.md) | M1a — 사용자 확정 최초/수정 발표별 독립 시장 사건, raw revision vs surprise, A 당시 상태/B 사건 반응, 동시 공개 묶음 중복 금지, BEA/BLS/NY Fed 근거; 실제 시장 반응/성과 미검증 |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_ISSUER_MACRO_EXPOSURE_R3B3CM2_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_MACRO_EXPOSURE_R3B3CM2_v0.1_20261228.md) | M2 — 공식 2026Q3 6사 기업별 macro exposure/회계 bridge, 삼성 2발표 media 비교·지수 충돌, 현대 guidance, KB NIM, XOM/DAL/JPM 수치, BOK I/O PIT/SEC XBRL/HS/BEA, 10 repo 45/58 files; [집계](empirical-validation/R3B3CM2_EXPOSURE_DIAGNOSTICS_v0.1.json)·[독립 산술](empirical-validation/R3B3CM2_EXPOSURE_DIAGNOSTIC_METHOD_v0.1.mjs); 경제적 효과/실제 API·권리 미확증 |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_TRADE_POLICY_R3D4C1_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_TRADE_POLICY_R3D4C1_v0.1_20261228.md) | D4c-1 — B 독립 거래상태/정책, KIS 공식 DSL·LEAN generator/API 및 15 repo 71/78, 일봉 close stop/3 tick bands 차이, 13/13 합성 경로·gap/부분/승률·기대·OCO 및 시차; [집계](empirical-validation/R3D4C1_POLICY_DIAGNOSTICS_v0.1.json)·[산술](empirical-validation/R3D4C1_POLICY_DIAGNOSTIC_METHOD_v0.1.mjs); 실제 전략/실응답/권리 미검증 |
| 2026-12-28 | [AI_INVESTMENT_OFFICE_EXECUTION_VALIDATION_R3D4C2_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_EXECUTION_VALIDATION_R3D4C2_v0.1_20261228.md) | D4c-2 — KIS/LEAN custom time·fill source chain, effective tick/tax/US fees, raw vs adjusted, PBO/DSR/chronological purge, A/B factorial, 18/18 합성·8 repo 80/90 조회(78 고유); [집계](empirical-validation/R3D4C2_EXECUTION_DIAGNOSTICS_v0.1.json)·[산술](empirical-validation/R3D4C2_EXECUTION_DIAGNOSTIC_METHOD_v0.1.mjs); 실제 엔진/수익성/실응답 미검증 |
| 2026-12-28 | [AI_INVESTMENT_OFFICE_HISTORICAL_REPLAY_R3D4C3A_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_HISTORICAL_REPLAY_R3D4C3A_v0.1_20261228.md) | D4c-3A — 사용자 확정 역사실증, 29 자산 2006–2017·86,507 자산관측간격·6,032 제한 평가, 3 결측/zero일·raw/adjusted 구분, 비용/시기/승률/하방/현금. [aggregate](empirical-validation/R3D4C3A_HISTORICAL_REPLAY_AGGREGATES_v0.1.json)·[산술](empirical-validation/R3D4C3A_HISTORICAL_REPLAY_METHOD_v0.1.mjs); equity/ETF 개별 CSV 링크 원문, 실제 실행/시장 일반화/권리/A 성과 미검증 |
| 2026-12-28 | [AI_INVESTMENT_OFFICE_MULTI_SIGNAL_POLICY_R3D4C3B_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_MULTI_SIGNAL_POLICY_R3D4C3B_v0.1_20261228.md) | D4c-3B.1 — 24 개별주·576 조합/청산·110,592 제한 평가, RVOL의 조건부 증분 및 노출 차이. [원천/관측 일부](empirical-validation/R3D4C3B_COMBINATION_OBSERVATIONS_v0.1.json), full ledger/실행 코드 미보존; 독립 재현 P0. |
| 2026-12-28 | [AI_INVESTMENT_OFFICE_PRICE_VOLUME_STRUCTURE_R3D4S1_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_STRUCTURE_R3D4S1_v0.1_20261228.md) | R3-D4S1 — 27장 사진 4묶음·VCP/실패·BB 추세·고저점/일목 구조. 26/31 source, 24 개별주·21,596 중첩 event rows 및 1,384 BB trade; [집계](empirical-validation/R3D4S1_PRICE_STRUCTURE_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3D4S1_PRICE_STRUCTURE_PILOT_v0.1.mjs). S2/S3 우선; OOS/실거래 미검증. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_CAUSAL_PRICE_LEVELS_R3D4S2_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_CAUSAL_PRICE_LEVELS_R3D4S2_v0.1_20261228.md) | S2 — 24 원본 blob SHA/76,800행/173,139 중첩 사건/576 prefix, F5 74.83% vs shifted 76.01%, 폭·재접촉 반례, confirmation/role 전환, 31/36 공개 소스. [집계](empirical-validation/R3D4S2_CAUSAL_PRICE_LEVELS_OBSERVATIONS_v0.1.json)·[실행 방법](empirical-validation/R3D4S2_CAUSAL_PRICE_LEVELS_METHOD_v0.1.mjs); 실제 성과/OOS 미확증; S3 다음. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_AUTONOMOUS_RESEARCH_R3XR1_v0.1_20261228.md](investment-strategies/AI_INVESTMENT_OFFICE_AUTONOMOUS_RESEARCH_R3XR1_v0.1_20261228.md) | XR1 — 학술·기관·실무/산업 자율 발굴 확대, 한국 turnover 원문/시장 반례, HXZ/JKP 재현 상충, ECB 312 event, JKP v1.0 402/16/59 metadata, 31 query/13 외부 파일. [집계](investment-strategies/R3XR1_DISCOVERY_DIAGNOSTICS_v0.1.json)·[산술](investment-strategies/R3XR1_DISCOVERY_METHOD_v0.1.mjs); 실제 전략/OOS 미확증. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_PROBABILISTIC_MARKET_STRUCTURE_R3XR2_v0.1_20261228.md](investment-strategies/AI_INVESTMENT_OFFICE_PROBABILISTIC_MARKET_STRUCTURE_R3XR2_v0.1_20261228.md) | XR2 — 확률/위험 원칙·WFE 동일 10월 규모(19.73x)·미시구조/흐름·공식/대가/학술·2 repo 5파일, 실제 이전 집계 22정책의 새 순위 산술. [집계](investment-strategies/R3XR2_DECISION_OBSERVATIONS_v0.1.json)·[코드](investment-strategies/R3XR2_DECISION_DIAGNOSTICS_v0.1.mjs). 신규 OOS/실거래 없음. |

| 2026-12-28 | [R3XR2A_CAGR_ACTION_ACCURACY_AUDIT_20261228.md](investment-strategies/R3XR2A_CAGR_ACTION_ACCURACY_AUDIT_20261228.md) | XR2A — 기존 실제 코드·집계 및 CAGR 재계산, 현금·노출 차이와 적중률 중시 해석 교정, 운영표준 §3.5. 신규 가격 replay 없음. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXECUTION_R3D4S3_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXECUTION_R3D4S3_v0.1_20261228.md) | S3 — 24 blob/76,800행/5,057 기회/168 portfolio replays, 거래량/CLV·구조·청산·공유현금 실제 대입, 저RVOL 돌파 승률 41.07/49.93%, 비용25bp 0/28 mean net positive. [집계](empirical-validation/R3D4S3_PRICE_VOLUME_OBSERVATIONS_v0.1.json)·[코드](empirical-validation/R3D4S3_PRICE_VOLUME_EXECUTION_METHOD_v0.1.mjs). 검증 144 prefix/5 fixtures/1,344 summary, 신규 OOS/실거래 없음. |
| 2026-12-28 | [AI_INVESTMENT_OFFICE_MULTI_LEG_RETEST_EXIT_R3D4S4_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_MULTI_LEG_RETEST_EXIT_R3D4S4_v0.1_20261228.md) | S4 — 사전등록 9a071f4, 63 blob/194,987 유효행/62 종목(새38), 2,932 기회/462+132 replays, VCP2 순익 +.409 vs −.350%, retest 열위, 20봉/HL trail 후보, 244 prefix/5 fixture/반복 동일; 공식 FSC·FDR 최신 source audit, 외부 VCP ledger 144 산술/시점 반례. [관측](empirical-validation/R3D4S4_MULTI_LEG_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3D4S4_MULTI_LEG_METHOD_v0.1.mjs). 신규 시간 OOS/한국/API 실제 접근·실거래 0. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_KR_FLOW_TIMING_R3D4S5A_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_KR_FLOW_TIMING_R3D4S5A_v0.1_20261228.md) | S5A — 최근 국내 수급/종가 자료 100 CSV, 날짜·결측 반례, 41일 65,783 종목일 실제 진단. 수정 등록 및 사후 품질 민감도 분리, 외국인/기관/가격 위치 시장별 증분, 독립 확증/거래전략 미검증. [집계](empirical-validation/R3D4S5A_KR_FLOW_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3D4S5A_KR_FLOW_METHOD_v0.1.mjs). |

| 2026-12-28 | [R0-SL1 연구 자체의 자가발전](methodology/AI_INVESTMENT_OFFICE_RESEARCH_SELF_IMPROVEMENT_R0SL1_v0.1_20261228.md) | 실제 이전 5 관측기록을 재집계: 111→63 unique SHA, S5A 날짜/분모·미래 결측, 시도·거래 원장 15/15 및 synthetic 14/14, repeat 동일. DVC/Pandera/MLflow 8 파일 D2 및 Dwork/SRE D1. [관측](methodology/R0SL1_RESEARCH_SELF_IMPROVEMENT_OBSERVATIONS_v0.1.json)·[방법](methodology/RESEARCH_SELF_IMPROVEMENT_AUDIT_v0.1.mjs)·[활성 개선 원장](methodology/RESEARCH_LESSONS.md). v0.6 시험 적용, 실제 효율/경제성·독립 미래 성능 미검증. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXIT_R3D4S5B_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_PRICE_VOLUME_EXIT_R3D4S5B_v0.1_20261228.md) | R3-D4S5B 63/64 파일, 194,987 유효행, 782 VCP2 matched, 8 exits×2 비용, 244 causal prefix/8 fixtures. 추적 stop 승률↑/순익↓, climax 필수 불승격. 기존 개발 기간/수정 자료, 현대 OOS 0. [집계](empirical-validation/R3D4S5B_EXIT_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3D4S5B_EXIT_METHOD_v0.1.mjs)·[prereg](empirical-validation/R3D4S5B_EXIT_PREREGISTRATION_v0.1.json). 목표 우선 gate v0.6.1. |

| 2026-12-28 | [AI_INVESTMENT_OFFICE_STRATEGY_FIRST_R3SF1_v0.1_20261228.md](empirical-validation/AI_INVESTMENT_OFFICE_STRATEGY_FIRST_R3SF1_v0.1_20261228.md) | R3-SF1 4 CSV SHA, 507+84개월 75 cell/96 policy, 가치·수익성/투자 조합·cash 노출 반례, 타 AI thesis source leakage 감사; 실제 individual/LLM 효과 미검증. [정보·에이전트 요구 역산](investment-strategies/STRATEGY_DECISION_REQUIREMENTS_v0.1.md)·[집계](empirical-validation/R3SF1_STRATEGY_FIRST_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3SF1_STRATEGY_FIRST_METHOD_v0.1.mjs). v0.6.2. |

| 2026-12-29 | [AI_INVESTMENT_OFFICE_ISSUER_CASH_DILUTION_R3SF2_v0.1_20261229.md](empirical-validation/AI_INVESTMENT_OFFICE_ISSUER_CASH_DILUTION_R3SF2_v0.1_20261229.md) | R3-SF2 498 CIK/2,476 rows, 1,351 dilution pairs, 1,735 cash rows. 실제 회계적 signal discrimination, future-PIT eligible 0/1,122; original SEC spot-check, 신규 trade 결과 0. [사전](empirical-validation/R3SF2_ISSUER_PREREGISTRATION_v0.1.json)·[집계](empirical-validation/R3SF2_ISSUER_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3SF2_ISSUER_METHOD_v0.1.mjs). |
| 2026-12-29 | [AI_INVESTMENT_OFFICE_KR_PRICE_VOLUME_R3SF3_v0.1_20261229.md](empirical-validation/AI_INVESTMENT_OFFICE_KR_PRICE_VOLUME_R3SF3_v0.1_20261229.md) | R3-SF3 신규 국내 12 individual stock/20,554 daily OHLCV, 5 policy, 342 checks; BASE109 completed vs FULL6, latest87/0; 선택·기업행위·시점·권리 제한. [사전](empirical-validation/R3SF3_KR_PREREGISTRATION_v0.1.json)·[집계](empirical-validation/R3SF3_KR_OBSERVATIONS_v0.1.json)·[방법](empirical-validation/R3SF3_KR_METHOD_v0.1.mjs). |

- [데이터 공급원 및 공개 구현 등록부](data-sources/SOURCE_REGISTRY.md): 실제 근거·지연·검증 수준·재사용/유보 판단을 누적 갱신하는 원천 목록.


## 이관 검증
- 2026-12-29 Codex 이관 준비: [독립 복원](../docs/handoff/CODEX_HANDOFF_20261229.md) · [정본 26개 파일 baseline manifest](../docs/handoff/CODEX_HANDOFF_MANIFEST_20261229.json) · [harness pilot](../docs/handoff/CODEX_HARNESS_PILOT_20261229.md). 연구 결과 신규 승격 없음; R3-SF3 유지, 대상 환경 검증은 이관 후.
- [MIGRATION_MANIFEST.md](MIGRATION_MANIFEST.md): 로컬 원본/공개본 SHA-256 및 이관 범위. 원문 미확인 상태에서 요약으로 재구성하지 않았다. D3A 공개본에서는 원시 관측값만 공개하지 않으며 자료 URL, 기간, 산식, 제한, 결과를 보존한다.
- 다음 회차: [현재 상태](../docs/CURRENT_STATE.md)의 사용자 확정 DL2 기준 D4b-1 거래 판단 기술 감사 완료(경제 실증 미완), D4b-1X 전체 지도 완료, D4b-1Y 계열별 심화 1차 완료, D4b-2A 수급·체결·호가 기술 감사 1차 완료, D4b-2B 시장 폭·RS·거래대금/VWAP/VP/PIT/API 1차 완료, D4b-3 파생 기술 감사 1차 완료, B3c/M1 매크로 PIT/API 1차 완료, M2 6사 노출 기술 감사 1차 완료, D4c-1 B 거래 정책 기술 감사 1차 완료, D4c-2 체결/시변비용·과최적화 기술 감사 완료, D4c-3A 대량 역사 수정 OHLC 가격-only 제한 실증 1차 완료, **M2b 실제 노출/시장 반응 및 D4c-3B 원주가/PIT·시장/기간 확대 공동 우선**, 1Y 후속 패턴/고급/MTF, B3c/M 외부 환경과 기업·업종 가치/위험 연결은 동급 독립 축(다년 B3b/L 잔여 유지), D4b-2/3 수급/파생 및 D4c 매매정책 후속; B3a/C4C 사건·기대치/정의 기술 감사 일부 완료; DP1a/D4a 기술 진단은 일부 완료, R2-B2 raw/권리/시장·업종/실측 및 D4a 경제 실증 해당 게이트 통과 후. R1-B(Claude Pro, 승인 필요)·R2-B2(API 권리/실응답/뉴스/컨센서스) 병행. 전체 PIT 게이트 및 R3-D4 수급/파생, R3-D5 통합은 유지.

## 회차 추가 형식
회차 ID·기준일·상위 목적/자료·검증 수준·새 사실/근거·결정 변화·실패·미해결 및 다음 단계. 검증에 필요한 실제 소스/버전/입력·알려진 제약을 기록. 색인과 현재 상태를 함께 업데이트한다.
