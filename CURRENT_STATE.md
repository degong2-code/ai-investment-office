# 현재 상태

기준일: 2026-12-31

## 사용자 확정 방향
- 자산 증식 우선. 한국·미국 개별 주식과 ETF, 복합 투자 기간, 개별 손실 및 변동성 감수 가능. 전략 및 전체 포트폴리오 성과 중시, 무손실은 보장되지 않는다.
- 사용자 시간 투입 최소화, 충분히 높은 완성도와 별도 승인 이후 자동화 검토. 초기에는 개인 재무조건을 조사하지 않는다.
- 연구 방향·방법은 적응형으로 유지하며 더 효율적이고 신뢰할 만한 방안을 적극적으로 탐색한다. 사용자 주장도 비판적으로 검토한다.

## 연구 진행 상태
초기 설계의 자체 개선 검토를 마무리하고 투자 연구에 착수했다. [ROADMAP.md](ROADMAP.md), [RESEARCH_FRAMEWORK.md](RESEARCH_FRAMEWORK.md)는 잠정 구조이며 필요시 발전한다. 특정 전략, 지표, 데이터 공급자, AI 모델, 시스템 구조, 정량 합격선 미확정.

[YIR-001](research/YIR-001_RETURN_SOURCES_AI_EDGE.md) — 주식 수익 원천 및 AI 투자 가치: 대표 이론·실증·반례 탐색. 시장 위험/기업 가치 창출, 특성/정보·행동·구조적 원천, 순성과 관리의 구분. 한국 모멘텀/반전 관련 상충 근거 보존. 문헌상 LLM 분석의 가능성과 거래비용·순수익의 한계 확인. [통합 지식](knowledge/RETURN_SOURCES_AND_DECISIONS.md). 해당 회차에서는 자체 백테스트, 원천 데이터/권리 검증, 실제 투자 의사결정 검증 및 운용 미수행. 공개 재사용 자산(프렌치 데이터, Open Source Asset Pricing, Bessembinder 자료) 후보 발견; 코드·데이터 사용 조건·실행 미검증.

[YIR-002](research/YIR-002_INVESTMENT_METHODS_COMPARISON.md) — 대표 투자 방법의 실험 규칙·문헌·반례 비교: 가치·퀄리티·성장과 기대 변화, 횡단면 모멘텀/절대 추세/역추세, 실적 이벤트, 기술·거래량·수급/거시·자본 관리. 한국/미국의 상이한 증거와 롱숏/롱온리 혼동 방지, F-score의 한국·미국 연구 근거, 단기 반전의 비용, 변동성 관리 상충 결과. [통합 지식](knowledge/INVESTMENT_METHODS_AND_IMPLEMENTATION.md). JKP의 공통 국가별 롱숏 및 상·중·하 종목군 수익률 자료와 tidyfinance 재사용 후보 발견(사이트·문서 확인; 실제 다운로드/검산/이용권리 추가 확인 필요). 해당 회차에서는 자체 정량 실증, 실전 의사결정 및 운용 미수행.

[YIR-003](research/YIR-003_JKP_CROSS_MARKET_EVIDENCE.md) — 자체 집계 실증 수행. JKP 공식 manifest, 60개 ZIP 다운로드 및 검산 성공; 8개 신호×한국/미국×3 가중, 공통 155개월(2013-02~2025-12), 6개 장기 비교 354개월. 상하군−롱숏 차이 30,336건 검산 및 주 표본 16개 독립 계산 일치. 한국 B/M·F-score 및 시총가중 모멘텀, 미국 GP/AT·ROA 변화·회계 SUE·모멘텀 등 조건부 양의 시장 대비 관측. 반전의 최근 약화, 한국 모멘텀 동일가중 약화와 한국 GP/AT 최근 약화, 미국 가치 상충 보존. 주 표본 시장 대비 95% HAC 구간은 전부 0 포함, 순성과/실전 우위 미입증. USD excess 집계로 거래별 승률/PF·CAGR·MDD·실제 비용·개별주 주문·AI 증분 미검증. JKP CC BY-NC 4.0, 실제 운용 권리 미확정. 공개 raw 자료 미게시. [통합 지식](knowledge/INVESTMENT_METHODS_AND_IMPLEMENTATION.md).

[YIR-004](research/YIR-004_INDIVIDUAL_STOCK_DATA_FEASIBILITY.md) — 한국/미국 개별 종목 데이터 경로 및 정보 시점 검증. FSC 시세/상장종목 공식 문서 및 공공누리 조건 확인(시세 2020년부터 비수정 일봉, 다음 영업일 13시 이후; 실제 키 호출 미수행); DART 일괄재무 176개 파일 링크 목록 접근 성공, 실제 3개 ZIP 다운로드 오류. EDGAR Apple companyfacts/submissions 직접 접근 성공; 시점별 선택 진단에서 2022년 이후 종료 기간 동일 태그/단위/회계기간 34개 그룹 수치 변경, 코드와 결과 보존. OSAP 개별주 월별 특성 미리보기 45행/211필드, AV IBM 일봉 demo 100행 검사 성공. 전체 개별 종목 데이터·상폐·기업행동·권리·거래비용 미확보/전략 미검증. [통합 지식](knowledge/POINT_IN_TIME_STOCK_DATA.md).

[YIR-005](research/YIR-005_MARKET_TIMING_AND_FLOW.md) — 가격·거래량·수급 및 기술 신호 문헌·반례, 자체 일별 시장 timing 실증. JKP 한국·미국 일별 USD excess와 FF 미국 일별 총수익/현금 자료 3 ZIP 접근, 2000–25 주 표본 6,409/6,539/6,539일, 6규칙+보유×4구간×2지연×4비용 672행, prefix 및 scalar 검산. FF 10bp/lag2 모든 타이밍 CAGR 보유보다 낮음(보유 8.31%; SMA200 6.81%, 24.22% MDD vs 보유 54.57%; 동일노출 42.24%). RSI30/55 높은 완료구간 승률 79.31%·PF 3.40에도 CAGR 3.76%, 동일노출 고정 대비 큰 MDD; RSI+SMA 낮은 노출. 한국 JKP 돌파 평균 양의 증분은 비용/기간 의존, 희소 조합의 개별 구간 제외 나머지 단독 효과 불확실. JKP 정확 RF 미확보로 총수익 지표 미산출. 개별주·실제 ETF·수급·거래량·AI 직접 실증 및 권리/실거래 미수행. [통합 지식](knowledge/MARKET_TIMING_AND_TRADING_FLOW.md).

[YIR-006](research/YIR-006_SELECTION_TIMING_INTERACTION.md) — 종목선정×시장 게이트의 증분·원천 시점 감사. JKP 52 ZIP(23,289,114 bytes)·VW 팩터 상하군 차 213,656건 검산. 2013-02~2025-12 96 주 조합 및 총 1,584행 감도, 접두부·공분산 분해·스칼라 검산. 10/10bp 가정 VW C>A 0/96, C>시장 1/96, C>동일노출선정 35/96, 同노출 수익 향상+vol 감소 동시 0/96, 각 96가설군 Holm 보정 5% 유의 결과 없음. 일부 2000–12 조건부 효과가 이후 약화. 원천 공개 코드에서 다음달 초과수익 non-null에 따른 형성 전 필터 발견(배포 commit 동일성/실제 편향 크기 미확인); YIR-003/006 결과는 PIT 실전 검증 아님. JKP USD excess·가정 비용, CAGR/MDD/PF·실거래 미산출. [통합 지식](knowledge/SELECTION_TIMING_INTERACTION.md).

[YIR-007](research/YIR-007_EARNINGS_EXPECTATIONS_AND_SECTOR_DRIVERS.md) — 기업 실적과 기대·업종 가치 및 거시 빈티지. 8개 SEC companyfacts 38,301,935 bytes 직접 접근, 동일 NI 태그 유효 7개 기업 145건(2019–25), CAT 태그 공백 보존; 분기말 이전 공시 기반 예측 및 접두부·CSV 145건·원천 3건 검산. 자산 bp MAE 전년 기준/최근 변화 100%/50% 181.65/164.41/153.55, NVDA 제외 104.24/128.46/103.72. 일회성 JNJ 반례, 최신 공개 스냅샷 내 NI 라벨/전년 입력 변경 0/145(원 빈티지 검증 아님). NVDA guidance와 8-K, 현대차 연중 목표 및 실제 결과, 삼성 잠정/상세, BEA/BOK GDP 최초/수정 사례. 문헌·업종별 지표 구조 및 할인율/가격 내재 기대, 비용·시점 한계. 시장 컨센서스·개별주 가격 반응·순성과·투자전략 검증 미수행. [통합 지식](knowledge/EARNINGS_EXPECTATIONS_AND_SECTOR_DRIVERS.md).

[YIR-008](research/YIR-008_EARNINGS_EVENT_PRICE_REACTION.md) — 미국 7개/145개 분기 중 유일 8-K 2.02 연결 142건, 중복 3 제외, Yahoo 18 JSON/SEC 49 JSON/Naver 4 XML 실제 취득. 반응 종가와 이후 시가 체결 구분. 3,834 수치 별도 산식 검산. 시장 초과반응 양 71건 delayed 5일 net +1.140%, 50/71 승, PF2.40, 최악 -7.133%, gross SPY/업종차 +0.879/+0.328%p; 비용 차감 후 업종 대비 여유 작음. 142건 전체 delayed 20일 업종차 -0.243%p. 한국 5개 사례 Naver 별도 계산, Yahoo 현대차 결측/불일치 직접 발견. 4회 NVDA 회사 전망 상회에도 반응 혼재, 이전 가이던스와 현재 consensus 별개. 소표본·생존/시점/상관·다중탐색 위험, 실제 포트폴리오·OOS·권리 미검증; raw 미게시. [통합 지식](knowledge/EARNINGS_EXPECTATIONS_AND_SECTOR_DRIVERS.md).

[YIR-009](research/YIR-009_EARNINGS_SIGNAL_MATCHED_CONTROL.md) — 기존 142건 재계산(710수치 일치), 별도 미국 7기업/195건(신규 10 Yahoo JSON·12 SEC JSON), 고정 5일 규칙 및 매칭 비2.02일 대조. 새 양의 반응 106건 net +0.002%, PF1.002, 업종차 약0; 기존 +1.140%. 유사일 매칭 기존45/신규72건 순수익 차 +1.066/-1.088%p, 업종초과수익 차 +0.369/-0.513%p. 신규 음수 기간·감도·한 종목 제외 유지. 신규 비Q4 유사표본 141건 양80 net -0.044%, 기존 넓은 202건 양99 net +0.419%·업종차 -0.097%; 매칭 업종차 -0.711/-0.048%p. 별도 789 매칭 행 14,202 수치 검산. 단순 실적 상대반응 규칙 보류; 모집 편향·실제 surprise·PIT·권리·실전 포트폴리오 미검증. [통합 지식](knowledge/EARNINGS_EXPECTATIONS_AND_SECTOR_DRIVERS.md).

[YIR-010](research/YIR-010_CAPITAL_ALLOCATION_AND_REBALANCING.md) — 6 ETF/1 지수 Yahoo 7 JSON actual access, 1,320 정적+66 동적 평가, 별도 120경로 478,360 wealth 및 동적24 수치 검산. 미국 2008–25 4,530 관측 결측0, 한국 2011–25 3,656 공통 관측/기준29세션 결측, 신규 Naver 403; 한국 탐색적. 미국 금융위기 포함 주식100 CAGR10.964/MDD-52.343%, 60/40 단기 7.449/-33.160%, 60 B40 8.284/-29.259%; 2022 US 60/40 단기 vs 국채 기간수익 -10.405/-17.035%. 공통 2011–25 US/KR 60/40 단기 CAGR9.098/5.917%, MDD-20.443/-21.967%. US 10% 동적 목표 2008–25 평균E70.063% CAGR7.752/MDD-23.871 vs 동노출 고정8.291/-39.303, 최근·한국 불안정, 동적 규칙·비중 확정 없음. 현지 통화/거래비용 가정, 실제 체결/세금/FX·데이터 권리 미검증. [통합 지식](knowledge/CAPITAL_ALLOCATION_AND_RISK.md).

## 다음 작업
잠정 우선: [YIR-010 §9](research/YIR-010_CAPITAL_ALLOCATION_AND_REBALANCING.md#9-잠정-후속-연구). 연구의 저비용·단순 자본배분 대조 기준을 확보. 다음에는 종목선정과 복합 기간 전략의 포트폴리오 단위 기여, 개별주 집중/동시포지션·시장/업종 노출 및 현금·위험 한도의 시나리오, 선정 대비 증가한 복리·위험 조건을 비교할 가치가 있다. 단순 실적 5일 규칙/동적 변동성 목표 재최적화는 현재 보류. 실제 실적 기대 빈티지 및 업종·거시·수급 신호 별도 후보. 한국 신뢰 원천, 미국 역사적 종목군/상폐·권리/시점과 거래비용·세금·FX 병목 지속. 방향 적응적으로 재검토, 필요 시 Codex/Claude Code 활용. 실제 계좌 연동·주문·유료 계약·권리 미확정 데이터 운용 미승인.

## 보존
archive/v1은 이전 원격 main(4a33d1822860913dd396aef80bc0cacf205f8aac)을 보존한다. 이전 Codex 로컬 미푸시 작업은 이 보존 범위에 포함되지 않으며 별도 백업해야 한다. 기존 연구는 선택적 참고 자료다.

## 재개
README.md, AGENTS.md 및 이 문서를 읽고 사용자 요청에 따라 진행한다. 관련 로드맵·프레임워크·지식·연구만 찾아 읽는다.
