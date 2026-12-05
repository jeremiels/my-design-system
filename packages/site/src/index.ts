// The documentation site of a design system (ADR 0041): its pages, from its
// documentation, rendered by Lit SSR with its own components.
export {
  blockValues,
  mergeBlocks,
  newBlockItem,
  renderBlock,
  socleBlocks,
  type BlockField,
  type BlockTools,
  type SiteBlock,
  type SiteBlocks,
} from "./blocks.ts";
export {
  createSite,
  type ContextOptions,
  type Site,
  type SiteOptions,
  type SitePage,
} from "./site.ts";
export { buildSite, type BuildOptions, type BuildResult } from "./build.ts";
export { renderSite, readNavigation, type RenderOptions, type RenderedSite } from "./render.ts";
export { runSite } from "./cli.ts";
export {
  compareVersions,
  NEXT,
  versionList,
  versionTarget,
  type SiteVersion,
  type VersionList,
} from "./versions.ts";
export { writeVersions, type VersionsOptions } from "./write-versions.ts";
export { localFiles, serveSite, type DevOptions, type DevServer } from "./dev.ts";
export {
  resolveNavigation,
  type GeneratedSection,
  type Navigation,
  type NavigationEntry,
  type NavigationItem,
} from "./navigation.ts";
export { createMarkdown, type EntryLink, type Markdown, type MarkdownOptions } from "./markdown.ts";
export { createRoutes, type Routes } from "./routes.ts";
export type { SiteContext } from "./templates.ts";
export { frenchTexts, type SiteTexts } from "./texts.ts";
