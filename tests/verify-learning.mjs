import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"

// Run from the repository root with node tests/verify-learning.mjs.
const temp = await mkdtemp(path.join(tmpdir(), "quartz-learning-test-"))
const content = path.join(temp, "content")
const output = path.join(temp, "output")
const read = (name) => readFile(path.join(output, name), "utf8")
const html = async (name) =>
  (await read(name + ".html")).replace(/<script\b[^>]*>.*?<\/script>/gs, "")

function build(expectedError) {
  const result = spawnSync(
    process.execPath,
    ["quartz/bootstrap-cli.mjs", "build", "-d", content, "-o", output],
    { encoding: "utf8" },
  )
  assert.ifError(result.error)
  if (expectedError) {
    assert.notEqual(result.status, 0, "Invalid lesson accepted")
    assert.match(result.stderr, expectedError)
  } else {
    assert.equal(result.status, 0, result.stderr)
  }
}

// File names, last edits and lesson order deliberately disagree.
const first = { id: "003", name: "gamma", area: 1, order: 1, day: "03" }
const middle = { id: "002", name: "beta", area: 1, order: 2, day: "02" }
const last = { id: "001", name: "alpha", area: 2, order: 1, day: "04" }
const slug = ({ id, name }) => "learning/lrn-" + id + "-" + name + "-20260101"

async function lesson(item, draft) {
  const metadata = [
    "---",
    "title: Lesson-" + item.name,
    "description: Question-" + item.name + "?",
    "doc_id: LRN-" + item.id,
    "permalink: /learning/" + item.name,
    "date: 2026-01-01",
    "created: 2026-01-01",
    "modified: 2026-01-" + item.day,
    "area: " + (item.area === 1 ? "Vectors" : "Analysis"),
    "area_order: " + item.area,
    "lesson_order: " + item.order,
    "tags: [Tokenization]",
    ...(draft === undefined ? [] : ["draft: " + draft]),
    "---",
    "## Example",
    "Example-" + item.name,
    "",
    "| Input | Output |",
    "| --- | --- |",
    "| A | A sentence long enough to stack on small screens. |",
    "",
    "<details><summary>해설 보기</summary>Answer</details>",
  ]
  await writeFile(path.join(content, slug(item) + ".md"), metadata.join("\n"), "utf8")
}

async function verifyNavigation(item, prev, next) {
  const page = await html(slug(item))
  assert.ok(page.includes('<p class="learning-question">Question-' + item.name + "?</p>"))
  assert.match(page, /class="readermode"/)
  assert.match(page, /<table data-stack/)
  assert.match(page, /data-label="Output"/)
  assert.match(page, /<summary>해설 보기<\/summary>/)
  const nav = page.match(/<nav\b[^>]*class="[^"]*\blearning-nav\b[^"]*"[^>]*>.*?<\/nav>/s)?.[0]
  assert.ok(nav)
  assert.match(nav, /href="\.\.\/learning\/"[^>]*>.*교재 목차/s)
  const links = [...nav.matchAll(/<a\b[^>]*>/g)].map(([link]) => link)
  assert.equal(links.length, 1 + Number(!!prev) + Number(!!next))
  for (const [rel, target] of [
    ["prev", prev],
    ["next", next],
  ]) {
    const link = links.find((a) => a.includes('rel="' + rel + '"'))
    if (!target) assert.equal(link, undefined)
    else {
      const href = link?.match(/href="([^"]+)"/)?.[1]
      assert.ok(
        href === "../" + slug(target) || href === "../learning/" + target.name,
        rel + " on " + item.name,
      )
    }
  }
}

async function verifyPublished(items) {
  const home = await html("index")
  const search = JSON.parse(await read("static/contentIndex.json"))
  const paths = items.map(slug).sort()
  assert.deepEqual(
    Object.keys(search)
      .filter((s) => s.startsWith("learning/"))
      .sort(),
    paths,
  )
  const graph = JSON.parse(home.match(/data-topics="([^"]+)"/)[1].replaceAll("&quot;", '"'))
  const topic = graph.nodes.find((node) => node.id === "Tokenization")
  assert.deepEqual(topic?.articles.sort() ?? [], paths)
  if (!items.length) {
    assert.doesNotMatch(home, /href="\.\/learning\/"/)
    await assert.rejects(read("learning/index.html"), { code: "ENOENT" })
    await assert.rejects(read("tags/Tokenization.html"), { code: "ENOENT" })
    return
  }

  assert.match(home, /href="\.\/learning\/"[^>]*>.*?Learning<\/a>/s)
  const recent = home.match(/<div class="recent-notes">.*?<\/ul>/s)?.[0]
  assert.match(recent, /Existing note/)
  assert.doesNotMatch(recent, /Lesson-/)
  const contents = await html("learning/index")
  assert.match(contents, /class="[^"]*\blearning-index\b/)
  assert.deepEqual(
    [...contents.matchAll(/>Lesson-(\w+)</g)].map((m) => m[1]),
    items.map((i) => i.name),
  )
  const tags = await html("tags/Tokenization")
  const rss = await read("index.xml")
  const sitemap = await read("sitemap.xml")
  for (const [i, item] of items.entries()) {
    assert.ok(contents.includes("Question-" + item.name + "?"))
    assert.ok(tags.includes("Lesson-" + item.name))
    assert.ok(search[slug(item)].content.includes("Example-" + item.name))
    assert.ok(rss.includes("/" + slug(item) + "</link>"))
    assert.ok(sitemap.includes("/" + slug(item) + "</loc>"))
    assert.ok((await html("learning/" + item.name)).includes('href="../' + slug(item) + '"'))
    await verifyNavigation(item, items[i - 1], items[i + 1])
  }
}

async function verifyHidden(item) {
  const markers = [
    slug(item),
    "learning/" + item.name,
    "Lesson-" + item.name,
    "Question-" + item.name,
    "Example-" + item.name,
  ]
  for (const file of await readdir(output, { recursive: true })) {
    const name = file.replaceAll("\\", "/")
    assert.ok(!name.startsWith(slug(item)) && name !== "learning/" + item.name + ".html", file)
    if (!/\.(html|json|xml)$/.test(name)) continue
    const text = name.endsWith(".html") ? await html(name.slice(0, -5)) : await read(name)
    for (const marker of markers) assert.ok(!text.includes(marker), marker + " leaked to " + name)
  }
}

try {
  await mkdir(path.join(content, "learning"), { recursive: true })
  await mkdir(path.join(content, "notes"))
  await writeFile(path.join(content, "index.md"), "---\ntitle: Home\n---\nHome", "utf8")
  await writeFile(
    path.join(content, "notes/existing.md"),
    "---\ntitle: Existing note\nmodified: 2025-12-31\n---\nNote",
    "utf8",
  )
  await lesson(middle, true)
  build()
  await verifyPublished([])
  await verifyHidden(middle)

  await lesson(first, false)
  build()
  await verifyPublished([first])
  await verifyHidden(middle)

  await lesson(middle, false)
  await lesson(last, false)
  build()
  await verifyPublished([first, middle, last])

  await lesson(middle, true)
  await lesson({ ...first, day: "05" }, false)
  build()
  await verifyPublished([first, last])
  await verifyHidden(middle)

  for (const item of [first, middle, last]) await lesson(item, true)
  build()
  await verifyPublished([])
  for (const item of [first, middle, last]) await verifyHidden(item)

  await lesson(first)
  build(/draft/)
  await lesson(first, false)
  await lesson({ ...middle, order: first.order }, false)
  build(/lesson_order/)
  console.log("Verified Learning publication, ordering, navigation, withdrawal and validation.")
} finally {
  if (
    path.dirname(temp) === path.resolve(tmpdir()) &&
    path.basename(temp).startsWith("quartz-learning-test-")
  ) {
    await rm(temp, { recursive: true, force: true })
  }
}
