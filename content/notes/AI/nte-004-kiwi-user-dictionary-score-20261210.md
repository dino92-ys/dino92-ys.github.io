---
title: "Kiwi 사용자 사전 점수에 따라 단어 경계가 어떻게 달라질까"
doc_id: "NTE-004"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-14
permalink: "/notes/ai/kiwi-user-dictionary-score"
aliases: []
tags:
  - TIL
  - Kiwi
  - Tokenization
draft: false
---

## 내가 확인한 것

Kiwi 사용자 사전에 명사를 등록하고 점수를 바꿔 가며 토큰화 결과를 비교했다. 점수가 너무 높으면 Kiwi가 등록한 단어를 지나치게 우선했고, 너무 낮으면 등록한 효과가 약해졌다.

## 참고 자료

- [kiwipiepy `Kiwi.add_user_word` 소스와 docstring](https://github.com/bab2min/kiwipiepy/blob/main/kiwipiepy/_wrap.py): `score`는 추가할 형태소의 가중치이며, 같은 형태에 맞는 형태소 조합이 여러 개일 때 점수가 높은 단어가 우선한다. 기본값은 `0`이다. (2026-12-11 확인)
