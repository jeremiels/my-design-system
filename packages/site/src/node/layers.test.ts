// The three layers of the site (ADR 0041): `shared/` runs in Node and in the
// browser, `browser/` in the browser, `node/` in Node. Each imports its own
// modules and `shared/`'s only; `tsc -b packages/site` refuses the others,
// this test says which import breaks the rule. Node.
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const src = resolve(dirname(fileURLToPath(import.meta.url)), "..");
type Layer = "shared" | "browser" | "node";

/** The layers each layer imports, itself first. */
const allowed: Record<Layer, readonly Layer[]> = {
  shared: ["shared"],
  browser: ["browser", "shared"],
  node: ["node", "shared"],
};

/** The packages a layer imports, beside its own modules: the browser's and Node's. */
const packages: Record<Layer, RegExp> = {
  // Node-free entries only: `@unicorne/catalog`'s index reads files.
  shared: /^(lit|lit\/.+|markdown-it|@unicorne\/catalog\/entries)$/,
  browser: /^(?!node:)(?!@unicorne\/catalog$)/,
  node: /./,
};

/** The source files of a layer, its tests left out: they run where their runner says. */
function sources(layer: Layer): string[] {
  return readdirSync(join(src, layer), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".ts") && !file.endsWith(".test.ts"))
    .map((file) => join(src, layer, file));
}

/** The specifiers a module imports, type imports and re-exports included. */
function importsOf(file: string): string[] {
  const text = readFileSync(file, "utf8");
  return [
    ...text.matchAll(/^\s*(?:(?:import|export)\b[^"';]*?\bfrom\s*|import\s*)["']([^"']+)["']/gm),
  ].map(([, specifier]) => specifier!);
}

/** The layer of a file of `src/`. */
const layerOf = (file: string) => relative(src, file).split(sep)[0] as Layer;

/** The imports of a layer that break its rule, as `file → specifier`. */
function forbidden(layer: Layer): string[] {
  return sources(layer).flatMap((file) =>
    importsOf(file)
      .filter((specifier) =>
        specifier.startsWith(".")
          ? !allowed[layer].includes(layerOf(resolve(dirname(file), specifier)))
          : !packages[layer].test(specifier),
      )
      .map((specifier) => `${relative(src, file)} → ${specifier}`),
  );
}

describe("the layers of the site", () => {
  it.each(["shared", "browser", "node"] as const)("%s imports only what its layer may", (layer) => {
    expect(sources(layer).length).toBeGreaterThan(0);
    expect(forbidden(layer)).toEqual([]);
  });

  it("finds an import that crosses the layers", () => {
    const fixture = join(src, "shared", "routes.ts");
    const specifiers = ["../node/build.ts", "../browser/editor/element.ts", "node:fs"];
    const crossing = specifiers.filter((specifier) =>
      specifier.startsWith(".")
        ? !allowed.shared.includes(layerOf(resolve(dirname(fixture), specifier)))
        : !packages.shared.test(specifier),
    );
    expect(crossing).toEqual(specifiers);
  });

  it("loads `shared/` in Node, without the DOM the rendering installs", () => {
    const modules = sources("shared").map((file) => JSON.stringify(file));
    const script = `
      for (const module of [${modules.join(", ")}]) await import(module);
      if (typeof document !== "undefined" || typeof window !== "undefined") {
        throw new Error("a module of shared/ needs the DOM");
      }`;
    const run = spawnSync(
      process.execPath,
      ["--conditions=@unicorne/source", "--input-type=module", "-e", script],
      { encoding: "utf8" },
    );
    expect(run.stderr).toBe("");
    expect(run.status).toBe(0);
  });
});
