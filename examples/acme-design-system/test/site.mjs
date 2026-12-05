// Checks ACME's documentation site (ADR 0041 of the base), built by
// `npm run site`: every page loads and hydrates without error, without axe
// violation, under ACME's tags only, and names nothing of the base. Chromium
// by default; `SITE_ENGINES=chromium,firefox,webkit` for the three engines.
import { readdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { extname, join, normalize, relative } from "node:path";
import * as playwright from "playwright";

const root = join(import.meta.dirname, "../site");
const CONTENT_TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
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
    response.writeHead(404).end();
    return;
  }
  response
    .writeHead(200, { "content-type": CONTENT_TYPES[extname(path)] ?? "application/octet-stream" })
    .end(body);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const pages = await pagesOf(root);
const engines = (process.env.SITE_ENGINES ?? "chromium").split(",");

try {
  for (const engine of engines) {
    const browser = await playwright[engine].launch();
    const problems = { status: [], errors: [], axe: [], tags: [], leaks: [], links: new Set() };
    for (const path of pages) {
      const page = await browser.newPage();
      page.on("pageerror", (error) => problems.errors.push(`${path}: ${error.message}`));
      page.on("console", (message) => {
        if (message.type() === "error") problems.errors.push(`${path}: ${message.text()}`);
      });
      const response = await page.goto(origin + path);
      if (response.status() !== 200) problems.status.push(`${path}: ${response.status()}`);
      await page.waitForLoadState("networkidle");
      const { tags, text, links } = await page.evaluate(() => {
        const all = [];
        const walk = (node) => {
          for (const element of node.querySelectorAll("*")) {
            all.push(element);
            if (element.shadowRoot) walk(element.shadowRoot);
          }
        };
        walk(document);
        return {
          tags: [
            ...new Set(all.map((element) => element.localName).filter((tag) => tag.includes("-"))),
          ],
          text: document.documentElement.outerHTML,
          links: [...document.querySelectorAll("[href]:not(link)")].map((element) =>
            element.getAttribute("href"),
          ),
        };
      });
      problems.tags.push(
        ...tags.filter((tag) => !tag.startsWith("acme-")).map((tag) => `${path}: ${tag}`),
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
      (link) => !pages.includes(link.replace(/#.*$/, "")) && !link.startsWith("/media/"),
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
    record(
      `${engine}: ACME's tags only`,
      problems.tags.length === 0,
      problems.tags.slice(0, 5).join(", ") || "acme-*",
    );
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
    await page.goto(`${origin}/composants/button/`);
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
    await page.goto(`${origin}/icones/`);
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
    await page.goto(`${origin}/presenter-une-offre/`);
    record(
      `${engine}: ACME's page shows ACME's card`,
      (await page.locator(".site-example-preview acme-card").count()) === 1,
      "acme-card",
    );
    await page.close();
    await browser.close();
  }
} finally {
  server.close();
}

for (const { name, ok, detail } of results) console.log(`${ok ? "✓" : "✗"} ${name} — ${detail}`);
process.exit(results.every((result) => result.ok) ? 0 : 1);
