import { posix } from "node:path"
import type { QuartzPluginData } from "../plugins/vfile"
import { type FullSlug, isRelativeURL, simplifySlug, stripSlashes } from "./path"

export function isLearningLesson({ slug, frontmatter }: QuartzPluginData): boolean {
  return (
    slug?.startsWith("learning/") === true &&
    !slug.endsWith("/index") &&
    frontmatter?.draft === false
  )
}

export function learningLessons(files: QuartzPluginData[]): QuartzPluginData[] {
  return files
    .filter(isLearningLesson)
    .sort(
      (a, b) =>
        Number(a.frontmatter!.area_order) - Number(b.frontmatter!.area_order) ||
        Number(a.frontmatter!.lesson_order) - Number(b.frontmatter!.lesson_order),
    )
}

function positiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0
}

function nonBlank(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

export class LearningValidationError extends Error {}

// AliasRedirects는 ./ 와 ../ 로 시작하는 별칭을 본문 주소에 상대적으로 출력한다.
function outputPath(slug: FullSlug, target: FullSlug) {
  const address = isRelativeURL(target) ? posix.join(simplifySlug(slug), "..", target) : target
  return stripSlashes(posix.normalize(address))
}

export function validateLearning(files: QuartzPluginData[]) {
  const ids = new Set<string>()
  const paths = new Set(["learning", "learning/index"])
  const hidden = new Set<string>()
  const areas = new Map<number, string>()
  const orders = new Map<string, number>()
  const positions = new Set<string>()

  for (const page of files) {
    const { slug, frontmatter: fm } = page
    if (!slug?.startsWith("learning/")) continue
    if (typeof fm?.draft !== "boolean") {
      throw new LearningValidationError(
        `Learning: ${slug} — draft는 true 또는 false로 명시해야 합니다.`,
      )
    }
    if (fm.draft) {
      hidden.add(slug)
      for (const alias of page.aliases ?? []) hidden.add(outputPath(slug, alias))
      continue
    }

    const match = /^learning\/lrn-(\d{3})-[a-z0-9]+(?:-[a-z0-9]+)*-\d{8}\.md$/.exec(
      page.relativePath ?? `${slug}.md`,
    )
    if (!match || fm.doc_id !== `LRN-${match[1]}`) {
      throw new LearningValidationError(`Learning: ${slug} — 파일명과 doc_id를 확인하세요.`)
    }
    if (
      !nonBlank(fm.title) ||
      fm.title === slug.split("/").at(-1) ||
      !nonBlank(fm.description) ||
      !nonBlank(page.text)
    ) {
      throw new LearningValidationError(
        `Learning: ${slug} — title, description, 본문이 필요합니다.`,
      )
    }
    if (
      typeof fm.permalink !== "string" ||
      !/^\/learning\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fm.permalink)
    ) {
      throw new LearningValidationError(
        `Learning: ${slug} — permalink는 /learning/topic-slug 형식이어야 합니다.`,
      )
    }
    const { area, area_order, lesson_order } = fm
    if (!nonBlank(area) || !positiveInteger(area_order) || !positiveInteger(lesson_order)) {
      throw new LearningValidationError(
        `Learning: ${slug} — area와 양의 정수 area_order, lesson_order가 필요합니다.`,
      )
    }
    if (
      (orders.has(area) && orders.get(area) !== area_order) ||
      (areas.has(area_order) && areas.get(area_order) !== area)
    ) {
      throw new LearningValidationError(
        `Learning: ${slug} — area와 area_order의 대응이 일치하지 않습니다.`,
      )
    }
    orders.set(area, area_order)
    areas.set(area_order, area)

    if (ids.has(fm.doc_id)) throw new LearningValidationError(`Learning: ${slug} — doc_id 중복`)
    ids.add(fm.doc_id)
    const position = `${area_order}/${lesson_order}`
    if (positions.has(position))
      throw new LearningValidationError(`Learning: ${slug} — 같은 영역에 lesson_order 중복`)
    positions.add(position)
  }

  if (!ids.size && !hidden.size) return
  // FrontMatter는 permalink도 별칭으로 변환한다. 다른 글의 별칭과 출력 경로가 겹치지 않게 한다.
  for (const { slug, frontmatter: fm, aliases, links } of files) {
    if (!slug || fm?.draft === true || fm?.draft === "true") continue
    if (!slug.startsWith("learning/") && ids.has(String(fm?.doc_id))) {
      throw new LearningValidationError(`Learning: ${slug} — 다른 글과 doc_id 중복`)
    }
    if (links?.some((link) => hidden.has(stripSlashes(link)))) {
      throw new LearningValidationError(`Learning: ${slug} — 미공개 단원 링크를 확인하세요.`)
    }
    for (const address of [slug, ...(aliases ?? [])]) {
      const key = outputPath(slug, address)
      if (key !== "learning" && !key.startsWith("learning/")) continue
      if (paths.has(key))
        throw new LearningValidationError(`Learning: ${slug} — permalink 또는 별칭 중복`)
      paths.add(key)
    }
  }
}
