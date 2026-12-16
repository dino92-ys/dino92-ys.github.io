import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Dino's AI Garden",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "ko-KR",
    baseUrl: "dino92-ys.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        title: { name: "Lora", weights: [400, 600] },
        header: { name: "IBM Plex Sans KR", weights: [400, 500, 600, 700] },
        body: { name: "Noto Sans KR", weights: [400, 500, 600, 700], includeItalic: false },
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#fefefc",
          lightgray: "#dce2de",
          gray: "#53645f",
          darkgray: "#33413e",
          dark: "#15231f",
          secondary: "#154c3c",
          tertiary: "#24684d",
          highlight: "#e3ebe6",
          textHighlight: "#ffe69e",
        },
        darkMode: {
          light: "#18211f",
          lightgray: "#344540",
          gray: "#adbfba",
          darkgray: "#d7e0dc",
          dark: "#f1f3ee",
          secondary: "#9bd3b5",
          tertiary: "#c4e7cc",
          highlight: "#2b4038",
          textHighlight: "#665122",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
