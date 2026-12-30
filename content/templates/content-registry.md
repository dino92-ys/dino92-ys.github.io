# 콘텐츠 문서 대장

## 대장 사용 규칙

- 이 대장은 공개 페이지가 아닌 관리 기록입니다.
- `관리 ID`는 고유 식별자이고, `전체 순번`은 이 기준 아래 등록한 순서입니다.
- [Learning 교재](./content-management.md#learning-단원-등록과-공개)는 완성한 단원을 로컬 초안으로 저장할 때만 `LRN-NNN`과 전체 순번을 부여하고 유형을 `교재`로 적습니다. 예정 단원과 개인 학습 기록은 등록하지 않습니다. 미공개 단원의 행은 로컬에만 둡니다.
- `Git 최초 반입일`은 이 저장소에서 처음 확인된 날짜일 뿐 원문 작성일이 아닙니다.
- `LEG-*`는 원문 작성일과 순서를 확인하기 전의 임시 ID입니다.

## 신규 기준 적용 문서

| 전체 순번 | 관리 ID | 유형     | 표시 제목                                                                   | 최초 작성일 | 최종 수정일 | 상태 | 현재 경로                                                                   | 공개 URL                                           |
| --------- | ------- | -------- | --------------------------------------------------------------------------- | ----------- | ----------- | ---- | --------------------------------------------------------------------------- | -------------------------------------------------- |
| 001       | PRJ-001 | 프로젝트 | Fashion-MNIST 이미지 분류: CNN으로 10개 의류 클래스 분류                    | 2026-09-02  | 2026-09-02  | 초안 | `content/projects/prj-001-fashion-mnist-cnn-20260902/`                      | `/projects/fashion-mnist-cnn`                      |
| 002       | PRJ-002 | 프로젝트 | Titanic 생존 예측: EDA 기반 특징 공학 실습과 검증 한계                      | 2026-09-03  | 2026-09-03  | 초안 | `content/projects/prj-002-titanic-eda-feature-engineering-20260903/`        | `/projects/titanic-eda-feature-engineering`        |
| 003       | PRJ-003 | 프로젝트 | Spaceship Titanic 이송 예측: 저장된 실행 기록과 재현성 한계                 | 2026-09-03  | 2026-09-03  | 초안 | `content/projects/prj-003-spaceship-titanic-transport-prediction-20260903/` | `/projects/spaceship-titanic-transport-prediction` |
| 004       | PRJ-004 | 프로젝트 | 쿠키 매장의 사전 주문을 출고일별 준비 수량으로 집계하기                     | 2026-12-09  | 2026-12-10  | 공개 | `content/projects/prj-004-cookie-order-summary-20261209/`                   | `/projects/cookie-order-summary`                   |
| 005       | NTE-001 | 노트     | 색인을 다시 만들었을 때 무엇을 비교할까                                     | 2026-12-10  | 2026-12-14  | 공개 | `content/notes/AI/nte-001-compare-rebuilt-index-20261210.md`                | `/notes/ai/compare-rebuilt-index`                  |
| 006       | NTE-002 | 노트     | 한국어 검색에서 짧은 접두사 하나가 중요한 이유                              | 2026-12-10  | 2026-12-14  | 공개 | `content/notes/AI/nte-002-korean-negation-prefix-tokens-20261210.md`        | `/notes/ai/korean-negation-prefix-tokens`          |
| 007       | NTE-003 | 노트     | 예상 밖의 검색 토큰은 어느 단계에서 생겼을까                                | 2026-12-10  | 2026-12-14  | 공개 | `content/notes/AI/nte-003-trace-unexpected-search-tokens-20261210.md`       | `/notes/ai/trace-unexpected-search-tokens`         |
| 008       | NTE-004 | 노트     | Kiwi 사용자 사전 점수에 따라 단어 경계가 어떻게 달라질까                    | 2026-12-10  | 2026-12-14  | 공개 | `content/notes/AI/nte-004-kiwi-user-dictionary-score-20261210.md`           | `/notes/ai/kiwi-user-dictionary-score`             |
| 009       | NTE-005 | 노트     | 평가 기준을 통과한 것과 실제 적용한 것은 별개였다                           | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/AI/nte-005-retrieval-adoption-20261215.md`                   | `/notes/ai/retrieval-adoption`                     |
| 010       | NTE-006 | 노트     | 한 검색 방식의 점수를 다른 방식에도 잘못 옮겼다                             | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/AI/nte-006-misattributed-search-score-20261215.md`           | `/notes/ai/misattributed-search-score`             |
| 011       | NTE-007 | 노트     | 검색 정답 세트와 답변 비교 문항을 따로 정리한 이유                          | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/AI/nte-007-retrieval-and-answer-evaluation-20261215.md`      | `/notes/ai/retrieval-and-answer-evaluation`        |
| 012       | NTE-008 | 노트     | 같은 질문으로 검색을 평가할 때 색인도 함께 확인했다                         | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/AI/nte-008-same-queries-different-indexes-20261215.md`       | `/notes/ai/same-queries-different-indexes`         |
| 013       | NTE-009 | 노트     | 부트스트랩 신뢰구간을 읽을 때는 표본을 다시 뽑는 단위를 확인했다            | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/math-stats/nte-009-bootstrap-sampling-unit-20261215.md`      | `/notes/math-stats/bootstrap-sampling-unit`        |
| 014       | NTE-010 | 노트     | 평가용 질문은 실제 사용자의 질문을 얼마나 대표할까                          | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/AI/nte-010-representative-queries-20261215.md`               | `/notes/ai/representative-queries`                 |
| 015       | NTE-011 | 노트     | 검색 평가에서 천장 효과가 나타나는 이유는 무엇일까                          | 2026-12-15  | 2026-12-15  | 공개 | `content/notes/AI/nte-011-retrieval-ceiling-effect-20261215.md`             | `/notes/ai/retrieval-ceiling-effect`               |
| 016       | NTE-012 | 노트     | 하위 이슈는 결과물이 남는 단위로 나눴다                                     | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/tools/nte-012-issue-deliverables-20261216.md`                | `/notes/tools/issue-deliverables`                  |
| 017       | NTE-013 | 노트     | 검색 과정을 설명할 때 색인을 먼저 소개하는 이유                             | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/AI/nte-013-explain-index-first-20261216.md`                  | `/notes/ai/explain-index-first`                    |
| 018       | NTE-014 | 노트     | 청킹과 토큰화, 임베딩은 각각 무엇을 정할까                                  | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/AI/nte-014-chunk-token-embedding-20261216.md`                | `/notes/ai/chunk-token-embedding`                  |
| 019       | NTE-015 | 노트     | 청크와 벡터의 행 수가 같아도 순서는 따로 확인해야 한다                      | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/AI/nte-015-vector-row-order-20261216.md`                     | `/notes/ai/vector-row-order`                       |
| 020       | NTE-016 | 노트     | 임베딩 입력의 토큰 제한과 프롬프트 근거의 글자 수 제한은 다르다             | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/AI/nte-016-embedding-prompt-limits-20261216.md`              | `/notes/ai/embedding-prompt-limits`                |
| 021       | NTE-017 | 노트     | LLM 답변에 사용할 숫자를 코드로 계산하는 이유                               | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/AI/nte-017-llm-number-calculation-20261216.md`               | `/notes/ai/llm-number-calculation`                 |
| 022       | NTE-018 | 노트     | 형태소 분석만으로 같은 의미의 단어를 함께 검색할 수 있을까                  | 2026-12-16  | 2026-12-16  | 공개 | `content/notes/AI/nte-018-morphology-synonyms-20261216.md`                  | `/notes/ai/morphology-synonyms`                    |
| 023       | NTE-019 | 노트     | IDF는 낱말의 중요도가 아니라 드문 정도를 잰다                               | 2026-12-21  | 2026-12-21  | 공개 | `content/notes/AI/nte-019-idf-measures-rarity-20261221.md`                  | `/notes/ai/idf-measures-rarity`                    |
| 024       | NTE-020 | 노트     | 검색 실험의 결과를 보기 전에 판단 기준을 정해야 하는 이유                   | 2026-12-23  | 2026-12-23  | 공개 | `content/notes/AI/nte-020-retrieval-success-criteria-20261223.md`           | `/notes/ai/retrieval-success-criteria`             |
| 025       | NTE-021 | 노트     | 검색 결과에서 사라진 문서는 처음부터 검색되지 않은 걸까, 순위에서 밀린 걸까 | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-021-retrieval-vs-demotion-20261228.md`                | `/notes/ai/retrieval-vs-demotion`                  |
| 026       | NTE-022 | 노트     | 검색 설정이 달라도 질의 임베딩을 재사용할 수 있는 조건                      | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-022-query-embedding-cache-20261228.md`                | `/notes/ai/query-embedding-cache`                  |
| 027       | NTE-023 | 노트     | 검색 색인이 바뀌면 기존 설정의 답변도 다시 만들어야 하는 이유               | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-023-regenerate-baseline-answers-20261228.md`          | `/notes/ai/regenerate-baseline-answers`            |
| 028       | NTE-024 | 노트     | 문서에 적용 대상을 표시해도 질문에서 그 대상을 놓칠 수 있다                 | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-024-metadata-query-terms-20261228.md`                 | `/notes/ai/metadata-query-terms`                   |
| 029       | NTE-025 | 노트     | 자동 검사 통과율로 줄이려는 오류가 감소했는지 알 수 있을까                  | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-025-target-error-metrics-20261228.md`                 | `/notes/ai/target-error-metrics`                   |
| 030       | NTE-026 | 노트     | 문제를 발견한 평가 문항으로 개선 효과까지 검증해도 될까                     | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-026-reusing-evaluation-queries-20261228.md`           | `/notes/ai/reusing-evaluation-queries`             |
| 031       | NTE-027 | 노트     | 여러 LLM 채점기가 같은 판단을 내리면 신뢰할 수 있을까                       | 2026-12-28  | 2026-12-28  | 공개 | `content/notes/AI/nte-027-llm-judge-agreement-20261228.md`                  | `/notes/ai/llm-judge-agreement`                    |
| 032       | NTE-028 | 노트     | 한쪽 채점이 누락된 문항을 양쪽 평가에서 제외하는 이유                       | 2026-12-29  | 2026-12-29  | 공개 | `content/notes/math-stats/nte-028-paired-evaluation-20261229.md`            | `/notes/math-stats/paired-evaluation`              |
| 033       | NTE-029 | 노트     | 신뢰구간 전체가 음수여도 비열등성 기준을 통과할 수 있는 이유                | 2026-12-29  | 2026-12-29  | 공개 | `content/notes/math-stats/nte-029-noninferiority-margin-20261229.md`        | `/notes/math-stats/noninferiority-margin`          |
| 034       | NTE-030 | 노트     | RRF에서 상위에 있던 문서가 최종 검색 결과에서 빠지는 이유                   | 2026-12-29  | 2026-12-29  | 공개 | `content/notes/AI/nte-030-ranking-after-rrf-20261229.md`                    | `/notes/ai/ranking-after-rrf`                      |
| 035       | NTE-031 | 노트     | 질문 수를 늘리면 독립적인 평가 표본도 늘어날까                              | 2026-12-30  | 2026-12-30  | 공개 | `content/notes/math-stats/nte-031-questions-and-samples-20261230.md`        | `/notes/math-stats/questions-and-samples`          |

## 기존 블로그 문서: 원문 작성일·순서 확인 대기

| 임시 ID     | 표시 제목                                            | Git 최초 반입일 | 현재 경로                                                | 상태                  |
| ----------- | ---------------------------------------------------- | --------------- | -------------------------------------------------------- | --------------------- |
| LEG-BLG-001 | AWS certified-cloud-practitioner                     | 2026-03-26      | `content/blog/AWS certified-cloud-practitioner.md`       | 원문 작성일 확인 필요 |
| LEG-BLG-002 | AWS EC2 Ubuntu 설정                                  | 2026-03-26      | `content/blog/AWS EC2 설정.md`                           | 원문 작성일 확인 필요 |
| LEG-BLG-003 | AWS SAP                                              | 2026-03-26      | `content/blog/AWS SAP 정리.md`                           | 원문 작성일 확인 필요 |
| LEG-BLG-004 | ETL에서 ELT로의 변화                                 | 2026-03-26      | `content/blog/ETL을 넘은 ELT.md`                         | 원문 작성일 확인 필요 |
| LEG-BLG-005 | Fundamentals of Data Engineering                     | 2026-03-26      | `content/blog/Fundamentals of data Engineering.md`       | 원문 작성일 확인 필요 |
| LEG-BLG-006 | Kafka                                                | 2026-03-26      | `content/blog/Kafka.md`                                  | 원문 작성일 확인 필요 |
| LEG-BLG-007 | MacOS Docker로 Hadoop 구축                           | 2026-03-26      | `content/blog/MacOS Hadoop 구축.md`                      | 원문 작성일 확인 필요 |
| LEG-BLG-008 | MySQL Buffer Pool 초과로 DB가 내려간 장애 트러블슈팅 | 2026-08-24      | `content/blog/MySQL_Buffer_Pool_초과_장애_트러블슈팅.md` | 원문 작성일 확인 필요 |
| LEG-BLG-009 | WSL 하둡 설치                                        | 2026-03-26      | `content/blog/WSL 하둡 설치.md`                          | 원문 작성일 확인 필요 |
| LEG-BLG-010 | 네트워크                                             | 2026-03-26      | `content/blog/네트워크 기본.md`                          | 원문 작성일 확인 필요 |
| LEG-BLG-011 | Ⅴ-1. 데이터 모델링 개요                              | 2026-03-26      | `content/blog/데이터모델링개요.md`                       | 원문 작성일 확인 필요 |
| LEG-BLG-012 | 데이터베이스 저장 영역 구조                          | 2026-03-26      | `content/blog/데이터베이스 저장 영역 구조.md`            | 원문 작성일 확인 필요 |
| LEG-BLG-013 | 데이터파이프 라인 관련                               | 2026-03-26      | `content/blog/데이터파이프라인이란.md`                   | 원문 작성일 확인 필요 |
| LEG-BLG-014 | 데이터 파이프라인이란?                               | 2026-03-26      | `content/blog/삼성SDS_기고글_데이터파이프라인.md`        | 원문 작성일 확인 필요 |
| LEG-BLG-015 | 용어 정리                                            | 2026-03-26      | `content/blog/용어정리.md`                               | 원문 작성일 확인 필요 |
| LEG-BLG-016 | 운영체제                                             | 2026-03-26      | `content/blog/운영체제 기본.md`                          | 원문 작성일 확인 필요 |
| LEG-BLG-017 | 일일 알고리즘 체크                                   | 2026-03-26      | `content/blog/일일 알고리즘 체크.md`                     | 원문 작성일 확인 필요 |
| LEG-BLG-018 | 친절한 SQL                                           | 2026-03-26      | `content/blog/친철한 SQL.md`                             | 원문 작성일 확인 필요 |
| LEG-BLG-019 | 하둡이 떠오른 이유                                   | 2026-03-26      | `content/blog/하둡이 떠오른 이유.md`                     | 원문 작성일 확인 필요 |

## 기존 노트 문서: 원문 작성일·순서 확인 대기

| 임시 ID     | 표시 제목               | Git 최초 반입일 | 현재 경로                                           | 상태                  |
| ----------- | ----------------------- | --------------- | --------------------------------------------------- | --------------------- |
| LEG-NTE-001 | InnoDB Buffer Pool      | 2026-08-24      | `content/notes/database/InnoDB_Buffer_Pool.md`      | 원문 작성일 확인 필요 |
| LEG-NTE-002 | 대용량 INSERT 배치 처리 | 2026-08-24      | `content/notes/database/대용량_INSERT_배치_처리.md` | 원문 작성일 확인 필요 |

## 번호 미부여 폴더 안내 페이지

| 표시 제목            | 경로                                | 상태                       |
| -------------------- | ----------------------------------- | -------------------------- |
| About Me             | `content/index.md`                  | 안내 페이지                |
| 블로그               | `content/blog/index.md`             | 안내 페이지                |
| 프로젝트 포트폴리오  | `content/projects/index.md`         | 안내 페이지                |
| AI 용어 및 개념 정리 | `content/notes/AI/index.md`         | 안내 페이지                |
| 수학/통계 기초       | `content/notes/math-stats/index.md` | 안내 페이지                |
| 도구 사용법          | `content/notes/tools/index.md`      | 안내 페이지                |
| 데이터베이스         | `content/notes/database/index.md`   | YAML frontmatter 수정 필요 |

## 변경 기록

| 날짜       | 변경                                | 이유                                                                                         |
| ---------- | ----------------------------------- | -------------------------------------------------------------------------------------------- |
| 2026-09-02 | 관리 기준과 초기 대장 생성          | 신규 문서의 번호·작성일·표시 제목·URL을 분리해 관리                                          |
| 2026-12-10 | 공개 절차를 README로 일원화         | 로컬 검증과 실제 배포를 구분해 공개 상태를 기록                                              |
| 2026-12-10 | 파일명·폴더명의 관리 번호 위치 정정 | 기존 템플릿과 예시의 번호·주제·날짜 순서를 정확히 설명                                       |
| 2026-12-11 | 하루 메모로 TID·TIL 정리 방식 추가  | 업무 메모를 한 번 가져와 업무 일지 기입용과 TIL 기입용을 함께 정리                           |
| 2026-12-11 | 하루 메모 정리 기준 보완            | TID 표의 부모·하위 이슈 행과 결과·근거 칸 작성법, TIL 추가 후보와 원래 항목별 처리 표를 정함 |
| 2026-12-14 | 기술 태그 기준과 지식 그래프 설계   | 글에 직접 붙일 태그와 개념 간 관계를 구분하고 공개 글의 중복 집계를 방지하기 위함            |
| 2026-12-14 | 기술 태그 사전 도입                 | [사전](./tag-dictionary.md)에 표기와 근거를 모아 태그 중복과 집계 오류를 예방                |
| 2026-12-14 | PRJ-004 공개 상태 정정              | 운영 사이트에서 고정 주소의 연결 대상과 실제 본문을 확인해 대장에 반영                       |
| 2026-12-14 | 기술 태그 사전에 참조 트리 추가     | 위키백과와 분야별 분류표를 대조해 대표 경로를 정하고 여러 분야에서 쓰는 기술을 한 번만 등록  |
| 2026-12-14 | 기술 분류와 사용 관계 확정          | 작성자가 확인한 분류 11개와 사용 관계 4개로 공개 글을 탐색하도록 기술 그래프에 반영          |
| 2026-12-14 | 글 유형 선택과 연결 기준 정리       | 중심 질문으로 글을 분류하고 프로젝트 진행 상태와 기능별 검증 수준, 글 공개 여부를 구분       |
| 2026-12-14 | TID·TIL 정리와 초안 저장 절차 정리  | 하루 메모와 개별 관찰에서 문안을 만들고, 선택한 글만 중복·공개 범위를 재확인해 저장          |
| 2026-12-15 | TID 이슈별 통합과 정렬 기준 보완    | 같은 날 같은 이슈의 작업과 결과·근거를 한 행에 모아 이슈 계층과 당일 종료 시점의 상태를 반영 |
| 2026-12-16 | TIL 선정·학습·작성·검토 기준 보완   | 확인한 배움과 추가 후보를 구분하고 업무 메모 없이도 관찰과 근거를 이해하도록 개선            |
| 2026-12-17 | 문안 확인·저장 결과·공개 절차 정리  | 여러 단계를 함께 요청할 때 작성자 확인 시점과 저장 결과 안내, 사이트 공개 범위를 명확히 함   |
| 2026-12-18 | Learning 교재 유형과 등록 기준 추가 | 완성한 단원만 등록하고 공개 목차의 학습 순서와 문서 등록 순서를 구분함                       |
| 2026-12-30 | TIL과 개념 노트 연결 기준 추가      | TIL에 배움과 근거를 남기고 여러 글에서 같은 개념 설명을 찾아볼 수 있도록 함                  |
