# AI IV — R3-DL0 투자 의사결정 논리·조합·평가 범위 v0.1

기준일 2026-12-27 KST. 시작 main HEAD cb1d61e61db4baaf137e1d52f438d1baaab2e33f. 사용자 요구: “품질을 얼마나 향상시키는지 판단하기 위해서는, 투자 의사결정을 어떤 논리로 할 지. 어떤 요소들을 배합해서 판단을 내릴지 범위를 정해야 겠네.” 사용자 확정 방향: **판단 논리와 요소의 조합/범위를 먼저 정의하고 그에 대한 추가 가치를 평가**. 아래 세부 기간·구성·전략·가설은 연구용 초기 제안이며 최종 투자정책/거래 가중치 아님. [UDRP-alpha.4 전문](../methodology/UDRP-alpha.4.md), [운영 표준 v0.2](../RESEARCH_OPERATING_STANDARD.md), [R3-A](AI_INVESTMENT_OFFICE_STRATEGY_RESEARCH_R3A_v0.1_20261226.md), [R3-B1](AI_INVESTMENT_OFFICE_LONG_TERM_METHODS_R3B1_v0.1_20261226.md), [DP0](../price-drivers/AI_INVESTMENT_OFFICE_DECISION_PRIORITY_R3DP0_v0.1_20261227.md) 및 정본/로드맵/상태/정책/수용/인계/색인 참고. DP0의 P0~P3 검증 강도 및 기존 전체 PIT/API/안전 게이트 유지. Claude Pro 기본 설계 가정, 실증 전. 사용자 원장/계좌/주문/설치/유료 API/실제 인증 0.

## 1. 무엇을 판단할 것인가
한 숫자의 상승 가능성이 아닌 다섯 가지 결정(후보 발굴·진입 여부·보유/재평가·비중 축소/청산·포트폴리오 배분)을 분리. 진입/청산과 비중은 종목 전망, 대안 기회, 위험, 거래 가능성, 기존 보유 상태를 함께 반영하되 명시적으로 별개 단계. 매수할 기업과 시점·가격·규모가 다르며, 매수 후보에서 실제 주문으로 자동 이행되지 않는다.

단일 공통 골격: (0) 목적/기간/유니버스/통화/벤치마크·자금/허용 위험·거래 조건 → (1) 업무별 필수 입력 및 권한/시점/정의 게이트 → (2) 상황 인식과 여러 분석 영역의 독립 가설 → (3) 같은 기간/타깃에 대한 양방향 근거·종목 매력도/전망·조건부 분포 → (4) 비용·대안(기존 보유/현금/벤치마크)과 비교하여 진입·보유·관망·감산·청산 후보 → (5) 포트폴리오 집중·공분산/공통 위험·유동성·현금·실행 가능성 확인 및 비중 산정 → (6) 근거/반증/유효기간/검토 트리거·데이터 한계 기록 → (7) 실제 결과를 원 판단 및 대안 기준선과 별도 평가. 권리·계산·위험 게이트를 순위·AI의 확신으로 상쇄 금지. 기간이나 데이터 목적이 바뀌면 새 판단.

### 업무·전략 범위 초기 후보
| ID | 업무/기간(시험 후보) | 최초 분석 방법 및 배합 가설 | 타깃·통과 조건 |
|---|---|---|---|
| L | 중장기 6–12개월 이상(60/252 거래일 수익, 주/월 재평가 및 중대 이벤트) | L1 가치/품질/수익성/재무 위험·현금흐름 횡단면 선별, L2 사업/산업·전망/성장 및 reverse valuation·정상화 실적, L3 가치평가(DCF/RI/배수 적합한 유형), 현재 기대 및 업종/시장 위험·대안·현금흐름; 지속 가능한 투자 논리와 가격 조건 | 가치 범위·전망 오차, 기간별 총수익/위험/비용, buy&hold/동일 유니버스/단순 가치·퀄리티 비교. 60/252일은 평가 horizon 후보이지 의무 보유 기간 아님 |
| S | 스윙 5/20 거래일(필요시 60일) | 시장/업종 상대 추세·모멘텀·변동성/거래량 + 실적/가이던스/기대 변화·확인된 촉매 + 평가가치/하방 제한(조건부) | 이후 거래 가능한 시점의 절대/상대수익, 노출/비용 후 전략·손실; 기본 추세 또는 rank, 하나씩 추가/제거 |
| E | 주요 이벤트 1/5/20 거래일(독립 연구 경로, L/S 갱신 가능) | 실적·컨센서스(실제 사전 빈티지)/대리지표 구분, 공시·가이던스·중대 뉴스, 시장·업종 대조, 발표 시점별 반응/기대 반영, 후행 가격·유동성·변동성 | 첫 반응은 설명, 실제 발표 후 가용 시점의 미래 수익은 예측. 시장/업종 통제, 발표 시각 불확실하면 다음 확인 가능한 정규장 이후. 컨센서스 없으면 실제 예상치 대용 금지 |
| T | 단기/1거래일, 장중은 별도 확장 | 가격/시장/업종·변동성·유동성·거래대금과 이벤트/뉴스 반응, 스프레드/슬리피지/세션·실제 주문 가능 시간 등의 P0 | 다음 실행 가능한 가격 기준 순수익, 체결/지연/스프레드 및 유효한 현금 대안. 일봉 종가 신호 당일 종가 체결 금지. 시각/권리/최신성 부족시 intraday 보류 |
| P | 포트폴리오 전체/상시·정기 | 보유·현금·통화·산업과 시장/팩터 공통 노출, 변동·하방 손실 추정, 비용/거래 제한·대체 기회 | 순수익/위험/비용 및 위반 횟수, 보유/현금/정책 벤치마크 비교. 결합 위험·비중·현금 및 감산 측정 |

초기 DL1 사양에는 **한국·미국 보통주 long-only 가상 연구** 우선으로 제안. ETF 연구 및 중장기/스윙/단기 지원 방향은 기존 canon 유지; ETF는 별도 NAV/기초자산/괴리/비용/추적오차 분석이 필요. 선물·옵션·원자재/금리·FX는 관련 선행/노출 변수로 검증, 실제 거래/공매도/레버리지·고빈도·자동 주문은 현재 범위에 포함하지 않음. 사용자 리스크 허용치·자금 배분·거래 허용·현금 목표는 아직 미확정이며 가상시나리오 이외 숫자 확정 금지. 기존 6개 대표기업(반도체/은행/건설 각 한·미) 및 72 후보 사건은 데이터/정의/논리 검증용 표본; 전체 유니버스 일반화/최적화는 별도 넓은 승인 데이터 필요.

## 2. 결합할 정보군과 역할

| ID | 그룹/대표 정보 | 단독 판단의 문제 | 결합 시 역할 |
|---|---|---|---|
| F | 사업·경쟁·산업·제품/지역·재무 성장, 수익성·현금전환·부채·자본배분 | 좋은 기업 ≠ 적절한 가격, ROE/성장 단독 위험 | 미래 실적/현금흐름 가설·지속성/특정 회사 위험. FCF/ROIC·사업 특성; 은행 CET1/ROE 등 별도 |
| V | 현재가/시가총액, 정상화 이익·FCF/EV·배수·DCF/RI, 시장 내재 기대 | 낮은 배수=저평가 단정·가치 함정, 적정가치=기대수익 아님 | 가격에서 가정 역산, 조건부 미래 가치/수익 범위, 이익/현금흐름 forecast와 함께 |
| E | 실적 YoY·컨센서스 대비 surprise/전망 변경, 주요 공시·정책·뉴스, 반증 | 좋은 발표가 이미 반영, 지연/사후 기대치 | 새로운 정보→실적 가정/시나리오·위험·촉매 갱신. 동일 정보 중복 점수 금지 |
| M | 시장/업종·거시 외부 충격 및 기업 exposure, FX/금리·원자재 | 상관≠인과·미래 예측, 중복/시간대 | 공통 위험/상대성과·노출 및 국면 조건. 현재/이전 시점 분리, 인과 가설 검증 |
| T | 검증된 OHLCV, 상대 모멘텀/추세·반전, 변동성·거래량/대금·수급/파생/기술지표 | 중복 지표 및 체결 가능성 착각, 가격/세션 오류 | 진입/청산 시점·단기 전망, 유효 기간/일몰. 동일 가격 기반 군은 추가 신호 검증 |
| R | 재무 붕괴 위험, 손실/변동성, 포트폴리오/sector/FX concentration, 비용, 스프레드, 가격·유동성/거래 제한, 권리·PIT | 강한 매력도도 위험·실행 제한을 상쇄할 수 없음 | 일반 위험추정과 강제 제약 분리. 비중·거래 가능성·손실 시나리오·제한. 판단에 필요한 현재 보유 정보/제약 없으면 규모 미산출 |

그룹 자체를 고정 점수로 단순 더하지 않고 의존성 방향을 먼저 정한다. 예: 매출 성장→EPS forecast→DCF에 반영된 동일 실적을 valuation/earnings 신호에 별도 가중해 두 번 반영하지 않는다. 새 공시가 성장 가정을 변화시키는 경우 valuation 자체를 갱신하며 별도 반응 신호가 실제 추가 가치를 지닐 때만 병행. M을 시장 상대 타깃의 대조군으로 쓰면 같은 노출을 세 번째 독립 신호로 과대계상 금지. 전략 간 정보기간/업종/통화/시점/label 통일 전에는 점수 합성하지 않음. 가격·정규세션·PIT/권리·기업행위는 P0 조건(해당 업무); 실제 투자 예측 효과가 검증되기 전에는 F/V/E/M/T/R의 우선 적용이 가설.

## 3. 배합 방식의 대안과 초기 선택

- C0 단순 대조: 단일 가치/품질/가격 추세/이벤트 신호 및 현금·시장·보유 유지. 동일 타깃/리스크/실행 시점.
- C1 단계형 필터/조건부 트리: 데이터 및 거래 게이트 → 핵심 논리 성립 → 반증·위험 → 비용 후 비교 → 관망/후보/감산. 명확한 설명 및 위험 우선. **공통 판단/제약 골격으로 채택 제안**. 과도한 filter가 가치를 제거하는지 검증.
- C2 같은 horizon/target 내 가용한 그룹의 정규화된 횡단면/예측 신호 결합·rank 평균/단순 선형 기준선. 동일 단위의 검증된 예측값/적절 학습 데이터가 있을 때만 학습된 weight; z-score/rank는 확률·기대수익이 아님. 동순위, 스케일·상관·결측, 신호 방향·검증 기간 사전 규정. 균등은 검증용 비교군(투자 가중치 아님).
- C3 전략별 포트폴리오 sleeve(장기·스윙·이벤트 등) 운용안→공통 포트폴리오에서 주문안 netting·중복 노출/현금/위험. 같은 horizon이라도 signal mixing vs portfolio mixing을 공정 비교. 서로 다른 기간의 강한 의견을 평균 내어 상쇄하거나, 장중 약세로 장기 가치 판단 자동 청산하지 않는다. 한 투자 건의 단기·장기 논리 분리 기록; 동일 기업 보유는 최종 포트폴리오 risk 합산.
- C4 학습된 상호작용/국면 gating·비선형 및 위험/거래비용 최적화. 예측·가치·실행 목적 구분, 순차 관측 및 충분한 표본/비용 후 성과에서 C0~C3 대비 개선된 때만 채택. AI의 역할은 구조화해석/가설/반증/자료 추적. AI confidence나 페르소나 투표는 수익확률·배분으로 해석 금지. 정량 모델과 포트폴리오 정책을 분리(예측 모델이 아무리 좋아도 위험 또는 비용으로 기각 가능).

권장 초기 구조: C1 공통, C0 비교군 필수, 같은 horizon C2 비교, 다른 기간 C3 연구, C4 후보 순. 가치·이벤트·시장/차트에 대한 한 가지 보편 투자 비율을 확정하지 않음. 실증에 의해 선택/제거하는 연구 방법 자체가 결정이다.

### 실제 외부 연구
- [Asness·Moskowitz·Pedersen 2013 Value and Momentum Everywhere](https://www.aqr.com/Insights/Research/Journal-Article/Value-and-Momentum-Everywhere) 저자/기관 초록 직접: 여러 시장/자산군에 가치·모멘텀 premia 및 두 신호 수익 음의 상관. 과거 표본의 팩터 결과, 현재 특정 국가/개인 수익 보장 아님.
- [AQR Long-Only Style Investing: Don't Just Mix, Integrate](https://www.aqr.com/-/media/AQR/Documents/Insights/White-Papers/Long-Only-Style-Investing-Dont-Just-Mix-Integrate.pdf) PDF §§1–2 일부 직접: 1993-02~2015-12 연구, 동일 활성 위험 맞춘 가상 포트폴리오에서 약 4% active risk일 때 통합 우위 보고(비용 추정 포함, 운용 fee 전); 고상관/낮은 TE에서는 차이 축소, 순주문 상쇄 가능. 특정 설계/과거 결과만.
- **반대/조건 근거** [Ghayur·Heaney·Platt 2018 CFA Institute/FAJ 저자 초록](https://rpc.cfainstitute.org/research/financial-analysts-journal/2018/faj-v74-n3-5) 및 [practitioner summary](https://rpc.cfainstitute.org/research/financial-analysts-journal/2018/ip-v3-n1-11-comparing-portfolio-blending): exposure-matched 저~중 TE에서 portfolio mixing, 고 TE에서 signal mixing 위험조정 성과 우위가 일반적이라고 보고; 전문 회원 제한. 표본/목적/조건에 따라 결론이 달라지므로 단일 답 고정 금지. [Fisher/Shah/Titman SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2472936) 검색 초록 D0(cost·속도 차이) 직접 열기 실패.
- [Boyd et al 2017 Multi-Period Trading via Convex Optimization](https://web.stanford.edu/~boyd/papers/pdf/cvx_portfolio.pdf) 최종 PDF 목차·초록·서론 확인: 기대수익 입력, 위험, 거래/보유비용과 제약의 선택 최적화, 미래 예측 품질은 논문이 제공하지 않음. 단일/다기간 비교 연구의 기초. 단독 solver가 좋은 투자 논리를 보장하지 않음.

## 4. 기존 구현의 실제 감사(소스 23개, D1/D2, 미실행)

| repo/commit | 확인 | 재사용/반례 |
|---|---|---|
| [virattt/ai-hedge-fund](https://github.com/virattt/ai-hedge-fund/tree/4b9a91e472baa05fe7c6fed0804fee8370b2fdb0), MIT, 12파일 | README/LICENSE, hedge_fund/fund/spec.py, strategies/deep-value.yaml 및 earnings-drift.yaml, portfolio/construction.py/validation.py, risk/limits.py, pipeline/stages.py, scorecard/allocation.py, signals/llm_agent.py/pead.py | 동일 기간 모델·전략 sleeve 분리, 규칙형 gross/eligible 계산, abstained 제외와 neutral 포함, 위험 cap·감산 후 현금, 배분량 검산, allocation prior/shrink, record 및 판단 cutoff와 실행 세션 분리. 훌륭한 설계 참조. 그러나 LLM 방향×자기 confidence를 [-1,1] conviction으로 만들고 순위/비중 정규화하므로 약한 유일 양수 신호도 gross_target 전부 가능. 예측 확률/기대수익으로 calibrated 아님. 전략 weight(예 Graham 2: Buffett/Munger 1) 성능 근거 미확인. PEAD ±1 및 날짜만 비교/8-K 필터는 실제 공개/장후 시간 필요. pipeline liquidity 결측시 uncapped/no impact 명시, minute fund 일량 사용; 우리 P0 결측 fail closed와 충돌. 기록/기법 일부 재사용만, 원래 운영·LLM API/주문·전략 채택 금지. 개인 데이터/Claude 권한 별도 |
| [cvxgrp/cvxportfolio](https://github.com/cvxgrp/cvxportfolio/tree/351c782b9b8b395c1a5f886b77e0d55f1bc9396e), GPLv3 또는 이후(7파일) | README.rst/LICENSE, examples/multiperiod_tcost.py, cvxportfolio/policies.py, constraints/constraints.py, costs.py, risks.py | ReturnsForecast와 covariance/forecast error/transaction & holding cost 별도, Single/MultiPeriodOptimization · TurnoverLimit·ParticipationRateLimit / cash 포함 제약 등. 공식 논문과 구현 연결. 예시는 market-neutral/가상 데이터·다른 유니버스, 우리 long-only/권리/실행 제약 맞춤. 최적화는 가정의 조건부 최적, 미검증 forecast 보완 못함. GPLV3 라이선스/시장 데이터 권리, 로컬 활용 및 분리 검증 전 편입 보류. 지식/수식 참조 |
| [Jimmerkuang/Multi-Factor-Investing](https://github.com/Jimmerkuang/Multi-Factor-Investing/tree/0d5e67f7f98cafb3b02787e89640b396809eb925), 라이선스 없음(4파일) | gen_score.py(gen_score training), gen_signal.py, backtest.py, get_data.py | 개인 가격 팩터/LightGBM→분위 portfolio 예. test set으로 early stopping, train/test 라벨 경계, 미래 지수 구성+현재 상장 종목으로 과거 시작 유니버스, ffill(일부 종목간 가능), NaN 처리/수익률 clip 및 비용 매일 정액 반례. 소스에 인증 문자열 하드코딩(비밀값 복제/이용 금지), Tushare 시장/데이터 권리 별도. 직접 재사용 기각, leakage/비용/권리 실패 회귀 검증 사례만 참고 |

실제 검색: 일반 웹 5 질의(4개 결합·비용·위험·예측 + 1 CFA 반대 근거 대체), open/click 9개(4+3+2, T&F/SSRN 3 실패; CFA 공식 초록/summary 및 Stanford PDF, AQR PDF 일부 D1). GitHub repository 질의 6회(세 가지 긴 질의 0건 후 정확/짧은 이름 재시도), 브랜치 4개(우리 포함), 외부 tree 3 및 원문 23파일(12+7+4), 테스트/이슈/설치/인증/외부 코드 실행 0. 선행 R3-A/B1, DP0 등의 기존 구현/근거도 연속 활용. 직접 코드 복사 및 저장 원자료/인증정보 없음. 다음 연구에 필요한 구조·반례가 충분하므로 추가 후보 나열보다 사전 규약으로 이동.

## 5. 가상 독립 산술·판정 규칙 테스트 (실제 신규 JS 계산)
- 가치/모멘텀 각각 A=(2,-2), B=(-2,2), C=(1.2,1.2), D=(0,0) 가상 동일 스케일. 각각 1위 전략 절반 blend 시 A/B=50%씩, 동일 가중 신호 통합 1위 C. 동일 투자수익/TE 비교가 아닌 **결합 방법이 선택을 바꾸는 구조적 반례**. 실제 추천/비중 아님.
- ai-hedge-fund의 long-only 단일 양수 점수 s에 대한 비중=s/abs(s)×gross_target. s=.01과 .9 모두 gross_target이 1이면 100%. 원 source 수식의 독립 JS 계산 확인, 전체 패키지/위험 cap 실행 아님. AI IV는 absolute hurdle/현금/위험 제약 및 미확인일 때 보류를 분리.
- 동일 가상의 미래 주당 가격 85/115/140, 기간 배당 2를 두고 현재 가격 100→조건부 총수익 -13/+17/+42%, 현재 가격 140→-37.86/-16.43/+1.43%. (P_H-P0+D)/P0. 수수료·세금·환율 전, 확률 없는 시나리오이며 기대값/목표가/추천 아님. 사업 가정이 같아도 가격 변화가 투자 판단을 바꾸는 예.
- 중요 게이트 및 결정 경로용 가상 8건 조건 순서(필수 입력 실패/치명적 누락→BLOCKED_DATA; 위험 제약 실패→보유 REVIEW_RISK_REDUCTION/미보유 BLOCKED_RISK; 근거 충분한 음의 edge→보유 REVIEW_EXIT/미보유 PASS; 견고한 양→보유 HOLD_OR_ADD_REVIEW/미보유 BUY_CANDIDATE; 불확실→보유 CONDITIONAL_REVIEW/미보유 WATCH). 실행 사건: 정상 양수 미보유, 필수결측 미보유, 필수결측 보유, 리스크초과 보유, 불확실 미보유, 음수 보유, 불확실 보유, 데이터 불량 미보유. JS 예상 라벨 8/8 일치. 구조적 가상 테스트(조건 순서 검증), 실제 edge/확률/위험 추정이나 거래성과 아님. 데이터 보류는 자동 매도/보유 승인과 구별, 기존 보유 위험은 별도 risk escalation 및 확인. 안전상 위험 초과가 별도 검증된 경우 독립 위험 경보는 데이터 보류와 병렬(실주문 없음). 'HOLD_OR_ADD_REVIEW'는 규모 결정 이전 모호한 연구 상태, 최종 출력에서 조건·비용/위험·대안에 따라 분리.

## 6. 판단 계약 및 품질 측정(다음 회차에서 상세 고정)
모든 결정은 decision_id/method_version/strategy_id, horizon 및 intended action, universe/benchmark/currency, as_of/available_at/tradable_from·expiry/review_trigger, source/error/coverage/rights, 입력 snapshot·evidence group/derived lineage/반대 가설, valuation·forecast·risk·cost 유형과 단위, 가정/불확실성, 후보 대비 대안·현재 보유/제약, decision gate와 상태, position intent/검토/독립 감사 기록, 실제 사후 outcome/기준선의 ID를 연결. 필수 데이터 없으면 해당 판단만 blocked; 단순 분석은 partial. 실재 확률/모형이 없으면 정량 수익·승률·가격 추정치를 꾸미지 않는다. 단순 초과수익/가격지표를 배당포함·위험조정/거래 성과처럼 쓰지 않는다.

품질 층위 ① 자료 및 계산 정확도(정의/시각/권리/원천/오류), ② 예측 성능(동일 target·시점·표본 OOS RMSE/IC/rank, 확률 보정·coverage), ③ 실제 결정 가치(비용 후 절대/초과수익, 위험/하방/위반, trade turnover, 보유/현금 및 단순 정책 대비; 평가 시점까지 거래 가능 데이터), ④ 운영·설명/근거·반증·독립 검증/지연/비용. 하나의 평균 점수로 합산 금지. G02/G03/G04 하드 게이트 위반 불합격, G09 경제적 가치·사후 평가 별개.

실험: 기간별 C0 동일 조건을 고정 후 C1 조건과 C2 signal mixing/C3 portfolio mixing을 risk/exposure·제약·비용·coverage 맞춰 비교. 그룹 하나씩 추가/제거(재학습)/고정 모델 입력 민감도, interaction은 별도 등록. 시간순 nested/walk-forward, 겹친 label purge/embargo, final holdout lock, 결측/상폐/기업행위·시장/업종·자금/통화·실제 시점·과최적 다중검정 통제. 포트폴리오 위험·거래비용·현금 기회·회전율 비교, 위험이 같지 않으면 우위를 단정하지 않음. 예측 정확도가 같아도 행동/성과 차이, 예측력 향상이 있더라도 비용 후 개선 없을 수 있다. 오류/정보 지연 허용 폭에서 실제 판단, 위험, 성과 변동을 측정하여 P등급/데이터 요구 변경. 평가에 특정 수익률을 보장 목표로 설정하지 않음.

## 7. 다음 진행
R3-DL1 **논리 상세 계약부터**: L/S/E/T/P 각 전략이 어떤 질문을 푸는지, 진입/보유/관망/감산/청산 조건·대안·반증, 입력/허용 시점 및 예측 목표, 배합 후보·독립 비교/검증 분할을 사전 등록. 초기 기술 파일럿은 최소 long-only 보통주, 조건형 장기 valuation 및 스윙 가격 baseline/이벤트 대조가 서로 다른 평가임을 명시. 사용자 위험·배분 숫자 미정은 조건부 시험, 실제 투자안에서 확인. DP1 공급원 최소 검증은 DL1에 요구된 필드와 하드 게이트에 맞추어 진행; D4a 가격-only baseline은 검증된 범위에서 병행 가능. 이후 B3a/C4C 공식 PIT·주요 기업/업종 KPI·뉴스/컨센서스, D4/D5 통합. 권리·데이터·실제 API 응답·운영/수익성 등 미완료, 최종 전략/weights/매매 허가 미확정. 연구 산출물은 규격과 검증 초안으로, 개발 착수로 간주하지 않는다.
