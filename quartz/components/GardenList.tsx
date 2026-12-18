import type { Root } from "hast"
import { toString } from "hast-util-to-string"
import type { ComponentChildren } from "preact"
import type { GlobalConfiguration } from "../cfg"
import type { QuartzPluginData } from "../plugins/vfile"
import { htmlToJsx } from "../util/jsx"
import { isLearningLesson } from "../util/learning"
import { FullSlug, getAllSegmentPrefixes, resolveRelative } from "../util/path"
import { getDate } from "./Date"
import { GardenIcon } from "./GardenIcon"
import type { QuartzComponentProps } from "./types"

export function isProjectArticle({ slug, frontmatter }: QuartzPluginData) {
  return slug?.startsWith("projects/") === true && /^PRJ-\d+$/.test(String(frontmatter?.doc_id))
}

export function isDirectoryEntry(page: QuartzPluginData) {
  const { slug, frontmatter } = page
  if (!slug || slug === "index" || slug.startsWith("tags/")) return false
  if (slug.startsWith("learning/")) return isLearningLesson(page)
  if (frontmatter?.draft === true || frontmatter?.draft === "true") return false
  // 프로젝트는 폴더의 index.md에 작성하므로 문서 번호로 목록과 구분합니다.
  return !slug.endsWith("/index") || Boolean(frontmatter?.doc_id)
}

export function isGardenPost(page: QuartzPluginData) {
  return isDirectoryEntry(page) && /^(learning|blog|notes|projects)\//.test(page.slug!)
}

export function rankTags(pages: QuartzPluginData[]) {
  const counts = new Map<string, number>()
  for (const page of pages) {
    if (!isDirectoryEntry(page)) continue
    const tags = (page.frontmatter?.tags ?? []).flatMap(getAllSegmentPrefixes)
    for (const tag of new Set(tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }
  return [...counts].sort(([a, x], [b, y]) => y - x || a.localeCompare(b, "ko"))
}

function shorten(text: string) {
  const characters = Array.from(text)
  return characters.length > 120 ? characters.slice(0, 119).join("").trimEnd() + "…" : text
}

export function excerptsFor(page: QuartzPluginData) {
  let section = ""
  let first = ""
  let summary = ""
  let background = ""
  for (const node of page.htmlAst?.children ?? []) {
    if (node.type !== "element") continue
    if (/^h[1-6]$/.test(node.tagName)) section = String(node.properties.id ?? "")
    if (node.tagName !== "p") continue
    const text = toString(node).replace(/\s+/g, " ").trim()
    first ||= text
    if (section === "한-줄-요약") summary ||= text
    if (section === "배경과-문제") background ||= text
    if (summary && background) break
  }
  const lead = background.split(/(?<=[.!?。！？])\s/u, 1)[0]
  return summary || background
    ? [summary, shorten(lead)].filter(Boolean)
    : [shorten(first)].filter(Boolean)
}

type HeadingProps = Pick<QuartzComponentProps, "tree" | "fileData"> & {
  icon: "notes" | "projects" | "blog" | "tags"
  label: string
  title: string
  count?: number
}

export function GardenHeading({ icon, label, title, count, tree, fileData }: HeadingProps) {
  const intro = (tree as Root).children.length
    ? (htmlToJsx(fileData.filePath!, tree) as ComponentChildren)
    : fileData.frontmatter?.description
  return (
    <div class="garden-heading">
      <div class="garden-kicker">
        <GardenIcon name={icon} />
        {label}
      </div>
      <h1>
        {title}
        {count !== undefined && <span>{count}편</span>}
      </h1>
      {intro && <article class={fileData.frontmatter?.cssclasses?.join(" ")}>{intro}</article>}
    </div>
  )
}

interface GardenListContext {
  slug: FullSlug
  cfg: GlobalConfiguration
}

export function GardenByline({ page, slug, cfg }: GardenListContext & { page: QuartzPluginData }) {
  const tags = page.frontmatter?.tags ?? []
  const date = getDate(cfg, page)
  if (!date && !tags.length) return null
  return (
    <div class="garden-byline">
      {date && (
        <time datetime={date.toISOString()}>
          {[date.getFullYear(), date.getMonth() + 1, date.getDate()]
            .map((part) => String(part).padStart(2, "0"))
            .join(".")}
        </time>
      )}
      {date && tags.length > 0 && <span class="byline-dot" aria-hidden="true" />}
      {tags.map((tag) => (
        <a
          data-no-popover="true"
          href={resolveRelative(slug, `tags/${tag}` as FullSlug)}
          class="internal tag-link"
        >
          {tag}
        </a>
      ))}
    </div>
  )
}

interface GardenListProps extends GardenListContext {
  pages: QuartzPluginData[]
  showExcerpt?: boolean
  projects?: boolean
}

export function GardenList({ pages, slug, cfg, showExcerpt, projects }: GardenListProps) {
  const Heading = slug === "index" ? "h3" : "h2"
  return (
    <ul class={projects ? "garden-list project-list" : "garden-list"}>
      {pages.map((page) => {
        const excerpts = showExcerpt || projects ? excerptsFor(page) : []
        // 홈의 노트는 첫 문장만 보여 줍니다. 프로젝트는 요약과 배경을 구분합니다.
        const compact = slug === "index" && page.slug?.startsWith("notes/")
        return (
          <li>
            <Heading>
              <a data-no-popover="true" href={resolveRelative(slug, page.slug!)} class="internal">
                {page.frontmatter?.title}
              </a>
            </Heading>
            {(projects ? excerpts.slice(0, 1) : excerpts).map((text) => (
              <p class="recent-excerpt">
                {compact ? text.split(/(?<=[.!?。！？])\s/u, 1)[0] : text}
              </p>
            ))}
            <GardenByline page={page} slug={slug} cfg={cfg} />
            {projects && (
              <span class="read-project" aria-hidden="true">
                프로젝트 읽기 <GardenIcon name="arrow" />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
