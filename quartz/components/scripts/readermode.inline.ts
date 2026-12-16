let isReaderMode = false

const emitReaderModeChangeEvent = (mode: "on" | "off") => {
  const event: CustomEventMap["readermodechange"] = new CustomEvent("readermodechange", {
    detail: { mode },
  })
  document.dispatchEvent(event)
}

document.addEventListener("nav", () => {
  const buttons = document.getElementsByClassName("readermode")
  const renderMode = () => {
    const enabled = isReaderMode && buttons.length > 0
    document.documentElement.setAttribute("reader-mode", enabled ? "on" : "off")
    for (const button of buttons) button.setAttribute("aria-pressed", String(enabled))
  }
  const switchReaderMode = () => {
    isReaderMode = !isReaderMode
    renderMode()
    emitReaderModeChangeEvent(isReaderMode ? "on" : "off")
  }

  for (const readerModeButton of buttons) {
    readerModeButton.addEventListener("click", switchReaderMode)
    window.addCleanup(() => readerModeButton.removeEventListener("click", switchReaderMode))
  }

  renderMode()
})
