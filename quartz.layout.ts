import { readFileSync } from "node:fs"
import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { GardenCrumb, GardenNav } from "./quartz/components/GardenNav"
import { GardenMeta, MajorTags, RelatedNotes } from "./quartz/components/Garden"
import { LearningNav } from "./quartz/components/Learning"
import type { QuartzComponent, QuartzComponentProps } from "./quartz/components/types"

export { isProjectArticle } from "./quartz/components/GardenList"

const graphOptions = {
  removeTags: ["TIL", "project"],
  focusOnHover: true,
  fontSize: 0.8,
  repelForce: 2.5,
  linkDistance: 60,
  centerForce: 0.3,
}

const graph = Component.Graph({
  dictionary: readFileSync("content/templates/tag-dictionary.md", "utf8"),
  localGraph: { ...graphOptions, depth: 2 },
  globalGraph: { ...graphOptions, enableRadial: false, fontSize: 0.95 },
})

const navigation = [Component.PageTitle(), Component.Search(), GardenNav, Component.Darkmode()]

const isHome = ({ fileData }: QuartzComponentProps) => fileData.slug === "index"
const onArticle = (component: QuartzComponent) =>
  Component.ConditionalRender({ component, condition: (page) => !isHome(page) })

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [LearningNav, RelatedNotes],
  footer: Component.Footer({
    links: { GitHub: "https://github.com/dino92-ys" },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [GardenCrumb, onArticle(Component.ArticleTitle()), onArticle(GardenMeta)],
  left: navigation,
  right: [
    onArticle(Component.TableOfContents()),
    graph,
    Component.ConditionalRender({ component: MajorTags, condition: isHome }),
    onArticle(Component.Backlinks()),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [],
  left: navigation,
  right: [graph],
}
