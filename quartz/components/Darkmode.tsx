// @ts-ignore
import darkmodeScript from "./scripts/darkmode.inline"
import styles from "./styles/darkmode.scss"
import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { i18n } from "../i18n"
import { classNames } from "../util/lang"
import { GardenIcon } from "./GardenIcon"

const Darkmode: QuartzComponent = ({ displayClass, cfg }) => {
  const labels = i18n(cfg.locale).components.themeToggle
  return (
    <button type="button" class={classNames(displayClass, "darkmode")}>
      <span class="dayIcon">
        <GardenIcon name="moon" />
        <span>{labels.darkMode}</span>
      </span>
      <span class="nightIcon">
        <GardenIcon name="sun" />
        <span>{labels.lightMode}</span>
      </span>
    </button>
  )
}

Darkmode.beforeDOMLoaded = darkmodeScript
Darkmode.css = styles

export default (() => Darkmode) satisfies QuartzComponentConstructor
