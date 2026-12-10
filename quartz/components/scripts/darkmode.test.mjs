import assert from "node:assert/strict"
import { test } from "node:test"

test("defaults to dark and restores the visitor's theme on reload", async () => {
  const settings = new Map()
  let page = 0
  const loadPage = async () => {
    const attributes = new Map()
    const button = new EventTarget()
    globalThis.document = Object.assign(new EventTarget(), {
      documentElement: {
        getAttribute: (key) => attributes.get(key),
        setAttribute: (key, value) => attributes.set(key, value),
      },
      getElementsByClassName: () => [button],
    })
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: {
        getItem: (key) => settings.get(key) ?? null,
        setItem: (key, value) => settings.set(key, value),
      },
    })
    globalThis.window = { addCleanup() {} }
    await import(`./darkmode.inline.ts?page=${++page}`)
    document.dispatchEvent(new Event("nav"))
    return { button, theme: () => attributes.get("saved-theme") }
  }

  const first = await loadPage()
  assert.equal(first.theme(), "dark")
  first.button.dispatchEvent(new Event("click"))
  assert.equal(first.theme(), "light")
  const next = await loadPage()
  assert.equal(next.theme(), "light")
  next.button.dispatchEvent(new Event("click"))
  assert.equal((await loadPage()).theme(), "dark")
})
