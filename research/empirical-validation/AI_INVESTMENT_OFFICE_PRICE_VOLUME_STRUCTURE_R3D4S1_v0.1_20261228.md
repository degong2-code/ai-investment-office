# R3-D4S1 — 차트 구조·가격 위치·거래량·매매 시나리오 심층연구 1차

2026-12-28 KST | AI IV B 거래 판단 | UDRP-alpha.4 전문 선행 및 투자 연구 운영 표준 적용 | 기존 D4c-3B.1 단일/기계적 결합의 한계에 대한 사용자 교정.
**결론: 지표 조합 자체의 대량 탐색보다, 가격의 구조·상태 전이와 수급/거래량 반응, 매매 가격의 위험 비대칭을 복원하는 것을 우선한다.** 지표는 이 가설을 확인·반증하는 수단이다. A 대상 선별과 B 거래 시점 독립 및 A+B 증분 검증 유지. 특정 매매 전략·임계값 채택 아님.

## 1. 사진 자체 분석 — 캡처 27장, 카드 묶음 네 개
제공 27.zip, SHA256 9c5af1291c44f1848eec93d556e009b927a09bcf1adbee97cebc293b5203ad49. 648×1404 이미지 27개 모두 시각 확인. 파일 suffix 00(무접미)~26. 사진 안의 차트/표시를 관찰했고 게시물 외부 캡션의 성과 홍보는 근거로 사용하지 않았다. 원본/이미지를 공개 Git에 올리지 않는다.
- 00~06(첫 묶음 카드 8~2/9): SK하이닉스 매매 예, 이전 저항 고점 돌파 뒤 다시 하향, 조정폭 -12.2%→-5.6%(후/전 0.459), 고점 두 번 막힌 가격과 돌파 시 직전 막대 약 2배 표기, 삼성 50·150·200일선 정배열, 과거 3-C Cheat 진입 차트. 두 조정의 폭·거래량, 마지막 조정 저점/저항선, stop/invalidation/position size 연결. 130,000→124,000 손절의 1주 가격위험 6,000, 5주 30,000; 120,000까지 보유하면 50,000(수수료·갭 제외), 고정 5% 손절과 구조 무효화의 차이.
- 07~12(다른 카드 7~2/8): 일부 VCP 같은 예 반복(독립 표본 아님), 유사 거래량 돌파 성공/실패, NVDA 하락/반등 구간 자체 표시 신호. 노란 진입/초록 익절의 알고리즘은 미공개; 다음 캔들을 본 뒤 사후 선정된 buy/sell 표시일 수 있으며 원신호 생성 시각 또는 수익성 불확증. 가격 정합성/거래량 원자료 없음.
- 13~18(카드 8~3/9): BB 20/2, 상단선 위 종가 확인 B, 중심선 위 지속 보유, 중심선 아래 종가 S(단순 상단 과매수/하단 과매도 평균회귀와 다름). 2023-05-18 예시 표기 종가176.89/상단176.78(차0.11, 상단의 약0.0622%); 같은 종가로 진입했다는 가정은 next-open 실행과 다름. 2024 AMD 실패 예도 포함. 원시 가격·date·벤더/실행 복원 전 실제 사례 수익률 인정 금지.
- 19~26(카드 8~1/9): 상승 구조 HH/HL와 하락 구조 LH/LL, 추세선·일목의 구름 경계 반복 반응, 거래량 피크와 RSI 반등, 미리 표시한 가격구간 114~120(레딧 차트 라벨), 경보→당시 확인→손익비 계획, 50,000 vs 53,000 / stop47,000 / target56,000 예. 각각 reward:risk 2 및 .5, 비용 전 break-even 승률 33.3% 및 66.7%. 동일 종목에서도 진입가가 거래의 질을 바꾼다. 구름과 추세선 접촉 자체는 매매 신호가 아니다.
- **정보 경계**: 사진은 알려진 전략들의 교육/홍보 예시이며, 좌우 전체 시계열, OHLCV·정확 거래 구간 및 판단 당시의 화면·대상 선정 기준을 복원할 수 없다. 4 묶음/27장을 27 독립 사례로 세지 않음. 실제 종목 주문·가격 전망 없음.

## 2. 연구 중심축 전환
원래 D4c-3B.1의 576 조합은 유용한 단순 대조군이지만, 현재 방향을 잘못 정했다. RVOL 통과 여부를 체결가능성과 섞거나, RSI 임계값을 중심으로 조합하는 대신 **시장구조를 first-class** 데이터로 만든다.
1. 먼저 거래하려는 위치: 유효한 스윙 고·저, 수평 지지/저항 zone, 추세선/구름/AVWAP, 중심/외곽, 과거 peak/trough. “싼 가격”과 상대적 저점, 손절 대 목표 거리 구분. A 내재가치 적정성은 별도.
2. 국면 전이: 상승 HH+HL, 하락 LH+LL, 범위, 축소/확장, 돌파 시도→종가 acceptance/rejection→재시험/hold/failure. 고·저점은 당시 즉시 확정되지 않는다. pivot occurrence time, confirmation time, level publish/expiry time, signal, order, fill 별도. 사후 수정 금지, 모호시 후보/보류.
3. 거래량 역할: (a) 조정/수축 기간 활동량 감소, (b) 지지/저항 접근·돌파에서 증가와 가격 진척, (c) 고거래량·작은 range·긴 wick에서 반대 매매/흡수 **가설**, (d) 급등/급락 이후 climax 및 이후 재시험, (e) 가격별 거래량 분포·유동성. 거래량 자체는 양방향 체결 총량; 주체 의도/흡수·기관 매집을 직접 관측한 것이 아님. 실제 bid/ask aggressor·호가·기관/외국인/선물/공시를 분리 확보.
4. 시나리오: 지지 bounce 또는 실패, 저항 breakout 또는 실패, 추세 지속/반전, stop 구조 무효화, 위험에 대한 보상(R), 최초 경보 및 추가 확인, 시간·포지션. 예상 수익 경로/next level과 손실·갭/체결·비용 포함. 계획/확률/불확실성 표준화.
5. 산출은 조건부 확률: 향후 n봉 내 지지 유지, resistance break 후 재진입, next target-before-invalidation, MFE/MAE 및 time-to-event. “진짜 고점/저점”은 미래 라벨로만 정의. 확인 지연과 거래 시점 차이, 오경보·놓친 기회 및 위험 matched 비교 기록.

## 3. 심층 전략 지도 (먼저 가격구조와 거래량)
| 연구군 | 기존 메커니즘 | 핵심 데이터/결정 질문 |
|---|---|---|
| VCP/SEPA·3-C Cheat | 장기 상승 국면에서 기초형성, 연속 peak→trough 수축, leg-volume dry-up, 좁은 최종 조정, 국지/주요 pivot 구분, 돌파·retest | 수축 각도/비율/시간, volume down/up leg·pocket pivot, RS·종목/시장 regime, k-th contraction, failure/stop 및 chase risk. 전체 SEPA는 A 기업실적/촉매 포함; B 독립 판정 후 통합 |
| Wyckoff/VSA·effort vs result | 거래 범위, volume climax/secondary test, spring, upthrust, SOS/LPS 또는 weakness; 동일 volume이라도 price progress/CLV/구조에 따라 의미 다름 | volume percentile, true range/ATR, close location/wick, 위치, 후속 봉·거래 흐름; 매집/분배 **가설**과 actually observed 분리. 고점·저점 탐지 P0 |
| 구조·지지/저항 반응 | HH/HL, LH/LL, break of structure/change of character, double top/bottom, trendline, role reversal, failed breakout, undercut/reclaim | 2+2 pivot confirmation/percentage zigzag/ATR directional change의 레이턴시·회귀, zone tolerance, multi-contact, 재시험/실패 |
| Ichimoku/MTF pullback | 주봉·일봉 상태 + 구름/기준선/전환선/과거 구조, 추세선 교차, RSI divergence/rise, volume의 상승/조정 비대칭 | 현재 위치의 구름은 26봉 이전 계산 span, 현시점 계산한 forward cloud는 별도; Chikou 현재 close를 과거 시각에 매핑하여 누수 금지. 주봉 완성 전 별도 pending. 추세선 피벗 확정 이후만 사용 |
| BB 추세 추종·squeeze·M/W | upper close break→middle hold/exit, bandwalk와 mean reversion 다른 regime, bandwidth 축소·확장 | slope/%b/BW rolling percentile, 가격의 band 이탈/회복과 볼륨·market bias, 초기 risk stop/추적/부분청산; 동일 종가 신호·체결 혼동 금지 |
| Auction Market/Volume Profile·AVWAP | 거래집중(HVN/POC)/희박지대(LVN), 특정 사건/저점/고점 기준 AVWAP, 가치영역 수용/거부 | 가격별 actual trade 분포, anchor as-of, 세션, 시장/업종/시간대. OHLCV proxy로 actual tick distribution을 재구성했다고 주장 금지 |
| Darvas·Weinstein·O'Neil/CAN SLIM·Livermore | 박스, 국면, 리더십, base/cup-handle, 포지션 관리 | 원전/규칙 조건부 비교, 동일 후보·리스크·실행·시장 이벤트 측정; 유명 트레이더 성과는 개별 전략 재현 근거 아님 |

## 4. 외부 원문 및 소스 감사 (D1/D2)
웹 12 질의(10+2) 및 7 원문 open; GitHub repository search 6(4 zero), code search 6(2 zero), 7 latest commit lookups(2 이름 접근 실패), 사용자 repo 별도. 공개 구현 6개, 26/31 파일 실제 성공(5 경로 미접근), 자료 파일 24/24 동일 SHA. UDRP상 접근 실패≠부재. 실행한 것은 독자 pilot만이며 외부 코드는 설치/실행하지 않음.
- [CMT Association, 2017 SEPA 설명](https://cmtassociation.org/technically_speaking/technically-speaking-july-2017/): volume의 특정 수치보다 base 형성기의 추세, 전체 SEPA의 추세/기업 펀더멘털/촉매/entry/exit, VCP pullback 수축. 원저 전문이 아닌 설명이며 150/200 순서·52주 저가 거리 등 일부 수치가 공개 구현과 충돌; 원전/rule version 추가 확인 전 해당 숫자를 canonical로 확정하지 않는다. [Minervini 공개 사이트 workshop review](https://www.minervini.com/1MTPreview.pdf) 검색 결과: cheat/pivot과 selling into strength/weakness를 별도 다룸(D0).
- [John Bollinger 공식 규칙](https://www.bollingerbands.com/bollinger-band-rules) §§4–10,14–19: 서로 다른 정보의 지표 결합, band tag 자체 신호 아님, 가격이 밴드를 따라가기도 함, 바깥 종가의 추세 지속 해석, 기본20/2는 고정 정답 아님. 표준편차의 정규분포 확률로 밴드 해석 금지. 카드의 상단 돌파 논리와 맞지만 중심선 exit까지 원저의 보편 매매법이라고 단정 금지.
- [Wyckoff ChartSchool](https://chartschool.stockcharts.com/table-of-contents/market-analysis/wyckoff-analysis-articles/the-wyckoff-method-a-tutorial) 및 [Illustrated Wyckoff](https://articles.stockcharts.com/article/articles-wyckoff-2015-12-the-illustrated-wyckoff/): 거래량·가격 이동/범위와 위치를 같이 평가하는 노력/결과, climax/test/spring 등. 관측 신호와 투자주체 의도의 추론 구분. 
- [Osler NY Fed 2001](https://www.newyorkfed.org/research/staff_reports/sr125): FX 주문의 레벨 clustering과 추세 반전/돌파 설명, 한국/미국 개별주 보편 효력 아님. [Campbell/Grossman/Wang](https://www.nber.org/papers/w4193), [Llorente et al.](https://www.nber.org/papers/w8312): volume-return 관계가 risk-sharing/information 및 context에 따라 반전/지속될 수 있음. [Lee/Swaminathan](https://onlinelibrary.wiley.com/doi/10.1111/0022-1082.00280) 수익 지속/반전 기간에 따른 거래량 관계. 문헌은 가설의 근거일 뿐 전략 성과 아님.
- [thinkorswim Ichimoku](https://toslc.thinkorswim.com/center/reference/Tech-Indicators/studies-library/G-L/Ichimoku.html), [ChartSchool 전략](https://chartschool.stockcharts.com/table-of-contents/trading-strategies-and-models/trading-strategies/ichimoku-cloud-trading-strategies): 선행/후행 shift와 추세·조정·신호 구분. shift의 시각적 위치와 정보 시점 혼동 방지.

### GitHub 실제 코드에서 결정이 달라진 부분
| 후보 / 고정 commit | 확인한 소스·한계 및 재사용 판단 |
|---|---|
| [phuazz/vcp-screener](https://github.com/phuazz/vcp-screener/tree/9bf162f3ef3cca80b5a85650eb5224cb489cc388) | README, screener/vcp.py, trend_template.py, swings.py, config.py. H→L leg depth, ZigZag confirmation, right-side volume dry-up, final range, pocket pivot, RS rank 및 pivot/stop 모듈이 가장 유사. 그러나 Swing에는 occurrence만(confirmed_at 필드 없음); 5% 고정 reversal이 마지막 tight leg를 놓칠 수 있고 넓은 봉은 분기 순서 임의. 이전 확정 스윙이 max인 base와 volume 평균/accumulation window가 완전히 동일하지 않음. recent/base volume 분모 current tail 포함, 52주 high 거리 high/price−1은 일반 (high−price)/high와 다름; 200일 기울기비교는 연속상승 뜻 아님. backtest 경로 2실패/라이선스 원문 미접근, **방법 우선 참고·코드 복제 안 함**. |
| [mrhustlex/minervini-vcp-scanner](https://github.com/mrhustlex/minervini-vcp-scanner/tree/4aee0ad80a7e485a79fbb6d5914f1f66bafd94ef) | README, SKILL, references/scanner.py, MIT. detect_vcp는 highest close 이전 저점들을 같은 최고점 기준으로 비교하므로 VCP의 base 내부 distinct peak-to-trough 수축과 다르며 앞선 상승만으로 true 가능. 200MA 상승 대신 C[t]>C[t−20], RS 상대비율 분모 benchmark 음수/0 문제, 최신 fundamentals는 PIT 아님. 7%/20% 고정 stop/target은 자체 구현. 검산없이 채택 금지, 시각 검토 워크플로 참고. |
| [GregoryMorse/trendln](https://github.com/GregoryMorse/trendln/tree/82dcb119a667f1a1ef5dd8e5a55624236e56973d) | MIT, README, trendln/__init__.py, tests/test_trendln.py. extrema 탐지·후보 trendline과 slope/오차/선 위반 면적. centered rolling과 derivative 사용, full history trendlines는 과거 시점의 알림이 아님. 후보 생성기·fit 평가 부분 비교; prefix recompute/confirmed_at 필요. |
| [joshyattridge/smart-money-concepts](https://github.com/joshyattridge/smart-money-concepts/tree/1b62fd6c41e1f508e7ed76831a039fa4c82d42f6) | MIT, README, smc.py, unit tests. swing_highs_lows의 negative shift와 future-candle 확인, 뒤에서 연속 pivot 제거·끝점 강제, bos_choch는 마지막 네 pivot 조합을 과거 인덱스에 표시하고 이후 break scan. BrokenIndex alone은 모든 구성 pivot의 확인시간 보장 아님. 사후 annotation용, 그대로 real-time/backtest entry 사용 금지. |
| [mrhustlex/Trading-Masters-Strategies](https://github.com/mrhustlex/Trading-Masters-Strategies/tree/fbaa1a89e75752966ba68c346522647150a20f88) | MIT 연구·Claude Skills 후보. README, Wyckoff SKILL/wyckoff.py, Weinstein stage.py, Darvas darvas.py, minervini_scanner.py. Darvas ceiling=current 포함 high max이고 price=current close: 유효 OHLC에서 strict price>ceiling **불가능**(C≤H≤max H). Wyckoff support=현재 포함 close min/low 비교, 최근 8주 평균 volume 감소≠spring bar/재시험, price>support만으로 range에 종가 진입 보장 못 함. Weinstein 150MA 변화 및 기간 history 부족시 NaN 가능. 다종 전략 taxonomy 참고; 코드를 실거래에 그대로 연결 금지. |
| [olaxbt/ai-market-maker](https://github.com/olaxbt/ai-market-maker/tree/dd711507690450e9c4c9b170829b01f1e7d7f1b6) | AGPLv3, scripts/token_screeners/wyckoff_scanner.py; phase A–E evidence/event score, spring recovery next 3 bars, optional OI z, crypto. 사건 future recovery를 발생일과 확정일 구별 필요. 구조 참고, 시장 차이/라이선스 때문에 재사용 보류. |
공식 API와 인증·실시간·권리 변경 없음. 지난 공급원 연구(KIS/Kiwoom/Alpaca/공시 PIT 등) 유지; 실제 체결/가격분포/당일 거래량 동시간대 seasonality/일봉 close 확정 및 정규·시간외 시장 구분 데이터 추가 요구. 사용자의 Claude Pro 우선 운용 후보도 동일. 수익성·AI Skill 효력 미확증.

## 5. 제한 실제 역사자료 진단: 가격 위치와 거래량을 함께 해석
[원천/관측 집계](R3D4S1_PRICE_STRUCTURE_OBSERVATIONS_v0.1.json), [재현 코드](R3D4S1_PRICE_STRUCTURE_PILOT_v0.1.mjs). 같은 24 archived 미국 개별주(기존/추가 각12), 253,142 rows; 2005-02-25~2017-11-10 준비 76,847행, 2006~2017 거래 시점. 동일 데이터 blob SHA 24/24 확인. 두 결함일(2010-04-26,11-19) 격리 및 다음 관측일 진입 차단, gap window 진단 제외. 220봉 warm-up, 1bp 아님: **매수·매도 각각 10bp** 비용. 이벤트 신호 close→다음 open→5개 관측 open intervals 뒤 exit open 수익. 장중 touch/실제 주문·포트폴리오 아님. 21,596 event row(18,079 unique ticker-date; 17,458 rolling, 2,337 BB, 1,172 swing, 629 VCP 중복 label), 1,384 BB closed trades; 이벤트 중첩/표본 종속. 72 prefix equivalence 및 1,805 pivot-clock checks 통과, 119 event-row(갭/terminal/blocked 합계) 및 BB 19 갭경로 제외. Node syntax check + AAPL cross-runtime 954 event/54 trade counts, 첫·끝 row 및 순거래수익 합 일치(같은 산식이며 독립 모델 검증 아님). 스크립트는 blob hash 체크하고 local full ledger 생성, 공개에는 raw/개별 trace 미보존.
 
### 동일 가격 위치에서 volume의 의미 (직전20 고/저 범위, 현재 제외)
RVOL 높음=1.5 이상, 낮음=0.8 이하, 중간=나머지. H가 직전20 저항을 넘으면 C 기준 acceptance/rejection. L이 직전20 지지를 깨면 C 기준 breakdown/reclaim. 양방향 sweep 제외. 고점/저점은 아직 후보, 아래는 순수익 5일 **long 방향 조건부** 결과이며 주문/공매도 추천 아님.
| 케이스 | 기존 12 high RVOL: 수/평균 net % | 추가 12 |
|---|---:|---:|
| resistance_close_break | 571 / -0.168 | 641 / -0.190 |
| resistance_reject | 239 / -0.166 | 268 / 0.130 |
| support_close_break | 657 / 1.305 | 589 / 0.494 |
| support_reclaim | 310 / 0.119 | 334 / 0.368 |
저항 종가 돌파 후 3봉 이내 **종가가 처음 고정한 저항 아래로 돌아온 비율**(미래 결과 라벨, 진입에는 사용 안 함):
| RVOL | 기존12 | 추가12 |
|---|---:|---:|
|low|52.72% (404)|52.73% (421)|
|middle|45.61% (1984)|49.65% (1849)|
|high|33.27% (571)|34.79% (641)|
가격 구조 유지 라벨은 high volume 조건에서 낮은 실패율. 그러나 5일 mean net high −0.168/−0.190% vs low +.044/−.032%; 거래량을 무시하거나 반대로 거래량 1.5배를 매수 필수로 확정할 근거가 아니다. 가격 이동 후 진입가·갭·후속 변동성·달성 목표의 차이에 대한 후속 연구 필요.
고 RVOL 지지 회복 시 추가 사후 CLV 관찰: 종가 위치 하단(≤.35) vs 상단(≥.65)은 기존 −.388%(59) vs +.351%(165), 추가 −.009%(68) vs +.468%(166). **맥락→volume→price result** 연구 가설이며 사후 descriptive bin, 위치 매칭/독립 검증 필요. 지지 종가 이탈 뒤 반등 평균도 양수였으나 MAE −3.77/−3.79% 고 RVOL, 진짜 저점 확인 아님. 

### VCP 구조 proxy
실제 VCP 전체가 아닌 사전 명시된 좁은 proxy: strict 2+2 fractal pivot은 j+2 close 확인, t의 이벤트는 t−1까지 pivot만 사용; 모호한 dual pivot 생략; 같은 종류 연속 시 극단 유지, 과거 snapshot 불변. H1-L1-H2-L2, peak±8%, higher L2, first peak 최대80봉 / 마지막 저점 최대30봉, fresh second-peak close cross(동일 anchor dedupe). d2/d1≤.75, downleg V2/V1≤.8, 간이 정배열(전일 price>SMA50>SMA150>SMA200와 200MA 20봉 상승), breakout high RVOL. 전체 trend template/RS·차트 판독·조정 시 lower highs 및 다단 contraction/volume-ATR·구조 손절 미구현.
| 포함 조건 | 기존12 n/5일 mean net % | 추가12 |
|---|---:|---:|
| all | 580 / 0.006 | 592 / -0.269 |
| contract | 316 / -0.078 | 313 / -0.214 |
| contract_dry | 162 / 0.092 | 170 / -0.021 |
| contract_dry_stage | 48 / 0.524 | 69 / -0.278 |
| contract_dry_stage_high_volume | 5 / 1.417 | 5 / 0.080 |
조정폭 수축+거래량 dry-up에서 mean 개선 관측이나 stage 추가 결과는 상반, high volume 추가는 각 5건으로 판단 불가. 표본 충분·경로별 거래정책 평가 우선; 희소한 엄격 조건을 성과 좋은 것으로 사후 채택 금지.

### 볼린저밴드 상단 추세추종(이미지 규칙만 복원)
SMA20, population std×2, fresh 상단 종가 돌파 진입, 중심선 아래 마감까지 보유→다음 시가 exit. terminal open 종료; one active trade/ticker, 별도 hard stop/position sizing 없음. BB는 **완성 전략의 기초 대조**, 사용자 실전 전략 아님.
| 표본 | 거래 수 | 승률 | 평균 순거래 수익률 | mean holding |
|---|---:|---:|---:|---:|
|prior12|675|39.56%|0.372%|16.42봉|
|added12|709|40.48%|0.050%|16.14봉|
두 그룹의 mean trade 양수, median 음수, 40% 안팎 승률. long-runner 가설 검토 필요; portfolio CAGR/worst loss/벤치마크/실제 비용 및 수익성 확인 없음, 승률/손익비 함께 비교.

## 6. 향후 순서와 품질 게이트
- **S2 P0 주 연구**: 당시 차트 오른쪽을 가린 상태에서 지지/저항, range, pivot, 자리/구조 무효화 재현. fractal confirm vs causal percentage/ATR ZigZag, multi-scale, exact timestamp, 고점/저점 time-to-confirm, level zone/age/touch/role reversal. 불변 prefix 및 사용자의 정성 사진과 blind annotation 비교, 데이터 없는 사례는 추정하지 않음.
- **S3 P0 가격-거래량 맥락**: leg volume, up/down pressure, price progress/ATR, CLV/wick, 상대 거래대금/percentile 및 장중 seasonality, climax/effort-vs-result에 후속 test. Wyckoff phase/swing/failed breakout/fake breakdown을 상태 전이별 표본에서 사전등록, A event 및 실제 signed flow와 대조. 양·음/모름 표시.
- **S4 P1 VCP/SEPA, Darvas/Weinstein/O'Neil**: 독립 원전, candidate detector의 실제 재현, data qualification, peak/base/dry-up/market RS 역할별 ablation, 동일 위험 기준, pivot vs cheat vs confirmed/retest, 구조 stop/timeout/trailing/partial, next target/MFE-MAE/risk paths. 거래량은 유형별 필수/보조 가설.
- **S5 P1 구름/추세선/BB/MTF·Volume Profile/AVWAP**: multi-timeframe availability, chart confluence vs common price inputs, bandwalk vs reversal, 고/저점 이후 진입·부정 사례·조기 경보/retest, actual traded-price data 확보 후 profile. S2와 S3 선행.
- 기존 D4c-3B.2 실행 ledger 독립 재현·새 데이터/KRX/PIT/raw/상폐, 비용·위험 일치/locked holdout 등 P0 유지(본 연구가 그 ledger를 대체하지 않음). M2b 최초/수정 경제사건·기업 노출 동급 연구 축 유지. 미래 진입·청산/수량/목표의 투자 판단 수치 미확정, 실제 주문/유료 인증/프로그램 설치·제품 구현하지 않음.
