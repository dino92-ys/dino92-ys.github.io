---
title: "색인을 다시 만들었을 때 무엇을 비교할까"
doc_id: "NTE-001"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-14
permalink: "/notes/ai/compare-rebuilt-index"
aliases: []
tags:
  - TIL
  - RAG
  - BM25
  - Embedding
draft: false
---

## 내가 확인한 것

색인을 다시 만든 뒤 청크 파일과 BM25 색인 파일을 각각 기존 파일과 바이트 단위로 비교했다. 이번 빌드에서는 GPU와 CPU의 연산 정밀도가 달라서, 임베딩은 벡터 간 코사인 유사도와 동일한 평가 질의에 대한 검색 순위로 비교했다.
