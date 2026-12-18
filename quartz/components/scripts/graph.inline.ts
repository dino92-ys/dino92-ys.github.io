import {
  drag,
  forceSimulation,
  forceManyBody,
  forceLink,
  forceCollide,
  forceX,
  forceY,
  select,
  zoom,
  zoomIdentity,
} from "d3"
import type { SimulationNodeDatum } from "d3"
import type { Topic, TopicGraph } from "./graphData"
import type { D3Config } from "../Graph"
import { FullSlug, resolveRelative } from "../../util/path"

type Point = Topic & SimulationNodeDatum
const fields = new Map([
  ["AI", "인공지능"],
  ["IR", "정보 검색"],
  ["업무 자동화", "업무 자동화"],
])
function color(group: string) {
  const key =
    group === "AI" ? "ai" : group === "IR" ? "ir" : group === "업무 자동화" ? "automation" : "other"
  return "var(--graph-" + key + ")"
}

function neighbourhood(data: TopicGraph, slug: FullSlug, depth: number) {
  const visible = new Set(data.nodes.filter((n) => n.articles.includes(slug)).map((n) => n.id))
  if (depth < 0 || !visible.size) return data
  for (let i = 0; i < depth; i++) {
    const prev = new Set(visible)
    for (const { from, to } of data.links) {
      if (prev.has(from)) visible.add(to)
      if (prev.has(to)) visible.add(from)
    }
  }
  return {
    nodes: data.nodes.filter((n) => visible.has(n.id)),
    links: data.links.filter((l) => visible.has(l.from) && visible.has(l.to)),
  }
}

function draw(
  el: HTMLElement,
  graph: TopicGraph,
  slug: FullSlug,
  expanded: boolean,
  choose: (n: Topic) => void,
) {
  el.replaceChildren()
  const width = el.clientWidth,
    height = el.clientHeight
  if (!width || !height) return
  const cfg: D3Config = JSON.parse(el.dataset.cfg!)
  if (!graph.nodes.length) {
    el.textContent = "공개된 기술 태그가 없습니다."
    return
  }
  const points: Point[] = graph.nodes.map((n) => ({ ...n }))
  const byId = new Map(points.map((n) => [n.id, n]))
  const edges = graph.links.map((l) => ({
    ...l,
    source: byId.get(l.from)!,
    target: byId.get(l.to)!,
  }))
  const compact = !expanded || Math.min(width, height) < 350
  const fontSize = compact ? Math.min(12, cfg.fontSize * 15) : cfg.fontSize * 15
  const radius = (n: Topic) =>
    (compact ? 4 : 6) + Math.min(10, Math.sqrt(n.articles.length) * (compact ? 2 : 3))
  const sim = forceSimulation(points)
    .force("repel", forceManyBody().strength(-100 * cfg.repelForce))
    .force("link", forceLink<Point, (typeof edges)[number]>(edges).distance(cfg.linkDistance))
    .force("x", forceX().strength(cfg.centerForce * 0.32))
    .force("y", forceY().strength(cfg.centerForce * 0.32))
    .force("space", forceCollide<Point>(cfg.linkDistance * 0.42))
    .stop()
    .tick(160)
  sim.stop()
  function fit(axis: "x" | "y", size: number, pad: number) {
    const values = points.map((p) => p[axis]!)
    const min = Math.min(...values),
      max = Math.max(...values)
    const scale = Math.min(Math.max(0, size - 2 * pad) / Math.max(1, max - min), expanded ? 3 : 1.2)
    for (const p of points) p[axis] = size / 2 + (p[axis]! - (min + max) / 2) * scale
  }
  fit("x", width, compact ? 20 : 42)
  fit("y", height, compact ? 24 : 42)
  const svg = select(el)
    .append("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("role", "group")
    .attr("aria-label", "기술과 개념의 연결")
  const layer = svg.append("g")
  const lines = layer
    .selectAll("line")
    .data(edges)
    .join("line")
    .attr("stroke-width", (e) => 1.15 + Math.min(1.5, e.count * 0.25))
    .attr("stroke-dasharray", (e) =>
      e.relations.some((r) => r.kind === "category") ? null : e.relations.length ? "5 3" : "1 4",
    )
    .attr("stroke-linecap", "round")
  const label = (p: Topic) => p.id + " · 직접 연결 " + p.articles.length + "편"
  const nodes = layer
    .selectAll<SVGGElement, Point>("g")
    .data(points)
    .join("g")
    .attr("role", "button")
    .attr("tabindex", 0)
    .attr("aria-label", label)
    .attr("aria-haspopup", expanded ? null : "dialog")
    .attr("data-topic", (p) => p.id)
    .classed("mentioned", (p) => !expanded && p.articles.includes(slug))
    .style("color", (n) => color(n.group))
  nodes
    .append("circle")
    .attr("r", (n) => Math.max(compact ? 13 : 20, radius(n) + 5))
    .attr("fill", "transparent")
  nodes
    .append("circle")
    .attr("class", "topic-ring")
    .attr("r", (n) => radius(n) + 4)
    .attr("fill", "var(--graph-surface)")
  nodes
    .append("circle")
    .attr("class", "topic-dot")
    .attr("r", radius)
    .attr("fill", (p) => (p.articles.length ? "currentColor" : "var(--graph-surface)"))
  nodes
    .append("text")
    .text((n) => n.id)
    .attr("font-size", fontSize)
    .attr("text-anchor", "middle")
    .attr("dominant-baseline", "central")
    .attr("font-weight", (n) => (n.articles.includes(slug) || n.articles.length ? "700" : "500"))
  const caption = document.createElement("div")
  caption.className = "graph-caption"
  el.append(caption)
  let transform = zoomIdentity
  function layout() {
    lines
      .attr("x1", (l) => l.source.x!)
      .attr("y1", (l) => l.source.y!)
      .attr("x2", (l) => l.target.x!)
      .attr("y2", (l) => l.target.y!)
    nodes.attr("transform", (p) => "translate(" + p.x + "," + p.y + ")")
    const boxes = points.map((n) => ({ x: n.x!, y: n.y!, w: radius(n) + 3, h: radius(n) + 3 }))
    const order = nodes.sort((a, b) => b.articles.length - a.articles.length).nodes()
    for (const item of order) {
      const n = select<SVGGElement, Point>(item).datum()
      const text = item.querySelector("text")!
      const w = text.getComputedTextLength() / 2 + 1,
        h = fontSize * 0.57
      const x = n.x!,
        y = n.y!,
        r = radius(n) + 6
      const left = Math.max(w + 2, Math.min(width - w - 2, x))
      const options = [
        [left, y + r + h],
        [left, y - r - h],
        [x + r + w, y],
        [x - r - w, y],
        [left - w, y + r + h],
        [left + w, y - r - h],
        [left + w, y + r + h],
        [left - w, y - r - h],
      ]
      const slot = options.find(
        ([a, b]) =>
          a >= w &&
          a <= width - w &&
          b >= h &&
          b <= height - h &&
          !boxes.some((box) => Math.abs(box.x - a) < box.w + w && Math.abs(box.y - b) < box.h + h),
      )
      const [a, b] = slot ?? options[0]
      text.setAttribute("x", String(a - x))
      text.setAttribute("y", String(b - y))
      text.style.visibility = slot || !compact || transform.k > 1.3 ? "visible" : "hidden"
      if (slot) boxes.push({ x: a, y: b, w, h })
    }
  }
  function highlight(p?: Point) {
    const nearby = new Set([p])
    lines.classed("active", (edge) => {
      const active = edge.source === p || edge.target === p
      if (active) {
        nearby.add(edge.source)
        nearby.add(edge.target)
      }
      return active
    })
    layer.classed("focusing", !!p)
    nodes.classed("nearby", (n) => nearby.has(n)).classed("hovered", (n) => n === p)
    caption.textContent = p ? label(p) : ""
    caption.classList.toggle("above", !!p && transform.applyY(p.y!) > height / 2)
  }
  nodes
    .on("pointerenter focus", (_, p) => highlight(p))
    .on("pointerleave blur", () => highlight())
    .on("click", (e, p) => {
      if (!e.defaultPrevented) choose(p)
    })
    .on("keydown", (e, p) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        choose(p)
      }
    })
  if (cfg.drag)
    nodes.call(
      drag<SVGGElement, Point>()
        .clickDistance(4)
        .on("drag", (event, n) => {
          n.x = event.x
          n.y = event.y
          layout()
        }),
    )
  if (cfg.zoom)
    svg.call(
      zoom<SVGSVGElement, unknown>()
        .scaleExtent([0.5, 4])
        .on("zoom", (e) => {
          const changed = transform.k > 1.3 !== e.transform.k > 1.3
          transform = e.transform
          layer.attr("transform", transform.toString())
          if (changed) layout()
        }),
    )
  layout()
}

document.addEventListener("nav", (e: CustomEventMap["nav"]) => {
  const slug = e.detail.url
  for (const root of document.querySelectorAll<HTMLElement>(".graph[data-topics]")) {
    const data: TopicGraph = JSON.parse(root.dataset.topics!)
    const local = root.querySelector<HTMLElement>(".graph-container")!
    const dialog = root.querySelector<HTMLDialogElement>(".global-graph-outer")!
    const global = dialog.querySelector<HTMLElement>(".global-graph-container")!
    const localData = neighbourhood(data, slug, JSON.parse(local.dataset.cfg!).depth)
    const globalData = neighbourhood(data, slug, JSON.parse(global.dataset.cfg!).depth)
    const panel = dialog.querySelector<HTMLElement>(".graph-details")!
    const legend = dialog.querySelector<HTMLElement>(".graph-legend")!
    const open = root.querySelector<HTMLButtonElement>(".global-graph-icon")!
    const menu = document.querySelectorAll<HTMLButtonElement>("[data-open-graph]")
    const close = dialog.querySelector<HTMLButtonElement>(".graph-close")!
    const topics = new Map(data.nodes.map((n) => [n.id, n]))
    function add<K extends keyof HTMLElementTagNameMap>(parent: Element, kind: K, text: string) {
      const child = document.createElement(kind)
      child.textContent = text
      parent.append(child)
      return child
    }
    function renderKey(key: HTMLElement, graph: TopicGraph) {
      key.replaceChildren()
      for (const field of new Set(graph.nodes.map((n) => n.group))) {
        const label = field === "AI" && key !== legend ? "AI" : (fields.get(field) ?? field)
        const badge = add(key, "span", label)
        badge.style.setProperty("--dot", color(field))
      }
    }
    renderKey(root.querySelector<HTMLElement>(".graph-key")!, localData)
    renderKey(legend, globalData)
    if (globalData.links.length) add(legend, "small", "실선 분류 · 파선 사용 · 점선 공동 등장")
    function mark() {
      for (const node of global.querySelectorAll<SVGGElement>("[data-topic]")) {
        node.setAttribute("aria-pressed", String(node.dataset.topic === panel.dataset.selected))
      }
    }
    async function details(n: Topic) {
      panel.dataset.selected = n.id
      mark()
      panel.replaceChildren()
      const heading = add(panel, "h3", n.id)
      heading.style.color = color(n.group)
      add(panel, "p", "직접 연결 " + n.articles.length + "편")
      const list = add(panel, "div", "")
      const siblings = add(panel, "div", "")
      for (const link of data.links) {
        if (link.from !== n.id && link.to !== n.id) continue
        const other = link.from === n.id ? link.to : link.from
        const kinds: string[] = link.relations.map(({ kind, from }) =>
          kind === "category"
            ? from === n.id
              ? "하위"
              : "상위"
            : from === n.id
              ? "사용"
              : "활용처",
        )
        if (link.count) kinds.push("함께 " + link.count + "편")
        const button = add(siblings, "button", other)
        add(button, "small", kinds.join(" · "))
        button.onclick = () => {
          void details(topics.get(other)!)
          panel.focus({ preventScroll: true })
        }
      }
      if (siblings.childElementCount)
        siblings.prepend(
          Object.assign(document.createElement("h4"), { textContent: "연결된 주제" }),
        )
      panel.scrollTop = 0
      const index = await fetchData
      function articles(parent: HTMLElement, slugs: FullSlug[]) {
        for (const [dir, type] of [
          ["learning", "Learning"],
          ["notes", "노트"],
          ["projects", "프로젝트"],
          ["blog", "블로그"],
        ]) {
          const pages = slugs.filter((s) => s.startsWith(dir + "/"))
          if (!pages.length) continue
          add(parent, "h4", type + " " + pages.length + "편")
          for (const page of pages) {
            const a = add(parent, "a", index[page].title)
            a.href = resolveRelative(slug, page)
            a.className = "internal"
            a.addEventListener("click", () => dialog.close())
          }
        }
      }
      articles(list, n.articles)
      const nested = new Set<FullSlug>()
      const descendants = new Set([n.id])
      for (const name of descendants)
        for (const link of data.links) {
          if (!link.relations.some((r) => r.kind === "category" && r.from === name)) continue
          descendants.add(link.to)
          for (const post of topics.get(link.to)!.articles)
            if (!n.articles.includes(post)) nested.add(post)
        }
      if (nested.size) {
        const more = add(list, "details", "")
        add(more, "summary", "하위 주제의 다른 글 " + nested.size + "편")
        articles(more, [...nested])
      }
    }
    function show(n?: Topic) {
      if (!dialog.open) dialog.showModal()
      const first =
        n ??
        data.nodes.find((t) => t.articles.includes(slug)) ??
        [...data.nodes].sort((a, b) => b.articles.length - a.articles.length)[0]
      if (first) void details(first)
    }
    const sizes = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement
        draw(el, el === global ? globalData : localData, slug, el === global, show)
        mark()
      }
    })
    sizes.observe(local)
    sizes.observe(global)
    const showAll = () => show()
    open.onclick = showAll
    for (const button of menu) button.addEventListener("click", showAll)
    close.onclick = () => dialog.close()
    // 검색창 등의 문서 수준 Esc 처리기가 네이티브 dialog 닫기를 취소하지 않도록 한다.
    dialog.onkeydown = (event) => {
      if (event.key !== "Escape") return
      event.preventDefault()
      event.stopPropagation()
      dialog.close()
    }
    dialog.onclick = (event) => {
      if (event.target !== dialog) return
      const b = dialog.getBoundingClientRect()
      if (
        event.clientX < b.left ||
        event.clientX > b.right ||
        event.clientY < b.top ||
        event.clientY > b.bottom
      )
        dialog.close()
    }
    function shortcut(event: KeyboardEvent) {
      if (event.key === "g" && (event.ctrlKey || event.metaKey) && !event.shiftKey) {
        event.preventDefault()
        if (dialog.open) dialog.close()
        else show()
      }
    }
    document.addEventListener("keydown", shortcut)
    window.addCleanup(() => {
      sizes.disconnect()
      if (dialog.open) dialog.close()
      for (const button of menu) button.removeEventListener("click", showAll)
      document.removeEventListener("keydown", shortcut)
    })
  }
})
