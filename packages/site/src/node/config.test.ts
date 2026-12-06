// The site a design system declares in its `unicorne.config.ts` (ADR 0041,
// ADR 0054): its paths, its loading, and the command that reads it. Node.
import { spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runSite } from "./cli.ts";
import { loadSite, siteOptions } from "./site.ts";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "unicorne-config-"));
});

afterEach(async () => {
  vi.restoreAllMocks();
  await rm(root, { recursive: true, force: true });
});

describe("the declaration of a site", () => {
  it("takes a path from the folder of unicorne.config.ts, and a package by its name", () => {
    const options = siteOptions(
      {
        docs: () => Promise.reject(new Error("not loaded")),
        navigation: "./navigation.yaml",
        components: "@acme/design-system",
        styles: ["./dist/styles.css", "@acme/design-system/styles.css"],
        blocks: ["./dist/site-blocks.js"],
        brand: "acme",
      },
      "/acme",
    );
    expect(options.navigation).toBe("/acme/navigation.yaml");
    expect(options.components).toBe("@acme/design-system");
    expect(options.styles).toEqual(["/acme/dist/styles.css", "@acme/design-system/styles.css"]);
    expect(options.blocks).toEqual(["/acme/dist/site-blocks.js"]);
    expect(options.brand).toBe("acme");
  });

  it("reads the navigation of a package, as installed in the folder", () => {
    const declaration = {
      docs: () => Promise.reject(new Error("not loaded")),
      styles: [],
    };
    const repository = fileURLToPath(new URL("../../../../", import.meta.url));
    const { navigation } = siteOptions(
      { ...declaration, navigation: "@unicorne/components/navigation.yaml" },
      repository,
    );
    expect(navigation).toBe(join(repository, "packages/components/navigation.yaml"));
    expect(() =>
      siteOptions({ ...declaration, navigation: "@acme/absent/navigation.yaml" }, repository),
    ).toThrow("@acme/absent : ce package n'est pas installé");
  });

  it("loads the site unicorne.config.ts declares, without its documentation", async () => {
    await writeFile(
      join(root, "unicorne.config.js"),
      `export default {
        site: {
          docs: () => { throw new Error("loaded too early"); },
          navigation: "./navigation.yaml",
          components: "./dist/index.js",
          styles: [],
        },
      };`,
    );
    const site = await loadSite(root);
    expect(site.options.components).toBe(join(root, "dist/index.js"));
    expect(site.options.navigation).toBe(join(root, "navigation.yaml"));
  });

  it("says which folder declares no site", async () => {
    await writeFile(join(root, "unicorne.config.js"), "export default { compat: {} };");
    await expect(loadSite(root)).rejects.toThrow(`${root} : aucun unicorne.config.ts`);
    await expect(loadSite(join(root, "absent"))).rejects.toThrow("aucun unicorne.config.ts");
  });

  it("loads no other module: the settings load neither the site nor the components", () => {
    // Every module Node loads after the hooks: `@unicorne/site/config` alone.
    const script = `
      import { registerHooks } from "node:module";
      const loaded = [];
      registerHooks({ load(url, context, next) { loaded.push(url); return next(url, context); } });
      const { site } = await import("@unicorne/site/config");
      const declaration = { navigation: "./n.yaml", styles: [], docs: [] };
      if (site(declaration) !== declaration) throw new Error("site() changes the declaration");
      console.log(JSON.stringify(loaded));`;
    const run = spawnSync(
      process.execPath,
      ["--conditions=@unicorne/source", "--input-type=module", "-e", script],
      { encoding: "utf8" },
    );
    expect(run.stderr).toBe("");
    const loaded = JSON.parse(run.stdout) as string[];
    expect(loaded).toHaveLength(1);
    expect(loaded[0]).toMatch(/\/node\/config\.(ts|js)$/);
  });
});

describe("unicorne-site", () => {
  const failing = () => Promise.reject(new Error("aucun site"));

  it("runs build, dev or versions, and says how without one", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    expect(await runSite(failing, [])).toBe(2);
    expect(await runSite(failing, ["--out", "site"])).toBe(2);
    expect(error.mock.calls[0]![0]).toMatch(/^Usage: unicorne-site build/);
    // The help needs no site.
    expect(await runSite(failing, ["--help"])).toBe(0);
    expect(await runSite(failing, ["build", "--help"])).toBe(0);
    expect(log).toHaveBeenCalledTimes(2);
  });

  it("says why it can't load the site", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await runSite(failing, ["build"])).toBe(1);
    expect(error).toHaveBeenCalledWith("aucun site");
  });
});
