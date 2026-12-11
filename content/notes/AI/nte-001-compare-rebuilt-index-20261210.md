---
title: "색인을 다시 만들었을 때 무엇을 비교할까"
doc_id: "NTE-001"
date: 2026-12-10
created: 2026-12-10
modified: 2026-12-10
permalink: "/notes/ai/compare-rebuilt-index"
aliases: []
tags:
  - TIL
  - RAG
  - BM25
  - Embedding
draft: true
---

## 내가 확인한 것

다시 만든 검색 색인을 기존 색인과 비교할 때, 청크와 BM25 색인은 파일을 바이트 단위로 비교했다. 임베딩은 이번 빌드에서 GPU는 fp16, CPU는 fp32를 써서 바이트까지 같지 않았으므로, 벡터의 코사인 유사도와 같은 평가 질의의 검색 순위로 비교했다.
