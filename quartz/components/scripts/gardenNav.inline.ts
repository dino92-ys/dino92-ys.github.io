document.addEventListener("nav", () => {
  const toggle = document.querySelector<HTMLButtonElement>(".garden-menu")
  const menu = document.querySelector("#garden-nav")
  if (!toggle || !menu) return

  const expanded = () => toggle.getAttribute("aria-expanded") === "true"
  const setOpen = (open: boolean) => toggle.setAttribute("aria-expanded", String(open))
  const outside = (event: Event) => {
    const target = event.target
    if (!(target instanceof Node) || !expanded()) return
    if (menu.contains(target) || toggle.contains(target) || document.querySelector("dialog[open]"))
      return
    setOpen(false)
  }
  const escape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || document.querySelector(".search-container.active")) return
    if (expanded()) {
      setOpen(false)
      toggle.focus()
    } else {
      const bubble = document.querySelector<HTMLDetailsElement>(".dino-message[open]")
      if (bubble) bubble.open = false
    }
  }
  toggle.onclick = () => setOpen(!expanded())
  document.addEventListener("click", outside)
  document.addEventListener("focusin", outside)
  document.addEventListener("keydown", escape)
  window.addCleanup(() => {
    toggle.onclick = null
    document.removeEventListener("click", outside)
    document.removeEventListener("focusin", outside)
    document.removeEventListener("keydown", escape)
  })
})
