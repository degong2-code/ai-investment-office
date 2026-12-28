# AI IV 활성 연구 개선 원장 — v0.1 (2026-12-28)
[검증](AI_INVESTMENT_OFFICE_RESEARCH_SELF_IMPROVEMENT_R0SL1_v0.1_20261228.md) · 연구 절차 시험 적용. 변경 이유·근거·적용 범위·후속 효과를 짧게 쓴다. 시장 전략 채택 원장이 아니다. 이전 기록은 Git 이력에 남고, 무효화/대체 이유로 상태를 변경한다. 사용자 확정 안전/권리·A/B/R·시점·실거래 승인 요구는 절감 대상 아님.

| ID/상태 | 재사용할 교훈 / 문제에 맞는 trigger | 예방 조치 및 검증 |
|---|---|---|
| SL-01 시험 채택 | S2/S3/S4 같은 역사파일 111 references/63 unique; 새 종목과 새 시간 자료 혼동 위험 | 동일 pin/sha/정의/권리 재사용, dataset lineage 비교; 기간·표본/OOS 분리; 약간 다른 파일은 동일 원천/브랜드·기간 추가 감사. 새로운 미래 기간이어도 자동 확증 금지. |
| SL-02 시험 채택 | S5A filename vs 헤더 53/100 mismatch, 10 missing, 3 conflicts, 5 저coverage일 | 대량 읽기 앞서 header/calendar/sha probe; 전체 검사·quarantine 및 missing/duplicate 검증, 정상화/보간으로 덮지 않기. 데이터가 유효한 범위 진단 허용. |
| SL-03 시험 채택 | S5A 26/26 가용=100%이나 시장 모집단 ~1%; future missing 18.02% | 사전 정의 모집단 대비 절대 수와 비율, 시장/date별 denominator, signal-time vs outcome availability 분리. 실제 거래 가능성 독립 확인. |
| SL-04 유지/강화 | S4 462 사전+132 사후, R1-A3 holdout 피드백·Sugeupan validation 재선별 | 시도 수/변경근거·검증 접근 원장. D/V/C/F, 소비된 C 재사용시 개발용, 종목/시기 겹침 purge, 진정한 미래 실측 별도. |
| SL-05 유지/강화 | R1-A3 698 actions 중 379 관망, 4 zero; XR2A 독립 sleeve·현금 and CAGR | 실제 체결/관망/거절·0수량 분리, 거래승률 vs 기간방향/target보다 손익비·비용·낙폭/현금 별도. |
| SL-06 유지 | M1a 최초/수정 발표의 독립 사건, 동일 패키지 release_group | 최초/수정·정정 이벤트별 as-of, 같은 release 한 수익률 중복 금지, normalized actual publication timestamp 검증. |
| SL-07 조건부 보류 | DVC/MLflow/Pandera 중복/운영비용 | Git+JSON 및 간단한 감사 우선. 실제 local pipeline/queue/실험 관리 요구 및 설치 승인 시 대안 재검토. |
| SL-08 시험 채택 | 긴 CURRENT_STATE와 과거 ‘다음’ 문구 중복 | 현재 상태는 열린 결정·게이트만, INDEX/고정 보고서/이전 SHA 상세 보존. 다음 3 회차에서 인계 누락과 조회 감소/재작업 실측, 누락 발생 시 복원. |

## 후속 실험 기록
- R0-SL1: 메타데이터 5개 실자료 기록 재집계 15/15, synthetic 14/14, repeat 동일. 이전 보고서에는 오류가 이미 적시되어 있었음; 신규 오류 탐지의 전향 실측/시간절감은 아직 없음.
- 다음 적용 회차 기록 형식(관련 항목만): 회차/ID, trigger와 실제 발생 여부, 비교 방식, 실제 관측·재작업/비용(측정된 것만), 오탐/누락·상태 및 되돌릴 조건. 변경 없으면 ‘변경 없음’. 최소 3개 서로 다른 회차 후 운영표준의 불필요한 부담 및 효과 재평가. 

- S5B (trial 1/3): SL-01 동일 pin/63 unique 기존 SHA, 0 신규 시기/종목; SL-02 3 probe+63 SHA·5 invalid/9 gap/119 known, DOW/short DD 사전 표본 점검; SL-03 64/63/62 및 872→782 분모; SL-04 prereg 32, 후행 추가0; SL-05 VCP2 후보782 vs 체결722~729, 현금 비중 기록; SL-08 현재 목표/게이트 중심 기록. 기존 발견의 재확인, 효율·시간 절감/신규 오류 발견 확증0, 인계 누락 효과 미측정. 목표 우선 게이트 사용자 확정, 별도 성능 주장 없음. 다음 두 다른 회차 검증 유지.

- SF1 (trial 2/3): 새 academic source 4/4 blobs, 3 grids 507+84개월; SL-02 preflight raw 202312 vs paper end201612 → 성과 계산 전 locked amendment(2017–23 chronological same-vintage, not forward); SL-03 75 cells×591 months·96 overlapping policies, trade 승률 미계산; SL-04 no post-outcome params/secondary separately; SL-05 cash months/target exposure/monthend MDD; SL-08 [요구 원장](../investment-strategies/STRATEGY_DECISION_REQUIREMENTS_v0.1.md)과 compact state. 외부 thesis full-window valid universe/same-bar stop 반례 발견, 운영 방법의 인과 품질/시간 절감 효과 미측정. 다음 1개 다른 연구 trial 유지.

- SF2 (trial 3/3): new independent source ledger (not independently audited each company), SL-02 header revealed later accession, SHA verified and 1,122/1,122 timing failures excluded from forecast; SL-03 498→395/361 issuers, 0 predictive eligible; SL-04 locked conditions in session before results, no parameter retuning; SL-05 no trades/returns; SL-06 real original SEC Apple vs later comparative 7 values same, do not equate repeated comparison or revision; SL-08 lifecycle docs compact/pinned. 3 trial review: retain lightweight provenance·denominator·point-in-time/rights·predefined test gates; observed source defects prevent false claims, not quantified causal time/quality gain. No operational trial evidence for mandatory experiment manager/deeper bureaucracy; continue SL-07 defer. No additional repetitive preflight if verified pin and task unchanged; never remove historical availability/rights and user safety gates. No strategy performance upgrade.
