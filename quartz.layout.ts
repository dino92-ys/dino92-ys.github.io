import { readFileSync } from "node:fs"
import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import type { QuartzPluginData } from "./quartz/plugins/vfile"

const graphOptions = {
  removeTags: ["TIL", "project"],
  focusOnHover: true,
  fontSize: 0.8,
  repelForce: 2.5,
  linkDistance: 60,
  centerForce: 0.3,
}

export function isProjectArticle({ slug, frontmatter }: QuartzPluginData) {
  return slug?.startsWith("projects/") === true && /^PRJ-\d+$/.test(String(frontmatter?.doc_id))
}

function isGardenPost({ slug, frontmatter }: QuartzPluginData) {
  if (!slug || !/^(blog|notes|projects)\//.test(slug)) return false
  // 프로젝트 글은 폴더의 index.md에 작성하고 문서 번호로 목록 페이지와 구분합니다.
  return !slug.endsWith("/index") || Boolean(frontmatter?.doc_id)
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "최근 글",
        limit: 3,
        showTags: false,
        showExcerpt: true,
        filter: isGardenPost,
      }),
      condition: ({ fileData, allFiles }) =>
        fileData.slug === "index" && allFiles.some(isGardenPost),
    }),
  ],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/dino92-ys",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [
    Component.Graph({
      dictionary: readFileSync("content/templates/tag-dictionary.md", "utf8"),
      localGraph: { ...graphOptions, depth: 2 },
      globalGraph: { ...graphOptions, enableRadial: false, fontSize: 0.95 },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer(),
  ],
  right: [],
}
