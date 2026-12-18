import { FullSlug, resolveRelative } from "../util/path"
import { isGardenPost } from "./GardenList"
import { GardenIcon } from "./GardenIcon"
import ReaderModeConstructor from "./ReaderMode"
import { QuartzComponent } from "./types"
// @ts-ignore
import script from "./scripts/gardenNav.inline"

const sections = {
  home: "홈",
  learning: "Learning",
  notes: "노트",
  projects: "프로젝트",
  blog: "블로그",
  tags: "태그",
}

const ReaderMode = ReaderModeConstructor()

export const GardenNav: QuartzComponent = (props) => {
  const { allFiles, fileData } = props
  const slug = fileData.slug!
  const posts = allFiles.filter(isGardenPost)
  return (
    <>
      <button
        type="button"
        class="garden-menu"
        aria-label="메뉴"
        aria-controls="garden-nav"
        aria-expanded="false"
      >
        <GardenIcon name="menu" />
      </button>
      <nav id="garden-nav" aria-label="주요 메뉴">
        {(Object.keys(sections) as (keyof typeof sections)[]).map((key) => {
          const home = key === "home"
          if (!home && key !== "tags" && !posts.some((post) => post.slug!.startsWith(key + "/")))
            return null
          const dest = (home ? "index" : key + "/index") as FullSlug
          return (
            <a
              href={resolveRelative(slug, dest)}
              aria-current={
                slug === dest ? "page" : slug.startsWith(key + "/") ? "location" : undefined
              }
            >
              <GardenIcon name={key} />
              {sections[key]}
            </a>
          )
        })}
        <button type="button" data-open-graph="" aria-haspopup="dialog">
          <GardenIcon name="map" />
          기술 그래프
        </button>
        {isGardenPost(fileData) && <ReaderMode {...props} />}
      </nav>
    </>
  )
}

GardenNav.afterDOMLoaded = script
GardenNav.beforeDOMLoaded = ReaderMode.beforeDOMLoaded
GardenNav.css = ReaderMode.css

export const GardenCrumb: QuartzComponent = ({ fileData }) => {
  if (!isGardenPost(fileData)) return null
  const slug = fileData.slug!
  const [section, category] = slug.split("/")
  return (
    <div class="garden-crumb">
      <a href={resolveRelative(slug, `${section}/index` as FullSlug)}>
        <GardenIcon name="back" />
        {sections[section as keyof typeof sections]}
      </a>
      {section === "learning" && (
        <>
          <span aria-hidden="true">/</span>
          <span>{String(fileData.frontmatter!.area)}</span>
        </>
      )}
      {section === "notes" && slug.split("/").length > 2 && (
        <>
          <span aria-hidden="true">/</span>
          <a href={resolveRelative(slug, `notes/${category}/index` as FullSlug)}>
            {category === "math-stats" ? "수학·통계" : category}
          </a>
        </>
      )}
    </div>
  )
}
