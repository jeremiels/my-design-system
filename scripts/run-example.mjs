// Builds the base's packages, packs them exactly as they would be published,
// then installs, builds and tests the example brand design system against
// those tarballs (ADR 0001, D6; ADR 0003), and runs its check and its
// Storybook with the base's tools (ADR 0054). ACME is copied outside the
// repository first, as in a repository of its own: it finds only the tools
// it declares, never those of the repository's node_modules. Then packs ACME
// the same way, and installs, builds and tests the Vue app against ACME's
// tarball and the base's. Playwright and the tools the Vue app doesn't
// declare are resolved from the repository's node_modules. Last, a page shows
// ACME and a second brand, Nova, each on its own version of the base
// (examples/multi-brand-page, scripts/later-base.mjs).
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { laterBase, retarget } from "./later-base.mjs";

const root = join(import.meta.dirname, "..");
const example = join(root, "examples/acme-design-system");
const app = join(root, "examples/acme-vue-app");
const packages = [
  "@unicorne/tokens",
  "@unicorne/icons",
  "@unicorne/components",
  "@unicorne/catalog",
  "@unicorne/cli",
  "@unicorne/mcp",
  "@unicorne/a2ui",
  "@unicorne/site",
  "@unicorne/config",
];
const run = (args, cwd = root) => execFileSync("npm", args, { cwd, stdio: "inherit" });

/** Empties `dir`/.base, where a project's package.json finds its tarballs. */
function emptyBase(dir) {
  const base = join(dir, ".base");
  rmSync(base, { recursive: true, force: true });
  mkdirSync(base);
  return base;
}

/**
 * Fails when a published package.json keeps the `@unicorne/source`
 * condition, or when the repository's one wasn't put back
 * (scripts/pack-manifest.mjs).
 */
function checkManifests(dir) {
  for (const tarball of readdirSync(dir)) {
    const manifest = execFileSync("tar", ["-xOzf", join(dir, tarball), "package/package.json"], {
      encoding: "utf8",
    });
    if (manifest.includes('"@unicorne/source"')) {
      throw new Error(`${tarball}: its package.json keeps the @unicorne/source condition.`);
    }
  }
  for (const name of [
    "tokens",
    "icons",
    "components",
    "catalog",
    "cli",
    "mcp",
    "a2ui",
    "site",
    "config",
  ]) {
    const dir = join(root, "packages", name);
    if (existsSync(join(dir, ".package.json.packing"))) {
      throw new Error(`packages/${name}: package.json wasn't put back after npm pack.`);
    }
  }
  if (
    !readFileSync(join(root, "packages/tokens/package.json"), "utf8").includes('"@unicorne/source"')
  ) {
    throw new Error(
      "packages/tokens: npm pack removed the @unicorne/source condition from the repository.",
    );
  }
}

/**
 * Installs from the tarballs in .base, then builds and tests, then runs
 * the project's other `scripts`. A project that declares Playwright gets
 * the browser of its own version, as its CI does.
 */
function installBuildTest(dir, scopes, scripts = [], { browsers = false } = {}) {
  // npm would keep a previously installed copy of the same version.
  for (const scope of scopes) {
    rmSync(join(dir, "node_modules", scope), { recursive: true, force: true });
  }
  run(["install", "--no-package-lock", "--no-audit", "--no-fund"], dir);
  if (browsers) {
    run(["exec", "--", "playwright", "install", "chromium"], dir);
  }
  run(["run", "build"], dir);
  run(["test"], dir);
  for (const script of scripts) {
    run(["run", script], dir);
  }
}

// What a copy of ACME leaves out: what its install and its build write.
const GENERATED = /^(node_modules|dist|storybook-static|\.base)(\/|$)/;

// The base → ACME, outside the repository.
run(["run", "build"]);
const outside = mkdtempSync(join(tmpdir(), "unicorne-acme-"));
cpSync(example, outside, {
  recursive: true,
  filter: (source) => !GENERATED.test(relative(example, source)),
});
console.log(`ACME, outside the repository: ${outside}`);
const exampleBase = emptyBase(outside);
run(["pack", ...packages.flatMap((name) => ["-w", name]), "--pack-destination", exampleBase]);
checkManifests(exampleBase);
// ACME's check runs the base's tools as ACME extends them (ADR 0054): lint,
// format, types, DSDS, compat, its tests and the base's stories replayed as
// acme-*. Its Storybook builds, and renders ACME's components. Its
// documentation site builds, and its pages hydrate ACME's components (ADR 0041).
installBuildTest(
  outside,
  ["@unicorne"],
  ["check", "build-storybook", "test:storybook", "site", "test:site"],
  { browsers: true },
);

// ACME and the base → the Vue app.
const appBase = emptyBase(app);
run(["pack", "--pack-destination", appBase], outside);
for (const tarball of readdirSync(exampleBase)) {
  copyFileSync(join(exampleBase, tarball), join(appBase, tarball));
}
installBuildTest(app, ["@acme", "@unicorne"]);

// A later version of the base → Nova, outside the repository. Then ACME and
// Nova → one page: npm installs each brand's own copy of the base.
const later = mkdtempSync(join(tmpdir(), "unicorne-later-"));
laterBase(exampleBase, later);
const nova = mkdtempSync(join(tmpdir(), "unicorne-nova-"));
const novaSources = join(root, "examples/nova-design-system");
cpSync(novaSources, nova, {
  recursive: true,
  filter: (source) => !GENERATED.test(relative(novaSources, source)),
});
const novaBase = emptyBase(nova);
for (const tarball of readdirSync(later)) {
  copyFileSync(join(later, tarball), join(novaBase, tarball));
}
run(["install", "--no-package-lock", "--no-audit", "--no-fund"], nova);
run(["run", "build"], nova);

const page = join(root, "examples/multi-brand-page");
const pageBase = emptyBase(page);
run(["pack", "--pack-destination", pageBase], nova);
copyFileSync(
  join(appBase, "acme-design-system-0.0.0.tgz"),
  join(pageBase, "acme-design-system-0.0.0.tgz"),
);
retarget(join(pageBase, "acme-design-system-0.0.0.tgz"), exampleBase);
retarget(join(pageBase, "nova-design-system-0.0.0.tgz"), later);
for (const scope of ["@acme", "@nova", "@unicorne"]) {
  rmSync(join(page, "node_modules", scope), { recursive: true, force: true });
}
run(["install", "--no-package-lock", "--no-audit", "--no-fund"], page);
run(["test"], page);

for (const dir of [outside, later, nova]) {
  rmSync(dir, { recursive: true, force: true });
}
