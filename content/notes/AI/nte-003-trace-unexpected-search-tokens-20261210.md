---
title: "예상 밖의 검색 토큰은 어느 단계에서 생겼을까"
doc_id: "NTE-003"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-14
permalink: "/notes/ai/trace-unexpected-search-tokens"
aliases: []
tags:
  - TIL
  - BM25
  - Tokenization
draft: false
---

## 내가 확인한 것

낯선 검색 토큰이 어디서 생겼는지 알아보려고 형태소 분석 직후의 토큰과 후처리를 마친 토큰을 비교했다. 형태소 분석기가 잘못 나눈 조각들이 후처리 단계에서 명사 결합 규칙에 따라 다시 붙으면서 낯선 토큰이 생겼다.
