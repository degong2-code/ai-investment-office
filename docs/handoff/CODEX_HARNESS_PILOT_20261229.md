# Codex 연구 실행 체계 — 최소 pilot (2026-12-29)

## 현 상태와 목적
프로젝트의 목적은 좋은 투자 판단이지 에이전트 수/자동화/문서량이 아니다. Codex 환경에서도 동일한 결정·근거·검증·인계를 반복 가능하게 한다. 구현된 것은 읽기 전용 baseline 검사 및 단위 테스트, 프로젝트 범위 연구 스킬 초안, 독립 복원 절차다. 실행 환경의 실제 skill discovery, web/data/tool 접근 또는 runtime 성능은 대상 Codex에서 확인해야 한다. 제품 전략·현행 연구 우선순위는 불변.

## 역할 분리
| 요소 | 현재 구현/정책 | 다음 검증 |
|---|---|---|
| AGENTS.md | 프로젝트 공통 지침과 정본 링크 | 새 세션에서 적용 범위 및 요구 보존 |
| .agents/skills/ai-iv-research-round | 회차 실행 workflow 초안, 기존 UDRP·운영 표준 참조 | 실제 discovery/명시 호출 및 동작 |
| tools/handoff_preflight.py | read-only 선정 파일 baseline blob·Git ancestor·현재 존재/변경 확인 | 대상 환경 실행; 현재 문서 의미/현재 연구 결과의 사실성은 별도 독립 읽기 |
| 기존 연구 코드·사전등록·집계 | 수정 없이 보존 | 원천 접근/권리·PIT 확보 시 재현, 계산과 실측 구별 |
| hooks 및 장시간 goal | 도입 후보, 미활성 | 사용 환경 지원/권한, 수동 수행 대비 오류/가치 측정 후 승인된 범위만 적용 |
| 연구/저장 | 기존 CURRENT_STATE, INDEX, RESEARCH_LESSONS, Git 이력 | 매 회차 실제 의사결정 증분과 중단조건 기록 |

## 비교 pilot (이관 성공 후)
세 개의 동일 입력·자료 조건의 과제 유형: (1) A 기업 원문/PIT와 가격 반응 논리, (2) B 고급 복합 신호의 사전등록·실증 설계 및 실패조건, (3) R 데이터 게이트/위험·검증 감사. 수동 기존 기준 vs 저장소 스킬+검사 체계를 비교. 실제 새 증거 없는 동일 결과를 성공으로 부르지 않는다. 연구 종류별로 실제 우선 결정에 따라 선택하고, 권리/시점 게이트가 실패하면 해당 범위만 보류.

각 회차는 사용자 확정 요구 누락/오판, 근거 직접 조회·재현 가능성, 결론/의사결정 증분, 시간·재작업·토큰(노출되는 경우), 오류/불필요 반복을 기록한다. 시간/토큰은 동일 범위에서만 비교하고 추정은 표시. 공통 하드 게이트 훼손이나 중요 오류 발생 시 자동화 확대 중단/수동으로 복귀. 연구 스킬 개선 시 변경 전후 동작·근거·실패 기록을 남긴다. 결과가 부족하면 보류/폐기하며 자동화 유효성 수치나 투자 성과를 미리 확정하지 않는다.

장시간 실행은 대상 Codex가 지원하는 경우에도 finite goal, 범위, 시간/비용/권한, 중단조건, 사용자 확인이 필요한 사항을 먼저 정한다. 무제한 자기변경, 자동 주문, API 인증/키/유료 호출, 훅 신뢰·설치 설정 변경을 기본 수행하지 않는다. 별도 승인 전 활성화 금지.

공식 문서 확인 경로(2026-12-29 준비 시 참조):
- https://learn.chatgpt.com/docs/agent-configuration/agents-md
- https://learn.chatgpt.com/docs/build-skills
- https://learn.chatgpt.com/docs/hooks
- https://learn.chatgpt.com/docs/long-running-work
- https://learn.chatgpt.com/docs/environments/modes
- https://openai.com/index/harness-engineering/

대상 플랫폼에서 기능 이름·모델·지원 범위 및 최신 문서를 재확인한다.
