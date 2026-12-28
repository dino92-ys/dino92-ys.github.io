---
title: "검색 설정이 달라도 질의 임베딩을 재사용할 수 있는 조건"
doc_id: "NTE-022"
date: 2026-12-28
created: 2026-12-28
modified: 2026-12-28
permalink: "/notes/ai/query-embedding-cache"
aliases: []
tags:
  - TIL
  - Embedding
draft: false
---

여러 검색 설정을 비교하는 과정에서 동일한 질의의 임베딩을 반복해서 계산할 필요가 없다는 것을 알게 됐다.

질의 임베딩은 검색할 문장을 임베딩 모델에 입력해 얻은 벡터다. 계산한 벡터를 저장해 두고 같은 조건의 요청에서 다시 사용하는 방식을 캐싱(Caching)이라고 한다.

예를 들어 다음과 같은 검색 설정이 있다고 가정해 보자.

| 설정 | 임베딩 모델에 전달하는 문장 | 검색 후 처리   |
| ---- | --------------------------- | -------------- |
| A    | 노트북 추천                 | 기본 순위      |
| B    | 노트북 추천                 | 최신 제품 우선 |
| C    | 휴대용 노트북 추천          | 기본 순위      |

A와 B는 임베딩 모델과 입력 처리 조건이 같다면 질의 벡터를 공유할 수 있다. C는 모델에 전달하는 문장이 달라지므로 별도의 임베딩 계산이 필요하다.

사용자가 입력한 질문이 같더라도 검색 과정에서 추가되는 문구나 임베딩 모델, 전처리 방식이 달라지면 캐시를 구분해야 한다.

캐시를 적용한 뒤에는 계산 횟수와 실행 시간뿐 아니라 기존 검색 결과가 유지되는지도 확인해야 한다.

관련 글 · [청킹과 토큰화, 임베딩은 각각 무엇을 정할까](./nte-014-chunk-token-embedding-20261216.md)

## 참고 자료

- [LangChain Embedding model integrations](https://docs.langchain.com/oss/python/integrations/embeddings#caching) (2026-12-28 확인)
- [Sentence Transformers Usage](https://www.sbert.net/docs/sentence_transformer/usage/usage.html) (2026-12-28 확인)
