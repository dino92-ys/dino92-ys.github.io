import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { pathToRoot } from "../util/path"
import { Daisy } from "./Daisy"

const PageTitle: QuartzComponent = ({ fileData, cfg }) => (
  <a class="garden-brand" href={pathToRoot(fileData.slug!)} aria-label={`${cfg.pageTitle} 홈`}>
    <Daisy />
    <Daisy small />
    {cfg.pageTitle}
  </a>
)

export default (() => PageTitle) satisfies QuartzComponentConstructor
