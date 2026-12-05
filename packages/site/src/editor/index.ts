// The editor of the site (ADR 0041, D9), for the browser.
export { signIn, storedToken, storeToken, type AuthOptions } from "./auth.ts";
export type { EditorData, PreviewDocs } from "./data.ts";
export {
  ConflictError,
  Draft,
  draftBranch,
  type EditableDocument,
  type PullRequestText,
} from "./drafts.ts";
export { MAX_IMAGE_BYTES, SiteEditor } from "./element.ts";
export { RepositoryFiles, resolvePath } from "./files.ts";
export {
  GitHub,
  GitHubError,
  graphqlOf,
  IMAGE_TYPES,
  type FileChange,
  type FolderEntry,
  type PullRequest,
  type RepositoryFile,
  type RepositoryOptions,
} from "./github.ts";
export { frenchProblems, fromDoc, schema, toDoc, type Fields, type Problem } from "./model.ts";
export {
  addEntry,
  canIndent,
  frenchNavigationProblems,
  indentEntry,
  moveEntry,
  navigationProblems,
  outdentEntry,
  removeEntry,
  replaceEntry,
  type EntryPath,
  type NavigationProblem,
  type NavigationProblemTexts,
} from "./navigation-model.ts";
export {
  freeId,
  newPageSource,
  placePage,
  slugOf,
  withPageRef,
  type PageFiles,
} from "./new-page.ts";
export { navigationPreview, preview, previewContext } from "./preview.ts";
export { frenchEditorTexts, type BlockChoice, type EditorTexts } from "./texts.ts";
export { createView, newCustomBlock, type ViewOptions } from "./view.ts";
export { readEntry, readYaml, writeEntry, writeYaml } from "./yaml.ts";
