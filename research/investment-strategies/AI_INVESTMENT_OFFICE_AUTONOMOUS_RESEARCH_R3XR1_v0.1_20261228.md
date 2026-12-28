# R3-XR1 — 자율 투자전략 발굴: 금융경제학·실무·시장별 반증·데이터/코드

기준일 2026-12-28 KST | 사용자의 직접 교정: 사례·지표에 의존하지 않고 독립적으로 광범위한 전략·경제 지식 발굴 및 심화. UDRP-alpha.4 원문 + AI IV 운영 표준. D1 원문/기관 연구, D2 핀 소스, 제한 D3 데이터 산술. 투자 전략 승인·실거래·수익성 검증 아님.

## 핵심 변화
기존 R3-A는 전략 지도, D4S1/S2는 가격 구조 연구이다. 사용자 제공 사진은 하나의 관찰 출발점이지 연구 범위의 상한이 아니다. 전략 연구를 이름/지표 목록에서 **수익 발생 메커니즘 → 반대 설명 → 관측 가능 변수/시장 제도 → 실제 시점에서 가능한 판단 → 비용 및 위험 후 검증**으로 바꾼다. A 선정/B 거래/R 위험을 독립적으로 동등하게 연구한다. 아래는 이번에 직접 탐색한 결과에 의해 업데이트된 연구 축이다. 최초·수정 발표는 다른 사건이며 같은 발표 패키지의 구성요소는 중복 시장 반응으로 계산하지 않는다.

## 1. 전략 발굴의 개방형 경제 분류(초안)
아래는 지식/가설 계열이며 전부 채택 또는 독립 수익원이 아님. 가격 예측 가능성이 아니라 그 원인부터 묻는다.

| 축/주역할 | 발굴·심화할 전략과 경제 메커니즘 | 검증에서 필요한 비교·반증 |
|---|---|---|
| 기업 가치 및 자본배분 A | DCF/reverse DCF, 잉여현금흐름, 자본수익률과 재투자, 자산/예상 이익/현금흐름 대비 가치, 잔여이익, 배당·소각·희석/발행 | 가격이 낮은 이유(위험/구조적 악화), 회계·업종 차이, 기대 대비 가정, 퀄리티/밸류 겹침, 발표 시점 |
| 기업 이익·정보 A+B 분리 | 이익 서프라이즈·가이던스·예상치 수정, PEAD, 정보 확산/주의력, 매출총이익·이익의 질·운전자본·발생액 | 정보가 이미 반영됐는가, 예측과 실현을 구분, 최초 공개 vs 수정, 시장·업종 이벤트 대비, 비용/유동성 |
| 사업구조/산업 A | 경제적 해자·가격 결정력·공급망·경쟁/산업 구조, capex 사이클, 생산/재고/수율/가동률, 인구/정책/비용, 섹터별 KPI 및 회계 특성 | 시장 전체와 산업 내 상대 비교, 수요/공급/채산성 시차, 산업별 다른 경제모형, 공식 산업 데이터/기업자료 |
| 거시 및 교차 자산 A+B | 성장·인플레·금리/실질금리·기간/신용 프리미엄·환율·원자재·재정/통화 정책·국제 자금 흐름·FX hedge·금융조건 | 구조적 노출 vs 당일 surprise, 금리 shock vs 경기 정보 shock, 상대 시각/시차, 복수 동시 발표, 외부 충격 식별 |
| 상대적/절대 추세 A/B | cross-sectional momentum, time-series trend, 산업 리더/RS, 52주 신고가, residual momentum, earnings momentum | horizon/유니버스·factor 노출·직전월 제외 여부, 장기 반전, 급반등 국면 crash, 회전율/비용, 비교군 |
| 일시적 가격 압력 B | 단기 반전, liquidity provision, 펀드 환매·강제 리밸런싱·지수 편입/제외 및 수급 불균형 | 정보 충격 vs 비정보 압력, bid-ask bounce·체결비용, 공개된 flow와 추정·지연, 유동성/규모/시점 |
| 시장 미시구조 B | OFI, 호가잔량·취소·체결·스프레드·시장충격·흡수, opening/closing auction, 거래대금·회전율·volume profile·VWAP | 거래량 ≠ 순매수/호가 불균형, 동일 세션/venue, 가격과 수급 동시성, 장중 원장·실제 체결 |
| 투자심리/포지셔닝 B | 투자자 유형/과잉반응·과소반응·주의력·군집·처분효과, 공매도/대차·선물 OI·옵션 hedging·crowding | 거래 주체를 지표에서 거꾸로 식별 금지, 투기/헤징/리밸런싱 구분, 극단 심리 지속 가능성, 시간/권리 |
| 차트 구조/체계적 패턴 B | 추세/범위/고저·지지저항·돌파/실패/재시험·VCP·SEPA·VSA·Wyckoff·다중 기간·변동성 squeeze 등, kernel pattern/통계 검정 | 시각 도형의 후행성, 위약 price zone, 시점 일치, 가격/거래량 맥락, 미사용 표본, 단일지표 대조 |
| 변동성·위험/실행 R+B | volatility scaling, 상태별 노출·손절/익절/무효화, risk budgeting, 다변량 위험, 거래 마찰/매수와 보유 거리 차이 | 이름이 같아도 목적/실행 다름; 사후 optimal weight 금지, 비용·실제 가격/수량·tail·drawdown·exposure matched |
| 상대가치·시장 중립·특수 상황 A/B/R | 업종 내 pairs/residual, 선물 basis/roll, 기업행위·합병/분할·지수 변경, hedge 및 옵션 변동성 | 공매/증거금/유동성/권리·배당 및 거래 상대방 조건, 부분 체결·갭·상폐. 현물 long-only와 분리; 우선 후보이지 지원 범위 확정 아님 |

정보군 전체를 하나의 상승 점수로 합치지 않는다. 이력은 발견(아이디어)→원문/반례→다른 시장/기간/논문 재현→실제 데이터/계약→독립 OOS·정책 비교→채택/보류/기각 순. 같은 원리의 수십 지표는 중복 연구를 줄이되 중요한 변형은 별도 검증한다. 매 회차는 최소한 답할 투자 의사결정, 경제 원리, 타깃/기간, 대안 설명, 관측 필드/시점, 비교군·반증, 자료 가용/권리, 검증 결과, 다음 discovery 경로를 기록한다.

## 2. 실제 탐색에서 강화/발굴된 증거

### P0/P1 — 거래량·반전, 한국/미국 반례와 메커니즘
- [Medhat & Schmeling, Short-term Momentum](https://cepr.org/publications/dp15857), CEPR 2021/RFS 2022: 직전월 수익률 및 share turnover 분류, 저회전율 반전·고회전율 모멘텀, 비용 후 지속 주장(접근 가능한 공식 초록; SSRN 원 PDF 열기 실패). 이는 일봉 RVOL과 다른 월간 횡단면 long-short 연구.
- [엄철준·박종원 2023, 한국주식시장의 단기반전과 단기모멘텀](https://kfma.org/homepage/boardMedia/113983#page=1) 원문 확인. R3-A 초록 단계 근거를 **표본/방법/표 5·6 본문까지 강화**. 2000.7~2022.6 264개월, KOSPI/KOSDAQ 구간, FnGuide 배당 수정수익률, 기간 중복 없는 미래 보유, 최고 변동성 5% 및 최저 시총 5% 제외. 일별 거래량/발행주식수의 직전월 평균이 TOVER. 표 5 독립 이중 분류(5분위, 두 breakpoint, 동일/가치가중)에서 고회전율 군의 승자-패자 spread 모두 음, 가치가중 유의성 약화. 표 6 통제에서는 고회전율의 IVOL/MAX 통제 시 비유의 양수, 전체 통제 시 유의 음수가 아니고, 저회전율은 보다 강한 반전. 따라서 '한국 모든 고회전율에서도 유의한 반전'이라고 과장 금지. 이 논문은 해외 연구의 보편성을 반증하는 조건부 결과. 기간/유니버스/공매/비용이 제한된 실제 전략 검증 별도.
- [Cont, Kukanov, Stoikov](https://arxiv.org/pdf/1011.6402), 원문: 50 미국주 NYSE TAQ 짧은 구간에서 best bid/ask 주문 추가·취소·체결을 반영한 OFI와 가격 변화, depth에 따른 기울기 및 단순 거래량 관계의 잡음. **동시간 설명관계**, 후속 수익 예측 아님.
- [Nagel, Evaporating Liquidity](https://www.nber.org/system/files/working_papers/w17653/w17653.pdf): 위기 때 단기반전 전략의 기대 보상이 VIX와 가변, liquidity provision과 자금 제약 가설. 위험 보상이 커지는 것은 매수 승률/낮은 위험을 자동 의미하지 않음.
- [KCMI 2022 국내 행동편향 연구](https://www.kcmi.re.kr/en/report/report_view?report_no=1481): 2020.3~10 약 20만 투자자 자료, 과신·처분효과·복권형 주식·군집 등; 자료의 실제 거래자 유형 분석 가능성과 2020 특수 기간 한계. 개인·기관·외국인의 방향을 곧바로 정답으로 취급하지 않는다.
- 추가 발견 후보(D0/초록): [Campbell, Grossman, Wang](https://www.nber.org/papers/w4193) liquidity pressure와 volume-return autocorrelation, [Lee & Swaminathan](https://doi.org/10.1111/0022-1082.00280) volume과 momentum 속도/지속성(Wiley 원문 열기 실패), [Coval & Stafford](https://www.nber.org/papers/w11357) fund-flow fire sales, [Kang/Ryu/Webb 2025](https://doi.org/10.1080/10293523.2024.2448054) 국내 장기 주식 반전/산업 모멘텀 차이. S3 가격·거래량과 D4b 수급 데이터 교차 가설로 연결; 논문 자체 수익성 채택 아님.

### P1 — 자산가격/가치 및 반증
- [Fama/French 2015](https://www.aea.ru/data/pdf/fama2015.pdf) 직접 원문 수식/서론: 배당할인 관계로 연결된 가격·기대 수익성·투자/재투자, 기존 가치 factor 일부 표본 중복, 저수익성/고투자 소형주 설명 실패. 단순 PBR/PER 또는 단순 수익성 합계가 아님. A에서는 가치/수익성/투자를 조건부 결합/제거 검증, 업종별 현금흐름과 할인율·자본배분으로 연결. 본문 R3-A/R3B1 이전 가설 강화, 실증 없음.
- [Hou/Xue/Zhang RFS 2020](https://theinvestmentcapm.com/uploads/1/2/2/6/122679606/houxuezhang2020rfs.pdf): 최종 논문 452 변수, NYSE breakpoint+시가가중, 단일 검정 기준 미통과 65%, 다중검정 기준 82%; 마찰 관련 96% 미통과. 워킹페이퍼 수치(447)와 섞지 않음.
- **반대 근거도 실재**: [Jensen/Kelly/Pedersen 2023](https://onlinelibrary.wiley.com/doi/full/10.1111/jofi.13249), 글로벌 데이터 93국, 153 특성/13 테마, 다른 구성/장기간·공동 Bayesian 모형. 미국 baseline 재현 55.6% vs HXZ 35% 등 비교 논의; 표본/변수 집합/구성 차이. '팩터 대부분 무효'와 '모두 유효' 결론 모두 금지. 원문 재현과 대상 문제에의 재현, 통계/경제/실행 검증 분리.
- [McLean/Pontiff 2016](https://gwern.net/doc/economics/2016-mclean.pdf): 97변수 portfolio 수익의 원표본 밖 26%, 논문 공개 후 58% 감소 보고. 이는 절대 수익률/미래 자동 haircut 아님. 공개 이후 데이터/기간 및 복수 시장·정책 용량 검증 의무.
- [Novy-Marx/Velikov 2016](https://doi.org/10.1093/rfs/hhv063) 저널 초록: 거래 진입과 유지 조건 차별(buy/hold spread)이 비용 절감에 유리하다는 근거, 회전율 높은 경우 net spread 악화. 실제 fee/spread/갭 및 long-only에서 별도 검증. 진입/보유를 다른 정책으로 연구(D4c 연계).

### P1 — 기술/국면 및 실제 위험
- [Lo/Mamaysky/Wang 2000](https://business.columbia.edu/sites/default/files-efs/pubfiles/19268/Lo-Mamaysky_wang_foundations.pdf) 원문: 비모수 kernel smoothing 통한 패턴 식별, 1962~1996 미국 주식 조건부 수익 분포 비교. 유용성 가능성이나 직접 거래 우위 보증 아님; 양측 smoothing의 미래 관측·시점/비용 검증. [Sullivan/Timmermann/White 1999](https://doi.org/10.1111/0022-1082.00163) 검색 초록, 전체 시도군의 data snooping 조정. S2 비교군/시각 고정 후 사용.
- [Moreira/Muir](https://www.nber.org/papers/w22208) 검색 초록, volatility-managed factor 성과 긍정. [Cederburg et al. 2020](https://doi.org/10.1016/j.jfineco.2020.04.015) 본문 반증: 103 equity strategy, 기본 실시간 결합 기준 72/103 certainty-equivalent 수익 감소, 일부 MOM/ROE/BAB는 개선. 사후 회귀 알파와 당시 최적가중치를 알 수 있는지 구별. 위험 스케일링도 무조건 효력 있다고 간주 금지.
- [Moskowitz/Ooi/Pedersen](https://doi.org/10.1016/j.jfineco.2011.11.003), [Daniel/Moskowitz](https://www.nber.org/papers/w20439) 초록: 추세 모멘텀과 panic 후 반등 보유 손실 가설. 자산군/기간/롱숏/회전율 다름. S3/S4와 국면 R 별도 비교.

### P0/P1 — 거시 발표의 원인 분리 및 국제 전파
- [Jarociński/Karadi 2020](https://www.aeaweb.org/articles?id=10.1257/mac.20180090), AEA 논문 초록·복제자료 링크와 [저자 공개 구현](https://github.com/marekjarocinski/jkshocks_update_ecb/tree/f7ffc821b0ade71dd38539e4044e25368dfb4dc1) main.m, signrestr_median.m, 실제 CSV 확인. 금리 서프라이즈와 주가지수 반응의 부호 조합을 이용하여 정책·중앙은행 정보 shock을 가설적으로 분리. 세 차례 공동 발표 제외, 금리 4만기의 주성분, event-window 가격 동시 관측, 단일 충격/복합 rotation 방식. **전체 기간 PCA/QR**는 새 사건 당시 알고리즘에 그대로 적용할 수 없고 주가지수 자체로 나눈 shock으로 같은 주가 반응을 예측하는 것은 순환논리. 구조적 추정·사후 event 해석과 실시간 예측을 분리. 최초/수정 발표도 각각 timestamp의 정보 벡터로 저장하는 M1a 계약 유지.
- [BIS 2025 Annual Economic Report, Financial conditions](https://www.bis.org/publications/aer-2025/financial-conditions-changing-global-financial-system) 본문: 무위험금리와 위험선호, NBFI/FX swaps 글로벌 연결, 특히 신흥국 위험자산에 해외 금융조건 영향. 한국/미국 시장 연결을 단일 환율·금리와 구분하고 해외 시각 및 외부 충격 관측. BIS는 기관 연구/거시 시나리오 근거, 실시간 시세 대체 아님.

## 3. 실제 자료로 검산한 두 발견

- JKP [원논문](https://doi.org/10.1111/jofi.13249), [데이터 사이트](https://jkpfactors.com/data), [현재 코드](https://github.com/bkelly-lab/jkp-data/tree/5795c66cb9296da342b1910a8a972808375be196). 원 연구 v0 cluster_labels.csv 실제 153행·13개 분류. 현재 themes.csv(v1.0) 402개 서로 다른 특성, 16개 theme, 59개 하위 분류. Value 32, Profitability 41, Fundamental momentum 32, Investment 72, Issuance 65, Financial strength 41 등. 이는 **코드/연구 분류의 실제 수**이며 402개 경제적 독립 알파 또는 모두 검증된 전략이 아니다. scripts/themes/README.md의 3개 부호(subtheme, theme, factor: 측정 의미 vs 경험상 매수측), 계층 평균/중복 가중 완화, 변경 이력/테스트, portfolio.py _write_theme_outputs의 해당 실제 호출 확인. 포트폴리오 생성은 실행하지 않았다. 원본 연구 그룹 v0와 최신 v1.0 혼동 금지. README/CONFIG: 실제 WRDS 구독/인증 필요, 기본 말일 2025-12-31, 기관 클러스터 실행 요구. 코드 MIT, 배포 데이터 CC BY-NC 4.0 및 제3자 별도; 연구 분류·공개 요인 자료의 제한 비교만. 장중 원주가/주체 데이터·실시간 공급원 아님.
- ECB 저자 자료: 고정 blob daily CSV 312개 날짜 전부 고유/유효, 1999-01-07~2025-10-30(커밋 설명의 update November 2025와 실제 마지막 event date 구분). pc1·STOXX50 모두 0이 아닌 306건 중 동부호 140(45.75%), 반대 166. pc1 양수인 158건 중 지수 동시 양수 67(42.41%). pc1=0인 6건 전부 지수는 변화, median 양쪽 비영 6건. PM decomposition 합과 pc1 312/312 일치, median 합 최대 오차 1.39e-17(부동소수). PM 단일 부호 분리 코드와 자료 312/312 일치. median 분해 양쪽 비영 312건, 반대 부호 194건. 데이터의 **관측 관계**이며 정책 충격이 상승을 야기한다고 단정/예측할 수 없다. README data CC BY 4.0/code BSD 3-clause 선언. 원금리/EA-MPD 재계산 미실시. 연구에 대한 입력·계산은 [집계/핀/질의](R3XR1_DISCOVERY_DIAGNOSTICS_v0.1.json), [재현 코드](R3XR1_DISCOVERY_METHOD_v0.1.mjs). 원시 행/원본 파일 미공개. V8 산술 재실행 동일, 실제 broker/QR/PCA/백테스트 실행 없음.

## 4. 경제적 지식 탐색 자산의 상시 등록
**학술 금융**: NBER Asset Pricing, CEPR Financial Economics, Journal of Finance/JFE/RFS, CFA Institute Research & Policy Center, 한국재무관리학회/KCI 한국별 연구. working paper와 최종본의 차이 추적.
**정책/거시·금융시장**: BIS, IMF, Fed/ECB, 한국은행, KDI/KCMI, KRX·금융위. 해당 국가 정책과 외부 금융조건, 발표 시점·정정, 제도/시장 구조의 조건 확인. 이번 직접 확인 BIS·KCMI·AEA/ECB 저자자료; IMF/한국은행/KDI는 기존 registry와 후속 심화 대상.
**정량/기관 자료**: JKP (위), [French EM momentum](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/six_portfolios_momentum_emerging.html) 설명의 월별 범위 1990.1~2026.10, South Korea 포함, 달러 총수익과 t−12~t−2 및 2×3 규모/모멘텀 분류로 국가/공개 시점과 원주가·수급 다름. [AQR Data Library](https://www.aqr.com/insights/datasets/about-the-aqr-data-library) 원논문용 고정 데이터와 갱신 데이터 분리, 전체 과거 자료에 vendor correction이 반영될 수 있음, 약 2개월 lag 목표, 가상 포트폴리오 수익(운용 실적 아님). [Open Source Asset Pricing](https://www.openassetpricing.com/) 실제 공지 2024-10 AnnouncementReturn lookahead 수정, 2026-10 High52 split 조정 및 calendar lag 수정; 연구 자료도 P0 누수/빈티지 검사 필수. OSAP·AQR/French·JKP 실제 신규 다운로드/API 가입 없음(명세/공개 파일 분류는 확인).
**전문 산업·실무**: 기업 IR/DART/EDGAR 원문, 기관/애널리스트 연구(공개 접근·이해 상충), 업종별 정책/데이터(EIA·IEA, 반도체/자동차/은행/보험 등 산업별 산업협회·감독기구를 해당 연구마다 발굴), 시장 규칙/세션/주문원천, 투자실무서·Trader 자료(가설 발견, 통계 근거 별도). GitHub/패키지/API·AI 자료는 원리·구현·재현 경로로 찾되 전체 전략의 존재 여부를 GitHub에서 결정하지 않음.

## 5. 다음 작업 — 이전 계획 확대, 중단 없음
1. **B S3-P0** price-volume-time context: S2 반증과 2023 한국 원문을 기반으로 (a) 위치/leg/price result/volume (b) share turnover(회전율), raw 거래대금/유동성 및 실제 호가 OFI 구분 (c) 뉴스/업종 수급, 거래주체·timeframe·국면 (d) 반전/추세의 시장별 차이를 설계. 실제 24주 수정 OHLCV로 가능 범위 및 미국/한국 PIT 실제 추가 자료 선정. 주식수/원시 거래량·OFI 미확증 시 별도 결측(대응 API R2-B2). 달리 정의한 월간 횡단면과 일봉 event를 섞지 않음. 자신의 가설 반증을 우선.
2. **A XR-A1과 M2b-P0/P1** 교차축: 미래 earning/cash generation, 자본배분/가치/수익성/성장 및 업종별 모형에서 중복·반대 효과, 정책/환율/원자재 exposure, 기대와 실제 발표, 재무/산업·시장 benchmark에 A 독립 실증. JKP/French/OSAP 데이터 계약 및 신규 전문 원천 탐색. 거시 분해는 사후 설명 및 실제 예측 가능한 사전 변수 별도. R2 최신성/rights gate 우선.
3. **B S4/S5/D4c-3B.2** 추세, VCP 및 다른 원전 발견; 국면 및 미시구조가 경쟁 설명; 장기/스윙/단기 판단 목적과 시간·거래비용·실행을 맞춰 complete policy; 위험 R의 별도 시점검증.
4. **R 및 신규 발견 backlog** 변동성 국면 vs fixed exposure, buy/hold spread 및 강제 가격압력, 시장 중립/특수상황, 발행·심리·실적 drift, 공매/대차·선물, 국제 자금 전이. 연구 때마다 보강·기각/보류 기록. A/B 순서를 고정하지 않고 결정 가치·데이터 gate에 따라 병행. 실시간 데이터/당일 공개·세션·권리·정정 및 Claude Pro 기본 가정 유지; API 인증/유료 계약/주문 별도 승인.

## 6. 조사 기록·제약
실제 웹 질의 31개(4 batch), open 28회 및 find 7회 시도(중복·실패 포함). SSRN/Wiley 원문 접근 실패, NBER 2 링크 open 실패(검색 결과 또는 공식 대체 자료 수준). 일부 검색은 연관 결과/초록에 한정; 원문 전체 읽었다고 간주하지 않음. 2 외부 GitHub repo 고정 commit/파일 트리 조회, 13 파일 직접 읽음(분류·권리·구현/실제 CSV). 프로젝트 내부 정본/선행 자료 조회 별도, 상세 검색어·핀 [집계 JSON](R3XR1_DISCOVERY_DIAGNOSTICS_v0.1.json). 원본 학술 자료 및 외부 원시 데이터 미재배포. 데이터의 최신성·시장별 유효성, 독립 OOS, 실행 가능한 장부, 현재 실제 API 및 권리 미확증. 이번 단계 목적은 자율 탐색의 범위/메커니즘을 증거로 보강하고 실제 연구를 출발시키는 것이며 예측 우위를 확정하지 않는다.
