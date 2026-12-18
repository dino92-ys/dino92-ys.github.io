import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import { toString } from "mdast-util-to-string"
import { FullSlug, slugTag } from "../../util/path"
import { isLearningLesson } from "../../util/learning"
import type { QuartzPluginData } from "../../plugins/vfile"
import path from "node:path"

type Relation = { from: string; to: string; kind: "category" | "usage"; evidence: string[] }
type Dictionary = { names: Map<string, string>; relations: Relation[] }
export type Topic = { id: string; group: string; articles: FullSlug[] }
export type TopicLink = {
  from: string
  to: string
  relations: Pick<Relation, "kind" | "from">[]
  count: number
}
export type TopicGraph = { nodes: Topic[]; links: TopicLink[] }

// 편집용 사전의 표만 읽고 설명·출처·문서 번호는 브라우저에 보내지 않는다.
export function parseDictionary(markdown: string): Dictionary {
  const doc = unified().use(remarkParse).use(remarkGfm).parse(markdown)
  const refs = new Map(
    doc.children.filter((n) => n.type === "definition").map((n) => [n.identifier, n.url]),
  )
  const tables = doc.children.filter((n) => n.type === "table")
  function rows(name: string) {
    const table = tables.find((t) => toString(t.children[0].children[0]) === name)
    if (!table) throw Error("기술 태그 사전에서 표를 찾지 못했습니다. " + name)
    return table.children.slice(1).map((row) => row.children)
  }

  const names = new Map<string, string>()
  for (const [name, variants] of rows("표준 태그")) {
    const id = toString(name)
    for (const label of [id, ...toString(variants).split(",")]) {
      const key = slugTag(label.trim())
      if (!key || key === "—") continue
      if (names.has(key) && names.get(key) !== id) throw Error("중복된 기술 태그 표기 " + key)
      names.set(key, id)
    }
  }
  const relations: Relation[] = []
  for (const [header, kind] of [
    ["분류 경로", "category"],
    ["사용·연관 경로", "usage"],
  ] as const) {
    for (const [pair, description, status] of rows(header)) {
      if (!/^확정 \d{4}-\d{2}-\d{2}$/.test(toString(status))) continue
      const [from, to] = toString(pair).split(" → ")
      const evidence = description.children.flatMap((n) =>
        n.type === "linkReference"
          ? [refs.get(n.identifier) ?? ""]
          : n.type === "link"
            ? [n.url]
            : [],
      )
      if (
        names.get(slugTag(from)) !== from ||
        !to ||
        names.get(slugTag(to)) !== to ||
        from === to ||
        !evidence.length ||
        evidence.includes("")
      )
        throw Error("확정 관계의 이름과 근거를 확인하세요. " + toString(pair))
      relations.push({ from, to, kind, evidence })
    }
  }
  return { names, relations }
}

export function buildGraph(
  files: QuartzPluginData[],
  removeTags: string[],
  dictionary?: Dictionary,
): TopicGraph {
  const nodes = new Map<string, Topic>()
  const links = new Map<string, TopicLink>()
  const publicPaths = new Set<string>()
  const seen = new Set<string>()
  const topic = (id: string) => {
    if (!nodes.has(id)) nodes.set(id, { id, group: "", articles: [] })
    return nodes.get(id)!
  }
  function edge(from: string, to: string) {
    const key = JSON.stringify([from, to].sort())
    if (!links.has(key)) links.set(key, { from, to, relations: [], count: 0 })
    return links.get(key)!
  }
  for (const file of files) {
    const { slug, frontmatter: fm, relativePath } = file
    if (
      !slug ||
      !fm ||
      fm.draft === true ||
      fm.draft === "true" ||
      (!/^(notes|projects|blog)\//.test(slug) && !isLearningLesson(file)) ||
      (slug.endsWith("/index") && !fm.doc_id)
    )
      continue
    const key = String(fm.doc_id || relativePath || slug)
    if (seen.has(key)) continue
    seen.add(key)
    publicPaths.add(relativePath?.replaceAll("\\", "/") ?? slug + ".md")
    const tags = [
      ...new Set(
        (fm.tags ?? [])
          .filter((t) => t && !removeTags.includes(t))
          .map((t) => dictionary?.names.get(t) ?? t),
      ),
    ]
    for (const tag of tags) topic(tag).articles.push(slug)
    for (let i = 0; i < tags.length; i++)
      for (const other of tags.slice(i + 1)) edge(tags[i], other).count++
  }

  const parents = new Map<string, Relation[]>()
  for (const r of dictionary?.relations ?? []) {
    // 사전에 남은 글 링크만으로 비공개 글의 관계가 살아나지 않게 한다.
    if (
      !r.evidence.every(
        (url) => url.startsWith("https://") || publicPaths.has(path.posix.join("templates", url)),
      )
    )
      continue
    const incoming = parents.get(r.to) ?? []
    incoming.push(r)
    parents.set(r.to, incoming)
  }
  // 공개 글에서 역방향으로 한 번씩 방문한다. 글로 이어지지 않는 순환은 제외한다.
  for (const id of nodes.keys()) {
    for (const { from, to, kind } of parents.get(id) ?? []) {
      topic(from)
      const link = edge(from, to)
      if (!link.relations.some((r) => r.kind === kind && r.from === from))
        link.relations.push({ kind, from })
      if (kind === "category" || link.relations.length === 1) Object.assign(link, { from, to })
    }
  }

  const checked = new Set<string>()
  function check(id: string, ancestors = new Set<string>()) {
    if (ancestors.has(id)) throw Error("기술 태그 분류 순환 " + id)
    if (checked.has(id)) return
    ancestors.add(id)
    for (const r of parents.get(id) ?? []) if (r.kind === "category") check(r.from, ancestors)
    ancestors.delete(id)
    checked.add(id)
  }
  for (const id of parents.keys()) check(id)
  for (const node of nodes.values()) {
    let root = node.id
    while (true) {
      const parent = parents.get(root)?.find((r) => r.kind === "category")
      if (!parent) break
      root = parent.from
    }
    node.group = root
  }
  return { nodes: [...nodes.values()], links: [...links.values()] }
}
