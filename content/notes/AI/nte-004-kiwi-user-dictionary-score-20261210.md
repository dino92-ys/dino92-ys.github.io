---
title: "Kiwi 사용자 사전 점수에 따라 단어 경계가 어떻게 달라질까"
doc_id: "NTE-004"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-10
permalink: "/notes/ai/kiwi-user-dictionary-score"
aliases: []
tags:
  - TIL
  - Kiwi
  - Tokenization
draft: true
---

## 내가 확인한 것

형태소 분석기 Kiwi에 도메인 명사를 사용자 사전으로 등록할 때는 점수를 함께 준다. 점수를 높게 주면 등록한 단어로 너무 세게 잘랐고, 너무 낮추면 등록한 효과가 약했다.

## 참고 자료

- [kiwipiepy `Kiwi.add_user_word` 소스와 docstring](https://github.com/bab2min/kiwipiepy/blob/main/kiwipiepy/_wrap.py): `score`는 추가할 형태소의 가중치이며, 같은 형태에 맞는 형태소 조합이 여러 개일 때 점수가 높은 단어가 우선한다. 기본값은 `0`이다. (2026-12-11 확인)
