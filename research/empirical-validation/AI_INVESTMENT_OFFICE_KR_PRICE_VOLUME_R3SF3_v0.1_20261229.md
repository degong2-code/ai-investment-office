# AI IV — R3-SF3 국내 개별기업 가격·거래량 복합 정책 실제 역사 진단
2026-12-29 KST | 연구용, 채택/매매 권고 아님 | [사전 조건](R3SF3_KR_PREREGISTRATION_v0.1.json) · [집계 및 원천 식별](R3SF3_KR_OBSERVATIONS_v0.1.json) · [재현 산식](R3SF3_KR_METHOD_v0.1.mjs)

## 1. 결정가치와 범위
A(종목 선택/기대·안전)와 B(거래 시점/보유/청산), R(위험/관망)은 독립시킨다. 이번에는 B와 R: 가격구조·거래량 복합 조건이 동일 기초 돌파에서 거래 적중률·손익비·거래 가능성을 개선하는가? 이전 S5B의 미국/오래된 좁은 적용에서 한국 개별주 신규 역사로 확장. 운영 API 선정에 앞서 실질적으로 필요한 시점·정보를 역산한다. A 기업별 PIT 선별·AI 추가효과는 이번 실험의 대상이 아니다.

## 2. 원천·기존 성과 탐색 (UDRP/운영 표준)
GitHub repo search 10개, web search 8개, 소스 조회와 실제 브라우저 자료 접근을 별도 수행. 탐색 깊이는 관련성/결정가치 순으로 제한. 외부 원천 판별은 아래 고정 버전 기준이지 전략 경제적 검증을 대체하지 않는다.

| 후보(고정 tree) | 실제 감사/판단 |
|---|---|
| [Qullamaggie-breakout-scanner](https://github.com/VladPetrariu/Qullamaggie-breakout-scanner/tree/1567585dc1c30ad06a0bacb1615cdb97ebef8ad7) | MIT. consolidation.py, breakout_level.py, volume.py, backtest.py, exit_backtest.py, LICENSE 실제 검사. ATR/압축, 돌파 위치·거래량, coverage/factor 비교는 참고. volume baseline에 당일 포함; backtest.py L582–610 당일 종가 이후 전방수익; exit_backtest.py L124 당일 종가 진입, L167 gap stop도 지정가, L497 비용 부재/수익 winsorization. 시점/체결/비용 수정 없이 그대로 채택 불가. |
| [sepa](https://github.com/alau1158/sepa/tree/f3c18b45b6417f103503e0ce58f81bc10a28b769) | MIT. minervini/vcp.py L121–146 zigzag 기반 수축 구간 후보, README의 volume dry-up 예측력 제한 주장은 독립 원시 결과 미검증. 실제 구조·시간 인과성 검증 후 후속 후보. |
| [swing-trading-strategies](https://github.com/sofus-nl/swing-trading-strategies/tree/1b7cf1ce3784c233f247b33b741e9c541693cbb6) | MIT metadata; strategies/01-vcp.md, 11-qullamaggie-breakout.md. ATR/부분 청산/RS 연구 후보; 72% 등 저자 주장 독립 검증 없음. 거래량만으로 기관 매집을 확정하지 않음. |
| [vcp-screener](https://github.com/sauravdhanuka/vcp-screener/tree/9385ca02450b7525a0c2916f8359b8823f7a3e84) | tree 관측, 라이선스 확인 불가, 코드 미복제. |
| [aikstockdata](https://github.com/na77tech-creator/aikstockdata/tree/463a79ab242da5817560eb490a6602d4f127d0f7) | README/LICENSE 조회. MIT는 코드, 데이터 별도. 이전 README 3열 vs 실제 공개 파일 6열(일자+OHLCV). 실제 자료 접근으로 진전. |
| Bornholt et al. (2015), 국제 거래량-모멘텀 연구 | 초록 38,273 stocks/37 markets. 거래량과 모멘텀의 보유기간별 효과는 후보 근거; 이번 일봉 스윙 조건 또는 시장별 동일 threshold의 증거 아님. |
| 기타 자료 | AlanWangyl Yahoo 기반 원천 및 권리 미확정; Zenodo 16 stock Yahoo 파생 CC BY 표시만으로 upstream 권리 확인 불가. 본 실험에서 사용하지 않음. |

## 3. 실제 자료, 품질·시점
**자료: 한국주식데이터(aikstockdata.com) — 원천: 금융위원회 공공데이터포털.**
- [원천 FSC 주식시세](https://www.data.go.kr/data/15094808/openapi.do), [실제 삼성전자 공개 history](https://aikstockdata.com/data/public/s/005930_history.json). 12개 공개 JSON 실제 읽기. 동일 snapshot 20261228-181352, 기간 2020-01-02~2026-12-24, 20,554 유효 일봉, 삼성전자 거래일 1,714일 기준 14개 종목-거래일 결측(보간 없음). 각 URL/visible text SHA1/bytes/표본명 기록은 집계 JSON. 바이트 해시는 브라우저에 실제 보인 JSON text의 것이며 원본 HTTP byte-for-byte 증명 아님.
- KOSPI 후보 6: 삼성전자, SK하이닉스, 현대차, KB금융, NAVER, LG화학. KOSDAQ 후보 6: NHN KCP, 주성엔지니어링, 안랩, 컴투스, 에스엠, 에코프로비엠. 목적표본, 역사적 시총/시장 소속·상폐 포함 모집단 무검증. ETF 아님. 생존·선택 편향과 종목 간 동시성 존재.
- raw 정규장 OHLC; 거래량/거래대금 KRX 전체 거래, NXT 제외(공식 명세). 가격과 거래량 세션 범위가 일치한다고 가정 금지. source breaks 060250 2021-11-25, 247540 2022-06-27, base_changes 247540 2026-09-03. base_changes_checked_from=2025-11-18; 공급원 표식은 >1% 및 >1 tick 기준이라도 완전한 기업행위 원장이 아님. 알려진 이벤트가 feature window/진입 사이/holding에 있으면 제외/거절/미확정. 최근 구간 전체 60일 history를 checked_from 뒤로 한정. 이전 구간 raw 데이터를 완전한 PIT/수정주가로 해석 금지.
- FSC 공개 명세 T+1 13:00 이후, mirror 업데이트 18시대. 기본 T+2 시가, T+1은 당일 독립 적법 데이터가 있다는 가상 비교. 당시 매일 같은 자료가 실제로 이 시점에 수집됐다는 증거 없음(현재 snapshot으로 과거 재생). 최신 2026-12-24 자료로 실제 당일 운용 적합성 없음.
- mirror aiksd-public-1.1 비상업적 출처표기 연구 한정; mirror 설명 상 upstream KOGL4 vs 12/28 공식 FSC KOGL1 표기 차이가 있어 권리·제3자 권리 확인 전 재배포/운영 채택 금지. 원시 데이터·개별 trade tape 공개하지 않고 진단 집계/산식만 저장.

## 4. 사전 동결된 완결 매매 후보
삼성전자 헤더/보이는 행을 먼저 확인한 뒤 나머지 종목 읽기 및 결과 계산 전 REPL에서 조건을 동결. 타 연구실에 사전 공개 등록하거나 prospective lock한 것은 아님. 수치들은 연구 비교용(사용자 확정 아님). no tuning.
- 공통: 종가가 전 20일 최고가 상향 돌파, 종가>MA50, MA50>10일 전 MA50. 60-session causal feature window. 가격 수축 = 최근 고저폭% / 이전 고저폭% <=0.7(고정 10일 블록 두 개), 최근 저점≥이전 저점. 진정한 다단 VCP/causal swing 지점 추적은 아직 아니다.
- 거래량 위축 = 전 10일 평균 / 그 전 10일 평균 <=0.8; 돌파 RVOL = 신호일 거래량 / 직전 20일 평균 >=1.5(신호일 기준 평균 제외).
- BASE, PRICE(수축), VOL_DRY_EXPAND(dry+RVOL), PRICE_EXPAND(수축+RVOL), FULL(수축+dry+RVOL) 비교.
- T+2 또는 비교 T+1 open이 돌파선 이상이고 신호 종가 대비 +3% 이내. 최근 10일 저점 stop, 진입가 대비 위험 2–12%일 때만 entry. target=2R. 최대 20일(진입일 포함); stop gap은 시가, 목표 favorable gap은 목표가, 같은 bar 양쪽 touch면 stop 먼저; day20 종가 청산. 체결 가능 여부/제한폭/주문 대기열 원시자료가 없어 가상 fill(조건 충족 가정). 비용 왕복 30/60bp 가정 민감도(실제 역사 거래세/슬리피지 아님).
- 중복 신호 사건 분석 vs 종목별 1 open trade sleeve 시간순 선택 분리. sleeve risk 1%, notional 100% cap, 없으면 현금. 진행 중 미확정 별도 상태, known holding-time occupancy는 완료 sleeve 거래의 시간 비율이며 자본 사용률/완전 equity curve 아님. 시장 전체 포트폴리오/CAGR/MDD 계산하지 않음.
- 3개 분리 시간구간 및 전체: early 2020–23, recent_unverified 2024~2025-11-17, base_checked 2025-11-18~2026-12-24. 18,361 feature-eligible, 682 baseline. 4 cohort×2 delay×3 group×2 friction×5 policy=240 중첩 평가 셀, 독립 검증 240개 아님. 관측 JSON에는 9개 비교 핵심 bucket 기록. 동일 REPL 산술 2회 일치, 내부 342/342 checks. 산식 별도 mjs는 실행 산술의 전사, 동일 raw를 별도 Node에서 재실행하지 않았음.

## 5. 실제 역사 재생 결과
T+2, 왕복 30bp. 수익률 진입 명목금 대비, win=비용 후 양수, payoff=평균 이익/평균 손실 절댓값. 표 왼쪽은 중복 가능 후보 사건, 오른쪽은 종목당 한 번 진입 정책.

| policy | signal | closed | win | mean net | payoff | 순차 closed | 순차 win | 순차 mean |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| BASE | 682 | 109 | 46.79% | +1.339% | 1.653 | 66 | 46.97% | +1.850% |
| PRICE | 129 | 42 | 40.48% | +1.090% | 1.986 | 32 | 37.50% | +0.752% |
| VOL_DRY_EXPAND | 50 | 9 | 33.33% | +1.018% | 2.813 | 9 | 33.33% | +1.018% |
| PRICE_EXPAND | 57 | 19 | 36.84% | +0.540% | 1.981 | 18 | 33.33% | -0.309% |
| FULL | 26 | 6 | 33.33% | +1.783% | 3.224 | 6 | 33.33% | +1.783% |

BASE 109 완료 (69 time, 17 target, 20 stop, 2 gap-target, 1 gap-stop), 진입불가 559, 진입 후 미확정 14; 순차 66 완료/5 미확정/145 busy. FULL 6 완료(2 target,2 stop,2 time)/1 미확정, 6건 모두 2020–23. 평균 손익비가 높아져도 적중률 개선이 아님. 순차 PRICE_EXPAND는 사건 평균 양수임에도 음수. BASE·FULL 비용 60bp 평균 +1.039%·+1.483%, PRICE_EXPAND 순차 -0.609%. 평균 보유 BASE 17.36일, FULL 15일(완료 사건). BASE known time occupancy 5.73%, FULL 0.45% — 미확정 제외, 실제 현금비율/포트폴리오 수익률 아님.
- KOSPI BASE 86건 win47.67% mean+1.060%, FULL 3건 0승/-2.916%. KOSDAQ BASE23건 43.48%/+2.383%, FULL3건 2승/+6.483%. n=3씩, 선정 편향, 시장차/시총/기관 영향 증명 아님.
- base_checked T+2 BASE87 signals/0 trades, FULL2 signals/0 trades. 사후 분해: 24 돌파선 아래, 30 +3% 초과, 33 stop 위험 >12%. 해당 87 신호 전부 기술적 조건 불충족. 이 cohort의 수익률/승률은 0%가 아니라 **관측 불가능**.
- T+1 비교 BASE159 완료/49.69%/+1.597%, FULL8/62.5%/+3.124%. 최근 BASE 4건, FULL 0. T+1과 T+2 진입 모집단·가격이 다름. 데이터 지연 민감도 가능성이지 인과/수익 보장이 아니다. 동일 사건 paired analysis 후속.

## 6. 판단 변화 및 정보 역산
1. 거래량·가격 수축의 복합 조건은 신호 수를 강하게 줄였지만 승률이나 실행 가능한 거래 평균을 일관 개선하지 못했다. FULL 채택/거래량 필수 수치 승격 금지. 지표 간 독립 정보·중복성과 시장/레짐/유동성별 조건을 검증할 것.
2. 가격 위치와 entry 시점+손절 거리의 **선후 관계**가 실제 매매에 중요: 관찰 후보→돌파 전 준비→실시간 확인→허용 가능한 entry/stop/RR→주문 가능성→관망. 다음 가설은 돌파 직후 추격 대신 구조적 손절이 가깝고 RR이 유리한 준비/재테스트 또는 liquidity gate. 임계값 완화해서 이번 87건을 강제로 생성하지 않는다.
3. B-01/P0는 T 종가·당일 OHLCV/세션, T+1 장전 전일 자료, 당일 시가·gap·실시간 확인, 원주가/기업행위 event/PIT ID·정확 시장 캘린더. B-02는 거래량 행동을 가격반응·float/시총/유동성·주체별 흐름과 분리 관측, 명시적 정규장/시간외 비교(동일 기준). 2R 가정은 시장/전략별 별도 검증. T+1 실행 가설은 공급원이 실제 preopen 가용해야 한다.
4. AI 역할: 후보 탐색/시장·기업 공시 맥락 및 상충 증거 설명, 제약 위반과 누락 경고. deterministic 계산/원시 데이터 timestamp gate/수량/주문 조건은 검산 가능한 도구가 수행. E0–E3 agent ablation 미실행; AI 효과 주장 금지.
5. 다음 독립 cohort(당시 상장·상폐 포함 universe, 기업행위 원문과 PIT, 최근 검증 가능 raw source/거래시각과 volume 범위) 및 실제 가용 시점으로 진입 재생. A는 당시 원본 공시 기반 기업 선별+가격 연결 동급 우선. 동일 소비 표본에서 최적 수치 탐색 후 테스트로 재사용 금지. 수급/선물·공매도·주체별 흐름 없이 세력의 의도를 확정하지 않음.

## 7. 한계/재현
사전 후보·모형은 연구자가 선택, 시장·기간·권리 제한과 미확정 거래 포함. 거래량은 고저점 위치에 대한 후보 증거이지 독립적 기관 식별 자료 아님. 12종목 최근 실제 수익률/시장 전체 적중률 검증 실패, 원인과 실제 관망 비중은 진단 성과. 설치·인증·유료 API·실주문 0. 공개 원자료 재배포 없이 방법/설정/집계 보존. GitHub 외부 코드 복제 없음. 작동 연구와 운영 도입 분리.
