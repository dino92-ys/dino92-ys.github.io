---
title: "자동 검사 통과율로 줄이려는 오류가 감소했는지 알 수 있을까"
doc_id: "NTE-025"
date: 2026-12-28
created: 2026-12-28
modified: 2026-12-28
permalink: "/notes/ai/target-error-metrics"
aliases: []
tags:
  - TIL
draft: false
---

답변 품질의 개선 여부를 평가하기 전에 기존 자동 검사가 실제로 줄이려는 오류를 탐지할 수 있는지 의문이 생겼다.

가상의 쇼핑몰 챗봇에서 품절된 상품을 추천하는 문제를 개선하려 한다고 가정해 보자.

기존 자동 검사는 다음 항목을 확인한다.

- 상품명이 포함되어 있는가?
- 상품 링크가 유효한가?
- 가격 표기가 올바른가?

품절된 상품이라도 상품명과 링크, 가격이 올바르면 모든 검사를 통과할 수 있다.

이 상태에서 자동 검사 통과율이 높아져도 품절 상품을 추천하는 오류가 줄었는지는 알 수 없다.

개선 여부를 확인하려면 추천한 상품의 재고 상태를 실제로 대조하고, 품절 상품을 추천한 답변의 비율을 측정해야 한다.

기존 자동 검사 통과율은 변경으로 인해 다른 종류의 오류가 늘어나지 않았는지 확인하는 데 활용할 수 있다.

평가 지표를 정할 때는 **개선하려는 문제가 실제로 발생한 답변을 해당 지표가 구별할 수 있는지** 먼저 확인해야 한다.

관련 글 · [검색 실험의 결과를 보기 전에 판단 기준을 정해야 하는 이유](./nte-020-retrieval-success-criteria-20261223.md)

## 참고 자료

- [Microsoft Learn · Large language model end-to-end evaluation](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase) (2026-12-28 확인)
