---
title: "LLM 답변에 사용할 숫자를 코드로 계산하는 이유"
doc_id: "NTE-017"
date: 2026-12-16
created: 2026-12-16
modified: 2026-12-16
permalink: "/notes/ai/llm-number-calculation"
aliases: []
tags:
  - TIL
  - LLM
draft: false
---

## 내가 이해한 것

LLM이 답변을 생성하면서 잘못된 숫자를 만들어 낼 수 있기 때문에, 계산 규칙이 명확한 값은 코드에서 계산해 전달하는 이유를 이해했다.

## 가상 예시

상품별 주문 수량과 단가를 이용해 전체 주문 금액을 설명하는 기능을 만든다고 가정해 보자. 코드에서 각 상품의 수량과 단가를 곱해 합계를 계산하고, LLM은 전달받은 계산 결과를 바탕으로 주문 내역을 설명하도록 구성할 수 있다.

## 설명을 통해 접한 내용

계산을 코드에서 처리하더라도 LLM이 전달받은 값을 답변에 정확히 옮겼는지는 별도로 확인해야 한다. 숫자를 계산하는 과정과 생성된 답변의 숫자를 검증하는 과정은 각각 다른 문제다.

## 참고 자료

- [Gao 외 · PAL: Program-aided Language Models, ICML 2023](https://proceedings.mlr.press/v202/gao23f.html)에서 계산을 프로그램 실행 환경에 맡기는 접근법을 참고했다. (2026-12-16 확인)
