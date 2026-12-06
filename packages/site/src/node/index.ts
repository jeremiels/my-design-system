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
} from "../shared/blocks.ts";
export { site, type SiteDeclaration } from "./config.ts";
export {
  createSite,
  loadSite,
  siteOptions,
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
} from "../shared/versions.ts";
export { writeVersions, type VersionsOptions } from "./write-versions.ts";
export { localFiles, serveSite, type DevOptions, type DevServer } from "./dev.ts";
export {
  resolveNavigation,
  type GeneratedSection,
  type Navigation,
  type NavigationEntry,
  type NavigationItem,
} from "../shared/navigation.ts";
export {
  createMarkdown,
  type EntryLink,
  type Markdown,
  type MarkdownOptions,
} from "../shared/markdown.ts";
export {
  createRoutes,
  reservedSegmentOf,
  reservedSegments,
  siteFiles,
  type Routes,
} from "../shared/routes.ts";
export type { SiteContext } from "../shared/templates.ts";
export { frenchTexts, plural, type SiteTexts } from "../shared/texts.ts";
