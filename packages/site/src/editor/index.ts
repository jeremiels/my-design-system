// The editor of the site (ADR 0041, D9), for the browser.
export { signIn, storedToken, storeToken, type AuthOptions } from "./auth.ts";
export type { EditorData, PreviewDocs } from "./data.ts";
export { ConflictError, Draft, type EditableDocument, type PullRequestText } from "./drafts.ts";
export { SiteEditor } from "./element.ts";
export { RepositoryFiles, resolvePath } from "./files.ts";
export {
  GitHub,
  GitHubError,
  graphqlOf,
  type PullRequest,
  type RepositoryFile,
  type RepositoryOptions,
} from "./github.ts";
export { frenchProblems, fromDoc, schema, toDoc, type Fields, type Problem } from "./model.ts";
export { preview, previewContext } from "./preview.ts";
export { frenchEditorTexts, type BlockChoice, type EditorTexts } from "./texts.ts";
export { createView, type ViewOptions } from "./view.ts";
export { readEntry, writeEntry } from "./yaml.ts";
