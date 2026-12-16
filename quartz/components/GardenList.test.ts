import assert from "node:assert/strict"
import test from "node:test"
import type { Root } from "hast"
import { h } from "preact"
import { render } from "preact-render-to-string"
import type { GlobalConfiguration } from "../cfg"
import type { QuartzPluginData } from "../plugins/vfile"
import type { BuildCtx } from "../util/ctx"
import type { FullSlug } from "../util/path"
import { GardenList } from "./GardenList"
import FolderContent from "./pages/FolderContent"
import TagContent from "./pages/TagContent"

function page(slug: string, title: string, tags: string[], draft: boolean | string = false) {
  return { slug: slug as FullSlug, frontmatter: { title, tags, draft } }
}

const cfg = { defaultDateType: "modified" } as GlobalConfiguration
const project = page("projects/site/index", "My project", ["project"])
const ai = page("notes/AI/deep/a", "About vectors", ["AI", "AI/search"])
const math = page("notes/math-stats/b", "About samples", ["math"])
const allFiles: QuartzPluginData[] = [
  { ...project, frontmatter: { ...project.frontmatter, doc_id: "PRJ-001" } },
  ai,
  math,
  page("notes/AI/index", "Folder", []),
  page("notes/archive/c", "Unpublished", ["AI"], true),
  page("notes/private/d", "Hidden", ["secret"], "true"),
]

function directory(slug: string) {
  const component = slug.startsWith("tags/") ? TagContent() : FolderContent()
  return render(
    h(component, {
      ctx: {} as BuildCtx,
      cfg,
      fileData: { slug: slug as FullSlug },
      allFiles,
      tree: { type: "root", children: [] } as Root,
      externalResources: { css: [], js: [], additionalHead: [] },
      children: [],
    }),
  )
}

test("note categories link to real directories and count published descendants only", () => {
  const notes = directory("notes/index")
  assert.match(notes, /노트<span>2편/)
  assert.match(notes, /href="\.\.\/notes\/" aria-current="page">전체/)
  assert.match(notes, /href="\.\.\/notes\/math-stats\/">수학·통계/)
  assert.match(notes, /href="\.\.\/notes\/AI\/deep\/a"/)
  assert.doesNotMatch(notes, /Folder|Unpublished|Hidden|archive|private|My project/)

  const math = directory("notes/math-stats/index")
  assert.match(math, /노트<span>1편/)
  assert.match(math, /href="\.\.\/\.\.\/notes\/math-stats\/" aria-current="page"/)
  assert.match(math, /About samples/)
  assert.doesNotMatch(math, /About vectors/)
})

test("project directories and tags preserve project index links and count nested tags once", () => {
  const projects = directory("projects/index")
  assert.match(projects, /href="\.\.\/projects\/site\/" class="internal">My project<\/a>/)
  assert.match(projects, /프로젝트 읽기/)
  const tags = directory("tags/index")
  assert.match(tags, /href="\.\.\/tags\/AI"/)
  assert.doesNotMatch(tags, /secret|2편/)
  const ai = directory("tags/AI")
  assert.match(ai, /#AI<span>1편/)
  assert.doesNotMatch(ai, /Unpublished|About samples/)
  assert.match(directory("tags/AI/search"), /About vectors/)
  assert.match(directory("tags/project"), /My project/)
})

test("home list preserves the given order, site date and tag links", () => {
  const date = new Date(2026, 0, 2)
  const dates = { created: date, modified: date, published: date }
  const html = render(
    h(GardenList, { cfg, pages: [{ ...ai, dates }, math], slug: "index" as FullSlug }),
  )
  assert.match(html, /About vectors.*2026\.01\.02.*href="\.\/tags\/AI".*About samples/)
})

test("home note previews stop after the opening sentence", () => {
  const htmlAst = {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "p",
        properties: {},
        children: [{ type: "text", value: "첫 문장입니다. 본문은 이어집니다." }],
      },
    ],
  } satisfies Root
  const html = render(
    h(GardenList, {
      cfg,
      pages: [{ ...ai, htmlAst }],
      slug: "index" as FullSlug,
      showExcerpt: true,
    }),
  )
  assert.match(html, /첫 문장입니다\.<\/p>/)
  assert.doesNotMatch(html, /이어집니다/)
})
