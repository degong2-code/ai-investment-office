# AI Investment Office — R3-D3A 거시·외부시장·업종별 주가 영향 연구 / 실제 데이터 예비 검산 v0.1
기준일: 2026-12-26 (Asia/Seoul)
상위: PRODUCT_CANON v0.2 / R3-D1 / R3-D2.
상태: 실제 시장의 기존 실증연구 + 미국 공개 지수 데이터 독립 소표본 계산 + 한국 실제 사건 보도와 공식 자료 대조 + 업종별 요인 연구 후보 및 후속 검증 설계. 전략/가중치/데이터 공급원 확정 아님. 사용자 매매 추천/주문/설치 없음.

## 0. 사용자 요구 및 연구 범위의 수정
사용자는 '실제 주가(특히 한국 주식시장, 미국 주식시장)에서 해당 종목 분야별 어떤 지표에 크게 영향받는지'를 파악할 것을 추가 요청. 금리·환율·경기·원자재·선물·옵션의 개별기업 전달 경로 및 예측 가능성 연구에 동의.
이에 따라 기존 D3의 경제적 영향경로 연구뿐 아니라 실제 주식시장별 실증 평가를 명시적 독립 과제로 추가한다.
- D3A 현재: 기존 실제 시장 연구 및 사례, 재현 가능 소표본 검산, 계층형 영향 분석 구조 및 입력 정의.
- D3B 후속: 한국/미국 업종 대표/기업별 여러 경기국면 및 장기간 자료를 확보해 독립 영향도·선행 예측성·증분 가치 측정. D3B 이전 업종별 필수 지표, 영향 순위, 고정 가중치 확정 금지.
- D4 수급·차트, D5 통합 및 검증 후 전략 연구 및 최종 데이터 명세. 데이터 소스 R2는 공급원 예비조사 유지.
목표는 경제적으로 관련 있는 지표를 나열하는 것이 아니라 실제 민감도/예측성/변동 설명력이 얼마나 다르고 언제 바뀌는지 밝혀 시스템에 적용하는 것. 결과를 계층형 country/industry/subindustry/issuer/business-segment, horizon, regime, evidence type로 등록한다.

## 1. 발견된 한국 시장 실증연구 (기존 연구, 자체 검산 아님)
### KR-E1 거시 변수 전체 비교
김병준(2019) '거시경제변수 변동에 따른 산업별 주식시장 반응도 분석' (생산성연구 33(4)). 1997~2019.06 일별 5,543개 관측, 16개 업종 지수. 1년 통안증권 금리, USD/KRW, OPEC basket 국제유가, GJR-GARCH-X 분석.
- 금리: 16개 중 3개 업종 수익률에서 유의, 변동성 영향은 보험업 제외 대체로 유의하지 않았다고 보고.
- 원/달러: 11개 업종 수익률에 유의(9개 음, 전기전자 및 운수장비 양), 대부분 업종 변동성과 관계. 식음료·섬유의복·종이목재 변동성 예외.
- 유가: 석유화학/기계/전기전자 등 주요 수출 업종 지수의 수익률과 변동성이 관계.
이 연구에서 환율이 비교군의 주요 요인이라는 근거. 변수의 유의 업종 수는 경제적 효과 크기/예측 정확도/포트폴리오 수익의 순위가 아니다. 기간이 과거이며 금리 대표로 1년 통안채 선택, 다른 금리·실질·스프레드·정책 surprise 가능성 별도. 미국 시장 비교 통제/최신 표본 검산 필요.
2023년 신종협 '주요 거시경제변수들이 KOSPI200 산업별 주가지수에 미치는 영향' ARDL: 8개 업종 중 공적분은 경기소비재/금융에 보고, 환율 음/유가 양 관계, 금융 제외 금리 유의성 제한, 산업생산 영향 약함, 물가 선행 가능성 보고. 1년 통안채 vs 다른 정의, 동시/장기/차분 문제 중요. 물가 발표 시각/개정 및 기준선 검증 없이는 선행 신호 확정 불가 (초록 확인).

### KR-E2 환율
권희진·김윤정(2016) 한국거래소 비금융 1,352사, 1997~2015: 수출 기업 양의 환노출, 내수 기업 음의 환노출 비중 차이; 지연·장기 추정에서 차이 확대. 수출 비중과 노출 관계 보고. 환율 수준 및 정의(USD/KRW 상승=원화약세), 매출과 비용 통화·부채·생산지역/헤지·가격전가, 환율 변화의 원인과 시간 구분.
고강석(2019) 2000Q1~2018Q4: 원화 약세 시 대부분 업종의 원가가 상승하고 약 한 분기 후 수익성 악화가 관측, 통신 외 대부분 주가수익률에 음의 영향 결과. 그러나 2007~2009를 제외하면 과반 업종에서 방향이 양으로 바뀌는 결과. 위기와 비위기 분리 및 common market factor 필요. 연구 결과가 KR-E1의 전기전자 양 노출을 모든 기간·회사에 적용할 수 없음을 보여준다.

### KR-E3 유가와 불확실성
Lee/Kim(2025), 'Oil price uncertainty shock and Korean sectoral stock market: The role of common factor and asymmetry': 2000.01~2022.12 월별, 10개 업종. 공통 시장 요인을 통제하지 않으면 모든 업종 비슷한 음 반응, 통제하면 이질적 반응 드러남. 높은 유가불확실성 국면에서 강한 충격 반응, 낮은 상태에서는 제한적. 원유 가격변화와 원유 불확실성은 다른 변수이며 유가 상승 방향/공급·수요 구성과 같지 않다.
2009 국내 유가충격 원인 연구와 2016 한국 산업의 상승기/하락기 비교 연구도 공급·수요/국면 분리 근거 (검색 초록).

### KR-E4 반도체 연관 해외시장
'필라델피아 반도체지수의 국내 반도체시장에 대한 수익률 및 변동성 전이효과'(DBpia 논문 초록 원문) 미국 SOX와 KRX/KOSDAQ 반도체 지수 간 수익률·변동성 전달, 초반 과잉반응 및 뒤따른 조정, 국내 시장 역방향 정보효과 비대칭을 보고. 미국 지수만으로 한국 종목 당일 종가 상승을 단정하지 않으며 개장갭/장중/다음 세션 분리.
IMF 2002 Korea Selected Issues: 그 시기의 KOSPI overnight return에 전일 미국 Dow/S&P/Nasdaq/SOX 수익률 회귀의 조정 R² 약 0.56 (당시 시장, 여러 지수 동시 사용). SOX 단독의 설명력 56%라는 뜻도, 개별주식 예측력이 56%라는 뜻도 아님.
한국·미국 시차 정규화: KST/ET·DST, 휴장, 거래가능 timestamp, 한국 개장 전 이용할 수 있는 미국 종가와 이후 선물 가격을 분리. 반도체 지수/나스닥/미국 시장 상관 중복 통제. 미국 종목은 이전/동일 아시아 세션의 이미 공개된 가격·기업 가이던스가 잠재적 신호. 최신 SSRN 2026 semiconductor cross-time-zone working paper 검색했으나 초록/미심사 자료라 핵심 채택 근거에는 미사용.

### KR-E5 건설·금융의 PF와 주택 정책
한국 건설사 PF 신용보강에 따른 주가수익률 연구(디지털집현전 공개 초록, 2014~2023 정책 범위, 사건연구 13 완화/13 강화): 정책 완화시 신용보강 우발채무 우려가 커지는 경우 단기 음 반응 가능. 과거 정책 이벤트와 기업별 신용보강/ABCP 규모의 관계 보고. 해당 자료의 원논문 전문/추정식 확인 미완료.
사건 실사례: 금융위원회 2025-06-27 공식 긴급 가계부채 점검회의에서 강화 조치 발표. 매일경제 2025-07-13 보도(2025-06-30~07-11)에 따르면 KOSPI +3.92%, KRX건설 -3.37%, 현대건설 -8.50%, DL이앤씨 -9.51%. 보도의 기간수익률 차이를 단순 계산하면 건설지수 vs KOSPI -7.29%p, 현대건설 vs 건설지수 -5.13%p, DL이앤씨 vs 건설지수 -6.14%p. 사건 후 차별화 사례이며 인과효과 추정/독립 원시시세 검산이 아님. 시장 예상도·다른 기업 및 정책 사건, 사전 상승, 해외수주 및 이익 기대 등이 같이 움직였을 수 있음. 이후 KRX 원시 일별 및 기업 PF/국내 주택 비중으로 사건연구.
한국 국내 건설사는 주담대/정책·분양·미분양·수주·공사원가·PF 보증·금리/CP 스프레드. 미국 homebuilder/건자재/상업건설/REIT의 수익 구조와 구분. 한국 금융(은행/증권/보험)은 PF exposure, 대손 및 예대/보험손익, 감독정책 별도.

## 2. 미국 주식시장 실증연구
### US-E1 FOMC 및 업종별 민감도
Bernanke/Kuttner NY Fed 2003 연구(1989.06~2002.12): 정책금리 예상외 25bp 인하와 광범위 주가지수 상승 약 1%의 평균 관계, 업종별 반응 이질성. Bernanke 연설(2003)에서 통신/하이테크/내구재 반응이 크게, 에너지/유틸리티/헬스케어가 비교적 작게 나타났으며 시장 베타로 상당 부분 설명된다고 보고. 수십년 전 결과, 현재의 tech·utilities 전체 성격과 동일시하지 않음. 
English/Van den Heuvel/Zakrajsek(2012 FEDS, 2018 게재): 은행 주가 intraday 정책금리 surprise 이벤트 연구. 발표 주변 예상밖 수익률 곡선 수준 상승/steepening에서 은행 주가의 음 반응, 자산-부채 maturity gap이 큰 곳은 slope surprise 음 반응이 감경. 예금구성·자산/부채 재가격·수량 조절이 중요. 최종 게재본 검색 발췌에서 +25bp 평행이동 vs +25bp steepening 평균 반응 수치 보고했으나 directly open 실패하여 숫자는 채택하지 않고 Fed 공식 초록의 방향 및 조건에 의존.
Knox/Vissing-Jorgensen(2025 survey) Fed 충격 유형(정책·반응함수·경제 정보)과 현금흐름/할인율/위험프리미엄 채널 구분. Jarocinski/Karadi(2020, 검색 초록) 정책 tightening과 양의 경제 정보 충격은 금리·주가 동반반응이 다를 수 있음. 사후 식별용 시장수익률로 실시간 미래 시장수익률을 예측할 경우 순환/누출 주의. 금리 수준, 금리 변화, policy expected/ surprise, 실질금리, 기대인플레이션, credit spread, yield curve(2Y·10Y, 수준/기울기/곡률), 회사채·mortgage rates 구분. 
SF Fed Monetary Policy Surprises 공식 공개 자료는 FOMC 주변 30분 돈시장 선물 변화로 만든 원시 surprise와 사전 정보로 설명되는 부분 제거한 residual measure를 안내. 공식 자료 제공 페이지 확인, Excel 다운로드 및 재현 실행은 하지 않음. 역사적 전체표본 잔차를 미래 시점 모델 입력할 때 추정 시점 일치 여부 필요.

### US-E2 원자재와 업종별 전달
Kilian/Park(2009) 수요·공급 충격의 종류에 따른 미국 주식수익률의 이질적 반응.
Alsalman/Herrera/Rangaraju(2023) Proxy-VAR(1973.01~2019.12) oil news shocks: 에너지(석유/가스 등) 반응 양, 에너지 사용 업종(고무/플라스틱/자동차/트럭 등) 일시 음, 일부 IT 손실. 금속/석탄/유틸리티 결과 구체적 상황. 검색 초록만 확인, 원문 직접 열기 실패. 기업은 실제 지역, 원료 가격/제품 매출 및 헤지에 따라 달라짐. 원유 시장 이질성과 한국 net-importing 경제의 차이 고려.
원유와 정제마진/가스·LNG·전력 가격·산업금속(구리/철광석/니켈/리튬)/농산물 등 변수를 경제 연결로 후보 선정. 선물 곡선 기울기··현선물 basis··재고·공급/수요 shock의 구분. 생산자는 실현 가격(헤지 반영), 소비자는 구매 가격 및 가격전가; broad commodity index와 실제 계약물 차이.

### US-E3 옵션과 선물
Pan/Poteshman(2004 NBER/2006 게재): CBOE 고유 buyer-initiated opening volume의 풋콜비에 주식 후속 수익률 정보 보고. 저자 분석상 비공개 정보가 예측력 원천. 일반 공개 put/call volume ratio가 같은 지표나 성과를 갖는다는 근거가 아님. 옵션 volume, OI, trade direction/open-close, strike/maturity, IV, skew, term structure, bid-ask, IV rank, realized vol 구분. VIX·VKOSPI는 변동성 기대/위험 가격, 상승/하락 자체 아님. 옵션 포지션/gamma 추정은 dealer 실제 포지션을 직접 아는 것 아님. 옵션·선물 자료의 권한 및 유료 가능성이 별도 제약.
KOSPI200 선물 야간 거래 연구 Joo/Seon/Lee(2016), 2009~2011 관측에서 야간 가격발견 26.27% 추정; Ryoo/Smith(2004)은 선물→현물 lead-lag를 상대적으로 강하게 보고. 가격 발견이 존재해도 지연·스프레드·현물 개장 체결 시점으로 이익 실현 가능성을 보장하지 않음. 시장 선물(ES/NQ 등), KOSPI200/KOSDAQ 관련선물의 세션과 장중/야간 가격, 만기, 롤, carry-adjusted basis, OI, 참여자 포지션 분리. OHLC continuous futures price의 조정 방식과 거래 가능한 실제 계약 가격을 구분.

## 3. 독립 실데이터 소표본 실험 — US-EX1
목적: 이미 발표된 연구 수치 복제가 아니라 공개 원시 시계열로 시장수익률을 통제할 필요성과 시간 국면 차이의 해석을 확인. 2022년 6월(긴축 진행기의 달)과 2023년 6월(1년 후 같은 월) 선택; 실험 후 선택이 아니라 비교용 해당 월 지정 후 값을 추출. 두 기간 각 21개 일변화, 간단한 demo에 불과; 정식 검정이나 인과 식별, 미래 예측 정확도 아님.
FRED 공개 HTML Table Data에서 NASDAQSOX(PHLX Semiconductor), NASDAQBANK(Nasdaq Bank), SP500(시장), DGS10(10Y Treasury constant maturity yield) 2022/2023 각 5/31과 6월 거래일 값을 읽어 직접 계산(JS). 각 22개 level rows, 21개 first differences/log-returns, 총 42일 변화. 공통 휴일 2022.06.20 및 2023.06.19 제외, 누락값 보간 없음. 시각·종가의 정확한 동시성 미확인 (DGS10은 10년물 지표, 동일 주식종가 관측 시각 아님), 따라서 일단위 동시 관련성만. 가격지수 수익률(총수익/배당 아님), 미국 국내통화.
정의: 일별 주가지수 log return r=100*ln(P_t/P_prev), rate innovation proxy x=100*(yield_percent_t-yield_percent_prev) bp(시장 예상을 제거한 policy surprise는 아님). Pearson raw corr(r,x). 시장 수익률 m=100*ln(SP_t/SP_prev); r와 x를 각각 intercept+m에 OLS 잔차화하고 partial corr(resid(r|m),resid(x|m)); r~1+m+x OLS의 x 계수는 10bp당 %log-return 단위로 표시. 누적 simple return start-to-end. Lag1 corr는 corr(r_(t+1),x_t), 20쌍, 설명용으로만.
| 기간 | 지수 | 누적 수익률 % | 10Y 변화와 일별 상관 | S&P500 통제 부분상관 | 조건부 10bp당 β(%log-return) | 다음거래일 단순 lag 상관 |
|---|---|---:|---:|---:|---:|---:|
| 2022.06 | SOX | -17.5055 | -0.2642 | +0.3255 | +0.3086 | +0.1591 |
| 2022.06 | Nasdaq Bank | -9.0890 | -0.2588 | +0.2049 | +0.1691 | +0.1831 |
| 2023.06 | SOX | +6.3675 | +0.1554 | +0.1490 | +0.2804 | +0.1003 |
| 2023.06 | Nasdaq Bank | +6.1329 | +0.3175 | +0.3189 | +1.0438 | -0.3389 |
S&P500 누적 -8.3920%, +6.4728%; 10Y 국채금리 월간 +13bp, +17bp. 시장과 SOX/BANK raw corr 2022 +0.9470/+0.8979, 2023 +0.6320/+0.3947. 
해석: 2022 관측에서 금리와 주가수익률의 단순 음 상관이 동시 시장 수익률 통제 시 양으로 전환. 2023에도 금리가 월간 상승했으나 주가지수는 상승. 은행 lag correlation 방향도 두 달 간 다름. 이는 요인의 효과가 실제 양이라고 증명하는 것이 아니고, 모형 통제 및 국면에 민감하다는 방법론 점검. 시장지수는 외생적인 완벽 통제 변수가 아님(금리 충격의 전달 경로/동시 반응/구성 종목 내생성). 단순/조건부 추정은 각각 전체 관련성과 공통시장 제거 후 관계, 정책충격 인과효과와 구별. 모든 표의 21쌍은 극소수, 신뢰구간/유의성·비용/홀드아웃 검증 미수행, 이 숫자로 투자 추천/시스템 고정 가중치 금지. 공식 Dartmouth 49 Industry Portfolios CSV zip HTTP 직접 가져오기를 시도했으나 로컬 환경 DNS/호스트 접근 실패; FRED HTML table 공개 발췌로 제한 실험. 한국은 원시 업종 일별 데이터를 이번 회차에 가져오지 못해 독립 회귀 미실시.

## 4. 업종·시장별 핵심 지표 후보 지도 (순위 확정 아님)
사용자 요구의 '어떤 지표에 크게 영향받는가'를 검증 대상으로 전환. 아래는 기업별 사업 구조/시장 여건 및 직접 실증 근거와 결합할 후보군. A = 실제 업종/기업 관련 실증 근거 존재(과거/조건부), B = 경제적 연결 가설/간접 근거로 별도 정량검증 필요. 표의 우선 후보 순서는 연구 우선순위 제안(가중치가 아님). 같은 업종에 여러 사업군 혼합 방지. 한국/미국 진출해 있어도 기업 상장 시장, 보고통화와 실제 사업지역은 별도.
| 사업군 | 한국 시장에서 연구할 영향 요인 | 미국 시장에서 연구할 영향 요인 | 전달 및 확인 근거 |
|---|---|---|---|
| 메모리·파운드리·반도체 | SOX 선행 세션, USD/KRW, 메모리 ASP/재고, AI·서버 CAPEX, 수출·설비/가동, 외국인 수급 | AI/클라우드 CAPEX, 설계/파운드리/장비 수요, 연관 아시아 종목(시차), 실질금리/위험 | A: KR-E4 해외시장 연관, KR-E1/E2 환율; B: 제품/기업별 감도 |
| 반도체 장비·소재 | 국내외 고객 증설 투자/수주·장비 리드타임, 환율, 규제 | 글로벌 반도체 CAPEX, 장비 매출/수출 규제, 첨단공정 투자 | B: supply graph; 제품별 세분 |
| 소프트웨어·인터넷 | 광고/소비, 구독, 장기금리, 달러 비용, 플랫폼 규제 | 실질금리·성장 valuation, cloud/IT spend, 광고, 달러 | A: 과거 US-E1 high-tech 반응 일반; B 세부 |
| 은행 | 장단기 금리/코픽스·예대마진, 예금, 대출·부실·PF, 채권/CP spread | 2Y/10Y·수익률곡선, deposit beta/자산 재가격, credit spreads, 상업부동산 | A: KR-E1/2023 금융, US-E1 bank; 개별 asset-liability 구조 |
| 보험·증권 | 국채금리, 시장거래대금, 증시·채권평가, 자본규제, PF·신용 | 금리/채권 평가 및 보험손해율, 거래/IB·자금흐름/신용 | A/B 구분 보험/증권/은행 각각 |
| 건설·주택 | 분양·미분양·인허가·수주, 주담대·정책, PF/CP/회사채, 철근/시멘트/노무, 해외수주 | mortgage rates/주택 starts·permits·sales, affordability, lumber, 재고·신용 | A: KR-E5 현지 사건 및 과거 PF 연구; B 미국 homebuilder 검증 |
| REIT·부동산 | 임차수요/금리·CAP rate/재융자/LTV, 오피스/물류 등 | real rates·commercial mortgage, 공실률·rent/NOI, asset type | B 헬스케어/물류/오피스 등 세분 |
| 자동차·운수장비 | USD/KRW, 미국/유럽 판매, 인센티브/재고, 수출관세, 철강/부품 | auto loans/yield, 판매/수요, 인센티브, 부품·노무, 유가/연비유형 | A: KR-E1 운수장비, US-E2 자동차; EV/내연기관 노출 분리 |
| 2차전지·소재 | 리튬/니켈 및 계약 가격·재고, EV 판매/보조금, 고객·CAPEX·환율 | EV 수요/정책, 원자재, 고객/공급망, 실질금리·투자 | B 리튬가격이 판가와 원가에 함께 영향, 업체별 계약·lag |
| 항공·운송·해운 | 제트연료/WTI/벙커유, USD/KRW·리스, 여객·운임·컨테이너 수요 | jet fuel/원유, 항공수요, 운임/화물수요, 조달비용 | A: US-E2 energy-consuming; B 개별 항공/해운 |
| 정유·화학 | Dubai/Brent 등 원료·제품 spread·재고/환율, 중국/세계 수요 | crack spread/원유/제품, 글로벌 생산·수요 및 hedge, chemicals feedstock | A: KR-E1 유가, US-E2; 제품마진과 현물 가격 분리 |
| 석유·가스 탐사/생산 | 실제 에너지 생산·유통 기업에 제한, 원유/가스·환율 | WTI/Brent/Henry Hub, 선물곡선과 생산/재고, 헤지·비용 | A: US-E2 oil producer; 한국 업종 매핑 주의 |
| 철강·산업재·조선 | 철광석/석탄/후판, 천연가스·구리, 수출·수주·선가·운임, 환율 | 금속·원재료 spread, ISM/주문·CAPEX, construction/글로벌 수요 | A: KR-E1 기계; B 업종별 수익성 경로 |
| 전력·유틸리티 | 연료·수입 LNG/석탄/환율, 규제 요금, 전력 수요·금리 | 천연가스/전력 가격, 규제 및 CAPEX·금융, 수요/날씨 | A: US-E1 과거 유틸리티 반응 상대 적음(현대에는 다를 수 있음); B 실제 규제 구조 |
| 소비·유통·식품 | 실질임금/고용·소비, 물가·곡물/수입 비용, 관광·환율 | retail sales/고용/소비물가·신용, 원재료·물류/임금 | A 일부 KR-E1/KR-E2, US-E2; B 필수/재량 소비 구분 |
| 헬스케어·바이오 | 임상/FDA·허가/수출, 보험가격 정책, 현금 소진·성장 할인율 | FDA/보험·약가, pipeline, financing/실질금리, 특허 | A US-E1 broad healthcare 역사적 결과는 임상 바이오와 다름; B 사건/기업별 |
| 통신·미디어 | 요금 규제/가입자 ARPU, 투자·부채·광고, 금리 | 규제/경쟁, 가입자, 광고, debt refinancing | A US-E1 과거 통신; B 현재 사업군 변화 |
일반 공통: 현지 및 글로벌 주가지수/선물, 위험변동성(VIX/VKOSPI), FX USD/KRW·broad USD, 금리·credit risk, 경기/물가 예상외 정보, 시장 수급. 국가·산업·기업 효과와 중복 계산 금지. 한국의 KRX/KOSPI/KOSDAQ 업종지수 vs 미국 GICS/NAICS/SIC 및 French 49 industry 정의가 다름; 업종명 동일시하지 말고 사업유형·시점별 멤버십 연결, 다각화 기업 사업부 노출을 별도.

## 5. 영향 요인의 입력·예측 계약 M01~M07, X01~X08, R01
요인 status: level / change / return / spread / curve / standardized surprise / actual vs prior expected / revision / realized or implied vol / position / flow / exposure. market observation, economic period, release/vintage, known-at timestamp, time zone, source, definition, unit, currency, session, missing. 기업 수익에 노출된 원천과 단순 시장 관련 지표는 분리.
- 금리: 정책 현재/경로, overnight futures, 2Y/10Y/장기/실질/nominal, credit IG/HY/국내 CP, mortgage·variable rate 등. 1bp=0.01%p, bp 변화로 계산; curve levels/slopes의 공선성 관리. release surprise/changes in trajectory. 
- 거시: CPI/PPI/PCE, GDP, PMI/ISM, 생산/고용/주택/수출, 중국/글로벌 수요; 낮은 빈도와 고빈도 시장정보 혼용시 release lag, carry/forward fill을 정보 시점 이후에만. 최초발표, 수정치, 예상·시점, missing consensus proxy 분리. 좋은 고용/물가 수치와 시장 기대 대비 새 정보 구분. regime label은 당시 알 수 있는 데이터만(공식 recession 사후 판정과 실시간 신호 분리).
- 환율: 원화약세/달러강세 정의, 원/달러 및 실제 매출/원가 통화, 달러 지수, FX 현·선물, 명목/실질 실효환율. 한국/미국 현지통화 수익률과 한국 투자자 원화환산 수익률 분리. USD 주식 원화 수익 = (1+USD 주식 수익률)*(1+USD/KRW 수익률)-1; 단순 5%+5% 합이 아닌 10.25%. 경제 노출(외화 실적)과 계좌 통화의 기계적 환산을 혼동 금지.
- 원자재: 실제 연동 품질/지역/계약, 제품가격/원가 spread, 현물·근월/월물 곡선·basis, 재고/생산/수요, 충격 원인. 대표 지수의 가격 상승과 기업 이익은 동일 아님.
- 선물/옵션: underlying, contract_id, expiration, strike, settlement type, actual session & TZ, volume/OI, quote/settlement, iv model & expiry. 매수·매도 OI 순합, 롤·만기별 계약, 데이터 지연, 공개 시점. 현물 휴장 시 연관 선물은 비동시 정보 신호; 이미 주가 갭에 반영된 부분은 갭 후 매매 성과에서 제외. VIX 수준/변화·곡선, IV vs EV/realized volatility, skew, put-call ratio의 분모·buyer-init 여부 등 서로 다른 지표 정의.
 
## 6. 본격적인 D3B 정량검증 설계(다음 작업)
### 6.1 연구 단위와 목표변수
1) 한국·미국 시장 공통 요인: 현지 시장, 해외시장/선물, 금융조건·FX·유가 등. 2) 동일 국가 내 업종, 산업 및 사업유형별 포트폴리오. 3) 시장/산업 내 개별 기업별 분석, 대표 몇 종목으로 한정하지 않고 역사적 유니버스·결측/상폐·합병 및 거래가능성을 반영. 샘플 대표 예로 국내 메모리/은행/건설 대표 multiple issuers 및 US memory/chip design/foundry-equipment/은행/homebuilder 비교. 최근 국면만 사용하는 것을 방지하며 최소 여러 상승/하락·금리/경기·위기/비위기 상태 포함(예: 2010 이후 자료 가능성, 공통 시작/종료 및 실제 라이선스에 따라 확정). 일별/주별/월별 및 사건 고빈도는 다른 목표. 수익률 현지통화·배당조정 총수익을 기본 연구, 가격지수 proxy는 표시. 상폐/상장/기업행위와 시점별 업종 분류 필요.
세 가지 목표 분리: A 설명(동시 수익률/변동성, total vs sector-specific), B 예측(오늘 known-at 기준 미래 1/5/20/60/252 거래일 수익률·방향·위험/초과수익 예상), C 충격 영향(정책/발표·원자재 shock event, 내생성 통제). '실적 전망'은 D2의 별도 target과 기업 노출 검증 연결. 가격 예측력과 기업 수익성 예측 효과가 다름. 직접 목표 결정은 연구 후.

### 6.2 영향도 산출 구조
r_(i,t)=alpha+beta_m*r_market(t)+beta_sector*r_sectorExIssuer(t)+Σ beta_(i,k,t)*z_(k,t)+error. 시장/산업 포트폴리오는 target 희석/대형 단일 종목 및 자기 종목 포함 누출을 고려; z 표준화 구간은 훈련 시점 안에서만. total model(시장 미통제)/conditional(common factor adjusted)/shock identification model 분리; 시장을 제거하면 공통 전달 경로까지 제거할 수 있다는 의미를 표시. beta는 동시에 움직인 관계를 보이며 인과/미래수익과 구별.
- 상관/순위상관, 부분상관, 고정/rolling beta (window 60/126/252/750 거래일 후보 비교, 시점별 추정), standard shock 1 SD 혹은 경제 단위(+10bp, FX 1%, oil 5%)별 민감도와 불확실성(HAC/cluster/bootstrap 등). 유사한 지표끼리 grouping(2Y/10Y/실질, ES/NQ/SOX, 유가·원자재).
- 증분 설명력: nested R²/partial R²와 out-of-sample ΔR², drop-group 및 order-robust/Shapley-style decomposition(상관된 피처에는 의존성 고려). 경제 단위 vs 표준화 지표 비교 및 공통 변동 통제 차이를 같이 표기. 큰 계수/작은 분산, 높은 상관과 높은 실제 경제적 충격은 같지 않다. 
- 시간별·국면/비선형: tightening/easing, inflation/growth shocks, crisis/non-crisis(사후 정의 vs 실시간 구분), high volatility states, 긍정/부정 shock, 업종/기업 히스토리로 변화. 단방향 sign rule 금지. rolling data normalization, 시기별 β 방향/오차/coverage 추적. industry partial pooling/hierarchical 모델은 소표본 기업의 베타를 안정화할 후보; 섹터 우선평균과 실제 개별 노출 자료를 분리.
- 발표 사건연구: 실제 발표 timestamps, 사전 예상, +/– surprise, gap/당일/이후 반응, pre-event estimation window, 동시 발표(대규모 이벤트 중복) 제거/분리, market-adjusted 및 industry-adjusted CAR, 실적/기업 뉴스 통제. 정책충격은 Fed surprise 프로토콜 및 식별 가정 명시. 미래 수익 예측에는 이벤트 발표 이후에만 surprise 사용. 이벤트 study CAR는 실거래 가능 return과 동일하지 않음.
- 예측 모델: lag only(known-at), 단순 auto/시장·업종 momentum baseline + factor group 합성, linear/ridge 등의 비교 모델, tree/GBM 등 비선형 후보는 검증 후 선택, 확률 calibration과 predictive interval. Walk-forward expanding/rolling, overlapping horizon purge/embargo, 과거 수정치 누출 금지, blind test/다중가설 통제 및 비용 포함. 성능: out-of-sample R², rank IC, 방향 precision/recall/calibration, Brier score, 실현 변동성 오차, 비용 포함 매매성과(장기 비교·long-only/short 구별), benchmark. 예측 결과가 무조건 양수/수익보장 아님.
- 산출물: country/industry/subcategory/issuer & as_of/horizon/regime별 요인별 beta/기준 shock 단위/CI/부호 안정성/범위, raw·conditional, incremental OOS performance/uncertainty, event response/no effect, data coverage/quality/status. 관련 없다는 결과도 저장. 데이터 부족/결측 어떠한 영향 없음으로 표시 금지. 산업별 경제적 가설-관측 연관성-예측 성과 별도 레이어. 
요인 추천 우선순위(잠정, 연구 비용/가치 기준): 1) 시장·업종·FX/금리/글로벌 지수/선물 및 핵심 원자재 공통 패널, 2) 산업별 KPI/계약가격·수급·실적대조, 3) 공개 일정과 surprise·기업 이벤트, 4) 옵션·고빈도·추정/포지션. 이는 데이터 수집 및 비용을 확정하지 않고 중요한 자료에 증거가 없으면 대체값/비용 및 한계를 다음 단계 검토.

### 6.3 데이터/재사용 후보 (공급원 선정 아직 아님)
- KRX Data Marketplace 공식 개별 지수·시장 종목 및 일중/호가·파생·일별 데이터. KRX series 공식 OPEN API 문서에 2010-01-04~ 일별 지수와 AUTH_KEY 요청 등 명세 공개, 기존 무료 여부/자동접근·재배포/히스토리 접근조건 각각 확인 필요. 현재 키 없음 및 원시 시계열 미수집. 한국은행 ECOS, 금융위원회/KOSIS, 산업통계·수출 등은 D3B에서 실제 시점별 단위 검증. 
- Kenneth French 49 Industry Portfolios: 실제 미국 시장 기반 연간 재구성(SIC) 일·월 수익률 공식 공개(2026-10까지 표시). 포트폴리오 건설/finance/반도체 등의 정확한 정의 별도 검토(SIC vs GICS); 개별기업 raw history는 아님, 구성 및 역사적 데이터 revision 가능. 다운로드 local DNS failure. 
- FRED macro and equity indices 공개 Table Data로 작은 실험 수행; 시리즈별 출처/라이선스, 최신 및 (가능할 경우) ALFRED 빈티지, 정확한 timestamp/배당/결측 검토. SF Fed monetary-policy surprise 파일/USMPD는 공식 페이지에서 연구 후보 확인(다운로드 실행 없음).
- 기존 연구 D2 CrossSection 구조 참고; 공개 통계 구현 statsmodels, sklearn, pandas 등을 사용 후보(설치/버전·문서 검증은 개발 시). 복잡 모델 전에 재현 가능한 고정 해석/OLS/부분상관/실제의 시간 정렬 및 누출 검증이 먼저. 사용자 요청에 따라 유료 서비스가 구조적으로 필수인지 후속 연구, 비용·상용데이터 정식 이용권 확인.

## 7. 1차 독립 계산 재현용 관측 데이터

**공개본 이관 주석(2026-12-27)**: 원본에는 FRED 표에서 관측한 44개 행(시리즈 NASDAQSOX, NASDAQBANK, SP500, DGS10)이 들어 있다. 금융 지수 원자료의 재배포 권한을 확인하지 않았으므로 이 공개본에서는 원시값 표를 생략한다. 원본 보고서와 관측표는 기존 저장 위치에 보존되어 있으며, 이 공개본은 기존 계산 뼈대·요약 결과·한계·출처를 유지한다. 합법적 개별 접근 권한이 있는 경우 원문 출처에서 2022-05-31~2022-06-30, 2023-05-31~2023-06-30의 공통 관측 거래일(각 22개 level 행, 21개 수익률/금리차분; 보간하지 않음)을 재수집하여 검산할 수 있다. 원시자료 이용·재배포 정책과 해당 시점의 값/수정 이력 확인이 선행되어야 한다.

계산 뼈대:
```python
# pseudocode equivalent to executed JS; each month with 22 aligned level rows
# r = 100*log(level/previous_level), x = 100*diff(yield_percent)
# partial correlation = corr(OLS(r~1+m).resid, OLS(x~1+m).resid)
# beta per 10bp = 10 * dot(rx,ry) / dot(rx,rx)
# next-day correlation = corr(r[1:], x[:-1])
```
검산 기간 외 데이터를 활용한 공식 독립 재현 및 유의성 측정은 미실행.

## 8. 출처 및 접근 상황
검색 총 18개 질의(4+4+4+4+2). 공개 논문·공식 연구·데이터 표 부분 조회. 일부 유료/직접 접근 불가 원문은 초록 수준만 이용. 직접 자료/표 조회 18회(8 논문/데이터 opens + 4 FRED opens + 6 opens; 별도로 표 find 4회); 직접 실패 4회(은행 최종 저널, 특정 FRED 지수 URL 미확인, US oil news, AEA article). 직접 local Dartmouth ZIP 기도 1건 네트워크 호스트 접근 실패, 설치/결제/키 신청 없음. 사용자에게 독립 소표본과 외부 연구 및 보도 사례 차별 표시.
한국:
- 김병준(2019) https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002549164 ; 영문 상세 초록 https://riss.kr/search/detail/DetailView.do?control_no=b6a76f70fe6837f447de9c1710b0298d&p_mat_type=1a0202e37d52c72d
- 신종협(2023) https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11784809
- 권희진/김윤정(2016) https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002148241
- 고강석(2019) https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002545775
- Lee/Kim(2025) https://doi.org/10.1016/j.ribaf.2025.102989
- 국내 유가 충격 https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001370313 ; https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002141890
- 국내 SOX 정보전이 https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE09227865
- IMF Korea Selected Issues 2002 https://www.elibrary.imf.org/view/journals/002/2002/020/article-A004-en.xml
- 국내 PF https://k-knowledge.kr/srch/read.jsp?id=278162986
- 금융위원회 공식 2025-06-27 보도자료 https://www.fsc.go.kr/no010101/84824 ; 보도 사례 https://www.mk.co.kr/en/stock/11366649
- KRX 선물 Joo/Seon/Lee https://doi.org/10.1111/ajfs.12136 ; Ryoo/Smith https://doi.org/10.1080/0960310042000201183
미국:
- Bernanke/Kuttner https://www.newyorkfed.org/research/staff_reports/sr174.html ; https://www.federalreserve.gov/BoardDocs/Speeches/2003/20031002/default.htm
- English/Van den Heuvel/Zakrajsek 공식 FEDS https://www.federalreserve.gov/econres/feds/interest-rate-risks-and-bank-equity-valuations.htm ; 저널 https://www.sciencedirect.com/science/article/pii/S0304393218302101 (직접 접근 실패)
- Knox/Vissing-Jorgensen https://doi.org/10.1146/annurev-financial-090524-120826
- Jarocinski/Karadi https://doi.org/10.1257/mac.20180090 (검색 초록, 직접 조회 실패)
- Kilian/Park https://doi.org/10.1111/j.1468-2354.2009.00568.x ; Alsalman/Herrera/Rangaraju https://doi.org/10.1016/j.eneco.2023.106891 (검색 초록)
- Pan/Poteshman https://www.nber.org/papers/w10925
원데이터:
- https://fred.stlouisfed.org/data/NASDAQSOX ; https://fred.stlouisfed.org/data/NASDAQBANK ; https://fred.stlouisfed.org/data/SP500 ; https://fred.stlouisfed.org/data/DGS10
- https://www.frbsf.org/research-and-insights/data-and-indicators/monetary-policy-surprises/ ; https://www.frbsf.org/research-and-insights/data-and-indicators/us-monetary-policy-event-study-database/
- https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html ; https://mba.tuck.dartmouth.edu/pages/Faculty/ken.french/Data_Library/det_49_ind_port.html
- https://data.krx.co.kr/contents/RDC/DATAINFO/sub/historical.jsp ; https://data.krx.co.kr/ ; https://openapi.krx.co.kr/contents/OPP/USES/service/OPPUSES001_S2.cmd?BO_ID=SsgXTEspyJESKvyXZtCU

## 9. 다음 연구 (정정된 로드맵)
지금까지 입수한 자료는 업종별 요인 후보의 근거와 소규모 확인에 충분하지만 한국/미국 구조 비교와 실제 증권별 중요도 수치 확정에는 부족. R3-D3B를 별도로 시행: 원시시계열 확보 가용 여부, 시장/업종 패널 및 대표 기업 분석·다요인 동시·시차 및 국면 검증, 최종 데이터 요구 명시 전 독립 확인. 필요시 D3B를 국가별/요인별로 분할. D4 차티스트 및 수급은 이 외부 요인과 중복 여부·독립 증분 예측성 확인, D5 분석 결합과 최종 전략/데이터 요구사항. 아직 개발/매매/데이터 공급 계약 확정 없음.
