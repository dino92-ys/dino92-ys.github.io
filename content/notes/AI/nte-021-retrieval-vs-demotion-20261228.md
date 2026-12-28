---
title: "검색 결과에서 사라진 문서는 처음부터 검색되지 않은 걸까, 순위에서 밀린 걸까"
doc_id: "NTE-021"
date: 2026-12-28
created: 2026-12-28
modified: 2026-12-28
permalink: "/notes/ai/retrieval-vs-demotion"
aliases: []
tags:
  - TIL
  - IR
draft: false
---

검색 결과에서 특정 문서가 사라진 이유를 처음에는 순위 조정 때문이라고 생각했다. 이후 검색어 변경과 순위 조정이 검색 과정의 서로 다른 단계에 영향을 준다는 설명을 들었다.

검색어를 변경하면 처음 검색되는 문서와 순위가 달라질 수 있다. 이미 검색된 문서의 순위를 조정하면 후보 문서가 그대로 남아 있어도 상위 검색 결과가 달라질 수 있다.

문서의 순위를 낮추는 것과 검색 대상에서 제외하는 것에도 차이가 있다.

가상의 도서 검색 서비스를 생각해 보자. 오래된 책의 순위를 낮추면 최신 도서가 부족할 때 오래된 책도 검색 결과에 나타날 수 있다. 출판 연도를 조건으로 오래된 책을 제외하면 검색 결과를 더 많이 요청해도 해당 책은 나타나지 않는다.

검색 결과가 달라진 원인을 파악하려면 검색어만 변경한 경우, 순위만 조정한 경우, 두 가지를 함께 변경한 경우를 각각 비교해야 한다.

## 참고 자료

- [Elasticsearch Boosting query](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-boosting-query) (2026-12-28 확인)
- [Pinecone Filter by metadata](https://docs.pinecone.io/guides/search/filter-by-metadata) (2026-12-28 확인)
- [NIST Full factorial designs](https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm) (2026-12-28 확인)
