import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/graph.inline"
import style from "./styles/graph.scss"
import { buildGraph, parseDictionary } from "./scripts/graphData"
import { classNames } from "../util/lang"

export interface D3Config {
  drag: boolean
  zoom: boolean
  depth: number
  scale: number
  repelForce: number
  centerForce: number
  linkDistance: number
  fontSize: number
  opacityScale: number
  removeTags: string[]
  showTags: boolean
  focusOnHover?: boolean
  enableRadial?: boolean
}

interface GraphOptions {
  dictionary?: string
  localGraph: Partial<D3Config> | undefined
  globalGraph: Partial<D3Config> | undefined
}

const defaultOptions: GraphOptions = {
  localGraph: {
    drag: true,
    zoom: true,
    depth: 1,
    scale: 1.1,
    repelForce: 0.5,
    centerForce: 0.3,
    linkDistance: 30,
    fontSize: 0.6,
    opacityScale: 1,
    showTags: true,
    removeTags: [],
    focusOnHover: false,
    enableRadial: false,
  },
  globalGraph: {
    drag: true,
    zoom: true,
    depth: -1,
    scale: 0.9,
    repelForce: 0.5,
    centerForce: 0.2,
    linkDistance: 30,
    fontSize: 0.6,
    opacityScale: 1,
    showTags: true,
    removeTags: [],
    focusOnHover: true,
    enableRadial: true,
  },
}

export default ((opts?: Partial<GraphOptions>) => {
  const dictionary = opts?.dictionary ? parseDictionary(opts.dictionary) : undefined
  const cache = new WeakMap<QuartzComponentProps["allFiles"], string>()
  const Graph: QuartzComponent = ({ displayClass, fileData, allFiles }: QuartzComponentProps) => {
    const localGraph = { ...defaultOptions.localGraph, ...opts?.localGraph }
    const globalGraph = { ...defaultOptions.globalGraph, ...opts?.globalGraph }
    if (fileData.slug === "index") localGraph.depth = -1
    if (!cache.has(allFiles)) {
      cache.set(
        allFiles,
        JSON.stringify(buildGraph(allFiles, localGraph.removeTags ?? [], dictionary)),
      )
    }
    return (
      <div class={classNames(displayClass, "graph")} data-topics={cache.get(allFiles)}>
        <h3>기술 그래프</h3>
        <div class="graph-outer">
          <div class="graph-container" data-cfg={JSON.stringify(localGraph)}></div>
          <button
            type="button"
            class="global-graph-icon"
            aria-label="전체 그래프 열기"
            aria-haspopup="dialog"
            title="전체 그래프 열기"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
            </svg>
          </button>
          <div class="graph-key"></div>
        </div>
        <dialog class="global-graph-outer" aria-label="전체 그래프">
          <div class="graph-toolbar">
            <div>
              <span lang="en">Connections</span>
              <h2>기술 그래프</h2>
            </div>
            <button type="button" class="graph-close" aria-label="전체 그래프 닫기">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <div class="graph-body">
            <div class="global-graph-container" data-cfg={JSON.stringify(globalGraph)}></div>
            <div class="graph-details" tabindex={-1} aria-live="polite"></div>
          </div>
          <div class="graph-legend"></div>
        </dialog>
      </div>
    )
  }

  Graph.css = style
  Graph.afterDOMLoaded = script

  return Graph
}) satisfies QuartzComponentConstructor
