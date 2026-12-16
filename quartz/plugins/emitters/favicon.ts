import sharp from "sharp"
import { render } from "preact-render-to-string"
import { Daisy } from "../../components/Daisy"
import { FullSlug } from "../../util/path"
import { QuartzEmitterPlugin } from "../types"
import { write } from "./helpers"
import { BuildCtx } from "../../util/ctx"

export const Favicon: QuartzEmitterPlugin = () => ({
  name: "Favicon",
  async *emit({ argv }) {
    const icon = render(Daisy({ small: true }))
    const faviconContent = sharp(Buffer.from(icon), { density: 192 }).resize(48, 48).png()

    yield write({
      ctx: { argv } as BuildCtx,
      slug: "favicon" as FullSlug,
      ext: ".ico",
      content: faviconContent,
    })
  },
  async *partialEmit() {},
})
