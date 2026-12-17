---
title: "청킹과 토큰화, 임베딩은 각각 무엇을 정할까"
doc_id: "NTE-014"
date: 2026-12-16
created: 2026-12-16
modified: 2026-12-16
permalink: "/notes/ai/chunk-token-embedding"
aliases: []
tags:
  - TIL
  - IR
  - Tokenization
  - Embedding
draft: false
---

## 처음에 생각했던 것

처음에는 문서를 청킹해서 저장하는 과정이 곧 색인을 만드는 것이라고 생각했다. 키워드 검색과 벡터 검색을 함께 사용한다면 각 검색 방식에 맞게 문서를 다시 청킹해야 한다고 생각하기도 했다.

## 내가 이해한 것

색인은 데이터베이스의 인덱스처럼 나중에 데이터를 찾기 위해 미리 만들어 두는 구조다.

검색 대상이 되는 문서의 집합인 코퍼스를 먼저 준비하고, 이를 바탕으로 검색 방식에 맞는 색인을 만든다. 단어 기반 검색에는 검색할 단어에 관한 정보가 필요하다. 여기서 다룬 벡터 검색에서는 텍스트의 의미를 벡터로 표현해 유사도를 비교한다.

## 설명을 통해 접한 내용

검색 방식마다 문서를 반드시 다시 나눌 필요는 없다. 같은 청크를 대상으로 키워드 검색에 필요한 토큰을 추출하고 벡터 검색에 필요한 임베딩을 생성할 수 있다.

| 개념                 | 역할                                | 결과물 |
| -------------------- | ----------------------------------- | ------ |
| 청킹(Chunking)       | 검색할 문서의 단위를 정한다.        | 청크   |
| 토큰화(Tokenization) | 텍스트를 처리할 작은 단위로 나눈다. | 토큰   |
| 임베딩(Embedding)    | 텍스트의 특성을 수치로 표현한다.    | 벡터   |

코퍼스에서 검색 대상을 골라 색인을 만들 수 있으므로 색인에 포함된 청크 목록이 전체 코퍼스와 항상 같을 필요도 없다.

## 참고 지식

임베딩 모델 역시 입력 텍스트를 처리할 때 자체 토큰화 과정을 거칠 수 있다. 이때 사용하는 토큰과 키워드 검색을 위해 추출한 토큰은 서로 다를 수 있다.

## 남은 질문

문서의 종류와 검색 목적에 따라 청킹 전략은 어떻게 달라져야 할까.

관련 글 · [색인을 다시 만들었을 때 무엇을 비교할까](./nte-001-compare-rebuilt-index-20261210.md)

## 참고 자료

- [Microsoft Learn · Chunk large documents for RAG and vector search](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents) (2026-12-16 확인)
- [Microsoft Learn · Hybrid Search](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview) (2026-12-16 확인)
