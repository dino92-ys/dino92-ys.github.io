import assert from "node:assert/strict"
import { test } from "node:test"

test("reader mode is active only on pages that have a reading control", async () => {
  const controls = []
  const attributes = new Map()
  const cleanups = []
  globalThis.document = Object.assign(new EventTarget(), {
    documentElement: { setAttribute: (name, value) => attributes.set(name, value) },
    getElementsByClassName: () => controls,
  })
  globalThis.window = { addCleanup: (fn) => cleanups.push(fn) }
  await import("./readermode.inline.ts")
  function navigate(article) {
    cleanups.splice(0).forEach((cleanup) => cleanup())
    controls.length = 0
    if (article) {
      controls.push(
        Object.assign(new EventTarget(), {
          setAttribute: (name, value) => attributes.set(name, value),
        }),
      )
    }
    document.dispatchEvent(new Event("nav"))
  }
  navigate(true)
  controls[0].dispatchEvent(new Event("click"))
  assert.equal(attributes.get("reader-mode"), "on")
  assert.equal(attributes.get("aria-pressed"), "true")
  navigate(false)
  assert.equal(attributes.get("reader-mode"), "off")
  navigate(true)
  assert.equal(attributes.get("reader-mode"), "on")
  controls[0].dispatchEvent(new Event("click"))
  assert.equal(attributes.get("aria-pressed"), "false")
})
