// The editor of the site (ADR 0041, D9), for the browser.
export { signIn, storedToken, storeToken, type AuthOptions } from "./repository/auth.ts";
export type { EditorData } from "../../shared/contracts.ts";
export { editableDocuments } from "../../shared/documents.ts";
export { ConflictError, Draft, draftBranch, type EditableDocument } from "./repository/drafts.ts";
export { MAX_IMAGE_BYTES } from "./controllers/document.ts";
export { SiteEditor } from "./ui/site-editor.ts";
export { RepositoryFiles, resolvePath } from "./repository/files.ts";
export { GitHub, GitHubError, graphqlOf, type RepositoryOptions } from "./repository/github.ts";
export { LocalRepository } from "./repository/local.ts";
export {
  IMAGE_TYPES,
  type DraftPlace,
  type FileChange,
  type FolderEntry,
  type PullRequest,
  type PullRequestText,
  type Repository,
  type RepositoryFile,
} from "./repository/repository.ts";
export {
  frenchProblems,
  fromDoc,
  schema,
  toDoc,
  type Fields,
  type Problem,
} from "./state/model.ts";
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
} from "./state/navigation.ts";
export {
  freeId,
  newPageId,
  newPageSource,
  placePage,
  slugOf,
  withPageRef,
  type PageFiles,
} from "./state/new-page.ts";
export { navigationPreview, preview, previewContext } from "./ui/preview.ts";
export { frenchEditorTexts, type BlockChoice, type EditorTexts } from "./texts.ts";
export { createView, newCustomBlock, type ViewOptions } from "./ui/view.ts";
export { readEntry, readYaml, writeEntry, writeYaml } from "./state/yaml.ts";
