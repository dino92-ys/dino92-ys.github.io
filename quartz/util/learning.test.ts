import assert from "node:assert/strict"
import test from "node:test"
import { defaultProcessedContent, type QuartzPluginData } from "../plugins/vfile"
import { RemoveDrafts } from "../plugins/filters/draft"
import { filterContent } from "../processors/filter"
import type { BuildCtx } from "./ctx"
import { isLearningLesson, learningLessons, validateLearning } from "./learning"
import type { FullSlug, SimpleSlug } from "./path"

function lesson(n: number, fields: Record<string, unknown> = {}): QuartzPluginData {
  const num = String(n).padStart(3, "0")
  const permalink = `/learning/example-${n}`
  return {
    slug: `learning/lrn-${num}-example-${n}-20261218` as FullSlug,
    aliases: [permalink as FullSlug],
    frontmatter: {
      title: `단원 ${n}`,
      doc_id: `LRN-${num}`,
      description: "무엇이 달라질까?",
      area: "수학",
      area_order: 1,
      lesson_order: n,
      draft: false,
      permalink,
      ...fields,
    },
    text: "예제와 문제의 풀이",
  }
}

test("only published lessons are ordered by area and lesson, independent of input and date", () => {
  const first = lesson(1, { modified: "2026-12-18" })
  const second = lesson(2, { modified: "2026-12-12" })
  const third = lesson(3, { area: "검색", area_order: 2, lesson_order: 1 })
  const hidden = lesson(4, { draft: true, lesson_order: 1 })
  const files = [third, hidden, second, first]
  validateLearning(files)
  assert.deepEqual(learningLessons(files), [first, second, third])
  assert.equal(files[0], third)
  assert.deepEqual(learningLessons([hidden]), [])
  assert.equal(isLearningLesson({ ...first, slug: "learning/index" as FullSlug }), false)
  assert.equal(isLearningLesson({ ...first, slug: "notes/one" as FullSlug }), false)
})

test("the build filter rejects missing and string draft flags before RemoveDrafts", () => {
  const ctx = { argv: {}, cfg: { plugins: { filters: [RemoveDrafts()] } } } as BuildCtx
  for (const draft of [undefined, "false", "true", null, 0]) {
    const page = lesson(1, { draft })
    assert.equal(isLearningLesson(page), false)
    assert.throws(() => filterContent(ctx, [defaultProcessedContent(page)]), /draft/)
  }
  const visible = defaultProcessedContent(lesson(1))
  const hidden = defaultProcessedContent(lesson(2, { draft: true }))
  const note = defaultProcessedContent({
    slug: "notes/one" as FullSlug,
    frontmatter: { title: "기존" },
  })
  assert.deepEqual(filterContent(ctx, [visible, hidden, note]), [visible, note])
})

test("published lessons need an identity, a question, a body and positive numeric order", () => {
  for (const fields of [
    { doc_id: "LRN-002" },
    { title: undefined },
    { title: "" },
    { description: 10 },
    { description: "   " },
    { area: "" },
    { area_order: "2" },
    { lesson_order: -1 },
    { lesson_order: 1.5 },
    { area_order: 0 },
    { permalink: "/notes/example" },
    { permalink: "" },
  ]) {
    assert.throws(() => validateLearning([lesson(1, fields)]), /Learning/)
  }
  assert.throws(() => validateLearning([{ ...lesson(1), text: " \n " }]), /본문/)
  assert.throws(
    () => validateLearning([{ ...lesson(1), slug: "learning/index" as FullSlug }]),
    /파일명/,
  )
})

test("area names and orders must be one-to-one and each position must be unique", () => {
  assert.throws(() => validateLearning([lesson(1), lesson(2, { area: "검색" })]), /area_order/)
  assert.throws(() => validateLearning([lesson(1), lesson(2, { area_order: 2 })]), /area_order/)
  assert.throws(() => validateLearning([lesson(1), lesson(2, { lesson_order: 1 })]), /lesson_order/)
})

test("identity and output collisions include earlier aliases and the generated index", () => {
  const first = lesson(1)
  const second = lesson(2)
  assert.throws(() => validateLearning([first, first]), /doc_id/)
  const duplicate = { ...second, aliases: first.aliases }
  assert.throws(() => validateLearning([first, duplicate]), /permalink/)
  assert.throws(
    () => validateLearning([{ ...first, aliases: [second.slug!] }, second]),
    /permalink/,
  )
  assert.throws(
    () => validateLearning([{ ...first, aliases: ["learning/index" as FullSlug] }]),
    /permalink/,
  )
})

test("relative aliases use the same destination as the alias emitter", () => {
  const alias = "./example-1" as FullSlug
  const other = { ...lesson(2), aliases: [alias] }
  assert.throws(() => validateLearning([lesson(1), other]), /permalink/)
  const hidden = { ...lesson(2, { draft: true }), aliases: [alias] }
  const source = { slug: "notes/one" as FullSlug, links: ["learning/example-1" as SimpleSlug] }
  assert.throws(() => validateLearning([source, hidden]), /미공개 단원/)
})

test("a note must not take the same public graph identity as a lesson", () => {
  const note = { slug: "notes/one" as FullSlug, frontmatter: { title: "Note", doc_id: "LRN-001" } }
  assert.throws(() => validateLearning([note, lesson(1)]), /doc_id/)
})

test("public links to a draft lesson or its permalink must not reach the search index", () => {
  const hidden = lesson(2, { draft: true })
  for (const target of [String(hidden.slug), "learning/example-2"]) {
    const links = [target as SimpleSlug]
    const source = { slug: "notes/one" as FullSlug, links }
    assert.throws(() => validateLearning([source, hidden]), /미공개 단원/)
    validateLearning([source, lesson(2)])
    validateLearning([{ ...lesson(1, { draft: true }), links }, hidden])
  }
})
