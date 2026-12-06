/**
 * The scripts of the site's own pages, in the browser, by package specifier
 * (ADR 0041): a page loads those its templates use (`SiteContext.use()`),
 * after the components of its tags. A block names its own (`SiteBlock.scripts`).
 */
export const siteScripts = {
  /** The search of the icons page. */
  iconSearch: "@unicorne/site/client/icon-search",
  /** The choice of a version, in the header of a versioned site (D12). */
  versionSelect: "@unicorne/site/client/version-select",
} as const;
