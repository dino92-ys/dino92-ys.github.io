---
title: "한국어 검색에서 짧은 접두사 하나가 중요한 이유"
doc_id: "NTE-002"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-10
permalink: "/notes/ai/korean-negation-prefix-tokens"
aliases: []
tags:
  - TIL
  - BM25
  - Tokenization
draft: true
---

## 내가 확인한 것

BM25 검색용 한국어 토큰화 결과를 예문과 대조하다가, 부정을 나타내는 접두사가 최종 검색 토큰에서 빠진 사례를 찾았다. 명사가 남았는지만 보면 원래 표현의 뜻이 달라진 것을 놓칠 수 있었다.
