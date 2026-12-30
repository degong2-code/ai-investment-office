# YIR-001 — 주식 수익의 원천, 개인의 경쟁우위와 AI의 투자 가치

2026-12-30 KST | 신규 프로젝트 첫 탐색 연구 | R01~R08 연관 | 문헌 및 공개 재사용 후보 조사. 자체 백테스트·실전 검증 아님.

## 1. 연구 목적과 범위

무엇을 먼저 연구해야 실제 자산 증식에 기여하는가? 가격을 움직이는 원인, 시장에 투자하는 것 자체로 얻는 수익, 능동적 종목 선택·매매로 얻을 수 있는 추가 성과, AI의 추가 가치를 구분한다. 특정 학파나 지표의 우위를 전제하지 않는다. 지금 이 질문의 가치가 큰 이유는 미래의 수많은 전략을 비교하고 잘못된 목표(예: 방향 적중률만 최적화)를 걸러낼 기준이 되기 때문이다. 개별 전략의 최적 파라미터, 데이터 인프라, 자동화 구현은 보류한다.

본 회차는 대표 이론·실증·반증·시장별 연구 및 공개 자산의 선택적 탐색이다. 원문 접근 범위: Sharpe 재게시 전문, KCMI 보고서 HTML의 관련 구간, CFA Institute 게재 초록, 학술지/연구기관의 초록·공개 본문 구간, 공개 자료 페이지와 GitHub README 검색 내용. 모든 논문 전문·원시 데이터·코드를 재현한 것은 아니며 체계적 전수 리뷰도 아니다. 각 인용은 직접 확인한 범위만 사용한다.

## 2. 주가와 수익의 서로 다른 층위

### 2.1 기업·시장 기대
주식은 미래 주주 현금흐름에 대한 청구권이다. 예상 현금흐름뿐 아니라 이를 할인하는 금리·위험 프리미엄, 성장에 대한 시장 기대 및 공급·수요 조건이 가격에 반영된다. Campbell(1991)과 Campbell·Ammer(1993)는 예상 배당 및 미래 요구수익률 등의 변화로 수익률 변동을 분해한다[S1]. 특정 시기의 분해 결과를 모든 시장과 주기에 일반화하지 않는다.

간단한 양의 EPS 기업 예: 주가=EPS×PER. EPS +20%, PER -25%라면 가격은 1.2×0.75=0.9배(-10%, 배당 무시). 이는 설명을 위한 가상 산술로서 예측 모델이 아니다. 좋은 기업인지, 기대가 지금 가격에 얼마나 반영되었는지, 현재 가격에서 기대수익이 있는지, 언제·얼마나 거래할지를 별도로 판단해야 한다.

### 2.2 실제 매매가격
장중 가격은 매수·매도 호가와 주문, 취소, 시장 깊이 등의 상호작용으로 형성된다. Cont 등[S2]은 NYSE 50종목 자료에서 단기 가격변화와 최우선 호가의 주문 흐름 불균형 사이의 관계를 보고했다. 거래량은 단독으로 호가 불균형을 의미하지 않으며, 동시적 설명력은 미래 거래 수익과 같지 않다. 기업가치·기대 변화, 포지션 및 자금 흐름이 거래로 전환되는 과정과 시간을 연구해야 한다.

### 2.3 수익의 원천과 구현 후보 (서로 배타적이지 않음)
| 경제적 원천/개선 경로 | 대표 구현 후보 | 왜 이득이 발생할 가능성이 있는가 | 핵심 반증 및 위험 |
|---|---|---|---|
| 기업의 가치 창출과 시장 위험 노출 | 분산 보유, 장기 성장·기업가치 투자 | 주주 현금흐름·성장, 위험을 부담하는 대가 | 기업 부실, 과도한 가격, 시장 급락, 극소수 승자 누락 |
| 체계적 위험 프리미엄·특성 | 가치·수익성·투자·저위험·규모 등 팩터 | 위험 보상 또는 지속적 가격 비효율의 후보 | 다른 위험 노출로 설명, 과최적화, 시장별 차이, 장기 부진 |
| 정보 지연·해석 격차 | 실적/가이던스·공시 변화, 기대 대비 차이, 이벤트 전략 | 복잡하거나 분산된 정보의 반영 지연 | 이미 반영, 발표 시각·기대치 오류, 경쟁과 비용 |
| 행동·수급 및 시장 구조 | 상대강도·추세, 역추세, 수급·가격/거래량, 구조적 이벤트 | 과소/과잉반응, 제약 또는 강제·비정보성 주문의 후보 | 추세 지속/반전 혼동, 유동성, 상관≠인과, 빈번한 거래, 수급 해석의 오류 |
| 자본 운용 및 비용·오류 감소(독립 수익 원천이라기보다 실현 성과 개선) | 포지션 규모·분산·현금·거래 필터·비용 통제 | 유리한 기회의 순수익을 지키고 불리한 노출·손실을 줄임 | 상승장 소외, 지나친 필터/현금, 타이밍 실패, 기회비용 |

한 전략이 복수 원천을 가질 수 있고 동일한 신호가 위험 보상인지 비효율인지 확정되지 않을 수 있다. 성장이나 고수익성만으로 초과수익이 보장되지 않는다. 위험 관리는 자체 알파로 중복 계산하지 않는다.

## 3. 시장 수익과 초과수익의 기초 확률

- Sharpe (1991) [S3]의 산술: 동일하게 정의된 전체 시장을 대상으로 시가총액 가중 수동보유와 나머지 능동 투자자의 자금 가중 평균을 비교하면 비용 전 시장수익과 같고 능동 비용이 더 높은 경우 비용 후 열위다. 일부 능동 투자자의 초과수익 가능성은 부정하지 않는다. 동일 위험·시장·현금·세금·환율·실행 조건을 맞춘 비교 필요.
- Bessembinder 등 (2023) [S4]: 1990.01~2020.12 전 세계 64,000개 이상 보통주에서 미국 55.2%, 비미국 57.4%가 각 종목 관측기간의 복리 수익 기준 1개월 미 국채를 하회했다. 상위 2.4% 기업이 순가치 창출액 전체(75.7조 USD)를 설명했다. 이는 나머지 전 종목이 손실이었다는 뜻도, 미래 승자를 사전에 찾을 수 있다는 뜻도 아니다. 미국 1926년 이후 자료 연구(2018)[S5] 역시 수익 분포 비대칭을 보여준다. 벤치마크 보유의 기회비용과 집중투자의 승자 누락 위험을 함께 비교할 이유.
- S&P DJI SPIVA 미국 2025 연말 보고서[S6]: 미국 대형주 액티브 펀드 79%가 해당 연도 S&P 500을 하회(2024년 65%). 펀드 수 기준, 특정 연도/시장·카테고리로 개인투자자의 미래 실패확률로 해석하지 않는다.
- Barber·Odean[S7]의 미국 1991~1996년 할인 증권사 66,465 가구 자료에서는 가장 빈번하게 거래한 집단 연 수익률 11.4%, 시장 17.9%로 보고되었다. 오래된 표본과 측정·비용 차이, 선택 효과 때문에 거래 빈도 자체가 모든 손실의 원인이라고 단정하지 않는다.
- 반례: 대만 일중거래 자료 연구[S8]는 일관성 있게 비용 후 양의 비정상 수익을 얻는 트레이더가 1% 미만이었으나 일부의 능력 지속성을 보고. 개인의 초과수익은 가능하나 사전 식별 및 외부 검증이 관건이다. Coval 등[S9]도 과거 상·하위 집단 간 후속 성과 차이를 보고했지만 해당 표본의 개인 투자자에게서 얻은 관측이며 개인의 일반적 능력을 보장하지 않는다. 오래된 미국 지역투자·집중투자 연구[S10] 역시 정보 접근 차이에 대한 가능성을 보여주지만 집중을 권장하는 인과 증거로 해석하지 않는다.

판단: 분산 시장 지수(개별주/ETF 전략을 평가하는 기준선), 무투자/현금, 단순 비AI 능동 전략은 실전 후보와 비교할 실질적 대안이다. 지수 투자만을 최종 전략으로 선택하지 않는다. 절대 자산 성장과 시장 초과수익, 시장 하락 시 방어를 모두 구분해서 평가한다.

## 4. 무엇이 알려져 있고 무엇이 상충하는가?

- Fama·French (2015) 5요인[S11]은 시장·규모·가치·수익성·투자와 관련된 평균 수익률 패턴을 기술하는 모델이다. 모델 설명력은 롱온리 매매 전략의 순수익 보장이 아니다. 한국 KOSPI 1987.01~2015.06 연구[S12]에서도 5요인 모형의 설명력 개선이 보고됐으나 현재 한국 개별주 전략 검증과 별개.
- Jegadeesh·Titman (1993) [S13]: 과거 상대 승자 매수/패자 매도의 3~12개월 보유 포트폴리오에 양의 수익 스프레드를 보고했고 후속 장기 효과 일부 소멸. 단일 종목 가격의 절대 추세 추종, 일중 매매와 별개다. 장기 시장 상승·급반전·거래 비용의 영향을 구분한다.
- 한국에서는 Kim (2021)[S14]의 롱온리 팩터 구성 연구가 규모·가치·모멘텀·수익성·저위험 프리미엄을 보고한 반면, Kang·Ryu·Webb (2025)[S15]는 1983~2023 개별주 횡단면 모멘텀 포트폴리오에서 전반적으로 반전이 우세하고 업종 모멘텀은 유의하지 않았다고 보고한다. 일부 하위 기간 모멘텀도 관찰했다. 두 논문의 모집단·형성/보유기간·가중·표본·포트폴리오 구성·시장 위험·비용을 직접 일치시키지 못했으므로 진짜 모순 또는 원인은 아직 미판정이다. 미국식 규칙을 한국에 일괄 전용하거나 한국에서 모든 모멘텀을 기각하는 것은 둘 다 부적절하다.
- McLean·Pontiff (2016)[S16]는 97개 수익 예측 변수의 포트폴리오 수익이 원 표본 대비 외표본 26%, 논문 발표 후 58% 감소했다고 보고했다. 감소율은 이 연구 전체의 관측이며 모든 전략의 미래 하락률이 아니다. 자료 채굴과 시장 학습 가능성, 다음 기간의 실전 순수익이 별도 검증 대상이라는 근거.
- Chen·Zimmermann (2021 working paper / 2022 게재)[S17]는 319개 특성 조사 중 원 논문에서 명확히 유의했던 161개 가운데 98%의 복제 롱숏 포트폴리오가 t>1.96을 보였다고 보고했다. 따라서 재현 가능성 빈약이라는 포괄 주장도 과도하다. 원 표본 복제와 후속 기간·거래 가능성은 다른 질문이므로 S16과 양립 가능.
- Novy-Marx·Velikov (2016)[S18]: 매수 조건을 보유 유지 조건보다 엄격하게 두는 방법이 해당 연구에서 비용을 줄이는 효과적인 방법이었고 낮은 회전율 전략의 순스프레드가 상대적으로 견고했다. 이를 고정 규칙으로 채택하지 않고 진입/유지/청산 분리의 검증 후보로 보존한다.
- Grossman·Stiglitz (1980) 및 Shleifer·Vishny (1997)[S19] 이론은 정보 획득 비용, 자본 제약 등으로 완전한 가격 반영이 어려울 수 있음을 설명한다. 이론은 실제 거래 수익 검증이 아니다.

## 5. 개인투자자의 AI 활용 후보

한국 KCMI 김민기·김준석(2022)[S20]은 약 20만 투자자의 2020년 3~10월 거래를 분석하여 과잉확신과 빈번한 매매, 수익종목 조기 매도(처분효과), 복권형 선호, 군집행동 관련 투자성과 저하/반전 관계를 보고했다. 특수한 시장 시기이며 인과 및 미래 보편성은 별도 문제. 사용자 시간을 줄이는 동시에 반대 근거와 매매 이유를 검토하는 기능 자체도 비교 가치가 높다.

| AI 활용 후보 | 비교 가치 판단(연구 우선순위, 실증 성과 아님) | 검증 기준 / 비AI 대안 |
|---|---|---|
| 공시·재무·업종·기업 가치 및 시장 기대 변화 추적 | 높음: 복잡한 정보 해석, 시간 절감과 종목 선정에 직접 연결 | 원문 사실·단위·정정 시점 일치, 재무 규칙/단순 추출 대비 이익 예측 및 가격 반응의 추가 가치 |
| 거래 시점(가격·거래량·수급·시장 국면)과 진입/보유/청산 검토 | 높음: 종목 선정과 별개로 판단 가치, 계산 자체는 규칙/통계 우선 비교 | 동일 유니버스·노출·비용, 단일/복수 신호, 현금 및 실제 체결 비교; AI 추가 가치 별도 |
| 경기/금리·환율·산업·사건의 상호작용 및 반론 | 높음: 위험과 기업/가격 양쪽 영향 | 시점별 시나리오·기대와 결과 구분, 단순 모형 대비 개선 |
| 정보 누락·위험·불필요한 거래 감시 | 높음: 시간/손실 감소의 후보 | 동일 판단에 AI 유무로 오류·누락·사용자 시간·비용 후 성과 비교 |
| 헤드라인을 읽고 일중/익일 수익 직접 예측 | 검증 필요: 학술적 가능성, 그러나 경쟁·짧은 신호수명·비용 때문에 현재 실전 우선 채택 아님 | 실제 공개 및 주문 가능 시점, 저비용 규칙, 롱온리와 롱숏 분리, 신호 감쇠, 실시간 검증 |
| 가격·수치 계산을 LLM으로만 처리 | 우선도 낮음: 재현 가능한 계산 대안 존재 | 결정론적 계산/검산 대비 정확도·비용·시간 |

LLM 증거:
- Kim·Muhn·Nikolaev (2024 working paper)[S21]는 표준화·익명 재무제표로 GPT-4의 미래 이익 방향 예측 능력을 보고했다. 독자 재현 및 최신 한국·미국 순수익은 미검증. 이익의 방향과 현재 주가에서의 투자 가치도 별개.
- Lopez-Lira·Tang (2026 저널 논문)[S22]의 2021.10~2024.05 미국 4,123개 종목 뉴스 연구에서는 야간 뉴스 기반 GPT-4 롱숏 일별 재조정 수익이 비용 전 평균 34bp/일이었다고 저자가 보고. 이는 개인의 실제 순수익이 아니다. 저자들은 낮은 거래비용이 필요하다고 명시했고, 초기 반응과 이후 드리프트를 구분한다. 기간별 성과 저하도 보고(2021년 4분기~2024년 1~5월); 모델 보급이 그 원인인지는 입증되지 않았다. 실적 등의 신속한 가격 반영과 복잡한 정보의 지연을 비교할 가치가 있다는 가설만 남긴다.
- Glasserman·Lin (2023 preprint)[S23]는 뉴스 식별자 제거로 훈련 기간의 사후지식 및 기업 일반 지식에 의한 편향을 진단했다. 익명화도 완전 제거를 보장하지 않는다. 데이터 공개 시점과 LLM 훈련/버전/검색·도구에서의 정보 유입을 차단하고 실시간 모의 판단을 선기록한다. AI가 사실을 읽고 구조화하는 능력과 경제적 예측, 순수익을 따로 측정.

## 6. 발견한 재사용 자산 (실행 미수행)

| 공개 자산 | 확인 범위 | 재사용 후보 및 제한 |
|---|---|---|
| Kenneth French Data Library [S24] | 자료 목록, 팩터 정의 페이지 | 표준 팩터/비교 포트폴리오 기준. 개발시장 집계는 한국 개별주·실전 롱온리 결과가 아님 |
| Open Source Asset Pricing [S17], [S25] | Fed 연구 페이지, 프로젝트 데이터·변경 이력, GitHub 소개 | 205개 월 롱숏 원자료 후보, 상세 신호 정의 및 공개 코드, 최근 데이터/코드 변경 이력. 원천 CRSP 등 권리/버전 확인 필요. 2024 AnnouncementReturn 미래정보 오류 수정은 버전 고정 및 독립 감사의 필요성을 보여줌. 한국에는 독립적 매핑 및 검증 필요 |
| Bessembinder 연구자 자료 [S26] | 대학 공개 연구도구 목록 | 생애 주주 부 창출 스프레드시트, SAS 계산 코드; CRSP 입력 등 재현 조건 존재. 승자 사후 순위로 사전 전략 검증하면 안 됨 |

다운로드/코드 실행/라이선스 검토/실운영 한국 자료 확인은 하지 않았다. 이후 비교 연구가 필요로 하는 데이터와 구현이 확인되면 먼저 이 자산들을 검토한다. 도구 구축 자체는 지금 목표가 아니다.

## 7. 이번 판단의 실제 변화와 다음 연구

1. 자산이 성장하는 이유(시장 위험·기업 가치 창출)와 경쟁자 대비 추가 수익을 얻는 이유(정보 및 위험/행동·구조적 우위)를 분리한다. 비용 및 자본 운용은 실제 순성과를 좌우한다.
2. 단순 매수 후 보유·현금·비AI 전략을 배제하거나 ETF만 연구하지 않는다. 개별주 전략이 어떤 시장/위험/비용에서 더 우수한지 비교한다.
3. 종목 선택(좋은 기회), 거래 판단(시점), 포지션/현금 배분(전체 자산)과 AI 증분은 각각 검증할 수 있어야 한다. 분리해서 비교하되 결합 전략도 검토한다. 이는 고정 A/B/R 구조의 재도입이 아니다.
4. 다음 연구 후보 비교:
   - 대표 투자 방법의 전략·기간·시장별 비교: 현재 가장 높은 파급력. 장기 기업가치/성장/퀄리티, 중단기 상대·절대 추세와 역추세, 이벤트·정보, 자본 운용을 실제 정의·조건·위험·비용으로 비교. 후보 선정과 후속 실증의 효율 개선.
   - 한국·미국의 시장 구조와 실제 주문/수급 비교: 중요. 순매수 원인 해석과 신호 전용 위험을 줄이지만 특정 전술을 미리 고정하지 않음.
   - AI 추가가치 실증: 유망하나 올바른 기본 전략과 공정한 비교가 필요. 공시/뉴스 과제의 시점·정확도·실행 가능성을 필요한 만큼 함께 연구.
   - 인프라 구현: 지금은 낮은 우선순위.
5. 다음 회차는 대표 투자 방법의 비교를 잠정 우선한다. 적어도 가치·퀄리티/성장, 횡단면 모멘텀·절대 추세·역추세 및 정보/이벤트 전략에서 실제 매매 규칙·시장/보유 기간·증거와 반증·거래 비용·필요 정보·리스크·AI 증분 후보를 확인한다. 가능한 경우 공개 결과/구현을 활용하고 한국과 미국의 다른 결과를 구별한다. 외부 실증과 직접 수행한 실증을 혼동하지 않는다. 비교의 목적은 특정 전략을 성급히 채택하는 것이 아니라 후속 검증 가치가 큰 전략군을 선별하는 것이다. 새 증거에 따라 다음 회차 순서를 바꿀 수 있다.

## 출처 (조회 2026-12-30; 원문 전문 접근이 제한된 경우 공개 초록/구간 사용)

- S1 Campbell (1991), [A Variance Decomposition for Stock Returns](https://www.nber.org/papers/w3246); Campbell & Ammer (1993), [What Moves the Stock and Bond Markets?](https://www.nber.org/papers/w3760).
- S2 Cont, Kukanov & Stoikov (2014), [The Price Impact of Order Book Events, 공개 초록](https://ideas.repec.org/a/oup/jfinec/v12y2014i1p47-88..html).
- S3 Sharpe (1991), [The Arithmetic of Active Management, 저자 페이지 전문](https://web.stanford.edu/~wfsharpe/art/active/active.htm).
- S4 Bessembinder, Chen, Choi & Wei (2023), [Long-Term Shareholder Returns: Evidence from 64,000 Global Stocks, 게재 초록](https://rpc.cfainstitute.org/research/financial-analysts-journal/2023/long-term-shareholder-returns-evidence-from-64000-global-stocks). 게재 초록 1990 시작(대학 요약 1991 표기와 다름, 게재 초록 우선).
- S5 Bessembinder (2018), [Do Stocks Outperform Treasury Bills?](https://www.sciencedirect.com/science/article/pii/S0304405X18301521).
- S6 S&P DJI, [SPIVA U.S. Year-End 2025](https://www.spglobal.com/spdji/en/spiva/article/spiva-us-year-end-2025/).
- S7 Barber & Odean (2000), [Trading Is Hazardous to Your Wealth, 공개 초록](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=219830); 재접근 시 직접 열기 실패, 검색 제공 초록의 수치 사용.
- S8 Barber et al. (2014), [The cross-section of speculator skill: Evidence from day trading](https://www.sciencedirect.com/science/article/pii/S1386418113000190).
- S9 Coval, Hirshleifer & Shumway, [Can Individual Investors Beat the Market?](https://scholarsarchive.byu.edu/facpub/9277/); 대학 공개 초록, 게시 메타데이터 2005/게재 인용 2021 상이.
- S10 Ivković & Weisbenner (2005), [Local Does as Local Is](https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.2005.00730.x); Ivković, Sialm & Weisbenner, [Portfolio Concentration and the Performance of Individual Investors](https://www.nber.org/papers/w10675).
- S11 Fama & French (2015), [A five-factor asset pricing model](https://ideas.repec.org/a/eee/jfinec/v116y2015i1p1-22.html).
- S12 [5요인 모형의 한국 주식시장에서의 설명력에 관한 연구](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002161028).
- S13 Jegadeesh & Titman (1993), [Returns to Buying Winners and Selling Losers](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1540-6261.1993.tb04702.x).
- S14 Kim (2021), [Enhanced factor investing in the Korean stock market](https://ideas.repec.org/a/eee/pacfin/v67y2021ics0927538x21000652.html); 원 출판사 직접 열기 실패, 공개 초록 및 검색 발췌 사용.
- S15 Kang, Ryu & Webb (2025), [Momentum and reversal effects in the Korean stock market](https://doi.org/10.1080/10293523.2024.2448054); 직접 열기 실패, 출판사 검색 공개 초록으로 확인.
- S16 McLean & Pontiff (2016), [Does Academic Research Destroy Stock Return Predictability?](https://doi.org/10.1111/jofi.12365); 직접 열기 실패, 출판사 검색 공개 초록과 [저자 SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2156623) 검색 제공 초록 대조.
- S17 Chen & Zimmermann (2021), [Open Source Cross-Sectional Asset Pricing, Fed 연구 페이지](https://www.federalreserve.gov/econres/feds/open-source-cross-sectional-asset-pricing.htm).
- S18 Novy-Marx & Velikov (2016), [A Taxonomy of Anomalies and Their Trading Costs](https://academic.oup.com/rfs/article-abstract/29/1/104/1844518).
- S19 Grossman & Stiglitz (1980), [On the Impossibility of Informationally Efficient Markets](https://www.pims.math.ca/files/Grossman_Stiglitz1980.pdf); Shleifer & Vishny (1997), [The Limits of Arbitrage](https://www.nber.org/papers/w5167).
- S20 김민기·김준석 (2022), [국내 개인투자자의 행태적 편의와 거래행태](https://www.kcmi.re.kr/en/report/report_view?report_no=1481).
- S21 Kim, Muhn & Nikolaev (2024), [Financial Statement Analysis with Large Language Models](https://arxiv.org/abs/2407.17866), preprint.
- S22 Lopez-Lira & Tang (2026), [Can ChatGPT forecast stock price movements? Return predictability and large language models](https://www.sciencedirect.com/science/article/abs/pii/S0304405X26001066), 출판사 공개 본문 구간.
- S23 Glasserman & Lin (2023), [Assessing Look-Ahead Bias in Stock Return Predictions Generated By GPT Sentiment Analysis](https://arxiv.org/abs/2309.17322), preprint.
- S24 [Kenneth French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/Ken.French/data_library.html), [Developed Markets Momentum 정의](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/Data_Library/f-f_developed_mom.html).
- S25 [Open Source Asset Pricing](https://www.openassetpricing.com/), [GitHub OpenSourceAP/CrossSection](https://github.com/OpenSourceAP/CrossSection/).
- S26 [ASU Bessembinder 연구 공개 도구](https://wpcarey.asu.edu/department-finance/faculty-research/do-stocks-outperform-treasury-bills).
