import { ComponentChildren } from "preact"
import type { Element, Root } from "hast"
import { toString } from "hast-util-to-string"
import { htmlToJsx } from "../../util/jsx"
import { isLearningLesson } from "../../util/learning"
import { GardenHome } from "../Garden"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

// 문장 위주의 표는 작은 화면에서 한 행씩 읽도록 열 제목을 보존합니다.
function prepareResponsiveTables(tree: Root) {
  function elements(node: Pick<Root, "children">, tag: string) {
    return node.children.filter(
      (child): child is Element => child.type === "element" && child.tagName === tag,
    )
  }
  for (const table of elements(tree, "table")) {
    const [head] = elements(table, "thead")
    const [body] = elements(table, "tbody")
    if (!head || !body) continue
    const headingRows = elements(head, "tr")
    if (headingRows.length !== 1) continue
    const headers = elements(headingRows[0], "th").map((cell) => toString(cell).trim())
    const rows = elements(body, "tr").map((row) => elements(row, "td"))
    if (
      headers.length < 2 ||
      headers.includes("") ||
      rows.some((row) => row.length !== headers.length)
    )
      continue
    if (!rows.some((row) => row.some((cell) => toString(cell).length > 20))) continue
    table.properties.dataStack = true
    for (const row of rows) row.forEach((cell, i) => (cell.properties.dataLabel = headers[i]))
  }
}

const Content: QuartzComponent = ({ fileData, tree, allFiles, cfg }: QuartzComponentProps) => {
  if (
    (fileData.slug?.startsWith("projects/") || isLearningLesson(fileData)) &&
    tree.type === "root"
  )
    prepareResponsiveTables(tree as Root)
  // 홈의 첫 구분선 앞은 첫 화면에, 뒤는 펼쳐 보는 소개에 표시합니다.
  let intro: ComponentChildren = null
  if (fileData.slug === "index" && tree.type === "root") {
    const root = tree as Root
    const divider = root.children.findIndex(
      (node) => node.type === "element" && node.tagName === "hr",
    )
    if (divider !== -1) {
      const lead = { ...root, children: root.children.slice(0, divider) }
      intro = htmlToJsx(fileData.filePath!, lead) as ComponentChildren
      tree = { ...root, children: root.children.slice(divider + 1) } as Root
    }
  }
  const content = htmlToJsx(fileData.filePath!, tree) as ComponentChildren
  const classes: string[] = fileData.frontmatter?.cssclasses ?? []
  const classString = ["popover-hint", ...classes].join(" ")
  const article = <article class={classString}>{content}</article>
  return fileData.slug === "index" ? (
    <GardenHome intro={intro} about={article} cfg={cfg} allFiles={allFiles} />
  ) : (
    article
  )
}

export default (() => Content) satisfies QuartzComponentConstructor
