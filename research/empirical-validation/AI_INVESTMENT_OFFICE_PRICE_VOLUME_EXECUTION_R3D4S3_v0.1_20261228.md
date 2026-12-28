# R3-D4S3 — 가격 구조·거래량의 실제 증분과 공유 현금 매매 검증
기준일 2026-12-28 KST / UDRP-alpha.4, §3.5, S2/XR2A 후속. 사용자 요구에 따라 단일지표는 대조군으로 두고 검증할 조건을 실제 역사자료에 직접 대입한다. 현재 투자 추천·전략 확정 아님.

## 1. 실제 범위
[기존 S2](AI_INVESTMENT_OFFICE_CAUSAL_PRICE_LEVELS_R3D4S2_v0.1_20261228.md)의 가격대 원리를 신규 매매 후보로 재계산. [XR2A](../investment-strategies/R3XR2A_CAGR_ACTION_ACCURACY_AUDIT_20261228.md) 독립 sleeve 한계 개선: 하나의 공유현금 계정에서 자금 재사용·동시 종목 보유와 미거래 관리. A 기업/업종·M2b 동급 유지.
- [HIST-01 원천](https://github.com/masaok/kaggle-boris-huge-stock-market-dataset/tree/3397c3fddd868ddf3d6539c302771dba2ccc788d) 24개 미국 개별주 원본 직접 조회; S2 blob SHA 24/24 일치. 2005-02-25~2017-11-10 필터 76,847행, 이상일 2010-04-26/11-19 47행 제외 76,800 유효행, 72 ticker segments, 2006-01-03~2017-11-10 공통 2,985 평가 관측일. AAPL MSFT IBM JPM BAC XOM CVX WMT KO PFE JNJ GE PG CAT DIS MCD HD INTC CSCO MRK WFC UNH BA UPS. 수정 OHLCV, 고정 편의/생존 표본 및 권리 제한. 신규 독립 OOS·한국 데이터·실행 원시가/거래대금·장중 OFI·기관/외국인·PIT/기업행위/완전 달력 검증 0.
- 8,862 가격대, 5,057 기회(지지 회복 2,689/상향 돌파 2,368), 28 필터/상황×6 실행 변형=168 portfolio replays, 총 92,732 반복 평가 완료 거래(독립 거래 수 아님). 기본 P 두 상황 합계: 90 censor/299 open guard/4,668 후보별 가상 거래; 공유 계정에서 각각 1,591/1,781 실제 모형 체결. 종목·시기·정책 중복. 실거래/API 인증·유료·설치·외부 코드 실행 0. 24 원본 공개 재배포 없음.

## 2. 학술 및 기존 구현 탐색
Web 4 query/3 direct open, GitHub 6 repo 질의/3 pin+tree/7 파일 성공. 원천(학술 D1, 코드 D2, 자체 replay D3):
- [Gervais/Kaniel/Mingelgrin 2001](https://onlinelibrary.wiley.com/doi/10.1111/0022-1082.00349) 초록: 이상 거래량 이후 1개월 수익 관계. [Lee/Swaminathan 2000](https://onlinelibrary.wiley.com/doi/10.1111/0022-1082.00280) 및 [PDF](https://static1.squarespace.com/static/5e6033a4ea02d801f37e15bb/t/5f62a76e55101d0ecc493638/1600300911011/lee_swaminathan_returns_volume_JF.pdf#page=48) momentum·turnover·지속 및 반전, 포트폴리오 평균과 개별주 타이밍 불확실 구별. RVOL과 turnover, 10일과 수개월 구별. 기존 Cont 등 OFI/depth 근거 보존, 이번 실제 호가 없음.
- [Mihir-Cap/VSA-Advanced](https://github.com/Mihir-Cap/VSA-Advanced/tree/1838d8e7498be8058bdb797e54ff41c2c4c31758) VSA_Advanced_Indicator.pine 548521f8248c353ea5c1c5ec2d9167be6818159d, MIT LICENSE a057354822d5d85fc5fcc26138e593127f2181f7. spread·volume·close·trap, 현재 봉 포함 SMA, CLV -1~1. 패턴 표시/alert는 전략 수익 검증 아님. 개념 참고.
- [Guido664/Wyckoff-VSA-Screener](https://github.com/Guido664/Wyckoff-VSA-Screener/tree/e331e7341e3cc6ef00f8107fd56995a032e0d238) server.ts b635e76fa4a9e12fa9430ece1832f7a7f5b8be18/api/index.ts 8de4c14f16d1a47db225407683efa6b10239b200. SMA50 trend+high volume+narrow spread+CLV; 실제 API 실패 시 부분 및 전체 simulated fallback. 전체 demo flag만 신뢰하면 실자료 혼입 위험. 채택 금지, 권리 미확증. no synthetic fallback 원칙.
- [sheldonth/rvat-scanner](https://github.com/sheldonth/rvat-scanner/tree/d5057cd9992158a311bf7a447e3c8b4cee808af7) src/main.rs bfed700238642c295a5b3b952bdd9b8b8d7f84ff/src/lib.rs d1f86be97e22c83761c1149a6930e4740feda197/README 55bcf31ce09b9ccdc486273b297d6c40b66c3d15. 장중 누적 volume 동일 시간 비교·Alpaca cache, 현지 date/time 이슈 및 (first-last)/first 가격 변화 부호 반례. 장중 RVAT 참고, 권리/API plan/실행 미확증. 위 외부 코드는 실행하지 않았다.

## 3. 조건과 실제 거래 모형
가격 P: F5(5좌5우) 엄격 wick pivot 발생 5바 후 확정, ±0.35 ATR14 가격대, 적절한 역할 위치에 있을 때 발행, 다음 바부터 활성, 80바 유효, 반대면 종가 이탈 시 무효. 전일 종가 2ATR 이내 역할별 가장 가까운 zone. 지지 회복=전일 위, 당일 zone 접촉 후 종가 상단 위. 상향 돌파=저항 상단 이하에서 당일 상단 위 종가. 미래 피벗/사후 레벨 이동 금지.
- ATR14 최근 TR 단순평균. RVOL=당일 V/직전 완료 20바 평균(당일 제외), 고≥1.5, 저≤.8. CLV=(C-L)/(H-L), flat=.5, 강≥.7, 약≤.5. 접근 dry=직전3바 평균V/그 전20바 평균≤.8. context 지지=직전 종가<4바 전 종가, 돌파=직전3바 전체 high-low≤2 직전 ATR. 노력-결과 price proxy 지지=강종가·아래꼬리≥.3 range·몸통≤.4; 돌파=강종가·양봉·몸통≥.5. 14 필터 per setup (코드/plan 참조): P, 강/고/저/context/dry/결합/effort-price. 거래량 크기를 주체 의도나 매집 확증으로 해석하지 않음. 단일 RSI/SMA baseline은 D4c-3A 유지, 이번 가격구조·제거 실험이 중심.
- 다음 유효 관측 시가 conditional entry proxy, stop=zone 하단−.15 ATR. stop 거리 .35~3ATR 및 시가≤signal close+.75ATR. 해당 시가를 보고 같은 시가에 체결되는 이상적 가정(실제 시가 경매/조건부 주문 불확실). 1R 계획 stop 거리, 목표 1.5R, 최대10바 후 다음 open 종료. 동일 OHLC 양쪽 hit stop 우선, 낙관 sensitivity 목표 우선. gap stop 실제 다음 관측 open, gap target 보수적 목표가, 편도 10bp 가상비용. 비교 25bp, 1R, 2R, 20바, optimistic same-bar. known gap/자료끝 이전 마지막20바 후보 censor(과거 연구창 정의, 미래 알려진 실제 거래 아님). 가격/실제 체결/호가/수량별 impact/세금 미확인. 진입/손절/익절/시간 종료 경로 모두 포함.
- 공유계좌 초기 NAV1: 예정 stop 비용 포함 risk .5% NAV, 종목당 10% NAV 상한, available cash cap(가상 검증용 수치). 현금이자0, 같은 종목 보유 중 신규 진입 제외, 동시 후보 alphabetical priority, open exits→open entries, intraday exits 자금 다음 open 재사용. 종가 mark NAV와 MDD/cash weight, 전액현금일 기록. 실제 포트폴리오와 동일하지 않으며 long-only, 두 setup 각각 독립 계정. 현금/미체결·보류는 승률에 넣지 않음.
- event: 각 후보 조건부 거래 중첩 허용. net>0 승률, target/stop/time, 5바 후 open 방향 적중, mean net/payoff/mean R 별도. portfolio: 자금 제약/중복 제한 실제 모형. coverage는 같은 setup opportunity 중 통과 signal 비율. 
- 기본 28×6은 첫 결과 확인 전 코드로 고정. 결과 후 disjoint parent-child 대비와 수익/승률 difference: ticker×era×ATR/close(<1.5%,1.5~3%,≥3%)×context strata min(n) weighted, 분기 공동 resampling 1,500 fixed-seed, 95% descriptive range. post-hoc/no multiple-test correction/no causal inference. 독립 cohort 아님. 사후 0/10/25/50/100% 초기 주식 정적 보유+cash baseline도 비교, 동일 risk/ex-ante exposure 아님.

## 4. 실제 결과: 기본 1.5R/10바/편도 10bp
독립 후보 거래, 중첩 가능. 28 전수 및 6 변형은 JSON.
| 구조 | 조건 | n | 승률 | 평균 순수익 | 실현 손익비 | 5바 방향 적중 |
|---|---|---:|---:|---:|---:|---:|
| 지지 회복 | 가격 구조 | 2486 | 43.12% | -0.260% | 1.10 | 52.21% |
| 지지 회복 | 강종가 | 1020 | 44.61% | -0.181% | 1.11 | 53.14% |
| 지지 회복 | 강종가+고RVOL | 129 | 43.41% | 0.119% | 1.39 | 56.59% |
| 지지 회복 | 강종가+저RVOL | 229 | 41.05% | -0.434% | 1.06 | 47.16% |
| 지지 회복 | 강종가+접근 context+dry | 151 | 45.03% | -0.723% | 0.79 | 51.66% |
| 지지 회복 | effort-price | 499 | 43.29% | -0.186% | 1.15 | 53.91% |
| 지지 회복 | effort-price+고RVOL | 68 | 35.29% | -0.300% | 1.57 | 52.94% |
| 상향 돌파 | 가격 구조 | 2182 | 47.66% | -0.004% | 1.09 | 54.49% |
| 상향 돌파 | 강종가 | 1576 | 48.67% | 0.041% | 1.09 | 55.46% |
| 상향 돌파 | 강종가+고RVOL | 303 | 49.17% | 0.105% | 1.12 | 56.44% |
| 상향 돌파 | 강종가+저RVOL | 224 | 41.07% | -0.237% | 1.16 | 53.57% |
| 상향 돌파 | 강종가+접근 context+dry | 365 | 50.14% | 0.030% | 1.02 | 56.44% |
| 상향 돌파 | effort-price | 1329 | 49.44% | 0.099% | 1.11 | 56.06% |
| 상향 돌파 | effort-price+고RVOL | 265 | 49.06% | 0.120% | 1.13 | 56.60% |

### 신규 핵심 관측
- 강종가 돌파에서 저RVOL 224 vs nonlow 1,352, **41.07% vs 49.93% 승률(-8.85pp)**, 순수익 -0.237% vs +0.087%(-0.324pp). matched 승률 -10.68pp, 순수익 -0.486pp(206 weight/123 strata). 48 quarter bootstrap 승률 delta [-16.35,-0.85]pp, 수익 delta [-0.731,+0.074]pp. 사후 탐색·비독립·다중검정 미보정, 저거래량 돌파 경계 후보이며 신규 표본 검증 전 고정 veto 아님.
- 강종가 돌파 고RVOL 303 vs 1,273 nonhigh, 승률 49.17 vs 48.55%, 평균 순수익 +0.105 vs +0.026%; 수익 delta interval [-0.306,+0.468]pp. 고거래량 필수 확정 근거 부족. 지지 강종가 고RVOL 승률 -1.37pp 대비 nonhigh이며 수익 delta +0.344pp, CI [-.479,+1.286]pp; mean R -0.047. 3 era 수익 -0.152/+1.129/-0.372%, 불안정.
- 선행 volume contraction의 조건부 효과: 지지 강종가+context dry vs not dry mean delta -0.656pp; 돌파 +0.107pp, 양쪽 interval 0 포함. 압축/조정과 저점 접근은 별개. 조건을 계속 추가하면 7/41건 소표본으로 감소; 신호가 늘수록 정확도 항상 향상 아님.
- 기본 평균 net 양수 9/28, 편도25bp **0/28**. 돌파 강종가+context+dry target 1R 승률 57.81%, 실현 payoff .78, 평균 +.078%; 1.5R 50.14%, 1.02, +.030%; 2R 46.85%, 1.20, +.080%. 실제 매매 적중과 계획 목표/손실 위험·기간을 반드시 함께. 기본 P 동봉 dual touch 지지9/돌파5, 갭 stop 지지141/돌파145. 
### 공유현금 시뮬레이션
| 구조 | 조건 | 거래 n | 승률 | 평균 net | CAGR | MDD | 평균 현금 비중 |
|---|---|---:|---:|---:|---:|---:|---:|
| 지지 | 가격 구조 | 1591 | 41.11% | -0.404% | -4.27% | 41.73% | 78.03% |
| 지지 | 강종가 | 835 | 43.71% | -0.207% | -0.75% | 17.76% | 86.00% |
| 지지 | 강종가+고RVOL | 129 | 43.41% | 0.119% | 0.05% | 4.36% | 98.22% |
| 지지 | 강종가+저RVOL | 194 | 40.72% | -0.419% | -0.52% | 7.08% | 96.80% |
| 지지 | 강종가+접근 context+dry | 140 | 46.43% | -0.615% | -0.34% | 7.80% | 97.67% |
| 지지 | effort-price | 446 | 42.83% | -0.194% | -0.49% | 13.71% | 93.11% |
| 지지 | effort-price+고RVOL | 68 | 35.29% | -0.300% | -0.30% | 6.07% | 99.18% |
| 돌파 | 가격 구조 | 1781 | 46.72% | -0.041% | -0.51% | 14.44% | 73.11% |
| 돌파 | 강종가 | 1378 | 47.82% | 0.006% | 0.29% | 13.23% | 78.95% |
| 돌파 | 강종가+고RVOL | 297 | 49.16% | 0.094% | 0.35% | 4.20% | 94.77% |
| 돌파 | 강종가+저RVOL | 210 | 41.43% | -0.217% | -0.40% | 5.44% | 96.73% |
| 돌파 | 강종가+접근 context+dry | 345 | 50.14% | 0.057% | 0.30% | 4.10% | 94.80% |
| 돌파 | effort-price | 1184 | 48.56% | 0.049% | 0.75% | 11.52% | 81.23% |
| 돌파 | effort-price+고RVOL | 261 | 49.43% | 0.123% | 0.36% | 3.57% | 95.23% |

현금 부족/보유중 중복 차단·자금활용 차이로 event와 portfolio 결과 다름. 단순 CAGR로 실제 판단 능력 비교 금지. 정적 10% 주식+cash CAGR 1.85/MDD6.43, 25%4.08/15.34, 50%6.93/28.46, 100%10.94/49.75, cash0/0. 사후 참고이며 실제 위험/노출 일치 아님. 장기 기회비용과 단기 거래 판단 차이. 
## 5. 검증
144 prefix(각 72 segment의 45/75% 별도), 5 execution fixtures(동봉/갭/time/guard/censor), 168 후보와 portfolio cash 및 trade reconciliation, 1,344 집계 독립 산술. 초기 외부 환경 전환 전 원본24 조회 및 실제 JS 실행, 결과 후 contrast 추가 시 기존168 동일, 전체 rerun 동일. 환경 전환으로 임시 store 소실 후 원본24 재조회·실행 함수를 소스에서 복구, 주요 집계/대조 수치 이전 관측 일치, 복구 함수 두 번 run aggregate exact equality. 원본 구현 파일 byte identity를 주장하지 않음. CLI wrapper 자체 미실행. [실행코드](R3D4S3_PRICE_VOLUME_EXECUTION_METHOD_v0.1.mjs), [집계/contrast/원천](R3D4S3_PRICE_VOLUME_OBSERVATIONS_v0.1.json), [지지 84 결과](R3D4S3_SUPPORT_POLICY_RESULTS_v0.1.json), [돌파 84 결과](R3D4S3_BREAKOUT_POLICY_RESULTS_v0.1.json). 원시 가격/거래 ledger 공개 없음. 시점·권리/오래된 survivor 표본·수정가·장중순서·시가 체결·세금·현금이자·현재 국면 및 실제 공급원 제한. 실제 수익성과 시장별 일반화 미확증.
## 6. 후속 우선
새 표본 2018~현재 및 한국 특히 저유동성/시총·float/turnover/거래대금/호가/제도·세션 차이, 실제 권리·PIT·상폐·원주가; KRX/KIS/Toss/Alpaca R2-B2 승인/실측 게이트. 새 표본에서 저RVOL 효과의 locked validation; 연속/분위 조건 및 시장/업종·변동성 대비. S4 VCP/SEPA/Darvas 여러 leg/재시험, 고점 매도/저항 반려·돌파 실패와 청산 적중률, S5 일목/BB/MTF/실제 volume profile. A XR-A1/M2b 기업·거시 최초/수정 event 독립 동급, A/B/R 및 실증/승인 게이트 보존. 
