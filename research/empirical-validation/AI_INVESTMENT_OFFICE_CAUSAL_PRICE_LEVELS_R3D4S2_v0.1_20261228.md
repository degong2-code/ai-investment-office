# R3-D4S2 — 실시간 확정 가능한 고저점·지지저항·추세선·역할 전환의 심층 연구
기준일 2026-12-28 KST | S1 후속 | UDRP-alpha.4 + 연구 운영 표준 | D1/D2 공개 문헌·코드 감사 및 제한적 D3 자체 과거자료 계산. 제품·실거래 채택 아님.

## 1. 목적과 판단 변화

사용자의 사진 27장을 직접 본 S1에서 출발. B(실제 매매 타이밍)의 차트 구조를 A(종목/업종 매력)와 독립 연구한다. 목표는 과거 차트에 가장 잘 맞는 선이 아니라 **그 시점에 알 수 있는** 시장 구조·현재 위치·거래량·유효한 손절 위치·거래 기회 및 무효화를 정의하는 것. 단일지표 매매는 대조군이다. 단순한 수익률/승률 최대화가 목표가 아니며 비용·손익비·기회수·노출·낙폭·실패/갭도 함께 본다.

- 가격대는 고정 가격 한 점이 아닌 폭을 가진 zone으로 연구하되 zone 폭이 반등 분류를 구조적으로 바꾼다. 복수 레벨/추세선 중 가까운 것의 표본과 모두를 섞으면 중복 편향이 발생.
- 과거 피벗 발생일과 실시간 인지 가능일은 다르다. 후보·확정·활성·접촉·이탈·역할전환·만료 시각을 별개로 저장. 과거를 다시 그리는 ZigZag/SMC를 매매에 직접 적용하지 않는다.
- 가격대 접촉 → 원래 쪽으로 종가 이탈은 '반등/저항 반려'라는 사건 표지일 뿐, 이후 순익의 승률이나 진입 전략이 아니다. S2에서 실제 가격대의 반등률은 이동 대조보다 낮았고, 반등 74.83%가 이후 양의 평균 방향수익으로 이어지지 않았다. 근거 없는 고저점 신호 점수화/채택 금지.
- 다음 회차의 핵심은 거래량 맥락과 가격대 접근 과정, effort/result, 돌파/실패/되돌림/재시험 진행의 결합. 단순 RVOL cut을 무조건 매수 필수로 두지 않는다.

## 2. 원문·공개 구현에서 가져올 부분과 반례

| 원천 (고정 commit/원문) | 직접 확인한 구조·반례 | 판단 |
|---|---|---|
| [Chung & Bellotti 2021](https://arxiv.org/pdf/2101.07410) | [a,b] 구간, 접촉 중 경계 동결, 같은 쪽으로 나오면 bounce·반대쪽 penetrate, 이탈 조건부 확률. EURUSD/LLOY/Brent 2018 분봉에서 재반등 및 시간 감쇠 연구. 전체 시계열 평균 절대 가격변화로 bandwidth 선택하면 미래 자료 필요; rolling extrema는 내부 zone 배제, 68% 구간/표본 의존성 제약 | 구간·불변 경계·대조 실험 차용; 결과를 주식 일봉으로 일반화 금지 |
| [TradingView Zigzag 공식 계산](https://www.tradingview.com/support/solutions/43000591664-zigzag-indicator/) | 좌·우 바 필요; 같은 방향 더 극단적인 피벗 등장 시 마지막 확정 도형도 변경; projected pivot은 임시 | 과거 표시와 as-of signal 분리 |
| [pytrendline](https://github.com/ednunezg/pytrendline/tree/d575f958818089a41e669262ae843e287251d072) MIT | README/detect.py: 짝 anchor·오차·기울기·breakout 검사. 전체 입력 이후 k 순회, first/last pivot 포함. breakout_index=k이나 breakout_date=iloc[i].Date로 anchor 날짜 기록하는 분기 | 전체 차트 결과를 과거 거래에 사용 금지. prefix 후보/검증 후 부분 참고, 날짜 반례 fixture 필수 |
| [day0market/support_resistance](https://github.com/day0market/support_resistance/tree/fdd4a7f0fdccf6c4007da79fd6f3879164462c3c) | cluster.py/_abstract.py/touch scorer/test: agglomerative mean/median, centered rolling + negative shift, pd.unique로 중복 제거, BaseLevelFinder.fit close만 입력; merge % 전체 window 평균, ZigZag 강제 endpoint, confirmation 필드 없음. TouchScorer rolling_highs=High.rolling(3).min().shift(-1) (max 아님); np.array를 isinstance 두번째 인수로 쓰는 분기; 테스트는 개수/가격 중심. LICENSE 경로 미확인 | 군집 구성 참고; 코드 채택 보류 |
| [jbn/ZigZag](https://github.com/jbn/ZigZag/tree/75b2dc1f1082120531e03f9271794b4f945692e3) | README/core.pyx/LICENSE.txt: 첫·마지막 endpoint 강제 표시, 초기 pivot 미래 호출, pivot 배열에 극단 발생 위치 표시(확정시각 아님) | hindsight 라벨/오프라인 도형 전용; 확정시각 계약 새로 필요 |
| [neurotrader888/TechnicalAnalysisAutomation](https://github.com/neurotrader888/TechnicalAnalysisAutomation/tree/da99c20bf3d977b639451258cd6cfca9baa1dcc3) MIT | directional_change.py에서 conf_i/ext_i/ext_p 저장, 새 극단 if/되돌림 elif로 동일 바 처리 제한; 새 opposite extreme의 장중 순서 알 수 없음. trendline_automation.py의 rolling fit은 prefix 가능, 매 바 후보가 재적합되어 선 돌파 자체가 이동 | conf/ext 구조·제약 기울기 참고 우선, prefix/고정 snapshot 이후 별도 미래 사건 확인 |
| [laclance/go-sr](https://github.com/laclance/go-sr/tree/909e8f247ffd0109a5d53b46a0060f89d243cef8) Apache2 | pivots.go의 4좌/4우 및 ConfirmedAtIndex=i+4, confirm 시 ATR/volume, bounce 계산 i+4까지만. zones.go/zone_cluster.go ATR·가격 floor, median·half-width 및 merge/overlap, compute.go proximity role은 현재가 기준, 검증된 breakout/retest state 아님. stability/behavior contract 테스트 원문 확인(미실행) | zone/pivot 시간 구조의 유력 부분 재사용 후보, 이동 경계/역할전환은 새 사건 계약, score를 확률로 쓰지 않음 |
| 그 외 후보 README/notebook | README/notebook 등 D1, 코드·권리 불완전 | 채택 안 함 |

GitHub 탐색은 support/resistance clustering, trendline detection, directional change, breakout 구현 다섯 repository 질의, 열세 code 질의(0건/구조 응답 실패 포함), 고정 repo 파일 36회 시도/31 성공(license/path 다섯 실패; 외부 코드 실행/설치 없음). 웹 검색 6개, 원문 open 7회(재조회 2개 포함, arXiv HTML 및 Nature 원문 접근 실패, arXiv PDF 성공). 추가 원문을 가져오지 못한 후보는 채택 근거에서 제외. 초기 메모리 세션 재시작으로 일부 질의 문자열·파일별 결과 로그는 복구하지 못하여 탐색량·고정 핀·확인된 원문 경로 및 실패만 보존한다. 재현성 한계. 결과/코드 논리 자체가 근거이지 repo 인기나 설명 문구가 근거가 아니다. 프로젝트 정본/기존 source manifest 재조회 및 데이터 파일 재유입은 위 탐색량과 별도.

## 3. 독립 실행: 표본과 사전 시계열 계약

기존 [HIST-01 Git 고정 원천](https://github.com/masaok/kaggle-boris-huge-stock-market-dataset/tree/3397c3fddd868ddf3d6539c302771dba2ccc788d), 24 개별 미국주(AAPL MSFT IBM JPM BAC XOM CVX WMT KO PFE JNJ GE PG CAT DIS MCD HD INTC CSCO MRK WFC UNH BA UPS). 원본 253,142행, 2005-02-25~2017-11-10 필터 76,847, 알려진 2010-04-26·11-19 이상일 47행 제외하여 76,800행, 날짜 교차 시 segment 절단(72개). 2006-01-03부터 접촉 집계, segment별 30바 warm-up. 24/24 실제 원본 파일 blob SHA-1 대조 및 OHLC 순서/양의 거래량 검증. 조정 OHLCV, 원시 체결·기업행위·상폐 포함 PIT universe·바별 권리 미확증. 동일 기존 표본이므로 학습/검증 분리 또는 독립 OOS 아님. 데이터는 사용 범위 제한, 공개하지 않음.

- F2/F5: 2/5좌+2/5우 엄격 wick 고저 피벗, 하나의 봉 양쪽 피벗 제외. 실제 발생 j, 확인 j+2/5. DC3/DC5: 종가 running extreme 이후 3%/5% 반대 움직임에서 확정. DCATR: extreme 시점 ATR14(단순 TR 평균)×1.5를 다음 extreme 갱신까지 고정. 첫/마지막 임의 피벗 강제 없음. wick/close 차이로 lag 및 가격 축 직접 등가 비교 금지.
- 표준 horizontal zone은 pivot 중심 ±0.35 ATR(confirm), 생성 후 80바 유효. 같은 역할 새 anchor가 zone 안이면 횟수만 증가하고 경계 이동 없음. F5wide ±0.70 ATR. F5shift는 F5 피벗 기준 ±1.5 ATR 이동(피벗 index 7바 블록과 역할의 짝홀, 상/하 4,584/4,379; 무작위·완벽한 sham 아님). 가격대가 생성 시 이미 반대쪽에 있으면 제외(shift bornFar 1,079). F5line: 동일 역할 확정 F5 피벗 두 개 5~60바 간격, 상승 지지/하락 저항의 log slope 가격대(폭 고정), pub 이전 종가가 허용범위를 넘지 않음, 40바 유효. 선의 시간별 좌표는 변하지만 경사/폭은 재적합하지 않음.
- 모든 zone은 종가에서 생성되고 다음 바부터 관측. 이전 종가가 접근 방향 바깥이고 당일 OHLC가 고정 zone과 교차할 때 접촉. 접근방향으로 종가 이탈 → bounce, 반대 방향 종가 이탈 → break, 5관측일 이내 결정 안 되면 timeout, 만료/자료 종료 censor. 같은 날 wick 침범/종가 회복은 별도 flag, OHLC 장중 순서 추정하지 않음. 가격대를 통째로 갭 통과(교차 없음)는 별도 gapSkip. 접촉부터 이탈까지 open이 반대편 영역을 벗어난 사건 main에서 제외; 이는 사후 **분석 표본 필터**이며 실행 시 미리 알 수 있는 조건 아님. 포함 민감도 별도. 이미 접근측에서 존재했던 가격대의 첫 종가 관통으로 role flip (20바 활성, 2차 flip 없음). 다음 바부터 재시험 기록; 선 가격대는 flip 없음.
- 주 분석은 이전 종가 기준 역할별 가장 가까운 비접촉 활성 zone을 사전 선택, 실제 접촉/비flip/non-gap; 가장 가까운 zone이 접촉 안 하면 더 먼 zone을 primary로 승격하지 않음. 모든 event rows는 중첩 가능, 거래수 아님. 반등률 분모 resolved bounce+break 및 전체 n 모두 기록. 시장/업종/거래량·추세/시간 및 기업행위 통제 전.
- 이탈 종가가 확정된 다음 날 시가 → 이후 다섯 interval 시가로 gross 방향 부호 적용. 이는 신호 이후 가격변화 proxy, short 수익·포지션·승률 아님. 장기/장중 청산/손절 없음. long 가능한 S bounce/R break만 비용 10bp씩(단순 20bp 차감 가정) 별도 평균, 개별 관측 동시 중첩·시장 노출, 지연/갭·손절/익절/자금 포트폴리오 검증 없음. 실제 거래 성과라고 명명 금지.

## 4. 실제 관측

| 방식 | 확정 피벗 수 | 평균 confirm lag(바) | 주 표본 n | bounce/(bounce+break) | bounce/전체 | 반등 이후 방향 5일 평균(%) | long 방향 사건 5일 비용차감 평균(%) |
|---|---:|---:|---:|---:|---:|---:|---:|
| F2 | 19,632 | 2.00 | 20,945 | 76.20% | 74.84% | -0.114 | -0.120 |
| F5 | 9,128 | 5.00 | 11,343 | 74.83% | 73.44% | -0.153 | -0.106 |
| DC3 | 6,432 | 3.97 | 9,145 | 77.47% | 76.04% | -0.216 | -0.190 |
| DC5 | 3,487 | 7.08 | 4,868 | 77.19% | 75.62% | -0.329 | -0.174 |
| DCATR | 6,116 | 4.28 | 8,930 | 76.66% | 75.46% | -0.126 | -0.111 |
| F5wide | 9,128 | 5.00 | 13,431 | 86.18% | 77.37% | +0.013 | +0.060 |
| F5shift | 9,128 | 5.00 | 10,079 | 76.01% | 74.76% | +0.025 | -0.043 |
| F5line | 9,128 | 5.00 | 6,037 | 73.52% | 72.62% | -0.164 | -0.147 |

F5 8,330 bounce / 2,802 break / 181 timeout / 30 censor; F5wide 10,392 / 1,667 / 1,303 / 69. 폭을 늘리면 resolved 반등률 +11.35pp였지만 전체 n 기준 +3.94pp. 폭이 넓어지면 기준선 정의/접촉/반대쪽 돌파의 기하학이 달라지는 것을 경제효과와 혼동하면 안 됨. gap 포함 F5 12,483개·69.87%, shifted 11,135개·70.86%로 격차 유지. F5와 shifted에 role·시기(2012 전후)·직전 거리/ATR(<.5, .5~1, ≥1)·zone age(≤10, 11~30, >30)·SMA50 방향 동일 strata의 resolved 관측을 min(n)으로 가중: 75 strata 9,157 weight, 74.80 vs 75.99(-1.19pp); ticker까지 층화 1,326 strata 7,665 weight, 74.29 vs 75.52(-1.23pp). 비무작위·표본 선택·동일 시점 joint pairing 아님, 독립 유의성/인과 해석 금지. 초기 논문처럼 price memory 효과가 이 정의에서 나타났다고 주장 못 함.

반복 터치 가설 반례: F5 지지에서 기존 반등 0/1/2회+ 그룹 반등률 78.25/73.32/73.50%, 저항 76.76/74.75/72.77%. 복수 anchor vs 단일도 지지 73.68/75.46%, 저항 72.93/75.01%. 약화·소진 가능성의 가설이지, survivor/선택/상태·거래량/zone age 통제 없이 터치가 약화를 일으킨다고 결론내리지 않음. age 단조성도 불충분. F5 2006~2011 long proxy -0.276%, 2012~2017 +0.072%; 시기별 방향 전환 및 동일 표본 탐색. 확정 지연 DC5 90분위 16바, DC3/DCATR 8바. 확정 lag가 미래 저점 매수를 의미하지 않음.

역할 전환(F5): 20관측일 완전 관찰 가능한 flip 4,292개, 첫 교차 3,627(84.51%); 이 중 가장 가까운 non-gap first-contact 2,961개, bounce 2,251/break 670/timeout38/censor2, resolved 77.06%. 다음 5일 bounce 방향평균 -0.123%, long 가능 사건 비용 차감 +0.0034%(n=1,680). 따라서 '저항→지지'는 실제 retrace 접촉·회복·이탈까지 별도 상태로 남기되 retest 매수를 기본 규칙으로 확정하지 않음.

### 거래량 context 예비 분해(다음 S3 가설)
entry 봉 거래량 / 직전 20봉 평균(RVOL) ≤0.8 / 0.8~1.5 미만 / ≥1.5. 접촉은 먼저 식별되며 RVOL·종가 위치는 해당 종가에서만 앎. 저 RVOL / 고 RVOL의 F5 지지 resolved bounce 87.76%(n769) vs 55.49%(n892), 저항 84.65%(n1685) vs 55.90%(n746). 고 RVOL 지지 내 종가 range 상위25%는 96.55%(n116), 하위25% 30.64%(n415); 저항은 반대편 상·하 정의로 near 98.36%(n122), far 30.65%(n342). 이는 동일 봉 종가로 이탈을 정의하므로 near/far와 bounce의 높은 동시 관계에 기계적 중복이 있음. 고/저 용량만으로 방향이 정해지지 않으며 예측 검증 아님. 이후 지지 bounce 5일 방향 평균 고 RVOL +0.112%, 저 +0.081%; 반면 고 RVOL closeNear +0.615% vs closeFar -0.260% 탐색 소표본, 미확증. S3에서 접근 leg·거래량 감소·거래량 급증 대비 가격 진전·후속 확인·시장/업종/시간·raw V/거래대금 대조 및 실제 청산 규칙을 검증할 우선 가설.

## 5. 검증 가능성 및 실패 기록

[원본 blob·집계](R3D4S2_CAUSAL_PRICE_LEVELS_OBSERVATIONS_v0.1.json) / [실제 실행한 Node 모듈](R3D4S2_CAUSAL_PRICE_LEVELS_METHOD_v0.1.mjs). 로컬 pinned dataset의 raw Git blob SHA 확인 후 Node로 다시 계산; 결과가 포함한 manifest로 파일 단위 대조. 24개 × 3 segments × 8 방식 576 prefix replay, 576 pivot prefix, 50,050 publication, 106,386 이전 확정 event 구조 동일성 검사. 전체 173,139 중첩 event rows. 전체 사건의 pub<entry, confirm≤pub, entry≤end 검사. prefix test는 segment 65% 한 절단 시점, 이후 가격 수익값 및 완전 retest-window eligibility 제외(미래값), censor 제외. 모든 가능한 prefix나 실시간 주문 보장 아님.

작업 중 메모리 세션 초기화로 최초 미완 비교 코드를 보존하지 못함. 검사 과정에서 최초 대조군의 짝홀 수식이 한 방향으로만 이동하는 오류 발견하여 폐기. 재구축 시 gap 날짜 자체 누락의 경계 교차 및 '이미 반대편에 생긴 가격대'를 실제 돌파/flip으로 오인하는 반례를 차단. 수정 이후 저장된 실행 코드의 결과만 보고. 공개 자료 24 blob 재조회, 로컬 Node 실행, 독립 Python event-ledger 집계 8/8 및 event clock 173,139/173,139, Node 두 번 시행 JSON 집계와 private ledger byte-identical. [독립 검산](R3D4S2_CAUSAL_PRICE_LEVELS_VERIFY_v0.1.py). 이 검산은 집계 교차확인이지 신호 알고리즘의 독립 재구현은 아니다. 집계 SHA-256 a88bd6b232213e97b9c13e0e09574c458d1f104b001f124f45efb8f65d2ee7da; 실행 모듈 SHA-256 ec9647121340bfc648bc416438f88b3bf5eac05dcb2f8b295b7c30a52f15c10d. 사전등록된 수익성 테스트가 아닌 탐색 후 기술적 오류 수정, 결과 선택/과최적화 가능성 인정. 원본 이미지·주가 파일·개별 event ledger는 공개하지 않음.

## 6. 다음 일: S3 거래량 맥락을 핵심 관계로 연구

1. 고/저점 구조와 강도: 확정 피벗을 기준으로 상승/하락 leg 거래량, 상대 거래량·turnover, 동일 변동성 대비 가격 이동, close 위치, 윗/아랫꼬리와 재시험까지 따로 정의. volume 시계열과 가격대별 체결 volume profile 및 주체별 수급은 교환 불가.
2. event ledger: 가격대 접근(저점/고점 후보), 첫 침범/회복/돌파/실패 1~3일, retest 성공/실패, 구조 무효화. **진입 전에 알 수 있는** volume (이전 leg)과 **종가 확정 이후** volume(해당 bar), 미래 확인(다음 bar)을 명확히 나누고 시점별 거래정책 테스트.
3. 우선 S1과 S2의 24주 기존 표본의 실제 코드/원천으로 연결·제거 실험, 이동 zone, price-only, volume-only 참고 대조 및 거리/변동성/시장·세션·유동성에 맞춘 비교. 다음 미사용 기간/종목·업종/PIT·상폐·시장 benchmark 및 다중 비교·block bootstrap. 한국/미국 원시/수정·거래량 정의·권리 차이, 날짜/정규장/공시·뉴스 연결 유지.
4. S4 VCP/SEPA/Darvas와 S5 BB/일목·다중 시간대, D4c-3B.2 완결 진입/손절/익절·기회·리스크 비교로 이어짐. A/B 성과 독립 후 결합; A의 재무/매크로(최초·수정 발표 독립 사건) 연구 동급.
5. 최신 데이터: 기존 KIS/Toss read-only 후보, Kiwoom/Alpaca 대조; 이번 증권 API 인증/호출 0. 실시간/전일 종가·당일 시가, 원주가/수정주가, 거래 시간 세션, V/거래대금, 기업행위 및 실제 제공 시각·권리 검증을 유지. 이 2005–17 자료로 현재 실시간 거래를 판단할 수 없음. Claude Pro는 분석 기본 설계 가정으로 유지하되 deterministic 계산과 소스/시간 원장은 외부 LLM 계산과 분리; 승인 없는 계정/유료 API 사용 없음.
