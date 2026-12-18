import type { QuartzPluginData } from "../plugins/vfile"
import { isLearningLesson, learningLessons } from "../util/learning"
import { FullSlug, resolveRelative } from "../util/path"
import { GardenIcon } from "./GardenIcon"
import type { QuartzComponent } from "./types"

function LearningBook() {
  return (
    <svg
      class="learning-book"
      viewBox="0 0 210 174"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="107" cy="149" rx="83" ry="9" fill="var(--highlight)" stroke="none" />
      <path
        d="M16 95Q70 83 105 111Q144 84 195 94L200 143Q150 134 108 153H100Q60 135 11 143Z"
        fill="currentColor"
      />
      <path
        d="M21 87Q65 79 105 106Q144 79 190 87L197 137Q151 130 105 149Q58 130 14 137Z"
        fill="var(--highlight)"
      />
      <path
        d="M25 80Q74 77 105 103Q140 75 186 80L193 132Q141 126 105 147Q66 125 18 132Z"
        fill="var(--paper)"
      />
      <path
        d="M105 103V147M45 97q22 0 41 10m-42-1q23 2 42 10m-42-1q19 1 34 7M125 108q20-10 43-11m-43 20q14-7 28-9"
        stroke="var(--muted)"
      />
      <path d="M154 130l3 23 6-5 6 3-3-22" stroke="var(--brass)" fill="var(--brass)" />
      <path d="M105 101Q109 67 102 40M106 77Q94 60 79 55M105 61Q116 44 136 40" />
      <path
        d="M101 71Q75 73 63 45Q94 43 101 71M103 44Q81 32 94 12Q115 21 103 44Z"
        fill="var(--highlight)"
      />
      <path d="M106 60Q108 30 149 27Q145 55 106 60Z" fill="var(--twig)" />
      <path d="M103 73Q87 59 76 53M108 58Q122 42 137 35" />
      <path
        d="M43 34v14m-7-7h14M171 58v12m-6-6h12M155 8v8m-4-4h8"
        stroke="var(--brass)"
        stroke-width="2.2"
      />
    </svg>
  )
}

export function LearningIndex({
  slug,
  allFiles,
}: {
  slug: FullSlug
  allFiles: QuartzPluginData[]
}) {
  const areas = Map.groupBy(learningLessons(allFiles), (page) => String(page.frontmatter!.area))
  return (
    <div class="learning-index popover-hint">
      <header>
        <div>
          <div class="garden-kicker">
            <GardenIcon name="learning" /> Learning
          </div>
          <h1>AI를 공부하며 쓰는 교재</h1>
          <p>데이터와 검색에서 만난 질문을 따라 수학과 AI의 원리를 한 단원씩 풀어봅니다.</p>
        </div>
        <LearningBook />
      </header>
      {Array.from(areas, ([area, lessons]) => (
        <section>
          <h2>{area}</h2>
          <ol>
            {lessons.map((lesson) => (
              <li>
                <a
                  class="internal"
                  data-no-popover="true"
                  href={resolveRelative(slug, lesson.slug!)}
                >
                  <span>
                    <strong>{lesson.frontmatter!.title}</strong>
                    {lesson.frontmatter!.description}
                  </span>
                  <span aria-hidden="true">
                    단원 읽기 <GardenIcon name="arrow" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

export const LearningNav: QuartzComponent = ({ fileData, allFiles }) => {
  if (!isLearningLesson(fileData)) return null
  const slug = fileData.slug!
  const lessons = learningLessons(allFiles)
  const index = lessons.findIndex((lesson) => lesson.slug === slug)
  if (index === -1) return null
  const prev = lessons[index - 1]
  const next = lessons[index + 1]
  return (
    <nav class="learning-nav" aria-label="단원 이동">
      {prev && (
        <a rel="prev" href={resolveRelative(slug, prev.slug!)}>
          <span>
            <GardenIcon name="back" /> 이전 단원
          </span>
          {prev.frontmatter!.title}
        </a>
      )}
      <a href={resolveRelative(slug, "learning/index" as FullSlug)}>
        <GardenIcon name="learning" /> 교재 목차
      </a>
      {next && (
        <a rel="next" href={resolveRelative(slug, next.slug!)}>
          <span>
            다음 단원 <GardenIcon name="arrow" />
          </span>
          {next.frontmatter!.title}
        </a>
      )}
    </nav>
  )
}
