# YIR-007 — 기업 실적·기대·가치평가와 업종별 수익원

2026-12-31 KST | 탐색 연구 + 실제 SEC 공시 시점 기반 이익 예측 진단 + 한국/미국 기업 및 거시 발표 빈티지 사례. 주가 예측·투자 전략 수익률 검증 아님.

## 1. 결론과 연구 방향

좋은 기업, 좋은 실적, 좋은 투자 가격은 별개의 대상이다. 주가 변화에 기여하는 후보는 미래 현금흐름/위험의 변화, 과거 시장 기대와 신규 정보 사이의 차이, 그 정보가 가격에 반영되는 속도다. 실적 증가율만 보고 호재라고 정의하거나 가격에 이미 반영된 성장을 추가 수익으로 간주하지 않는다.

- SEC companyfacts 8개 기업(38,301,935 bytes) 실제 다운로드, 동일 표준 태그 `NetIncomeLoss`의 분기 자료가 있는 7개 기업 145건의 2019–2025 회계기간 진단. 예측일 이전 공시만 사용한 최근 이익 변화 외삽은 일부 기업·기간에서 유용하지만 보편적 우월성 없음. 총자산으로 정규화한 평균 절대 오차는 전년 동일분기 수준 181.65bp, 최근 YoY 금액 변화 100% 외삽 164.41bp, 50% 외삽 153.55bp. NVIDIA 제외 시 104.24/128.46/103.72bp로 외삽의 추가 가치가 반전 또는 거의 소멸. JNJ 일회성 손익, Walmart 등 반례. 고정 소규모 생존기업 편의표본이며 모델 채택/주가·수익률 검증 아님.
- 공시일·접수번호·동일 경제기간·태그의 실제 비교: 예측 입력/라벨 145건 접두부 및 CSV 스칼라 검산, NVIDIA 3건 공시/발표 자료 독립 대조 성공. 최신 공개 스냅샷 내 최초/최신 동일 NI 라벨 및 전년 입력 변경 0/145; YIR-004의 다른 태그·기간 변경 사례를 부정하지 않는다. CAT 동일 태그 공백으로 제외(다른 태그 존재; 임의 연결하지 않음). 원천 당시 API 빈티지·8-K 첫 실적·시장 기대치·실제 historical universe는 미복원.
- NVIDIA 4회 이전 분기 매출 가이던스 대비 실제 매출 모두 상회. FY26 Q1은 매출 가이던스 대비 +2.47%에도 GAAP 총이익률 -10.1%p, 수출 규제 비용. 2025-04-15 8-K 먼저 공개: 5월 실적 발표일에 비용 충격 전체가 처음 발생했다고 처리하면 안 된다.
- 현대차 2025년 연초 매출성장 3–4%/마진 7–8% 목표 → 9월 성장 5–6%/마진 6–7% → 연간 잠정 매출 +6.3%/마진 6.2%. 매출 성장 초과와 수익성 악화 동시 발생. 삼성전자 2024Q4 잠정 숫자와 상세 실적의 정보 단계도 구분.
- 기업/산업 감응도와 기대를 연결하고 실제 이벤트 이후 가격반응을 검증할 가치가 있다. 단순 지표 확대, AI 텍스트 점수 고정화, 전체 시장 수익성 주장 금지. 다음 연구에서는 원천 정보를 제한적으로라도 정확히 연결해 실제 거래 가능 시차·가격반응·비용에 대한 실증의 첫 고리를 만든다.

## 2. 실적에서 주가까지 — 다섯 정보의 구분

| 항목 | 측정의 예 | 무엇을 입증하지 않는가 |
|---|---|---|
| 현재 실적·상태 | 매출, 정상화 이익, OCF, ROIC, 부채 및 이자부담 | 미래 성장/저평가 |
| 미래 기업 실적 | 시나리오별 판매량·가격·마진·투자·현금흐름 전망 | 시장 기대와의 차이 |
| 기대 대비 실적 | 발표 실제−발표 직전 같은 기준의 consensus; 가이던스 대비 차이, 회계 계절 기준 잔차는 별도 | 개별 baseline을 시장 합의로 해석 |
| 미래 기대의 변화 | 동일 예측 대상 기간에 대한 가이던스/컨센서스 이전→새 빈티지 차이, 수주·단가 등 신규 정보 | 현재 분기 beat와 동일 방향 |
| 현재 가격이 요구하는 기대 | 역 DCF·시나리오 가치/가격, 적정 ROE–자본비용·수익률/밸류에이션 분해 | 특정 시장 기대의 유일한 식별, 미래 주가 보장 |

반드시 GAAP/비GAAP, 연결/지배주주/계속사업, 통화, 기간·회계연도, 분할-adjustment, per-share/총액, 발표시각/대상 기간을 준수한다. 이익률·현금흐름·증자 및 자사주를 통해 매출↔주당가치 경로를 분리한다. 기업 발표 시점 할인율/위험 프리미엄 및 가격 이동도 고려한다.

장기 비금융 기업의 기초 가치식: EV = 할인한 미래 FCFF + 할인한 terminal value, Equity = EV + 비영업자산−순부채−기타 우선 청구권. FCFF ≈ EBIT(1−세율)+D&A−CAPEX−운전자본투자. 장기 재투자와 성장은 연결(안정 상태 가정 g≈재투자율×ROIC). OCF−CAPEX는 유용한 현금 진단이지만 항상 FCFF와 동일하지 않음. 금융사는 자본·규제 및 주주 현금흐름 모델 별도.

예시(실제 종목 아닌 산술 검산): 이익 100×배수 20=가격 2,000. 이익 20% 증가해도 배수 15로 감소하면 가격 1,800(-10%, 배당 제외). 역 DCF에서 현재 FCFF=100, EV=2,500, 5년 일정 FCFF 성장률, 영구 3%, 할인율 8/10/12%라면 요구 초기 연성장률은 약 7.45/15.93/23.04%. 할인율만 바꿔도 가격에 반영된 성장 추정이 크게 바뀐다. 이 결과는 식을 수치 이분법으로 검산한 가상 사례. 미래 가격 전망이나 실제 특정 기업에 대한 목표가가 아니다.

## 3. 근거 문헌, 반례와 적용 후보

- Chan, Karceski, Lakonishok (2003), [The Level and Persistence of Growth Rates](https://www.nber.org/papers/w8282) / [DOI](https://doi.org/10.1111/1540-6261.00540): 과거 고성장 기업은 드물고 장기 이익성장의 지속·예측과 장기 분석가 전망에 한계. 과거 고성장률 자동 외삽 반대 근거. 오래된 표본; 현재의 구조적 성장 산업에 무조건 적용하지 않는다.
- Sloan (1996), [Accruals and Cash Flows](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2598): 현금·발생주의 이익 구성에 따라 이익 지속성이 다르다는 증거. 현금창출, 운전자본, 분기/연간 비교, 인수/처분 및 일회성 손익 조사 근거. OCF/NI가 단순히 높을수록 좋다는 실전 규칙은 미입증; NI<=0일 때 비율 불안정.
- Livnat & Mendenhall (2006), [DOI](https://doi.org/10.1111/j.1475-679X.2006.00196.x), 공개 초록 확인(출판사 전체 원문 접근 실패): analyst-based surprise와 historical time-series surprise의 PEAD가 다르며 전자가 강했다는 연구. [2007 비교](https://rpc.cfainstitute.org/research/financial-analysts-journal/2007/double-surprise-into-higher-future-returns)도 두 측정의 결합 정보를 제시한다. 실제 거래 검증 없이 방식을 채택하지 않음.
- [Fink (2021) PEAD 문헌 검토](https://doi.org/10.1016/j.jbef.2020.100446) 공개 본문: 위험·정보·유동성·거래비용·행동의 복합 설명과 상충하는 비용 후 결과. 예를 들어 Chordia et al. (2009) [CFA](https://rpc.cfainstitute.org/research/financial-analysts-journal/2009/liquidity-and-the-post-earnings-announcement-drift): 유동성 최상/최하 그룹의 롱숏 월 시총가중 수익 각각 0.04%/2.43%, 다양한 비용 추정으로 paper profit 70–100% 상쇄. 롱온리 순성과나 현재 시장에서 동일 크기로 재현된다는 의미 아님. 고유동성이 반드시 PEAD를 제공하지 않는 반례.
- [Increased market response to earnings announcements in the 21st century](https://www.sciencedirect.com/science/article/abs/pii/S0165410119300394) (2001–2016 표본): 실적과 동시에 공개되는 가이던스·애널리스트 전망·세부재무 항목이 정보량 증가의 일부 설명. 동시 뉴스 분리 필요.
- [Individual investors and PEAD: Evidence from Korea](https://www.sciencedirect.com/science/article/abs/pii/S0927538X17305930), 2000–2012 한국 표본: 실적 뉴스의 반대 방향으로 개인이 거래한 조건에서 PEAD가 강함; 외국인은 뉴스 방향, 국내 기관은 강한 연관 없음이라는 해당 표본 결과. 미국 개별 거래 연구의 상충도 논문 서론에 존재. 개인 반대매매를 항상 매수 신호로 사용하거나 최신 한국 시장의 크기로 일반화 금지. [K-IFRS 이후 분석가 예측 낙관성 연구](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002448835)도 컨센서스 자체를 불편 추정량으로 가정하지 않을 근거.
- Bernanke & Kuttner [FRBNY](https://www.newyorkfed.org/research/staff_reports/sr174.html), 1989–2002: 예상 밖 25bp 금리 인하와 약 1% 시장 지수 상승의 평균 관계, 위험프리미엄 변화가 중요한 경로. 현재·개별 산업에 고정 계수로 적용 불가(정책 정보효과, 경기 국면, 이미 반영된 금리·수익률곡선 변화 구분).
- [IAS 38](https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/) 연구·개발 지출 배분의 회계 차이: 비교 시 자산화/비용화 및 감가상각의 일관된 조정 필요. K-IFRS와 US GAAP/회사별 태그·공시 기준 차이를 실제 문서로 확인하고 동일 지표 이름만으로 통합하지 않는다.

## 4. SEC 공시 이익 예측 소형 진단(직접 실행)

[SEC EDGAR API 설명](https://www.sec.gov/search-filings/edgar-application-programming-interfaces), [접근 안내](https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data). 고정 예시 기업 AAPL·MSFT·NVDA·JPM·CAT·XOM·WMT·JNJ. 회사별 JSON 8개 실제 HTTP 200 수신, 입력 SHA-256 및 크기는 [스냅샷](artifacts/YIR007_SEC_SNAPSHOT.json). 공개 저장소에는 분석에 필요한 공개 숫자/파생 결과와 accession, 코드를 저장하고 원 JSON 전체는 미게시. 라이브 API를 현재 시점에 읽었으므로 과거 feed의 지연·수정·누락 상태 자체는 복원되지 않음.

### 실험 정의

- 실제 대상: 2019-01-01~2025-10-31 종료된 75–105일 길이 10-Q(/A) 순이익 기간, 해당 기간 종료 후 90일 이내 최초 `filed` 값과 2025-12-31 라벨 종료 제한. Q4를 10-K 연간수치 차분으로 추정하지 않고 제외. 보고된 유효 기간을 라벨로 사용하는 conditional sample; 날짜를 미리 알고 있었다고 가정하며 실제 예정 실적 발표일 달력 검증 아님.
- 최초 표준 태그: us-gaap:NetIncomeLoss(지배회사 귀속 순이익, 특별/중단사업 손익 포함 가능), 통화 USD. 동일 태그·동일 날짜(start/end)만 연결. FY/FP는 비교 기간 자체의 연도를 뜻하지 않을 수 있으므로 쓰지 않음. 350~380일 차이인 기간을 양 끝으로 매칭. 동일일 상이한 값/동률 기간 모호할 때 누락 처리. CAT 2019 이후 해당 10-Q 태그 행 0, 다른 두 태그 각 70행(전체 기간/비교 행 포함); 대체 태그 매핑 미검증이라 실패를 보존.
- 시점: 대상 분기 종료일(일 단위)까지 접수된 이전 분기들의 최신 해당 기간 값만 사용, 대상 기간 최초 공시는 그 이후. 시장의 최초 발표는 8-K/IR/잠정실적이 더 빠를 수 있음. 표본 종료 기간으로부터 최신 공시 라벨까지 중앙 32일. 최근 공시 완료 분기의 종료일과 target 간 중앙 92일, Q4 제외로 드물게 약 6개월. 입력 분기와 자산 모두 200일 이내.
- B0: 작년 같은 분기 순이익 그대로. B1: B0+최근 공시 분기 순이익의 전년 대비 달러 변화. B0.5: B0+0.5×같은 변화. 사후 성과로 가중을 fitting하지 않음; 고정 단순 가설의 비교일 뿐. 절대 오차 MAE 및 예측 시점 이미 접수된 최근 총자산 대비 절대오차 bp로 정규화(1bp=자산의 0.01%, 수익률이 아님). 자산 규모·사업모델에 따른 해석 차이가 있으므로 raw USD MAE 및 중앙값 병기.
- 검산: 145건 모든 입력 접수일 ≤ origin < label 접수일; 해당 origin 이후 행을 완전 제거해 각 예측값과 입력 불변 145건, 저장 CSV 재독립 계산 145건. NVDA 2024-07-28/10-27/2025-04-27 GAAP 순이익 각각 $16.599/19.309/18.775B 일치([IR Q2](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2025/), [SEC Q3](https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/R2.htm), [IR Q1](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2026/)). 2026-12-31까지만 허용한 최초–최신 동일 NI 라벨 0 차이, 전년 입력도 0 차이. 원본 당시 feed를 직접 검증한 것이 아니고 수정률 일반화 불가.

### 결과 — 평균 절대 예측오차(총자산 bp; 낮을수록 작음)

| 대상 | N | 전년 동분기 B0 | 최근 변화 전부 B1 | 최근 변화 절반 B0.5 |
|---|---:|---:|---:|---:|
| 전체 |145|181.65|164.41|153.55|
| AAPL |20|92.49|82.03|72.03|
| MSFT |20|86.99|68.77|61.36|
| NVDA |21|638.72|376.65|447.78|
| JPM |21|9.53|10.56|7.93|
| XOM |21|129.25|100.75|96.23|
| WMT |21|88.44|111.56|89.45|
| JNJ |21|217.37|392.08|291.79|
| CAT (태그 공백) |0|—|—|—|
| NVIDIA 제외 |124|104.24|128.46|103.72|
| JPM 제외 |124|210.80|190.46|178.21|
| 2019–22 |84|124.44|114.59|102.93|
| 2023–25 |61|260.42|233.02|223.25|

전체 raw USD MAE $3.504/3.464/2.993B, 중앙 자산 bp 77.89/72.80/73.74. B1 승/패 74/71, B0.5 87/58. NVIDIA 제외 B0.5 평균 정규화 개선 약 0.5%로 축소, B1 약 23.2% 악화. 예측 오차와 경제적 주식 수익은 다르며 사건/기업 간 상관이 있으므로 독립 시행·통계 유의성/시장 대표성 주장 없음.

**가장 중요한 반례: JNJ**. 2023-10-01 종료분기 전체 NI 약 $26.028B, 회사 IR의 계속사업 이익 $4.309B와 차이, Consumer Health 분리에서 약 $21B 비현금 일회성 이익([2023Q3 IR](https://investor.jnj.com/investor-news/news-details/2023/Johnson--Johnson-Reports-Q3-2023-Results/default.aspx), [2023 연차 SEC 계속사업](https://www.sec.gov/Archives/edgar/data/200406/000020040624000013/R32.htm)). 2025-03-30 대상: 전년 같은 분기 $3.255B, 당시 최근 확인 2024Q3 $2.694B vs 전년 $26.028B → B1 -$20.079B, B0.5 -$8.412B, 실제 NI +$10.999B. 2025-03-31 회사는 기존 충당금 약 $7B 환입 계획을 별도로 발표([IR](https://www.investor.jnj.com/investor-news/news-details/2025/Johnson--Johnson-to-Return-to-Tort-System-to-Defeat-Meritless-Talc-Claims/default.aspx)); 이는 본 예측 origin 이후 정보이며 법적 주장에 동의하는 것이 아님. 경제적 지속성, 사업 범위, 회계 처리/실제 현금의 구분이 중요. 일회성 항목을 사후 임의 제거하지 않았다.

## 5. 실제 발표 가이던스·빈티지 검산

기업이 공개한 목표는 **관리자 목표**이며 분석가 컨센서스나 가격 내재 기대와 다르다. 다음 자료는 공시의 정보 증분을 확인하기 위한 사례 선정으로 수익성 표본 아님.

### 미국 NVIDIA — 이전 분기 공식 guidance와 실제

매출 $B, 마진 GAAP %, midpoint 기준. 모든 초기 매출 가이던스 band ±2%, 마진 ±0.5%p.

| 목표 분기 | 공개한 날 → 결과 발표 | 매출 목표→실제 | 매출 gap | 총이익률 목표→실제 | 마진 gap |
|---|---|---:|---:|---:|---:|
| FY25 Q2 |2024-05-22→08-28|28.0→30.040|+7.29%|74.8→75.1|+0.3%p|
| FY25 Q3 |2024-08-28→11-20|32.5→35.082|+7.94%|74.4→74.6|+0.2%p|
| FY25 Q4 |2024-11-20→2025-02-26|37.5→39.331|+4.88%|73.0→73.0|0.0%p|
| FY26 Q1 |2025-02-26→05-28|43.0→44.062|+2.47%|70.6→60.5|-10.1%p|

공식 IR: [FY25Q1](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2025/), [Q2](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2025/), [Q3](https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2025/), [Q4](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2025/), [FY26Q1](https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2026/).

FY26Q1의 원래 매출 midpoint×마진 가정 $30.358B gross profit, 실제 매출×마진 $26.65751B(공개 반올림 마진 사용), 약 $3.70B 부족. 매출 상회 자체가 이익 상회를 뜻하지 않음. 2025-04-15 [SEC 8-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581025000082/nvda-20250409.htm)에서 4/9 정부 통지·4/14 추가 정보 및 최대 약 $5.5B charge 전망 공개, 5/28 실적 실제 H20 비용 $4.5B. 이전 가이던스를 5월 시장의 최신 기대치로 사용하거나 4/9를 공개 시점으로 가정하면 부적절. 5월의 4.5−5.5 차이는 상한 전망과 실제 비교이지 시장 surprise 아님. 가격반응 미수집.

### 한국 현대차 — 연간 목표 수익성 하향

- [2025-01-23 원래 가이던스](https://www.hyundai.com/worldwide/en/company/ir/notices/view-0000000306-en-10-1-): 연결 매출 YoY 3–4%, OPM 7–8%.
- [2025-09-18 CEO Investor Day](https://www.hyundai.com/worldwide/en/newsroom/detail/0000001018): 매출 5–6%로 상향, 미국 관세 등 영향 OPM 6–7%로 하향.
- [2026-01-29 잠정 결과](https://www.hyundai.com/worldwide/en/newsroom/detail/hyundai-motor-announces-2025-annual-and-q4-business-results-0000001116): 매출 186.2545조원 +6.3%, 영업이익 11.4679조 -19.5%, OPM 6.2%. 이전 2024 매출 175.2312조를 기준으로 각 범위 중간값의 가상 영업이익 13.60조→12.02조(약 -11.7%), 실제 11.47조. 목표 midpoint 곱은 회사 자체 영업이익 목표가 아니며 서로 다른 범위의 단순 시나리오임. 매출 성장과 가격/비용·관세·마진의 독립 평가 필요. 2025년 말과 2026년 1월 최초 결과를 구분.

### 한국 삼성전자 — 잠정 가이던스와 세부 공시

[2025-01-08 2024Q4 잠정](https://news.samsung.com/global/samsung-electronics-announces-earnings-guidance-for-fourth-quarter-2024): 매출 약 75조, 영업이익 약 6.5조. [2025-01-31 상세 발표](https://news.samsung.com/global/samsung-electronics-announces-fourth-quarter-and-fy-2024-results): 매출 75.8조, 영업이익 6.5조(반올림); 전분기 79.1/9.18조, 전년 동기 67.78/2.82조 잠정공개 비교. 동일 데이터 포인트의 처음 공개/후속 상세, 회계감사 확정/정정 별도. 1/31에 영업이익 총액 충격을 중복 계산하지 않는다. 잠정실적은 forward guidance와 의미가 다르다.

## 6. 업종별 현금 창출 원천과 위험 — 잠정 후보 목록

공통 입력(가격·가치·이익·현금·부채·동일 기간, 공시와 새 정보, 위험)과 수익 구조별 추가 입력을 분리. 국가 이름이나 산업 라벨만으로 민감도 부호를 결정하지 말고 세그먼트·지역별 매출 및 비용·헤지·capex·자금구조를 조사. 아래는 원인 기반 가설이며 고정 가중치/전략/현재 투자 추천이 아니다.

| 업종·사업구조 | 미래 이익 원인과 주기 | 평가·안전 확인 | 한국/미국 적용 가설 및 반례 |
|---|---|---|---|
| 메모리·파운드리·팹리스 반도체 | 출하량×ASP·제품 믹스, 재고일수, 이용률·수율, 설비투자 및 감가 | 정상화 마진/FCF·ROIC, 투자수요, 고객 집중, 재고와 구매약정 | 한국 메모리 사이클·HBM/파운드리 수율과 미국 팹리스 설계/고객 capex는 다른 손익 경로. 수출 통제(위 NVDA), 과잉설비 반례 |
| 자동차·제조·산업재 | 판매량·ASP/믹스·인센티브, 수주/백로그→매출, 가동률, 물류/임금/부품/관세 | 정상화 영업이익률·ROIC·FCF, 운전자본, 금융 자회사와 제조부문 분리 | 현대차 수익성 하향 사례. 수출업체 FX는 매출통화와 생산·부품·헤지의 순노출로 계산 |
| 소프트웨어·클라우드·플랫폼 | 사용자/좌석·사용량×ARPU, 해지·NRR, RPO/계약기간, 트래픽과 광고단가 | R&D·SBC·희석, gross margin·FCF, capex/데이터센터·감가, 동종 기업의 계약/매출 인식 맞춤 | MSFT [2025Q4 metrics](https://www.microsoft.com/en-us/Investor/earnings/FY-2025-Q4/metrics)는 bookings/RPO/seat/cloud 지표를 별도. 높은 RPO가 단기 매출 전환/주당 이익을 보장하지 않음 |
| 은행·금융 | 순이자마진×평균 이자수익자산, 비이자수익, 대손·예금비용·비용률 | ROE/ROTCE와 COE, P/TBV·배당가능자본, CET1 및 손실률/충당금; EV/EBITDA 일반식 부적절 | 한미 금리/예금 베타/신용노출·부동산/기업대출 차이 확인. JPM [2025 보고](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/annualreport-2025.pdf) NII ex Markets와 전체 NII 별도. [Damodaran 금융사 가치평가](https://www.stern.nyu.edu/~adamodar/pdfiles/papers/finfirm09.pdf) |
| 보험 | 보험계약 수익/언더라이팅, 지속율·손해율, 투자수익 및 부채 duration | 자본·지급여력·장부/내재가치, 회계 기준별 수익·부채·가정 구분 | 금융 일반 ROE만으로 보험과 은행 합산 금지, 지표 정의/제도별 공식 자료 추가 필요 |
| 에너지·정유·화학·소재 | 원자재 가격×생산량 및 spread, 고객 수요·재고·가동률, 비용/헤지 | 정상화 mid-cycle EBITDA/FCF, 부채·capex, 채굴 수명·원가, 재고 평가 | [XOM 2025 결과](https://corporate.exxonmobil.com/news/news-releases/2026/0130-exxonmobil-announces-2025-results) upstream 물량 증가에도 가격/손상 등 손익 저하. 원유 생산과 원유 매입 후 정제는 다른 민감도 |
| 소비재·유통·서비스 | 동일점포 매출/고객수·객단가, 가격전가력, 재고 회전/할인 | 매출총이익률·영업이익률·현금전환·임차부채, 재고·채무 및 계절성 | 국내 내수/미국 소비도 소득·신용·경쟁 구조별 다름; 실적 변화 외삽 반례 WMT |
| 헬스케어·바이오 | 제품·환자·보험/약가, 특허 만료·임상 확률·규제, 신제품 | 상업화 기업 정상화 이익/FCF, 적자 연구기업 시나리오 rNPV·현금 runway/증자; 중단사업/인수/법적 비용 | JNJ 비현금 일회성 사례, 한국/미국 임상·보험·라이선스 계약 조건 차이 |
| 유틸리티·인프라·부동산 | 규제요금·계약, 가동률/임대료·공실, 금리·투자비 | 규제자산/허용수익, 기업별 FFO/AFFO 정의·부채 만기, capex/현금배당 | 고배당 자체 안전성과 동일하지 않음, 금리 상승은 자금비용·가격·수요 경로를 구분 |

다모다란 [산업/국가 데이터와 아카이브](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html), [2026-01 미국 P/B·ROE](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/pbvdata.html): 실제 테이블에서 은행군 등 ROIC NA, 산업별 ROE/배수 차이를 확인. 현재 단면은 과거 시점 입력이 아니며 국가 단면/업종 경계·가중 바이어스 및 자료 사용권리 검토 전 일괄 활용하지 않는다. 텍스트 및 공개 지표 구조의 재사용은 후보로 유지(스프레드시트 다운로드/실행은 이번에는 미수행).

## 7. 거시 정보의 최초 공개·개정·기업 전달

확정 지표의 level, 그날 시장이 예상한 값과의 차이, 이전 기간 수정과 미래 전망 변화는 다른 변수. 실제 빈티지 [ALFRED 공식](https://fred.stlouisfed.org/docs/api/fred/alfred.html) / [real-time periods](https://fred.stlouisfed.org/docs/api/fred/realtime_period.html) 확인.

| 자료 | 최초 공개 | 후속 공개 | 해석 |
|---|---|---|---|
| 미국 2024Q3 실질 GDP QoQ 연율 | [2024-10-30 +2.8%](https://bea.gov/news/2024/gross-domestic-product-third-quarter-2024-advance-estimate) | [11-27 +2.8%](https://www.bea.gov/news/2024/gross-domestic-product-third-quarter-2024-second-estimate-and-corporate-profits), [12-19 +3.1%](https://www.bea.gov/news/2024/gross-domestic-product-third-estimate-corporate-profits-revised-estimate-and-gdp-1) | 10/30 입력을 +3.1%로 덮어쓰면 미래정보 유출. 12/19 별도 +0.3%p 개정. 두 번째 headline 동일이어도 세부 항목 변경 가능. |
| 한국 2025Q4 실질 GDP QoQ (비연율) | [2026-01-22 -0.3%](https://www.bok.or.kr/eng/bbs/E0000634/view.do?menuNo=400423&nttId=10095989) | [2026-03-10 -0.2%](https://www.bok.or.kr/eng/bbs/E0000634/view.do?menuNo=400069&nttId=10096875) | +0.1%p 후속 정보. 미국 연율과 그대로 비교하지 않는다. |

마켓 컨센서스 및 가격·실행 시각 미확보로 각 발표에 시장이 얼마나 또는 어떤 방향으로 반응했는지 확인하지 않았다.

연구 후보: 금리(예상 경로/수익률곡선/신용 스프레드)는 할인율·주택/설비수요·대출마진·이자부담; FX는 매출·비용·부채통화와 헤지 및 KRW 환산 투자손익; 원자재·선물은 producer/input user·term structure·재고·헤지 및 공급/수요 충격; 정책/관세는 판매지역, 조달·가격전가·원가·capex와 연결. 매크로 상승/하락의 시장 방향을 사전에 고정하지 않고 기업별 노출과 실제 surprises를 함께 보존. 현재 데이터는 사례 연구이며 인과/선행 투자 규칙 미입증.

## 8. 다음 단계 — 가격반응과 실제 투자 가치로 연결

우선 **YIR-008 사건 단위 원천–기대–시점–가격 연결 파일럿**을 시도한다. 이전 연구의 종목군 집계와 이번 이익 오차 모두 실제 주식의 거래 가능 성과를 입증하지 않는다. 이미 확보한 NVDA·현대차·삼성·JNJ 등 공개 사례 중 실제 최초·수정 공개일/시각, 바로 이전 동일 정의의 공개 가이던스/정량 기대, 당시 거래 세션과 거래 가능 가격, 조정/배당/benchmark 확보 가능한 것만 시점 정확히 연결. 좋은 뉴스만 선택하지 말고 사건 선정 방식을 사전 정의하고 최소한 다양한 방향·시기를 포함. 시장/업종 단순보유·고정배분, 가격 자체·회계 기준 잔차와 guidance 변화의 증분, 당일·다음 거래일·5/20일 등의 사전 정의된 반응·비용 민감도·반례를 비교하되 과거 소규모 사건 파일럿의 한계 명시. 컨센서스 history 미확보 시 management gap/회계 잔차와 구분하고 실전 PEAD 증거로 부르지 않는다. 도구가 허용하는 범위에서 공개 공시/거래 데이터 소규모 연결, 데이터 문제가 계속되면 구체적 병목 및 적합 환경을 전달. 필요한 때 Codex/Claude Code 활용. 한국 전체 실증 데이터 권리/가격/상폐·수급 및 미국 historical universe 미해결.

다른 중요한 과제(기업별 거시 민감도, 거래량·수급, 포트폴리오/손실위험·AI의 독립 증분 및 사용자 시간)는 유지하되 필요에 따라 다음 순서 재평가. 종목선정이나 전략을 성급하게 확정하지 않는다.

## 9. 재현

- [표준 라이브러리 Python 코드](tools/yir007_sec_earnings_probe.py)
- [145행 이벤트 및 예측 계산](artifacts/YIR007_SEC_EVENTS.csv)
- [입력 SHA-256/요약/검산](artifacts/YIR007_SEC_SNAPSHOT.json)

```bash
python research/tools/yir007_sec_earnings_probe.py --data-dir /private/yir007-facts --out-dir /private/yir007-out
```
실행 시 SEC fair access 원칙과 책임 있는 User-Agent(필요시 실제 연락처 별도 설정) 준수, 파일 캐시를 사용한다. 최신 API의 스냅샷 갱신으로 해시나 결과가 달라질 수 있다. 날짜 단위 원천 통제·접두부 검사는 실험 코드의 미래 행 사용 차단이지 원 제공자의 historic feed 또는 경제적 편향 부재를 보증하지 않는다. 실제 계좌/거래/결제/서비스 계약 미수행.
