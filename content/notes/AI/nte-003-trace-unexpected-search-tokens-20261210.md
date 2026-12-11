---
title: "예상 밖의 검색 토큰은 어느 단계에서 생겼을까"
doc_id: "NTE-003"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-10
permalink: "/notes/ai/trace-unexpected-search-tokens"
aliases: []
tags:
  - TIL
  - BM25
  - Tokenization
draft: true
---

## 내가 확인한 것

낯선 검색 토큰을 형태소 분석 결과와 후처리 결과에 차례로 대조했다. 형태소 분석기가 단어를 잘못 자르고, 그 조각을 명사 결합 규칙이 다시 이어 붙여 생긴 토큰이었다.
