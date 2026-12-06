// The versions of a site (ADR 0041, D12): their order, the root that lists
// them, and the same page in another version. Node.
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, onTestFinished } from "vitest";
import { frenchTexts } from "../shared/texts.ts";
import { compareVersions, versionList, versionTarget } from "../shared/versions.ts";
import { writeVersions } from "./write-versions.ts";

describe("the versions of a site", () => {
  it("puts next first, then the newest by their numbers", () => {
    expect(["2.9", "next", "2.10", "1.0", "2.10.1", "v3"].sort(compareVersions)).toEqual([
      "next",
      "v3",
      "2.10.1",
      "2.10",
      "2.9",
      "1.0",
    ]);
  });

  it("takes the newest published version as the latest, or the one given", () => {
    expect(versionList(["2.3", "next", "2.4"])).toEqual({
      latest: "2.4",
      versions: ["next", "2.4", "2.3"],
    });
    expect(versionList(["2.3", "2.4"], "2.3").latest).toBe("2.3");
    expect(versionList(["next"]).latest).toBe("next");
    expect(() => versionList(["2.3"], "2.4")).toThrow(/2\.4/);
  });

  it("opens the same page in another version, or its home", () => {
    expect(versionTarget("/docs/2.3/composants/button/", "/docs/", "2.3", "next")).toBe(
      "/docs/next/composants/button/",
    );
    expect(versionTarget("/ailleurs/", "/docs/", "2.3", "next")).toBe("/docs/next/");
  });

  it("writes the root: versions.json, a page that leads to the latest, and a 404 that leads to a version's home", async () => {
    const out = await mkdtemp(join(tmpdir(), "unicorne-versions-"));
    onTestFinished(() => rm(out, { recursive: true, force: true }));
    for (const name of ["next", "2.3", "2.4"]) {
      await mkdir(join(out, name));
      await writeFile(join(out, name, "index.html"), "<!doctype html>");
    }
    await mkdir(join(out, "media"));
    const list = await writeVersions({
      outDir: out,
      base: "/docs/",
      name: "ACME",
      texts: frenchTexts,
    });
    expect(list).toEqual({ latest: "2.4", versions: ["next", "2.4", "2.3"] });
    expect(JSON.parse(await readFile(join(out, "versions.json"), "utf8"))).toEqual(list);
    expect(await readFile(join(out, "index.html"), "utf8")).toContain(
      'location.replace("/docs/2.4/")',
    );
    const notFound = await readFile(join(out, "404.html"), "utf8");
    expect(notFound).toContain('const versions = ["next","2.4","2.3"]');
    expect(notFound).toContain('<a href="/docs/2.4/">Aller à la documentation</a>');
  });
});
