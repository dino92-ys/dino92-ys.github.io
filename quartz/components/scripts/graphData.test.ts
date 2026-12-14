import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { FullSlug } from "../../util/path"
import { buildGraph, parseDictionary } from "./graphData"

const md = readFileSync("content/templates/tag-dictionary.md", "utf8")
const dictionary = parseDictionary(md)
function page(slug: string, tags: string[], doc_id?: string, draft = false) {
  return { slug: slug as FullSlug, frontmatter: { title: "제목", tags, doc_id, draft } }
}
const omit = ["TIL", "project"]
const files = [
  page("index", ["AI"]),
  page("notes/AI/index", ["NLP"]),
  page(
    "notes/AI/nte-002-korean-negation-prefix-tokens-20261210",
    ["TIL", "BM25", "Tokenization"],
    "NTE-002",
  ),
  page("notes/b", ["BM25", "Tokenization", "Tokenization"], "NTE-003"),
  page("notes/alias", ["BM25", "Tokenization"], "NTE-003"),
  page("projects/a/index", ["project", "AppsScript"], "PRJ-001"),
  page("projects/empty/index", ["skip"]),
  page("notes/hidden", ["secret", "Kiwi"], "NTE-004", true),
]

test("published topics exclude About, folders, drafts, duplicate IDs and type tags", () => {
  const { nodes, links } = buildGraph(files, omit, dictionary)
  const articles = nodes.filter((n) => n.articles.length).map((n) => [n.id, n.articles.length])
  assert.deepEqual(articles, [
    ["BM25", 2],
    ["Tokenization", 2],
    ["AppsScript", 1],
  ])
  assert.deepEqual(nodes.find((n) => n.id === "AppsScript")?.articles, ["projects/a/index"])
  assert.equal(nodes.find((n) => n.id === "LLM")?.articles.length, 0)
  assert.equal(nodes.find((n) => n.id === "BM25")?.group, "IR")
  assert.equal(nodes.find((n) => n.id === "Tokenization")?.group, "AI")
  const pair = links.filter((l) => l.from === "BM25" && l.to === "Tokenization")
  assert.equal(pair.length, 1)
  assert.equal(pair[0].count, 2)
  assert.deepEqual(pair[0].relations, [{ kind: "usage", from: "BM25" }])
  assert(!nodes.some((n) => n.id === "Kiwi"))
})
test("only a confirmed relation with public evidence survives the last shared article", () => {
  const separate = [page("notes/a", ["BM25"]), page("blog/b", ["Tokenization"])]
  const data = buildGraph(separate, omit, dictionary)
  assert(!data.links.some((l) => l.from === "BM25" && l.to === "Tokenization"))
  assert(data.links.some((l) => l.from === "LLM" && l.to === "Tokenization" && l.count === 0))
  const pending = parseDictionary(md.replace(/확정 2026-12-14/g, "제안"))
  assert.equal(buildGraph(separate, omit, pending).links.length, 0)
  assert.deepEqual(buildGraph([], omit, dictionary), { nodes: [], links: [] })
})
test("one tag can span article types, unconnected tags stay visible and aliases merge", () => {
  const pages = [
    page("blog/a", ["토큰화"]),
    page("projects/p/index", ["Tokenization"], "PRJ-002"),
    page("notes/c", ["Other"]),
  ]
  const data = buildGraph(pages, omit, dictionary)
  assert.deepEqual(data.nodes.find((n) => n.id === "Tokenization")?.articles, [
    "blog/a",
    "projects/p/index",
  ])
  assert(data.nodes.some((n) => n.id === "Other"))
  assert(!data.links.some((l) => l.from === "Other" || l.to === "Other"))
})
test("classification cycles fail, usage cycles need a path to a published topic", () => {
  const cyclic = {
    names: new Map<string, string>(),
    relations: ["a", "b"].map((from) => ({
      from,
      to: from === "a" ? "b" : "a",
      kind: "category" as const,
      evidence: ["https://example.org/"],
    })),
  }
  assert.throws(() => buildGraph([], omit, cyclic), /분류 순환/)
  const usage = {
    ...cyclic,
    relations: cyclic.relations.map((r) => ({ ...r, kind: "usage" as const })),
  }
  assert.deepEqual(buildGraph([], omit, usage), { nodes: [], links: [] })
  const result = buildGraph([page("notes/test", ["a"])], omit, usage)
  assert.equal(result.nodes.length, 2)
  assert.equal(result.links.length, 1)
  assert.equal(result.links[0].relations.length, 2)
  assert.deepEqual(result.links[0].relations.map((r) => r.from).sort(), ["a", "b"])
})
