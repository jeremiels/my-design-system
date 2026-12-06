/**
 * What the Node side of the site gives its browser side (ADR 0041, D9):
 * `editeur/editor.json`, the editor's settings, and the API of the files
 * `unicorne-site dev` serves. The documentation the preview renders with
 * is the version's `docs.json`. Plain JSON, written and read by the same
 * build: no format.
 */
import type { SiteTexts } from "./texts.ts";

/** The OAuth exchange service the designer signs in with: Decap and Sveltia CMS's protocol. */
export interface AuthOptions {
  /** The exchange service: `https://auth.example`. */
  readonly url: string;
  /** Its path: `auth` by default. */
  readonly endpoint?: string;
}

/** Where the documents of a design system live. */
export interface RepositoryOptions {
  /** `owner/name`: `dsi/acme-design-system`. */
  readonly repository: string;
  /** The root of the REST API: `https://api.github.com`, `https://github.example/api/v3`. */
  readonly api?: string;
  /** The branch the drafts start from: `main`. */
  readonly branch?: string;
}

/** Where the pages of a design system go, from the root of its repository. */
export interface PageFiles {
  /** The folder of the pages: `pages`. */
  readonly folder: string;
  /** The root DSDS document, whose `refs` list the pages: `design-system.dsds.yaml`. */
  readonly root: string;
  /** `navigation.yaml`, when the site reads it from the repository. */
  readonly navigation?: string;
}

/** A document the editor opens: a page, the document of a component, or the navigation. */
export interface EditableDocument {
  /** Its DSDS `id`: `ecrire-un-message-d-erreur`, `button`; `navigation` for the navigation. */
  readonly id: string;
  readonly name: string;
  readonly kind: "entry" | "component" | "navigation";
  /** Its file, from the root of the repository: `pages/presenter-une-offre.dsds.yaml`. */
  readonly path: string;
}

/** The path of the files of the repository, on the server of `unicorne-site dev`. */
export const LOCAL_API = "/__unicorne/files";

/** The name of the working tree, as a branch. */
export const LOCAL_BRANCH = "local";

/** `editeur/editor.json`: the editor's settings. */
export interface EditorData {
  /** The path the site is served under: `docs.json` is there. */
  readonly base: string;
  readonly repository: RepositoryOptions;
  readonly auth?: AuthOptions;
  /** The repository on disk, served by `unicorne-site dev`: no sign-in, a save writes its files. */
  readonly local?: true;
  /**
   * The folder of each package in the repository, by name: `packages/components`
   * for `@unicorne/components`, `""` at its root. The editor opens the
   * documents of these packages; an installed package, the base's for a
   * brand, has none.
   */
  readonly packages: Readonly<Record<string, string>>;
  /**
   * The prefix of the maintenance branches of the published versions:
   * `release/`. Without it, the editor edits the main branch only (D12).
   */
  readonly maintenance?: string;
  /** Where a new page goes; without it, the editor creates none. */
  readonly pages?: PageFiles;
  readonly texts: SiteTexts;
}
