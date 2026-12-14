import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { appendFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"

// Run from the repository root with node tests/verify-home.mjs.
const temp = await mkdtemp(path.join(tmpdir(), "quartz-home-test-"))
const content = path.join(temp, "content")
const output = path.join(temp, "output")

async function page(slug, title, modified, metadata = "") {
  const file = path.join(content, slug + ".md")
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, `---\ntitle: ${title}\nmodified: ${modified}\n${metadata}---\n`, "utf8")
}

async function buildHome() {
  execFileSync(process.execPath, ["quartz/bootstrap-cli.mjs", "build", "-d", content, "-o", output])
  return readFile(path.join(output, "index.html"), "utf8")
}

function graphOptions(html) {
  const config = html.match(/class="graph-container" data-cfg="([^"]+)"/)?.[1]
  assert.ok(config)
  return JSON.parse(config.replaceAll("&quot;", '"'))
}

try {
  await page("index", "Home", "2026-01-01")
  await page("notes/index", "Folder", "2026-01-10")
  await page("notes/draft", "Draft", "2026-01-11", "draft: true\ntags: [DraftTopic]\n")
  assert.doesNotMatch(await buildHome(), /class="recent-notes"/)

  await page("blog/one", "Oldest", "2026-01-01")
  await page("notes/two", "Second", "2026-01-02", "tags: [TIL, Tokenization]\n")
  const longLead = "가".repeat(118) + "🍪쿠키"
  await appendFile(path.join(content, "notes/two.md"), longLead, "utf8")
  await page(
    "projects/example/index",
    "Project",
    "2026-01-03",
    "doc_id: PRJ-001\ntags: [project, Tokenization]\n",
  )
  await appendFile(
    path.join(content, "projects/example/index.md"),
    "\n## 한 줄 요약\n\nIntro.\n\n## 배경과 문제\n\nFirst problem. More detail.\n\n## Results\n\nDone.\n",
    "utf8",
  )
  await page("blog/four", "Newest", "2026-01-04", "description: A short opening question?\n")
  const home = await buildHome()
  const project = await readFile(path.join(output, "projects/example/index.html"), "utf8")
  assert.equal(graphOptions(home).depth, -1)
  const topics = JSON.parse(home.match(/data-topics="([^"]+)"/)[1].replaceAll("&quot;", '"'))
  const topic = topics.nodes.find((n) => n.id === "Tokenization")
  assert.deepEqual(topic.articles.sort(), ["notes/two", "projects/example/index"])
  assert.ok(!topics.nodes.some((n) => ["DraftTopic", "TIL", "project", "Kiwi"].includes(n.id)))
  assert.ok(topics.links.some((l) => l.from === "LLM" && l.to === "Tokenization"))
  assert.deepEqual(graphOptions(home).removeTags, ["TIL", "project"])
  assert.equal(graphOptions(project).depth, 2)
  assert.equal(graphOptions(await readFile(path.join(output, "notes/two.html"), "utf8")).depth, 2)
  const index = JSON.parse(await readFile(path.join(output, "static/contentIndex.json"), "utf8"))
  assert.ok(index["projects/example/index"])
  assert.ok(!index["notes/draft"])
  assert.match(project, /class="[^"]*toc-header"/)
  assert.match(project, /href="#results"/)
  assert.doesNotMatch(project, /class="page-listing"/)
  const portfolio = await readFile(path.join(output, "projects/index.html"), "utf8")
  assert.match(portfolio, /class="page-listing"/)
  assert.match(portfolio, />Project<\/a>/)
  const recent = home.match(/<div class="recent-notes">.*?<\/ul>/s)?.[0]
  assert.ok(recent)
  assert.doesNotMatch(recent, /A short opening question|More detail/)
  assert.match(recent, /class="recent-excerpt">First problem\.<\/p>/)
  assert.match(recent, /class="recent-excerpt">Intro\.<\/p>/)
  assert.ok(recent.includes("가".repeat(118) + "🍪…</p>"))
  assert.deepEqual(
    [...recent.matchAll(/class="internal">([^<]+)<\/a>/g)].map((m) => m[1]),
    ["Newest", "Project", "Second"],
  )
  assert.equal([...recent.matchAll(/<time /g)].length, 3)
  assert.doesNotMatch(
    await readFile(path.join(output, "blog/four.html"), "utf8"),
    /class="recent-notes"/,
  )
  console.log(
    "Verified empty state, three latest dated links, folder posts, and home-only display.",
  )
} finally {
  if (
    path.dirname(temp) === path.resolve(tmpdir()) &&
    path.basename(temp).startsWith("quartz-home-test-")
  ) {
    await rm(temp, { recursive: true, force: true })
  }
}
