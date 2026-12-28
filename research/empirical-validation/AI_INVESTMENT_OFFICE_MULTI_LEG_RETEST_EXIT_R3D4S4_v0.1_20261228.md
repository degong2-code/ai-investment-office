# R3-D4S4 — 다단 조정폭 수축(VCP 근사), 돌파/재시험 및 청산 기간의 실제 역사자료 검증
2026-12-28 KST | UDRP-alpha.4 및 투자 운영 표준 | B 거래 판단·R 실행 연구. A 기업/업종/거시 및 M2b는 독립·동급 후속. 실전 규칙 선정/현재 투자 권고 아님.

## 1. 목적과 검증 계약
S3은 24개 미국 주식에서 가격 구조·거래량 증분을 검증했으며 높은 거래량 필수 근거 부족. 본 회차는 단순 RVOL·개별 지표를 넘어 고점→저점의 **연속 조정폭 수축**, 수축 중 거래량 감소, 돌파 봉의 가격 반응 및 거래량, 추세, 돌파 후 재시험, 손절/익절 및 보유기간이 독립 경제효과를 갖는지 탐색. P0 원자료/시점/실행·현금·대조군/검증 구간 격리, P1 신호 증분·청산/실제 성과, P2 후보 스크리너/시각적 대응. 결과를 보기 전 [사전등록 계약](R3D4S4_MULTI_LEG_PREREGISTRATION_v0.1.json)을 main commit [9a071f4](https://github.com/degong2-code/ai-investment-office/commit/9a071f4e4f33bd13f8d27c9bc159cc911ac8130c)에 기록(종목 파일 트리 및 파일 크기만 먼저 확인, 데이터 값/거래 결과는 이후 산출). S3 학습으로부터 동일 기간 재사용 및 같은 기간 신종목군을 구별하며 C 최종 동결검증이 아니다. 베이스 11 정책 × 2 진입 시점 × 7 실행 × 3 계정(기존/신규/통합)=462. 결과 확인 후 25bp와 장기 청산을 교차한 2변형, 132 추가=594. 모든 결과 저장; 42 분기 resampling과 paired 비교는 사후 진단.
## 2. 탐색과 기존 성과
- [phuazz/vcp-screener](https://github.com/phuazz/vcp-screener/tree/9bf162f3ef3cca80b5a85650eb5224cb489cc388) 실제 8 파일. 방향 전환 임계(5% ZigZag), 다단 깊이/오른쪽 volume dry/pocket pivot, 50일 거래대금·RS/Trend Template, 진입·동적 포트폴리오·stage2(200MA) 청산. README는 47 오늘의 우수 종목 seed와 약 900 현재 구성종목 proxy의 성과 차이 및 선택편향을 지적; 고정 ZigZag가 작은 최종 수축을 놓친다는 한계도 자체 명시. 라이선스 원문 미발견, 구현 복제하지 않고 개념만 참고. 버전 불일치: README의 과거 설명 vs 고정 JSON의 수치(holdout 20% vs 20% 등)는 고정 JSON만 산술 대조 대상으로 삼음.
- **중대 반례**: backtest.py L273–314의 그날 완성 volume·market_ok·RS/extension을 확인하면서 같은 날 pivot 또는 시가 체결. 이 값들 일부는 시가/돌파 순간 미가용(완성 일봉 사용); L220–269 당일 종가/장중 청산 후 동일일 앞선 체결에 자금 사용 가능, L239–269 MA 종가 신호에서 바로 종가 체결 가정, 신규 당일 entry는 exit 순서 뒤라 당일 stop 검사 누락 가능. L442–450 한 번의 전체 run을 날짜로 나누고 trades를 entry date로 분류, 훈련/holdout의 독립 격리·재사용 제한은 이 코드로 입증 안 됨. 원시 tape·업종/종목 생존편향 및 데이터 권리 미확인. 외부 코드 실행 0. 우리 S4는 종가 판단 후 다음 시가(조건 충족 이상 proxy), entry 당일부터 stop, 현금 재사용 순서 제한으로 이 문제를 완화.
- [NYCU VCP 연구](https://thesis.lib.nycu.edu.tw/handle/20.500.14371/88077/full?lang=en) 공개 metadata/초록(전문 미확보): 대만 2022~24, 정량 template 유사도와 당일 5분 positive jump, 다음날 진입, 5일 고정 보유, 저자 보고 improved hit/payoff vs rule baseline. 시장/자료/실행 차이 때문에 국내·미국 효과 증거로 옮기지 않음. J+와 VCP 연속 스코어/분봉 미시구조는 후속 개념 후보.
- GitHub 검색으로 다수 VCP 스크리너, Korean OHLCV 프로젝트 추가 후보. 기간/권리가 더 중요한 P0이므로 추가 scanner 코드의 반복 조회보다 실제 63파일 replay 우선. [Lukedino](https://github.com/Lukedino/Daily-Market-Data-Crawling/tree/4bef346cf54b5e412a607b67427a0ebd6516fec4) 한국 데이터 수집 파이프라인(README 및 kr_official/execution_safety): Drive+인증·권리, 실제 가격 원장 공개 미확인. gomjellie 자료 2017 표기·Yahoo 원천/공개권·최신성 불충족; hyunshoon repo API 조회 실패. Sakibul786 3개 성장주 2015–25 파일, README 외 원천/권리 미확인. Pubmarks main 686323f...는 사용을 명시한 CSV 접근 가능, yearly AAPL 2025 실제 표본/header 확인; workflow는 yfinance, 원천 사용·데이터 권리 확인 불충분하여 새 기간 성과 산출에 사용하지 않음. HKUDS AI-Trader 고정 main f9c0864... 공개 AAPL 파일은 filename daily지만 payload 60분/15분 지연/2025 제한; API fallback 자료·권리 및 시장 세션 검증 이전 신규 독립 일봉 패널 아님. 
### 별도 외부 최신 구간 원장 재검산(자체 replay 아님)
phuazz의 data/backtest.json 전체 144행(2017-06~2026-06, 903 universe, prepared 902 ≠ 실제 거래 종목128). 비용 반영 표시 return_pct 기준 44승/100패, 30.56%, 평균 수익 +11.4867%, 평균 승 +55.83%, 평균 패 -8.03%, 손익비 6.96. 저자 표기 PF 3.06은 **개별 거래 수익률 합/손실률 합**(3.061), 실제 자금 가중 PF가 아님; rounded price × shares의 gross PF 2.3298(비용 미포함·가격 rounding이라 최종 정확한 PF 아님). R은 소스상 gross 기준이므로 net R로 표시 금지. 구간 나눔 76/68, 후반 승률 27.94% 평균 승 +94.19%, 8 open_end는 최종 mark 청산 비용 미부과. 본 표본에서는 entry/exit가 split을 가로지르는 실제 거래 0 확인, 그러나 holdout 독립성 미확증. 가장 최근 공개 성과도 위 시점 반례 때문에 등급은 외부 D1/D2+원장 산술이지 검증된 수익성 아님. 고승률·큰 손익비를 구별하는 실제 사례이고, 단기 스윙과 수개월 추세 추종을 같은 승률로 평가하지 않는다.
## 3. 실제 실행 데이터 범위와 품질
[원천](https://www.kaggle.com/borismarjanovic/price-volume-data-for-all-us-stocks-etfs/) 저자 CC0 표기, 2017-11-10까지 수정 OHLCV. [고정 GitHub 미러](https://github.com/masaok/kaggle-boris-huge-stock-market-dataset/tree/3397c3fddd868ddf3d6539c302771dba2ccc788d) 64 후보(기존24+새40), 63 파일 직접 확보, blob SHA 63/63 일치. DOW path 없음, DD 14행으로 거래 미평가, 실제 충분한 segment 62주(기존24/신규38); SHLD/JCP/CHK 등 포함하지만 상장폐지 포함 PIT 전수/시총·float·업종 동시 구성 미확증. 195,111 필터 행(2005-02-25~2017-11-10), 119 기존 이상일 제외 및 5 invalid, 194,987 유효, missing 참조 거래일 9 단절, 194 segment 중 122개에서 200bar 이후 평가, 2,985 AAPL 관측 거래일(정식 exchange calendar 대체 아님). 2,932 돌파 기회, 72 종료구간 censor, 2,860 공통을 기반, 재시험 signal 1,797/invalid 679/absent 384. 수정주가와 거래량 조정/원래 호가·거래소 시점·실제 체결 미확증. 기업행위/PIT/권리·수수료·세금·공매도·현금이자 제한. **현대 미국/한국 신규 raw OHLC 실제 시뮬레이션 0**, 제3자 최신 원장 산술만 별도. 새 종목군은 동일 2006–17 시기·출처로 시간적 OOS 아님.
## 4. 전략의 정확한 비교 조건
- causal 3좌3우 strict wick pivot, 3봉 뒤 확정, 확정된 H-L 순서만 허용, 동일 방향은 더 극단적인 확정값으로 교체. 발생/확정/신호 분리. 돌파: 마지막 확정 H를 종가 상향 통과, H/L 80/40봉, 확정 이후 선행 종가 돌파 없어야 함. CLV≥0.7 강종가. 200bar warmup.
- VCP2: 이전 80봉 내 마지막 두 하강 leg의 첫 조정폭 3~35%, 후자 0.5% 이상이고 앞 leg의 80% 이하. VCP3은 추가 leg의 감소 검증. 엄격한 Minervini 전체 SEPA 아님. leg volume dry=최종 H→L 평균이 이전 leg 평균의 80% 이하. 당일 RVOL은 직전 20 완료 봉 평균 대비 저≤.8, 고≥1.5. SMA trend=종가>SMA50>SMA200 + SMA200 20봉 상승. 가격·volume·추세의 중복 가능. 이 표본에서 순수 VCP2가 설명력을 갖는지 보는 근사.
- 재시험: 최초 돌파 이후 10봉 내 pivot 근처 low(≤pivot+.4 signal ATR), 종가≥pivot, CLV≥.5; close<pivot−.5 ATR 또는 최초 stop 이탈 무효. 처음 유효 신호만 사용. 저점이 pivot 아래 깊게 눌렸다 회복한 경우도 허용하므로 retest 정의의 민감도는 후속. 미발생/무효화=별도 관망 기회; retest 시의 CLV/위험 검증, 최초의 volume/leg 플래그 사용.
- 다음 open 조건부 진입(동시 시가 관측/실제 조건부 체결 이상화), stop=확정 L−.15 ATR, 0.35~4 ATR 위험 거리, 시가가 신호 종가+.75ATR 이하. 계획 risk 1R, 1.5R 목표, 10봉 보유 후 다음 open, gap stop=open, gap 목표=target 보수적, open stop/target 우선 후 time/structure, intraday same OHLC stop 우선. 32봉 남지 않으면 연구창 censor. structure close는 pivot 하향 종가 확인 후 다음 open, trail_confirmed는 2R/20봉 및 +1R 이후 확정된 higher low에서 다음 봉 stop 업데이트. 7 prereg와 비용25bp 20봉 2개 사후 교차. 편도 비용 10/25bp 가상 수수료·슬리피지 일괄. gap/지정가 실체결·분봉/VI·가격제한/volume·spread/impact 미검증.
- 각 원래 기회 기준으로 fill/guard/no-retest/invalid/censor. Event는 후보별 독립(겹치는 포지션 가능), net positive 승률, mean net/payoff/net R. opportunity net=fill net 합/해당 정책 eligible, 미거래 수익 0의 비자본 가중 수치(수익률 곡선 아님). Portfolio 공유현금 초기1, per position 계획 net risk .5%, 최대10%, 현금 한도·종목당 한 포지션, 같은 시가 alphabetical 순, open exits→open entries→intraday exits, 매일 mark·현금. 수량 연속 허용/모형, 이자0. CAGR 날짜 경과 기준/낙폭/현금. 동일 자본 노출·동일 시장 베타로 비교한 결과 아님.
## 5. 실제 결과 — 기본 즉시 진입 정책
비용 편도10bp, 1.5R/10봉. 기회 단위 event(중첩 가능) vs 공유 계정 분리.
| 조건 | 실제 모형 후보 거래 n | 승률 % | 평균 순수익 % | 실현 손익비 | portfolio CAGR % | MDD % | 평균 현금 % |
|---|---:|---:|---:|---:|---:|---:|---:|
| 가격 돌파 | 2244 | 50.53 | -.082 | .94 | -1.16 | 26.89 | 56.29 |
| 강종가 |1652|51.69|+.004|.94|-.65|21.66|65.64|
| 강종가+추세 |894|50.45|-.043|.96|-.24|10.36|78.84|
| 강종가+VCP2 |771|52.79|+.409|1.11|1.42|9.21|82.95|
| +leg dry |319|53.92|+.455|1.09|.65|4.47|92.76|
| +leg dry+trend |166|53.61|+.558|1.18|.48|2.71|96.08|
| 강종가+VCP3 |133|51.88|+.780|1.38|.44|4.81|96.99|
| VCP2+dry+high RVOL |39|64.10|+1.414|1.06|.31|1.76|99.15|

**반증·증분**: 
1. 강종가 부모의 VCP2 vs not VCP2 771/881: 52.79/50.74% 승률, +.409/−.350% net, +.759pp 차이. 기존/신규 종목군 각각 +.404/+.413% (not VCP2 +.086/−.677%); VCP2의 3 era 각각 +.213/+.853/+.323%. 사후 분기 블록 resample 42 blocks/1500, net delta 95% descriptive [.290,1.309]pp, win delta [-2.626,7.036]pp. 수익 개선 후보, 승률 우위 미확증. 다단 수축 정의는 강종가/가격 측정과 상관, 비인과. 
2. dry yes/no 319/452 +.455/+.377% net; Δ+.078pp, range [−.701,+.832]. old 승률 58.4 vs 50.54, new 51.03 vs 53.01; volume dry 필수 승격 근거 없음. VCP3 133 vs 638 +.780 vs +.332, 승률 오히려 감소; 2006–09 net −.436%.
3. dry+고RVOL yes/no 39/280: 64.10 vs 52.50% 승률, +1.414 vs +.321% 순수익, net delta interval [-.878,2.948]pp; 작은 표본·희소성/낮은 기회빈도·현금 99.15%, 실제 배정 거래39. 고거래량 조건은 유력 후속 가설이나 필수 규칙 아님. 단순 강종가 저RVOL vs nonlow는 53.07 vs 51.38% 승률, -.025 vs +.011% net, S3과 다른 패턴/표본에서 저RVOL 경계 일반화 실패. 
4. 비용25bp 기본 1.5R/10봉 VCP2 mean net +.108%지만 mean net risk R −.00377, 공유계좌 CAGR −.102%. 거래별 평균과 자본/위험 가중 수익은 다름.
## 6. 재시험 및 청산의 독립 효과
| 부모 조건 | 즉시 n/승률/평균 순익 | 재시험 n/승률/평균 순익 |
|---|---|---|
| 강종가 |1652 / 51.69% / +.004%|946 / 50.32% / −.366%|
| VCP2 |771 / 52.79% / +.409%|470 / 54.04% / −.128%|
| VCP2+dry |319 / 53.92% / +.455%|200 /54.50% /−.204%|
| VCP3 |133 /51.88% /+.780%|75 /57.33% /−.015%|
| VCP2+dry+고RVOL |39 /64.10% /+1.414%|24 /58.33% /−.456%|
같은 VCP2 eligible 848 중 최초 재시험 신호549, 무효화182, 미발생117; open guard 제외 후 470. 동일 부모 기회당 mean net proxy 즉시 +.372% vs retest −.071%. 사후 paired 둘 다 fill 452건 즉시 +.379% vs −.134% 순익(재시험−즉시 −.513pp), 승률 53.98 vs 54.42%; 후행 기회 선택 효과와 진입 지연/시점 위험을 구분. 산술적으로 재시험=항상 더 낮고 유리한 매수가 아님. 다른 회복·실패 패턴·분봉·확률 및 거래량 조건에서는 달라질 수 있음.
| VCP2 직접 진입 (771 후보) | 승률 | mean net | 실현 손익비 | 공유 현금 CAGR | MDD | 평균 현금 |
|---|---:|---:|---:|---:|---:|---:|
| 1R / 10봉 |54.09%|+.345%|1.03|1.08%|9.01%|84.51%|
| 1.5R / 10봉 |52.79%|+.409%|1.11|1.42%|9.21%|82.95%|
| 2R / 10봉 |52.53%|+.453%|1.15|1.72%|8.99%|82.59%|
| 1.5R / 20봉 |55.51%|+.902%|1.12|2.89%|12.29%|73.86%|
| 구조 붕괴 시 다음 open 청산 |36.19%|+.146%|1.96|.52%|6.49%|89.60%|
| 확정 HL trailing, 2R / 20봉 |54.73%|+.957%|1.17|3.51%|12.67%|72.06%|
| 사후 25bp+20봉 |54.09%|+.599%|—|1.39%|13.23%|74.41%|
| 사후 25bp+trail20 |53.31%|+.655%|—|2.00%|13.65%|72.63%|
Base 771: 152 stop/69 target/550 time, gap stop22. Trail20 255 stop/95 target/421 time, 78 trail changes, gap stop35; portfolio 체결718. 긴 보유는 우수한 가격 구조의 실현 이익 증가와 노출/MDD 상승을 동반; 구조 즉시 청산은 낮은 승률과 높은 실현 손익비. 고점 매도 예측/target 최적성은 미검증. 이번 효과는 사전등록한 유한 후보 비교로, 실제 미래 전략 최적성 아님.
## 7. 한국 최신 데이터/실시간 발굴
- [금융위원회 데이터 공식 기계 메타데이터](https://www.data.go.kr/catalog/15094808/openapi.json) 2026-12-28 갱신: **2020-01-02 이후 비수정 원주가, T+1 영업일 오후1시 이후 업데이트, OHLC/변동은 정규장, 거래량·거래대금은 KRX 전체 거래 합산**, NXT 포함 아님. 현재 공식 license field는 제3자 권리 포함·저작권 표시·동일조건 변경허락 및 공공누리 1유형. 앞선 2026-09 제4유형을 명시한 HF aikstockdata 스냅샷과 시간/조건이 다르므로 배포본 자체의 제한을 무시하지 않는다. 실권·가입/사용 목적·추가 약관 및 sample 검증 필요. 최신 1일치도 다음날 오전 진입에는 지연. 역사 raw OHLC·거래대금·시총 후보, 정책에 맞는 키/승인 별도 필요; 실제 API 호출 0.
- [KRX OPEN API](https://openapi.krx.co.kr/contents/OPP/USES/service/OPPUSES002_S2.cmd?BO_ID=JvJFzlAENzZlPBDNGAWC) 2010-01-04부터 유가증권 일별매매정보 설명, API 인증키/이용 신청 절차 및 KRX 별도 역사 데이터 상품. 일별/장중·투자자별·호가/체결 구분 및 권리 확인. [KRX 역사 상품](https://data.krx.co.kr/contents/RDC/DATAINFO/sub/historical.jsp). 실응답 0.
- [FinanceDataReader](https://github.com/FinanceData/FinanceDataReader/tree/77783e9b9d82f600304b8bf149ae21ddf9820828) 최신 pin MIT code 6파일. KRX 원주가 및 상폐 reader, Naver 국내 수정 OHLCV, CLI CSV. README는 2026-12-25부터 KRX 로그인 불요라고 기록; krx/_http.py 직접 KRX POST, rate limit·접속제한 HTML 탐지/중단 처리, naver/data.py 날짜/adjust path. FDR 유용한 read-only helper 후보지만 확인된 것은 코드·문서, 공식 접근/컬럼/실시간·데이터 권리/캘린더/adjust/정지 실제 미확증, 접근 제한 우회·대량 요청 금지. 별도 공식 broker API 실시간(기존 R2-B2 키/승인 테스트) 대비.
- [aikstockdata HF](https://huggingface.co/datasets/aikstockdata/korea-equity-daily) 2025-05~26-09 close/volume뿐(원주가; OHLC 부족), license 변경/제약 명시. 타이밍/필수 가격대·intrabar stop 검증에 부적합; 데이터 가용/제약만 기록. KRX 원주가+분할/배당 분리, 종목별 거래대금·공매도/수급/시장별 세션, 원주가 체결 시 tick+valid trade+호가/판단 시간 재생 및 안전 gate가 다음 P0.
## 8. 검증·자가발전 기록
실제 63 파일 blob SHA, 194,987 유효 행, 2,932 기회, 462 사전등록 +132 사후 비용 교차(594 portfolio reruns, 통합 계정의 반복 event trade 115,713개, 서로 독립 아님). 244 prefix checks, 5 fixtures(동봉/갭/entry guard/확정 retest/무효화). 첫 실행 fixture 오류(합성 bar 잘못 구성되어 retest fixture 예상 불일치) 수정 후 본 실증 결과 산출; 실제 정책/사전등록 변경 없음. 462 결과/24 대조 exact equality rerun, 진단 추가 후 동일 결과, 비용 교차 후 462 결과·진단 동일. 매일 cash/position/NAV/pnl, 거래 후보=체결+보유/자금 거절 및 모형 거래=시도−guard−censor reconcile. Method JS 실제 실행(도구 내 순수 JS), Node wrapper 자체 미실행. 원시 자료 및 개별 거래 원장 재배포 없음. 
연구 시도 record: 14 web query(6+5+2+1), 4 direct open 요청(3+1), GitHub repo search 5 queries(20/2/0/0/0), 7 candidate repo metadata/branch/tree 시도 6 성공, HIST tree 1 성공; 후보/source 28 파일 및 실제 가격 파일 63. 공식 최신 데이터 권리 재확인, 실패/미확인 표시. 모든 핀/조회/집계와 전체 정책 결과는 [관측 JSON](R3D4S4_MULTI_LEG_OBSERVATIONS_v0.1.json), [ALL](R3D4S4_MULTI_LEG_RESULTS_ALL_v0.1.json), [OLD](R3D4S4_MULTI_LEG_RESULTS_OLD_v0.1.json), [NEW](R3D4S4_MULTI_LEG_RESULTS_NEW_v0.1.json), [재현 방법](R3D4S4_MULTI_LEG_METHOD_v0.1.mjs).
**교훈 후보(자동승격 금지):** VCP2 다단 조정폭 수축은 후속 우선순위 상승, RVOL의 전략별 조건부 효과/leg-dry는 보조 가설, 일반 재시험 우월 가설은 이 정의에서 반증, 20봉/구조 HL trailing은 비용과 노출/MDD를 함께 검증할 우선 후보. 동일 데이터 재최적화 금지, 조건 동결 새 기간·한국 별도 universe/liquidity 및 actual volume/거래대금/주체 흐름, 고점 청산·profit giveback·확률 보정, 다단 수축 연속 score/paired ablation. A XR-A1/M2b 실증 동급, R1-B/R2-B2 별도 승인 게이트 유지. 이번 전략 가설은 실전 적용 확정 아님.
