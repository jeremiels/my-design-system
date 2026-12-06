/**
 * `check` in the editor (ADR 0040, ADR 0041): the fragment of an example
 * is checked with the design system's components and icons, as the
 * command checks a file. Its CSS is not checked here.
 */
import { checkMarkup, defaultRules } from "@unicorne/catalog/check";
import type { Diagnostic } from "@unicorne/catalog/entries";
import type { EditorHost } from "./host.ts";
import type { SessionController } from "./session.ts";

export class CheckController {
  readonly #host: EditorHost;
  readonly #session: SessionController;

  constructor(host: EditorHost, session: SessionController) {
    this.#host = host;
    this.#session = session;
  }

  /** What `check` finds in a fragment. */
  diagnostics(markup: string): Diagnostic[] {
    const docs = this.#session.docs!;
    return checkMarkup({ ...docs, rules: defaultRules, cssRules: [] }, markup, {
      file: "example.html",
    });
  }

  /** The errors of a fragment. */
  errors(markup: string): number {
    return this.diagnostics(markup).filter(({ severity }) => severity === "error").length;
  }

  /** What `check` finds in a fragment, one line each: `Ligne 2 : …`. */
  lines(markup: string): string[] {
    return this.diagnostics(markup).map(({ line, message }) =>
      this.#host.texts.diagnostic(line, message),
    );
  }
}
