---
title: "검색 색인이 바뀌면 기존 설정의 답변도 다시 만들어야 하는 이유"
doc_id: "NTE-023"
date: 2026-12-28
created: 2026-12-28
modified: 2026-12-28
permalink: "/notes/ai/regenerate-baseline-answers"
aliases: []
tags:
  - TIL
  - IR
  - RAG
draft: false
---

검색 증강 생성(RAG) 시스템에서 검색 방식을 변경했을 때 답변 품질이 어떻게 달라지는지 비교하려면 기존 설정의 답변도 같은 색인에서 다시 만들어야 할 수 있다.

RAG에서는 검색된 문서가 답변을 생성하는 근거로 사용된다. 색인에 포함된 문서가 달라지면 같은 질문과 검색 설정을 사용해도 답변의 근거가 달라질 수 있다.

가령 다음과 같이 비교한다고 가정해 보자.

| 비교 대상   | 검색 설정 | 검색 색인   |
| ----------- | --------- | ----------- |
| 기존 답변   | A         | 이전 색인   |
| 새로운 답변 | B         | 새로운 색인 |

이 경우 검색 설정과 색인이 동시에 달라졌다. 답변 품질에 차이가 발생하더라도 어느 변경이 영향을 주었는지 구분하기 어렵다.

검색 설정 변경의 영향을 확인하려면 기존 설정 A와 새로운 설정 B를 모두 같은 색인에서 실행하고, 질문과 답변 생성 조건도 동일하게 맞춰야 한다.

또한 LLM은 같은 입력에도 다른 답변을 생성할 수 있으므로 반복 측정을 통해 결과가 얼마나 달라지는지 살펴볼 필요가 있다. 반복 측정만으로 서로 다른 실험 조건의 영향을 제거할 수는 없다.

## 관련 글

- [검색 정답 세트와 답변 비교 문항을 따로 정리한 이유](./nte-007-retrieval-and-answer-evaluation-20261215.md)
- [같은 질문으로 검색을 평가할 때 색인도 함께 확인했다](./nte-008-same-queries-different-indexes-20261215.md)

## 참고 자료

- [Microsoft Learn · Large language model end-to-end evaluation](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase) (2026-12-28 확인)
