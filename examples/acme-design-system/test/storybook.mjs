// Checks ACME's built Storybook (ADR 0054 of the base): the base's stories
// of ACME's catalog, replayed as acme-*, ACME's own card, and none of the
// stories ACME leaves out. Runs after `npm run build-storybook`.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const root = join(import.meta.dirname, "../storybook-static");
const CONTENT_TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};
const results = [];
const record = (name, ok, detail) => results.push({ name, ok, detail });

const index = JSON.parse(await readFile(join(root, "index.json"), "utf8"));
const titles = new Set(Object.values(index.entries).map(({ title }) => title));
record(
  "the base's stories of ACME's catalog, and ACME's card",
  titles.has("Components/Button") &&
    titles.has("Components/Table") &&
    titles.has("Components/Card"),
  `${titles.size} components`,
);
record(
  "no story of a component outside ACME's catalog, nor of one ACME leaves out",
  !titles.has("Components/Button Link") && !titles.has("Components/Toggle Button"),
  [...titles].filter((title) => /Button Link|Toggle Button/.test(title)).join(", ") || "none",
);

const server = createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, "http://x").pathname)).replace(
    /^\/+/,
    "",
  );
  try {
    const body = await readFile(join(root, path || "index.html"));
    response
      .writeHead(200, {
        "content-type": CONTENT_TYPES[extname(path)] ?? "application/octet-stream",
      })
      .end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const browser = await chromium.launch();

/** The custom elements a story or a docs page renders, by tag. */
async function tagsOf(id, viewMode) {
  const page = await browser.newPage();
  await page.goto(
    `http://127.0.0.1:${server.address().port}/iframe.html?id=${id}&viewMode=${viewMode}`,
  );
  await page.waitForFunction(
    () => document.querySelector("acme-button, acme-card, acme-table"),
    null,
    {
      timeout: 15_000,
    },
  );
  const tags = await page.evaluate(() => [
    ...new Set([...document.querySelectorAll("*")].map((element) => element.localName)),
  ]);
  const html = await page.content();
  await page.close();
  return { tags: tags.filter((tag) => tag.includes("-")), html };
}

try {
  const button = await tagsOf("components-button--docs", "docs");
  record(
    "the base's button page renders ACME's button, and no tag of the base",
    button.tags.includes("acme-button") && !button.tags.some((tag) => tag.startsWith("u-")),
    button.tags.join(", "),
  );
  record(
    "its code shows ACME's tag",
    button.html.includes("acme-button") && !/&lt;u-button/.test(button.html),
    "acme-button in the code block",
  );
  const card = await tagsOf("components-card--default", "story");
  record("ACME's card renders", card.tags.includes("acme-card"), card.tags.join(", "));
} finally {
  await browser.close();
  server.close();
}

for (const { name, ok, detail } of results) console.log(`${ok ? "✓" : "✗"} ${name} — ${detail}`);
process.exit(results.every((result) => result.ok) ? 0 : 1);
