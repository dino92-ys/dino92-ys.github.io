import { joinSegments } from "../../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const NotFound: QuartzComponent = ({ cfg }: QuartzComponentProps) => {
  // If baseUrl contains a pathname after the domain, use this as the home link
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = url.pathname.replace(/\/?$/, "/")

  return (
    <article class="garden-lost popover-hint">
      <div class="lost-code" role="img" aria-label="404">
        <span>4</span>
        <div class="lost-portrait">
          <img src={joinSegments(baseDir, "static/icon.png")} alt="" width="564" height="423" />
        </div>
        <span>4</span>
      </div>
      <h1>이 페이지, 제가 안 먹었어요.</h1>
      <p>요청하신 페이지를 찾을 수 없어요.</p>
      <a href={baseDir}>
        <span aria-hidden="true">←</span> 정원으로 돌아가기
      </a>
    </article>
  )
}

export default (() => NotFound) satisfies QuartzComponentConstructor
