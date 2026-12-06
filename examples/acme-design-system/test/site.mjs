// Checks ACME's documentation site (ADR 0041 of the base), built by
// `npm run site`: every page loads and hydrates without error, without axe
// violation, under ACME's tags only, and names nothing of the base. Its
// editor proposes a change to a GitHub in memory. The site has two
// versions (D12): `next`, with the editor, and `1.0`, a published one,
// built here from the same sources; in ACME's own repository, from its tag. Chromium by default;
// `SITE_ENGINES=chromium,firefox,webkit` for the three engines.
import { globSync, readFileSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { extname, join, normalize, relative } from "node:path";
import * as playwright from "playwright";
import { FakeGitHub } from "@unicorne/site/testing";

const repository = join(import.meta.dirname, "..");
const root = join(repository, "site");
const CONTENT_TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};
const axe = await readFile(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const results = [];
const record = (name, ok, detail) => results.push({ name, ok, detail });

/** The paths of the pages: each folder with an index.html. */
async function pagesOf(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name === "index.html")
    .map((entry) =>
      `/${relative(dir, entry.parentPath)}/`.replace(/^\/\/$/, "/").replace("//", "/"),
    )
    .sort();
}

const server = createServer(async (request, response) => {
  let path = normalize(decodeURIComponent(new URL(request.url, "http://x").pathname)).replace(
    /^\/+/,
    "",
  );
  if (path === "" || path.endsWith("/")) path += "index.html";
  let body;
  try {
    body = await readFile(join(root, path));
  } catch {
    // As GitHub Pages: the root's 404.html, for a path the site lacks.
    response
      .writeHead(404, { "content-type": "text/html" })
      .end(await readFile(join(root, "404.html")));
    return;
  }
  response
    .writeHead(200, { "content-type": CONTENT_TYPES[extname(path)] ?? "application/octet-stream" })
    .end(body);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
// The pages of the next version: the published one is built from the same sources.
const pages = (await pagesOf(root)).filter((path) => path.startsWith("/next/"));
const engines = (process.env.SITE_ENGINES ?? "chromium").split(",");
// The tags of ACME's documented components, from the documentation the site publishes.
const catalog = JSON.parse(await readFile(join(root, "next/docs.json"), "utf8")).components.map(
  ({ name }) => `acme-${name}`,
);

try {
  for (const engine of engines) {
    const browser = await playwright[engine].launch();
    const problems = {
      status: [],
      errors: [],
      axe: [],
      tags: [],
      leaks: [],
      links: new Set(),
      registered: [],
      undefined: [],
    };
    for (const path of pages) {
      const page = await browser.newPage();
      page.on("pageerror", (error) => problems.errors.push(`${path}: ${error.message}`));
      page.on("console", (message) => {
        if (message.type() === "error") problems.errors.push(`${path}: ${message.text()}`);
      });
      const response = await page.goto(origin + path);
      if (response.status() !== 200) problems.status.push(`${path}: ${response.status()}`);
      await page.waitForLoadState("networkidle");
      const { tags, text, links, defined, missing } = await page.evaluate((catalog) => {
        const all = [];
        const walk = (node) => {
          for (const element of node.querySelectorAll("*")) {
            all.push(element);
            if (element.shadowRoot) walk(element.shadowRoot);
          }
        };
        walk(document);
        const tags = [
          ...new Set(all.map((element) => element.localName).filter((tag) => tag.includes("-"))),
        ];
        return {
          tags,
          text: document.documentElement.outerHTML,
          links: [...document.querySelectorAll("[href]:not(link)")].map((element) =>
            element.getAttribute("href"),
          ),
          defined: catalog.filter((tag) => customElements.get(tag)),
          // Its dependencies too: `acme-spinner`, that ACME doesn't document.
          missing: tags.filter((tag) => tag.startsWith("acme-") && !customElements.get(tag)),
        };
      }, catalog);
      // Each page registers the components of its tags (ADR 0041, D8): the editor's, all of them.
      problems.registered.push({ path, count: defined.length });
      problems.undefined.push(...missing.map((tag) => `${path}: ${tag}`));
      // `site-editor` and its panels are the site's own elements, on the page of the editor.
      problems.tags.push(
        ...tags
          .filter((tag) => !tag.startsWith("acme-") && !/^site-editor(-|$)/.test(tag))
          .map((tag) => `${path}: ${tag}`),
      );
      if (/Unicorne|@unicorne|&lt;u-/.test(text)) problems.leaks.push(path);
      for (const link of links) if (link.startsWith("/")) problems.links.add(link);
      await page.addScriptTag({ content: axe });
      const violations = await page.evaluate(() =>
        window.axe.run(document).then(({ violations }) => violations.map(({ id }) => id)),
      );
      problems.axe.push(...violations.map((id) => `${path}: ${id}`));
      await page.close();
    }
    const missing = [...problems.links].filter(
      (link) => !pages.includes(link.replace(/[?#].*$/, "")) && !link.startsWith("/next/media/"),
    );
    record(
      `${engine}: each of the ${pages.length} pages answers`,
      problems.status.length === 0,
      problems.status.join(", ") || "200",
    );
    record(
      `${engine}: no error while the components hydrate`,
      problems.errors.length === 0,
      problems.errors.slice(0, 3).join(" | ") || "none",
    );
    record(
      `${engine}: no axe violation`,
      problems.axe.length === 0,
      problems.axe.slice(0, 5).join(", ") || "none",
    );
    const editorPage = problems.registered.find(({ path }) => path === "/next/editeur/");
    const others = problems.registered.filter(({ path }) => path !== "/next/editeur/");
    const home = problems.registered.find(({ path }) => path === "/next/");
    record(
      `${engine}: a page registers the components of its tags, the editor's every one`,
      problems.undefined.length === 0 &&
        editorPage?.count === catalog.length &&
        others.every(({ count }) => count < catalog.length),
      problems.undefined.slice(0, 5).join(", ") ||
        `home ${home?.count}, editor ${editorPage?.count}, catalog ${catalog.length}`,
    );
    record(
      `${engine}: ACME's tags only`,
      problems.tags.length === 0,
      problems.tags.slice(0, 5).join(", ") || "acme-*",
    );
    const editorData = await readFile(join(root, "next/editeur/editor.json"), "utf8");
    if (/Unicorne|@unicorne|<u-/.test(editorData)) problems.leaks.push("/next/editeur/editor.json");
    record(
      `${engine}: no page names the base`,
      problems.leaks.length === 0,
      problems.leaks.join(", ") || "none",
    );
    record(
      `${engine}: each link leads to a page of the site`,
      missing.length === 0,
      missing.join(", ") || `${problems.links.size} links`,
    );

    // A component's page: its group opens in the side navigation, its example renders ACME's button.
    const page = await browser.newPage();
    await page.goto(`${origin}/next/composants/button/`);
    await page.waitForLoadState("networkidle");
    const group = page
      .locator("acme-side-nav")
      .getByRole("button", { name: "Actions", exact: true });
    record(
      `${engine}: the group of the current page is open`,
      (await group.getAttribute("aria-expanded")) === "true",
      "Actions",
    );
    const background = await page
      .locator(".site-example-preview acme-button")
      .first()
      .evaluate(
        (button) => getComputedStyle(button.shadowRoot.querySelector("button")).backgroundColor,
      );
    record(
      `${engine}: the example draws ACME's button, in ACME's colors`,
      background !== "rgba(0, 0, 0, 0)",
      background,
    );

    // The icons page: its search filters the icons.
    await page.goto(`${origin}/next/icones/`);
    await page.waitForLoadState("networkidle");
    await page.locator("acme-text-field").locator("input").fill("chevron");
    const shown = await page.locator("[data-site-icon]:not([hidden])").count();
    const status = await page.locator("[data-site-icon-count]").textContent();
    record(
      `${engine}: the search of the icons filters them`,
      shown > 0 && shown < (await page.locator("[data-site-icon]").count()),
      status,
    );

    // ACME's own page, and the base's page its navigation names.
    await page.goto(`${origin}/next/presenter-une-offre/`);
    record(
      `${engine}: ACME's page shows ACME's card`,
      (await page.locator(".site-example-preview acme-card").count()) === 1,
      "acme-card",
    );
    const highlight = page.locator('acme-card[heading="Une offre, un choix"]');
    record(
      `${engine}: ACME's block outside DSDS is drawn by its card`,
      (await highlight.count()) === 1 && /Deux choix demandent/.test(await highlight.innerText()),
      "acme.highlight",
    );

    // The versions (D12): the root leads to the latest, the choice keeps the page open.
    await page.goto(`${origin}/`);
    await page.waitForURL(`${origin}/1.0/`);
    await page.goto(`${origin}/1.0/presenter-une-offre/`);
    await page.waitForLoadState("networkidle");
    const versionChoice = page.getByRole("combobox", { name: "Version" });
    await versionChoice.click();
    const versions = await page.getByRole("option").allTextContents();
    await page.getByRole("option", { name: "Prochaine version" }).click();
    await page.waitForURL(`${origin}/next/presenter-une-offre/`);
    await page.waitForLoadState("networkidle");
    const nextBanner = await page.getByText(/décrit la prochaine version/).isVisible();
    record(
      `${engine}: the choice of a version opens the same page in it`,
      versions.map((v) => v.trim()).join(", ") === "Prochaine version, 1.0 (dernière)" &&
        nextBanner,
      `${versions.map((v) => v.trim()).join(", ")} → ${new URL(page.url()).pathname}`,
    );
    await page.goto(`${origin}/next/editeur/`);
    await page.waitForLoadState("networkidle");
    await versionChoice.click();
    await page.getByRole("option", { name: "1.0 (dernière)" }).click();
    await page.waitForURL(`${origin}/1.0/`);
    await page.goto(`${origin}/1.0/une-page-absente/`);
    await page.waitForURL(`${origin}/1.0/`);
    record(
      `${engine}: a page a version lacks leads to the home of that version`,
      new URL(page.url()).pathname === "/1.0/" &&
        (await page.locator("[data-site-outdated]").isHidden()),
      "/next/editeur/ → /1.0/, /1.0/une-page-absente/ → /1.0/",
    );
    await page.close();

    // The editor: ACME's page, edited beside its preview, then proposed.
    const files = Object.fromEntries(
      globSync(
        [
          "design-system.dsds.yaml",
          "navigation.yaml",
          "pages/**/*",
          "src/components/*/*.dsds.yaml",
          "src/components/*/examples/*",
        ],
        { cwd: repository, withFileTypes: true },
      )
        .filter((entry) => entry.isFile())
        .map((entry) => {
          const path = relative(repository, join(entry.parentPath, entry.name));
          return [path, readFileSync(join(repository, path))];
        }),
    );
    const github = new FakeGitHub({ repository: "acme/acme-design-system", files });
    const editor = await browser.newPage();
    const editorErrors = [];
    editor.on("pageerror", (error) => editorErrors.push(error.message));
    await editor.route("https://api.github.com/**", async (route) => {
      const request = route.request();
      const answer = github.handle({
        method: request.method(),
        url: request.url(),
        headers: request.headers(),
        body: request.postData(),
      });
      await route.fulfill({
        status: answer.status,
        contentType: answer.contentType,
        body: typeof answer.body === "string" ? answer.body : Buffer.from(answer.body),
      });
    });
    // A page of ACME links to the editor, which opens its document; a page of the base doesn't.
    await editor.goto(`${origin}/next/composants/button/`);
    const baseLinks = await editor.getByRole("link", { name: "Modifier cette page" }).count();
    await editor.goto(`${origin}/next/presenter-une-offre/`);
    await editor.getByRole("link", { name: "Modifier cette page" }).click();
    await editor.waitForURL(`${origin}/next/editeur/?document=presenter-une-offre`);
    // Without an OAuth service, the form of the token is open.
    await editor.getByRole("textbox", { name: "Jeton d'accès" }).fill("jeton");
    await editor.getByRole("button", { name: "Se connecter avec GitHub" }).click();
    const opened = editor.getByRole("region", { name: "Aperçu" }).locator("acme-card").first();
    await opened.waitFor();
    record(
      `${engine}: « Modifier cette page » opens ACME's page in the editor, and only ACME's`,
      baseLinks === 0,
      `/next/presenter-une-offre/ → ${new URL(editor.url()).pathname}${new URL(editor.url()).search}`,
    );
    await editor.getByRole("combobox", { name: "Document" }).click();
    const options = await editor.getByRole("option").allTextContents();
    record(
      `${engine}: the editor opens ACME's documents only`,
      options.length > 0 &&
        options.every((option) => /^Navigation$|Présenter une offre|Card/.test(option.trim())),
      options.map((option) => option.trim()).join(", "),
    );
    await editor.getByRole("option", { name: /Présenter une offre/ }).click();
    const preview = editor.getByRole("region", { name: "Aperçu" });
    await preview.locator("acme-card").first().waitFor();
    await editor.getByRole("textbox", { name: "Contenu de la page" }).locator("p").first().click();
    await editor.keyboard.press("End");
    await editor.keyboard.type(" Toujours.");
    await preview.getByText(/Toujours\./).waitFor();
    await editor.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await editor.getByText(/Enregistré dans la proposition n° 1/).waitFor();
    const saved = github.file("docs/presenter-une-offre", "pages/presenter-une-offre.dsds.yaml");
    const before = files["pages/presenter-une-offre.dsds.yaml"].toString().split("\n");
    const changed = saved.split("\n").filter((line, index) => line !== before[index]);
    record(
      `${engine}: the editor proposes one changed line, in a pull request`,
      changed.length === 1 && changed[0].endsWith("Toujours.") && github.pulls.length === 1,
      `${changed.join(" | ")} · ${github.pulls.map(({ head }) => head).join(", ")}`,
    );

    // A new page of ACME: its file, its ref in the root document, its place in the navigation.
    await editor.getByRole("button", { name: "Nouvelle page" }).click();
    await editor.getByRole("textbox", { name: "Titre de la page" }).fill("Écrire un prix");
    await editor.getByRole("combobox", { name: "Place dans la navigation" }).click();
    await editor.getByRole("option", { name: "Patterns" }).click();
    await editor.getByRole("button", { name: "Créer la page" }).click();
    await editor.getByRole("textbox", { name: "Contenu de la page" }).click();
    await editor.keyboard.type("Un prix s'écrit toutes taxes comprises.");
    await preview.getByText("Un prix s'écrit toutes taxes comprises.").waitFor();
    await editor.getByRole("button", { name: "Enregistrer et proposer" }).click();
    await editor.getByText(/Enregistré dans la proposition n° 2/).waitFor();
    const branch = "docs/ecrire-un-prix";
    const created = github.file(branch, "pages/ecrire-un-prix.dsds.yaml") ?? "";
    const rootDocument = github.file(branch, "design-system.dsds.yaml") ?? "";
    const navigationFile = github.file(branch, "navigation.yaml") ?? "";
    record(
      `${engine}: the editor creates a page, listed and placed in the navigation, in one commit`,
      created.includes("description: Un prix s'écrit toutes taxes comprises.") &&
        rootDocument.includes("  - href: ./pages/ecrire-un-prix.dsds.yaml") &&
        navigationFile.includes("    - page: ecrire-un-prix") &&
        github.commits.length === 2,
      `${branch} · ${github.commits.join(", ")}`,
    );
    // The `/` menu of a page: ACME's block, and the base's callout.
    // After the save, the focus is on its button: back to the end of the page's text.
    await editor
      .getByRole("textbox", { name: "Contenu de la page" })
      .getByText("Un prix s'écrit toutes taxes comprises.")
      .click();
    await editor.keyboard.press("End");
    await editor.keyboard.press("Enter");
    await editor.keyboard.type("/");
    const menu = editor.getByRole("listbox", { name: "Insérer un bloc" });
    await menu.getByRole("option", { name: "Encadré" }).waitFor();
    const blocks = await menu.getByRole("option").allTextContents();
    record(
      `${engine}: the editor offers ACME's block and the base's callout`,
      blocks.includes("Mise en avant") && blocks.includes("Encadré"),
      blocks.slice(-2).join(", "),
    );
    record(
      `${engine}: the editor runs without error`,
      editorErrors.length === 0,
      editorErrors.join(" | ") || "none",
    );
    await editor.close();
    await browser.close();
  }
} finally {
  server.close();
}

for (const { name, ok, detail } of results) console.log(`${ok ? "✓" : "✗"} ${name} — ${detail}`);
process.exit(results.every((result) => result.ok) ? 0 : 1);
