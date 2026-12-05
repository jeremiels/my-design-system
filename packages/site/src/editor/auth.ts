/**
 * Sign-in with GitHub, or GitHub Enterprise, through an OAuth exchange
 * service (ADR 0041, D9): the protocol of Decap and Sveltia CMS, whose
 * service the DSI already runs. A window opens the service; it answers
 * with `authorization:github:success:{"token": …}`.
 */

export interface AuthOptions {
  /** The exchange service: `https://auth.example`. */
  readonly url: string;
  /** Its path: `auth` by default. */
  readonly endpoint?: string;
}

const STORAGE = "site-editor-token";

/** The token of this tab's session, if signed in. */
export const storedToken = () => sessionStorage.getItem(STORAGE) ?? undefined;

export const storeToken = (token: string | undefined) =>
  token ? sessionStorage.setItem(STORAGE, token) : sessionStorage.removeItem(STORAGE);

/** Opens the exchange service, and resolves with the token it sends back. */
export function signIn(options: AuthOptions): Promise<string> {
  const service = new URL(
    `${options.endpoint ?? "auth"}?provider=github&scope=repo&site_id=${encodeURIComponent(location.hostname)}`,
    options.url.replace(/\/?$/, "/"),
  );
  const popup = window.open(service, "site-editor-auth", "popup,width=600,height=720");
  if (!popup) {
    return Promise.reject(new Error("popup"));
  }
  return new Promise((resolve, reject) => {
    const listen = (event: MessageEvent) => {
      if (event.origin !== service.origin || typeof event.data !== "string") {
        return;
      }
      if (event.data === "authorizing:github") {
        popup.postMessage(event.data, event.origin);
        return;
      }
      const answer = /^authorization:github:(success|error):(.*)$/s.exec(event.data);
      if (!answer) {
        return;
      }
      window.removeEventListener("message", listen);
      const payload = JSON.parse(answer[2]!) as { token?: string; message?: string };
      if (answer[1] === "success" && payload.token) {
        resolve(payload.token);
      } else {
        reject(new Error(payload.message ?? "authorization"));
      }
    };
    window.addEventListener("message", listen);
  });
}
