import { ComponentChildren } from "preact"
import { QuartzComponent, QuartzComponentProps } from "./types"
import { byDateAndAlphabetical } from "./PageList"
import { FullSlug, resolveRelative, simplifySlug } from "../util/path"
import { GardenList, GardenByline, isGardenPost, isProjectArticle, rankTags } from "./GardenList"
import { GardenScene, CookieArt } from "./GardenArt"
import { GardenIcon } from "./GardenIcon"
import { isLearningLesson } from "../util/learning"

function SectionTitle({
  title,
  href,
  linkText = "전체 보기",
}: {
  title: string
  href?: string
  linkText?: string
}) {
  return (
    <div class="garden-section-title">
      <h2>{title}</h2>
      {href && (
        <a href={href}>
          {linkText} <GardenIcon name="arrow" />
        </a>
      )}
    </div>
  )
}

export function GardenHome({
  allFiles,
  cfg,
  intro,
  about,
}: Pick<QuartzComponentProps, "allFiles" | "cfg"> & {
  intro: ComponentChildren
  about: ComponentChildren
}) {
  const slug = "index" as FullSlug
  const posts = allFiles
    .filter((page) => isGardenPost(page) && !isLearningLesson(page))
    .sort(byDateAndAlphabetical(cfg))
  const recent = posts.slice(0, 3)
  const project = posts.find(
    (page) => isProjectArticle(page) && page.frontmatter?.doc_id === "PRJ-004",
  )
  return (
    <>
      <div class="garden-hero">
        <div class="garden-intro">
          <div class="garden-kicker">
            <GardenIcon name="sprout" />
            About me
          </div>
          <div class="popover-hint">
            <h1>
              안녕하세요, <em>Dino</em>입니다.
            </h1>
            {intro}
          </div>
          <div class="garden-interests">
            {["LLM", "RAG", "Information Retrieval", "Data Engineering"].map((label) => (
              <span>{label}</span>
            ))}
          </div>
        </div>
        <GardenScene />
      </div>
      <div class="garden-feed">
        {posts.length > 0 && (
          <div class="recent-notes">
            <SectionTitle
              title="최근 글"
              linkText={
                recent.every((post) => post.slug!.startsWith("notes/"))
                  ? "전체 보기"
                  : "노트 전체 보기"
              }
              href={posts.some((post) => post.slug!.startsWith("notes/")) ? "./notes/" : undefined}
            />
            <GardenList pages={recent} cfg={cfg} slug={slug} showExcerpt />
          </div>
        )}
        {project && (
          <section class="garden-feature">
            <SectionTitle title="대표 프로젝트" href="./projects/" />
            <div class="featured-project">
              <GardenList pages={[project]} cfg={cfg} slug={slug} showExcerpt />
              <CookieArt />
            </div>
          </section>
        )}
        <details class="garden-about">
          <summary>Dino와 정원 소개</summary>
          {about}
        </details>
      </div>
    </>
  )
}

export const MajorTags: QuartzComponent = ({ allFiles, fileData }) => {
  const tags = rankTags(allFiles).slice(0, 5)
  if (!tags.length) return null
  return (
    <section class="garden-ranking">
      <SectionTitle title="주요 태그" href="./tags/" />
      {tags.map(([tag, count]) => (
        <a href={resolveRelative(fileData.slug!, `tags/${tag}` as FullSlug)}>
          <span>#{tag}</span>
          <small>{count}</small>
        </a>
      ))}
    </section>
  )
}

export const GardenMeta: QuartzComponent = ({ fileData, cfg }) => (
  <>
    {isLearningLesson(fileData) && (
      <p class="learning-question">{fileData.frontmatter!.description}</p>
    )}
    <GardenByline page={fileData} cfg={cfg} slug={fileData.slug!} />
    {fileData.toc && fileData.toc.length > 0 && (
      <details class="garden-compact-toc">
        <summary>{isLearningLesson(fileData) ? "이 글의 목차" : "목차"}</summary>
        {fileData.toc.map((item) => (
          <a href={`#${item.slug}`}>{item.text}</a>
        ))}
      </details>
    )}
  </>
)

export const RelatedNotes: QuartzComponent = ({ fileData, allFiles, cfg }) => {
  const slug = fileData.slug!
  if (!slug.startsWith("notes/") || !isGardenPost(fileData)) return null
  const tags = new Set(fileData.frontmatter?.tags?.filter((tag) => tag !== "TIL"))
  const notes = allFiles
    .filter((page) => isGardenPost(page) && page.slug!.startsWith("notes/") && page.slug !== slug)
    .sort(byDateAndAlphabetical(cfg))
  const related = notes
    .map((page) => {
      const common = page.frontmatter?.tags?.filter((tag) => tags.has(tag)).length ?? 0
      const linked =
        fileData.links?.includes(simplifySlug(page.slug!)) ||
        page.links?.includes(simplifySlug(slug))
      return { page, common, linked: Boolean(linked) }
    })
    .filter((item) => item.linked || item.common)
    .sort((a, b) => Number(b.linked) - Number(a.linked) || b.common - a.common)
  if (!notes.length) return null
  const matches = related.length ? related.map((item) => item.page) : notes
  return (
    <section class="related-notes">
      <h2>{related.length ? "관련 글" : "다른 노트"}</h2>
      {matches.slice(0, 3).map((page) => (
        <a href={resolveRelative(slug, page.slug!)}>
          {page.frontmatter?.title}
          <GardenIcon name="arrow" />
        </a>
      ))}
    </section>
  )
}
