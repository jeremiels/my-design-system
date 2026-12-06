/**
 * The sign-in (ADR 0041, D9): through the OAuth exchange service of the
 * site, or with a token. Fires `sign-in`, with the token typed, if any.
 */
import { nothing } from "lit";
import { html } from "lit/static-html.js";
import { EditorPanel, valueOf } from "./panel.ts";

export interface SignInDetail {
  /** The token typed; none for the OAuth service. */
  readonly token?: string;
}

export class SiteEditorSignIn extends EditorPanel {
  static override properties = {
    ...EditorPanel.properties,
    repository: {},
    auth: { type: Boolean },
  };

  /** The repository the designer signs in to: `dsi/design-system`. */
  declare repository: string;
  /** Whether the site has an OAuth exchange service. */
  declare auth: boolean;

  constructor() {
    super();
    this.repository = "";
    this.auth = false;
  }

  protected override render() {
    const { texts } = this;
    const button = this.tag("button");
    const field = this.tag("text-field");
    let token = "";
    return html`<p>${texts.signInIntro(this.repository)}</p>
      ${
        this.auth
          ? html`<${button} @click=${() => this.emit<SignInDetail>("sign-in", {})}
              >${texts.signIn}</${button}
            >`
          : nothing
      }
      <details class="site-editor-token" ?open=${!this.auth}>
        <summary>${texts.signInWithToken}</summary>
        <${field}
          type="password"
          label=${texts.token}
          hint=${texts.tokenHint}
          @input=${(event: Event) => (token = valueOf(event))}
        ></${field}>
        <${button} variant="secondary" @click=${() => this.emit<SignInDetail>("sign-in", { token })}
          >${texts.signIn}</${button}
        >
      </details>`;
  }
}
