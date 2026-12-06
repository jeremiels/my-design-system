/**
 * The session of the editor (ADR 0041, D9): its settings and the
 * documentation of its version, the repository it is connected to, and the
 * documents it opens there. GitHub, with a token, or the repository on
 * disk, without one.
 */
import type { DesignSystemDocs } from "@unicorne/catalog/entries";
import { docsOfPublished, isPublished } from "@unicorne/catalog/published";
import type { EditableDocument, EditorData } from "../../../shared/contracts.ts";
import { editableDocuments } from "../../../shared/documents.ts";
import { createRoutes } from "../../../shared/routes.ts";
import { signIn, storedToken, storeToken } from "../repository/auth.ts";
import { GitHub } from "../repository/github.ts";
import { LocalRepository } from "../repository/local.ts";
import type { Repository } from "../repository/repository.ts";
import { failedStatus } from "../state/document.ts";
import { inFolder } from "../state/paths.ts";
import { readEntry } from "../state/yaml.ts";
import type { EditorHost } from "./host.ts";

export class SessionController {
  data: EditorData | undefined;
  /** The documentation of the version, from its `docs.json`: the preview renders with it. */
  docs: DesignSystemDocs | undefined;
  repository: Repository | undefined;
  login: string | undefined;
  /** The maintenance branches of the published versions, by the prefix of `editor.json` (D12). */
  versions: readonly string[] = [];
  /** The documents the editor opens: those of the site, the navigation, the new pages. */
  documents: readonly EditableDocument[] = [];
  readonly #host: EditorHost;

  constructor(host: EditorHost) {
    this.#host = host;
  }

  /** Whether a save writes the files on disk, without a pull request. */
  get local(): boolean {
    return this.repository?.proposes === false;
  }

  /** Whether the documents are those of a published version, on its maintenance branch. */
  get onMaintenance(): boolean {
    return !!this.repository && this.repository.branch !== this.repository.main;
  }

  /** The pages and the components of the documentation that the repository holds. */
  get siteDocuments(): EditableDocument[] {
    return editableDocuments(this.docs!, this.data!.packages);
  }

  /** Reads `editor.json` at `src`, then the documentation of the version. */
  async load(src: string) {
    if (!this.data && src) {
      this.data = (await (await fetch(src)).json()) as EditorData;
    }
    if (this.data && !this.docs) {
      // The version's documentation: written by the same build, in the format it reads.
      const url = createRoutes(this.data.base).docsData;
      const published: unknown = await (await fetch(url)).json();
      if (!isPublished(published)) {
        throw new Error(`${url} : ce n'est pas la documentation de ce site.`);
      }
      this.docs = docsOfPublished(published);
    }
    this.#host.requestUpdate();
  }

  /** Connects again: to the repository on disk, or with the token of this tab. */
  async resume(): Promise<boolean> {
    if (!this.data || this.login) {
      return false;
    }
    if (this.data.local) {
      // The repository on disk, served by `unicorne-site dev`: no sign-in.
      return this.connectTo(new LocalRepository());
    }
    const token = storedToken();
    return token ? this.connect(token) : false;
  }

  /** Signs in through the OAuth exchange service. */
  async signIn(): Promise<boolean> {
    try {
      return await this.connect(await signIn(this.data!.auth!));
    } catch (error) {
      this.#host.status = failedStatus(error, this.#host.texts);
      return false;
    }
  }

  /** Connects to GitHub with a token. */
  connect(token: string): Promise<boolean> {
    return this.connectTo(new GitHub(this.data!.repository, token), token);
  }

  /** Reads the documents of a repository. A token that fails is forgotten. */
  async connectTo(repository: Repository, token?: string): Promise<boolean> {
    try {
      this.login = (await repository.user()).login;
      this.repository = repository;
      if (token) {
        storeToken(token);
      }
      this.#host.status = undefined;
      const { maintenance } = this.data!;
      this.versions = maintenance ? await repository.branches(maintenance) : [];
      this.documents = await this.#allDocuments(repository);
      return true;
    } catch (error) {
      if (token) {
        storeToken(undefined);
      }
      this.#host.status = failedStatus(error, this.#host.texts);
      return false;
    } finally {
      this.#host.requestUpdate();
    }
  }

  signOut() {
    storeToken(undefined);
    this.repository = undefined;
    this.login = undefined;
    this.#host.requestUpdate();
  }

  /** The documents of another version: the next one, or a published one on its maintenance branch (D12). */
  async onBranch(branch: string) {
    this.repository = this.repository!.onBranch(branch);
    this.documents = await this.#allDocuments(this.repository);
    this.#host.requestUpdate();
  }

  /** Adds a document to the list: a page created in this session. */
  add(document: EditableDocument) {
    this.documents = [...this.documents, document];
    this.#host.requestUpdate();
  }

  /**
   * The documents of the site, the navigation, and the pages that only a
   * draft holds: a `docs/<id>` branch with a page of that `id`. A new page
   * goes in the next version only: a maintenance branch lists none.
   */
  async #allDocuments(repository: Repository): Promise<EditableDocument[]> {
    const { pages } = this.data!;
    const documents = this.siteDocuments;
    const known = new Set(documents.map(({ id }) => id));
    const drafts: EditableDocument[] = [];
    if (pages && repository.branch === repository.main) {
      for (const branch of await repository.branches("docs/")) {
        const id = branch.slice("docs/".length);
        const path = inFolder(pages.folder, `${id}.dsds.yaml`);
        // A maintenance branch's draft (`--`), or a document of the site.
        if (known.has(id) || id === "navigation" || id.includes("--")) {
          continue;
        }
        const file = await repository.read(path, branch);
        if (file) {
          const name = String(readEntry(file.text).name ?? id);
          drafts.push({ id, name, kind: "entry", path });
        }
      }
    }
    const navigation: EditableDocument[] = pages?.navigation
      ? [
          {
            id: "navigation",
            name: this.#host.texts.navigation,
            kind: "navigation",
            path: pages.navigation,
          },
        ]
      : [];
    return [...navigation, ...documents, ...drafts];
  }
}
