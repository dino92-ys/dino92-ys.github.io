---
title: "형태소 분석만으로 같은 의미의 단어를 함께 검색할 수 있을까"
doc_id: "NTE-018"
date: 2026-12-16
created: 2026-12-16
modified: 2026-12-16
permalink: "/notes/ai/morphology-synonyms"
aliases: []
tags:
  - TIL
  - 형태소 분석
  - BM25
  - Embedding
draft: false
---

## 내가 이해한 것

형태소 분석을 정확하게 수행하더라도 서로 다른 단어가 같은 의미를 가진다는 사실까지 자동으로 검색에 반영하기는 어렵다.

## 가상 예시에 적용해 본 것

검색 대상 문서에는 ‘랩톱’이라는 단어만 있고 사용자는 ‘노트북’이라고 검색하는 상황을 생각해 봤다.

동의어 처리 없이 두 단어가 서로 다른 토큰으로 남는다면 BM25에서는 해당 문서를 찾지 못하고, 임베딩 기반 검색에서는 의미적 유사성을 이용해 찾을 수 있을 것이라고 예상했다.

## 설명을 통해 알게 된 내용

BM25에서도 동의어 사전이나 질의 확장을 적용하면 서로 다른 표현을 검색에 반영할 수 있다. 임베딩 기반 검색 역시 의미가 비슷한 문서를 항상 찾아준다는 보장은 없다.

## 남은 질문

동의어 사전과 임베딩 기반 검색은 각각 어떤 상황에서 더 효과적일까.

실제로 두 검색 방식을 비교하는 실험은 아직 수행하지 않았다.

## 관련 글

- [한국어 검색에서 짧은 접두사 하나가 중요한 이유](./nte-002-korean-negation-prefix-tokens-20261210.md)
- [예상 밖의 검색 토큰은 어느 단계에서 생겼을까](./nte-003-trace-unexpected-search-tokens-20261210.md)
- [Kiwi 사용자 사전 점수에 따라 단어 경계가 어떻게 달라질까](./nte-004-kiwi-user-dictionary-score-20261210.md)

## 참고 자료

- [Kiwi · 한국어 형태소 분석기](https://github.com/bab2min/Kiwi) (2026-12-17 확인)
- [Elastic · Practical BM25, Part 2](https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables) (2026-12-17 확인)
- [Elastic · Configure synonyms in Elasticsearch](https://www.elastic.co/docs/solutions/search/full-text/search-with-synonyms) (2026-12-17 확인)
- [Microsoft Learn · Hybrid Search](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview) (2026-12-17 확인)
