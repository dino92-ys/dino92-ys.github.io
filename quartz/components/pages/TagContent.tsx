import { FullSlug, getAllSegmentPrefixes, resolveRelative, simplifySlug } from "../../util/path"
import { GardenIcon } from "../GardenIcon"
import { GardenHeading, GardenList, isDirectoryEntry, rankTags } from "../GardenList"
import { byDateAndAlphabetical, SortFn } from "../PageList"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

interface TagContentOptions {
  sort?: SortFn
  numPages?: number
}

export default ((opts?: TagContentOptions) => {
  const TagContent: QuartzComponent = ({ tree, fileData, allFiles, cfg }: QuartzComponentProps) => {
    const slug = fileData.slug
    if (!(slug?.startsWith("tags/") || slug === "tags")) {
      throw new Error(`Component "TagContent" tried to render a non-tag page: ${slug}`)
    }

    const tag = simplifySlug(slug.slice("tags/".length) as FullSlug)
    const tagged = (name: string) =>
      allFiles
        .filter(
          (page) =>
            isDirectoryEntry(page) &&
            (page.frontmatter?.tags ?? []).flatMap(getAllSegmentPrefixes).includes(name),
        )
        .sort(opts?.sort ?? byDateAndAlphabetical(cfg))

    if (tag === "/") {
      return (
        <div class="popover-hint garden-directory">
          <GardenHeading icon="tags" label="Topics" title="태그" tree={tree} fileData={fileData} />
          <ul class="garden-topics">
            {rankTags(allFiles).map(([name, count]) => (
              <li>
                <a href={resolveRelative(slug, `tags/${name}` as FullSlug)}>
                  <strong>
                    <span aria-hidden="true">#</span>
                    {name}
                  </strong>
                  <span>
                    {count}편 <GardenIcon name="arrow" />
                  </span>
                </a>
                {opts?.numPages && opts.numPages > 0 ? (
                  <GardenList pages={tagged(name).slice(0, opts.numPages)} slug={slug} cfg={cfg} />
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )
    }

    const pages = tagged(tag)
    return (
      <div class="popover-hint garden-directory">
        <a class="garden-back" href={resolveRelative(slug, "tags/index" as FullSlug)}>
          <GardenIcon name="back" /> 태그
        </a>
        <GardenHeading
          icon="tags"
          label="Tag"
          title={`#${tag}`}
          count={pages.length}
          tree={tree}
          fileData={fileData}
        />
        <div class="page-listing">
          <GardenList pages={pages} slug={slug} cfg={cfg} />
        </div>
      </div>
    )
  }
  return TagContent
}) satisfies QuartzComponentConstructor
