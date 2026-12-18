import { FullSlug, resolveRelative, simplifySlug } from "../../util/path"
import { GardenHeading, GardenList, isDirectoryEntry, isProjectArticle } from "../GardenList"
import { byDateAndAlphabetical, SortFn } from "../PageList"
import { LearningIndex } from "../Learning"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

interface FolderContentOptions {
  showFolderCount: boolean
  showSubfolders: boolean
  sort?: SortFn
}

const folderNames = new Map([
  ["notes", "노트"],
  ["projects", "프로젝트"],
  ["blog", "블로그"],
  ["math-stats", "수학·통계"],
  ["database", "데이터베이스"],
  ["tools", "도구"],
])

export default ((opts?: Partial<FolderContentOptions>) => {
  const FolderContent: QuartzComponent = ({
    tree,
    fileData,
    allFiles,
    cfg,
  }: QuartzComponentProps) => {
    const slug = fileData.slug!
    const folder = simplifySlug(slug)
    if (folder === "learning/") return <LearningIndex slug={slug} allFiles={allFiles} />
    const [section, category] = folder.split("/")
    const posts = allFiles.filter(isDirectoryEntry)
    const pages = posts
      .filter((page) => {
        if (!page.slug!.startsWith(folder)) return false
        return (
          opts?.showSubfolders !== false ||
          !page.slug!.slice(folder.length).includes("/") ||
          isProjectArticle(page)
        )
      })
      .sort(opts?.sort ?? byDateAndAlphabetical(cfg))

    // 기존 노트 폴더 주소를 필터로 사용해 분류별 링크와 뒤로 가기를 유지합니다.
    const categories = new Set<string>()
    if (section === "notes" && opts?.showSubfolders !== false) {
      for (const post of posts) {
        const [root, name, file] = post.slug!.split("/")
        if (root === section && file) categories.add(name)
      }
    }
    const projects = section === "projects"
    const title = folderNames.get(section) ?? fileData.frontmatter?.title ?? section
    return (
      <div class="popover-hint garden-directory">
        <GardenHeading
          icon={projects ? "projects" : section === "blog" ? "blog" : "notes"}
          label={section}
          title={title}
          count={opts?.showFolderCount === false ? undefined : pages.length}
          tree={tree}
          fileData={fileData}
        />
        {categories.size > 0 && (
          <nav class="garden-filters" aria-label="노트 분류">
            {["", ...[...categories].sort()].map((name) => (
              <a
                href={resolveRelative(
                  slug,
                  (name ? `notes/${name}/index` : "notes/index") as FullSlug,
                )}
                aria-current={category === name ? "page" : undefined}
              >
                {name ? (folderNames.get(name) ?? name) : "전체"}
              </a>
            ))}
          </nav>
        )}
        <div class="page-listing">
          <GardenList pages={pages} slug={slug} cfg={cfg} projects={projects} />
        </div>
      </div>
    )
  }
  return FolderContent
}) satisfies QuartzComponentConstructor
