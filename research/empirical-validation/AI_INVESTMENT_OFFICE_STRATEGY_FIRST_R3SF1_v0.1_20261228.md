# R3-SF1 — 전략 선행·데이터 요구 역산: 종목선정 요소와 현금 노출, AI 역할의 제한 실증
2026-12-28 KST | UDRP-alpha.4 전문 및 운영표준 v0.6.2 | A 선정·R 시장 노출 제한 연구; B 실제 개별주 거래 판단 동급 독립, 투자전략 확정 및 실거래 권고 아님.

## 0. 진짜 목표와 이번 선택
목표는 사용자의 실제 투자 판단(무엇을 왜, 당장 언제 얼마큼, 언제 줄이고 현금을 보유할지) 및 이를 수행하는 AI 활용의 품질을 개선. 사용자는 **역사 자료로 투자 방식/전략/지표/요소/에이전트/AI 활용을 먼저 정하고 필요한 데이터를 역산한 뒤 운영 데이터 병목 해결**이라는 방향을 제시. 이를 공통 운영표준 v0.6.2에 반영; 역사 연구에 필요한 최소 품질/권리/시점 게이트는 존치, 현재 실시간 API·인증/가격·계약/실체결 등은 실제 운용 단계의 별도 gate. 단순 과거 데이터 재사용이나 당일 시세만으로 모두 해결할 수 없음. A의 미검증 중요성이 높고 최근 B same sample 반복의 한계효용 하락; 새로운 역사적 A 결합 자료를 찾고, 에이전트 구성은 별도 기존 연구의 실제 코드/실패를 확인해 설계 비교. 성공조건: 사전 고정된 가치/수익성/투자 2축 결합+노출 정책을 과거 다기간 실제 group returns로 실행, 반증·현금/MDD·비용 분리; AI 구조의 반례·검증 가능한 대안/필요 데이터 목록 작성. 실제 종목별 A+B/실시간 운용/LLM 효용은 미완료.

## 1. 탐색 결과와 재사용
- 8 GitHub repository 검색 질의(3+동일 질의 확인1+4), web query 8개(3+3+2); 후보 원문/트리 경로 직접 확인. **[a91quaini/reproduceTFRP](https://github.com/a91quaini/reproduceTFRP/tree/a5ba25ace97100bb4a5ac26339f72ea43d05c4c6)** Bryzgalova, Quaini, Trojani, Yuan, *Tradable Factor Risk Premia and Oracle Tests of Asset Pricing Models*, replication package. README data provenance의 공개 원천 Kenneth R. French Data Library, attribution 명시, 코드 MIT. data-raw/make_returns.R은 RF 날짜 join 후 excess return 변환, 논문 창 1973:10–2016:12. 3 CSV와 FF3 CSV 실제 읽고 byte/Git blob SHA 독립 검산. 원 자료 재배포하지 않음. 
- [French B/M×OP](https://mba.tuck.dartmouth.edu/pages/Faculty/ken.french/Data_Library/tw_5_ports_beme_op.html), [OP×INV](https://mba.tuck.dartmouth.edu/pages/faculty/Ken.French/Data_Library/tw_5_ports_op_inv.html), [정의](https://mba.tuck.dartmouth.edu/pages/faculty/Ken.French/Data_Library/variable_definitions.html): 6월 말 NYSE quintile breakpoints로 정렬 후 7월~다음 해 6월 주식 포트폴리오. B/M=전년도 회계 장부가/전년도 12월 시장가치. OP=이자·판관비 등을 차감한 이익을 book equity로 정규화(공식 variable definitions는 minority interest 포함; 스냅샷/정의 차이 유의). INV=총자산 증가율. raw preformed monthly return은 개별 기업 현재가/미래 FCF, 고점/저점, 산업별 KPI, 부채 안전성, 발표 기대차가 아님. 기업회계 원시 빈티지·개별 종목 구성/체결/실제 분산 및 원시 수익률 학술 공급원 검증 필요. [공식 현재 설명]은 2026년판이라 pinned 파일의 2023년말 빈티지를 현재 자료로 대체하지 않음.
- [jacobkorsgaard/fama-french-five-factor-replication](https://github.com/jacobkorsgaard/fama-french-five-factor-replication/tree/438c9418ebb920ef7d3ffca5b257bcdda6d708e7) MIT, R/Python 구현·CRSP/Compustat 조건, README/data/README/python 2x4x4 및 검증 CSV 감사. 개별 데이터 라이선스·실제 재현 불충족; 738 observations인 행 vs README 1982–2024 비교 범위 설명 등 검증 범위 차이 재검토 필요. 코드 아이디어 참고, 본 수치에는 섞지 않음.
- [ChoiInYeol/korea-deep-factor](https://github.com/ChoiInYeol/korea-deep-factor/tree/9bbb14939df4c30a39e1b580a86ab9d9fcbd8f9a) README 2000–23 KOSPI 858개·OHLCV/meta 16 특성, conditional beta/deep factor/IC. 현 생존·Yahoo 자료 필터 및 KOSDAQ 제거(국내 시장 전체/상폐·PIT 아님), 원천 권리·실자료 미확인; 주가 특성 모델을 재무 선정으로 간주하지 않음. 국내 개별 실증 후속 참고. pystock-data SEC 자료 10Q/10K·amend 등 field는 유용하지만 압축 바이너리 원천 현재 도구 경로 미지원; datasets/edgar는 SEC 원천/ZIP 명세, raw 파일 미확보; 운영 API를 막연히 추가 선정하지 않음.
- [JKP](https://jkpfactors.com/data) 93개국·153 특성 13테마 포트폴리오/stock-level 연구 원천, ZIP/Parquet 및 WRDS/vendor 조건 별도; [OSAP](https://www.openassetpricing.com/august-2024-data-release/) firm characteristic/portfolio 표본 후보. 현재 연구의 raw 표본으로 미채택, 한국/미국 확장 후보. Qlib [strategy interface](https://qlib.readthedocs.io/en/latest/component/strategy.html) forecast score와 trade decision/executor 분리, 참고. 구독·설치·외부 코드 실행·실제 API 거래 없음.

## 2. 사전등록·데이터/정책·검증
[사전등록](R3SF1_STRATEGY_FIRST_PREREGISTRATION_v0.1.json) (commit c030fcd before return file probe). 3 portfolio family(5×5 grid 25 cells each) + market excess/RF, 총 4 CSV original blob SHA 4/4·size/schema/first-mid-last probe. 3 grids 각각 726개월 196307–202312; FF3 1170개월 192607–202312. 원 논문 197310–201612 창을 기준으로 12 complete months warmup, primary 197410–201612 =507개월. preflight에서 202312까지 존재가 밝혀져 수익률 계산 전 [수정 등록](R3SF1_STRATEGY_FIRST_PREREGISTRATION_AMENDMENT_v0.1.json) 고정(0207af4): 201701–202312 =84개월 chronological secondary; 파일 첫/중/마지막 row를 schema 확인으로 보았고 같은 vintage 후향 자료, 완전히 블라인드/전진 OOS 아님. 변경한 parameter 없음. 사용 603개월×75 cell(45,225 portfolio-month 관측; 성과 591×75=44,325; 서로 겹치는 종목 및 포트폴리오). 4 CSV 기간 내 결측/무효 sentinel 없음; 공식 raw PIT 원천 비교는 미실시. 
- 3 families BM×OP, BM×INV, OP×INV에서 25개 전체/첫 요소 우호 2분위/둘째 요소 우호 2분위/두 요소 동시 우호 4cells/반대 방향 4cells. 'good'은 사전 가설 명칭: B/M·OP high quartile가 아닌 **상위 2개 quintile**, INV low 2개 quintile(총자산 증가율 낮음). 각 cell은 원자료 value-weighted, 선택한 cell들에 동일 자금 가중 후 매월 drift를 리밸런싱. aggregate grid 25 equal cells는 전체 시총가중 시장 아님. 3개 페어를 각각 비교, 삼중 조합 정보를 복원할 수 없음. 개별 주식을 매수/매도한 원장이 아니며 특정 분야 투자 권유 아님.
- R/B proxy: full 100%, half 50% risky + RF cash, gate12 (시장 proxy 과거 12완료개월 총수익률>0이면 full, 아니면 현금 100%). FF3 Mkt-RF +RF는 시장 total return proxy, RF는 미국 Tbill 수익률 proxy, 실제 증권여유자금 이자 아님. 시장 포트폴리오 자체 세 비교도 실시. 개별주 차트·수급·진입/손절/익절이 없는 **시장 전체 노출** 실험. 매월 시작 boundary 가정, 실제 EOM 정보 도착 시각/거래 호가/갭·슬리피지 미복원.
- 수수료 0/25bp per one-way turnover =.5 sum |target weight − previous end drift weight| including cash. 최초 cash, drift 재계산; 포트폴리오 구성 종목 내부 매매비용/impact/tax 불포함. 따라서 '25bp 비용'은 **cell sleeve 간 모형 비용만**. 위험 노출 다름, 시장위험 조정 alpha 아님. 월말 MDD는 장중/일별 낙폭 아님.
- 48 구조×2비용=96 policies, 24 gross paired descriptive comparisons, 75 cell-level mean diagnostics, 기간 1974–89/1990–03/2004–16/secondary. 591 prior-only gate prefix checks,4 fixtures 모두 통과; 두 번 결과 동일. 실제 runStudy 수행, wrapper CLI 자체 미실행. [집계](R3SF1_STRATEGY_FIRST_OBSERVATIONS_v0.1.json)·[재현코드](R3SF1_STRATEGY_FIRST_METHOD_v0.1.mjs). 무효화/통계적 유의/실제 미래 성과 확증 아님; confidence intervals 없음.

## 3. 실제 역사자료 결과 (25bp sleeve 비용, full risky)
| family | 선택 | 1974–2016 CAGR% | 월말 MDD% | 2017–23 CAGR% | 월말 MDD% |
|---|---|---:|---:|---:|---:|
| BM_OP | all25 | 13.77 | 53.46 | 11.42 | 26.03 |
| BM_OP | first_good | 16.02 | 59.01 | 8.25 | 36.84 |
| BM_OP | second_good | 16.06 | 46.61 | 10.15 | 28.47 |
| BM_OP | both_good | 18.14 | 52.66 | 7.42 | 36.27 |
| BM_INV | all25 | 14.41 | 54.80 | 11.23 | 27.60 |
| BM_INV | first_good | 15.27 | 64.56 | 8.54 | 39.32 |
| BM_INV | second_good | 15.45 | 53.93 | 11.89 | 27.93 |
| BM_INV | both_good | 15.76 | 62.46 | 10.23 | 39.18 |
| OP_INV | all25 | 13.45 | 53.47 | 12.34 | 21.80 |
| OP_INV | first_good | 14.63 | 44.24 | 14.56 | 22.61 |
| OP_INV | second_good | 15.41 | 52.65 | 11.54 | 24.24 |
| OP_INV | both_good | 17.05 | 45.69 | 13.87 | 18.56 |
| MARKET | market | 12.35 | 50.39 | 12.95 | 25.01 |
**반증이 핵심**:
- BM×OP: both_good primary 18.14%, all25 13.77%, 반대4cells 8.58%; secondary 7.42% vs all25 11.42%, 반대4cells 15.99%. 순위 뒤집힘. 월평균 gross paired joint−value +.200pp→−.028pp, joint−OP +.211→−.118pp; joint가 양쪽 단일 가설을 장기에서 앞섰지만 최근에는 뒤짐. joint−all25 +.382→−.209pp. OP 단독에서도 최근 10.15% vs market 12.95%; 가격/가치가 싸다는 이유만으로 매수 강제 금지.
- BM×INV: both_good primary 15.76%, half 10.49% (MDD36.22), secondary 10.23% vs INV alone 11.89% 및 both_bad 15.79%. primary joint−INV 월평균 +.039pp→−.033pp. 높은 B/M을 모든 업종의 필요조건으로 정하지 않는다.
- OP×INV: both_good primary 17.05%, MDD45.69 vs all25 13.45%, MDD53.47; secondary 13.87%, MDD18.56 vs market 12.95%, MDD25.01. 단, OP only secondary 14.56%, MDD22.61, joint−OP 월평균 −.067pp. 좋은 이익률과 보수적 asset growth의 조합은 추가 검증 가치 있지만 성장 투자/기업 생애 단계·업종 차이, 해석(ROIC/현금흐름) 없이 필수 승격 금지. primary gross joint−ALL +.249pp→+.081pp, joint−INV +.110→+.142pp. 각각 평균과 비교 승률 월단위(달/기간), 실제 거래 적중률 아님.
- 3 pair panels are overlapping. 장기간 높은 compound가 다른 시장·기간 성과 또는 AI 효과를 보증하지 않음. 비교군 all25 equal-cell와 market total return proxy는 분산/위험/종목 노출이 다름. selection style 효과에 대한 제한 관측임.

## 4. 현금 노출 R 비교 (25bp, full/half/gate12)
| family | allocation | primary CAGR% | 월말 MDD% | secondary CAGR% | 월말 MDD% |
|---|---|---:|---:|---:|---:|
| BM_OP | full | 18.14 | 52.66 | 7.42 | 36.27 |
| BM_OP | half | 11.81 | 29.65 | 5.26 | 18.89 |
| BM_OP | gate12 | 14.85 | 48.23 | 4.46 | 42.07 |
| BM_INV | full | 15.76 | 62.46 | 10.23 | 39.18 |
| BM_INV | half | 10.49 | 36.22 | 6.59 | 19.99 |
| BM_INV | gate12 | 13.58 | 26.46 | 5.89 | 46.36 |
| OP_INV | full | 17.05 | 45.69 | 13.87 | 18.56 |
| OP_INV | half | 11.02 | 24.86 | 7.88 | 9.37 |
| OP_INV | gate12 | 14.40 | 26.48 | 9.96 | 18.76 |
| MARKET | full | 12.35 | 50.39 | 12.95 | 25.01 |
| MARKET | half | 8.78 | 28.03 | 7.53 | 12.72 |
| MARKET | gate12 | 11.32 | 29.91 | 8.25 | 21.27 |
gate12는 primary 101/507개월, secondary 16/84개월 현금 100%, 위험 목표 평균80.08%/80.95%. market primary CAGR12.35→11.32, MDD50.39→29.91; secondary CAGR12.95→8.25, MDD25.01→21.27. OP×INV primary gate MDD26.48 vs 45.69, CAGR14.40 vs 17.05; secondary MDD18.76 vs 18.56, CAGR9.96 vs 13.87. BM×OP, BM×INV secondary gate가 오히려 MDD 증가. half exposure는 MDD를 감축하지만 수익도 감축. 동일 위험으로 비교한 것 아님. 추세 단일지표는 시장 노출 대조군으로만 사용, 실제 매매 전략/고점·저점 classifier 아님. 사용자 요청대로 **현금 보유는 독립 행동**, 상태/기간/재진입 비용 고려. B 종목별 결정, 다중지표 및 가격-거래량 상황과 독립 평가 예정.

## 5. AI와 에이전트 구조 — 기존 연역/실증에서 선택할 것
**[Organtzoglou 2026 thesis repository](https://github.com/eorgantzoglou/Development-of-a-Multi-Agent-Portfolio-Management-System-Using-LLMs/tree/0b6c3730c0bd1896d650b7be8fa13985a13ce0e3)** README/RESULTS.en/DATA.en/TOOLS.en/LICENSE 및 38-cell notebook 직접 감사. 저자 보고 2005–25 13 phases same full sample, 7.57% aggressive vs S&P 약8.5%, conservative 2.25%. Phase10 deterministic ranking으로 LLM off +.29/.32pp CAGR vs 이전 config; Phase11 rebalance마다 LLM은 2018/2024 두 해만 비용으로 실시, 4 simulations 중 3 악화; phase12 equal vs Kelly +.65/1.22pp. **저자 수치·동일 표본 후행 선택**, 원본 FMP Premium data·logs 비공개, 독립 재실행/검증 0; 일반적 LLM 무용 입증 아님. 소스 차원의 더 중대한 문제:
- notebook cell35 lines217–224: full loaded year-end price>=1 and full-window max daily move로 valid_universe, lines302/419 candidate_pool에 결합; 과거 rebalances에 해당 연말/후행 price filter를 사용하는 미래정보 유입. cell6 annual membership는 이전연도 및 fallback year-2로 정확한 date membership이 아님; 완전 생존편향 제거 주장 성립 미확증.
- cell17 lines38–54 period_end +45 days public lag, 실제 filing timestamp/수정 빈티지 보존 없는 lag surrogate. 실제 공개보다 이른 사례 가능. cell33 lines110–127 day high로 watermark 업데이트 후 same-day low stop, high/low sequence 불명; 갭/실제 체결은 OHLC로 보증 안 됨. 이 반례로 수익 결과를 그대로 채택하지 않는다. **참고할 요소**: R 분리/재진입 cooldown, deterministic baseline, parameter/agent ablation, logs. 권리 및 license 조건 별도. 외부 코드 실행 0.
**[seco/tradingagents](https://github.com/seco/tradingagents/tree/1394a3f72aa4393e1a98f51b382434c4b4c2d972)** Apache-2.0, backtest.py, trader.py, portfolio_manager.py, schemas.py, date_window.py, test_backtest.py, memory/log.py, settlement.py, test_memory_pointintime.py. 선택 by rating hit relative alpha / Hold no direction, explicitly not portfolio, date clamp, typed agent decision, logs separated; outcome resolved<=as_of memory cutoff including cross tickers excludes legacy missing date, test cases exist but 실행 0. 날짜-only 과거 데이터/텍스트 검색 및 LLM hindsight 지식 누출, close start alignment, exact execution/portfolio/fees 없음; benchmark-relative score를 거래승률로 대체하지 않음. 구조/결과 원장·과거 학습 cutoff 참고, 전체 도입/수익성 채택 아님.
**AI IV 후보**: deterministic feature engine/decision baseline → evidence retrieval & A (기업/업종/거시) 및 B (가격 구조·수급/실행 시나리오) 모듈 선택 호출 → R hard risk/position/data gate → Chief/decision integrator structured plan + 불확실·무거래 → 결과가 실제 확정된 후 별도 reviewer. A/B 출력은 각각 thesis/목표·반증 및 진입/청산/수량·time 조건. Chief는 독립 근거 없는 다수결/평균 점수로 결정하지 않으며 R hard veto 및 부족 증거 보류. 처음부터 여러 모델·고정 agent count 아님; Claude Pro 기존 가정 유지, LLM 연산/지표 계산 대신 전문 원문 해석·서로 다른 가설 발견·설명/반증/검증 자동화. 소스 근거를 추출한 뒤 deterministic calculator, 수치 및 timestamp 검증. Opaque model memory-derived predictions/assumptions tag. Agent model IDs/plans/snapshot/time·툴 버전/비용/사용량·정책/결과 원장. Agent 접근/비용 실제 시험 미실시. [요구 역산 원장](../investment-strategies/STRATEGY_DECISION_REQUIREMENTS_v0.1.md)에서 역할/검증/필드 연결.

## 6. 다음 전략 연구 순서와 공급원 요구
앞으로 각 투자 유형별로 '전략 가설→역사자료 검증→필요 정보의 최소 계약→실시간 공급원 시험' 반복.
1. A 기업 단위 미래 이익·FCF/ROIC/재무 안전·성장/기대와 업종 KPI, as-of 공시/수정 별도, valuation/expectation 비교 및 당시 정보 기반 판단. 위 학술 group sorting은 신호 후보 탐색; 기업별 현금창출력을 평가한 것 아님. 가치/수익성/asset growth 필수 고정 X.
2. B 가격 구조/volume/지지저항·시장별 수급/심리, entry/stop/target/holding/position/cash/no action; 기존 S4/S5B 복수 정책 축/거래승률을 살려 A와 별개 검증, 시장/유동성/regime별 독립.  
3. 실제 동일 issuer/date에서 A-only/B-only/A+B, R-only exposure/no-exposure controls, 현금/portfolio sizing. deterministic baseline→single AI→role-separated AI→조건부 반증 검토, 같은 정보·비용/latency·승인·test sample, 별도 prospective. 전략별 필요한 정보가 바뀌면 데이터 요구 등록부 갱신.
4. 운영 공급원 선정/최신 API 계약은 데이터 필드의 결정 가치·요구 시점/허용 실패 및 대체 정의가 명확해질 때까지 후순위. 역사 연구의 실제 검증에 반드시 필요한 데이터는 그 범위에 한해 해결하며 치명적 결함을 무시하지 않음. 현재 전략 후보 발견만으로 실제 장전/당일/장중 데이터 가용 확정 아님.

## 7. 연구 과정 자체 개선 trial 2/3
SL-01 신규 원천+기간 4 verified blobs, 동일 미국 가격 패널 재사용 아님; 과거 academic sorted return vintage와 real time issuer-level 구별. SL-02 4 file headers/mid/last; 논문 기간과 raw 기간 차이 발견(2017–23), 성과 접근 전 amendment 고정, 시계열 데이터 검증. SL-03 75 cell×591 months, 겹치는 종목/통계 비독립, 96 policy trials, 피트/반증 포함. SL-04 no parameter changes post outcomes, same-vintage chronological check not OOS. SL-05 현금 월·위험 비중과 month-end MDD, actual trade win 없음. SL-06 발표 revision의 독립 이벤트 규칙 유지. SL-08 compact state/requirement registry, 시간/비용 절감 미측정. 외부 source leakage 두 가지(후행 universe & samebar stop) 코드 발견, 기존 평가 원칙의 필요 확인, 새 자가발전 인과효과로 주장하지 않음. 시험 2/3, 다음 서로 다른 연구에서 재평가.
