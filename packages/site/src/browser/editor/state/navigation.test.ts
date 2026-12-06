import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { Navigation } from "../../../shared/navigation.ts";
import {
  addEntry,
  canIndent,
  entryAt,
  indentEntry,
  moveEntry,
  navigationProblems,
  outdentEntry,
  removeEntry,
  replaceEntry,
} from "./navigation.ts";
import {
  freeId,
  newPageId,
  newPageSource,
  placePage,
  relativePath,
  slugOf,
  withPageRef,
} from "./new-page.ts";
import { readEntry, readYaml, writeEntry, writeYaml } from "./yaml.ts";

const acme = (path: string) =>
  readFileSync(
    fileURLToPath(
      new URL(`../../../../../../examples/acme-design-system/${path}`, import.meta.url),
    ),
    "utf8",
  );

const NAVIGATION: Navigation = [
  { label: "Fondations", items: [{ page: "couleurs" }, { generated: "tokens" }] },
  { generated: "components" },
  { label: "Patterns", items: [{ page: "offre" }] },
];

/** The lines of `after` that are not those of `before`, and the reverse. */
function changedLines(before: string, after: string) {
  const a = before.split("\n");
  const b = after.split("\n");
  return {
    removed: a.filter((line) => !b.includes(line)),
    added: b.filter((line) => !a.includes(line)),
  };
}

describe("the navigation in the editor", () => {
  it("moves an entry among its siblings", () => {
    expect(moveEntry(NAVIGATION, [0, 1], -1)[0]).toEqual({
      label: "Fondations",
      items: [{ generated: "tokens" }, { page: "couleurs" }],
    });
    expect(moveEntry(NAVIGATION, [0], -1)).toEqual(NAVIGATION);
  });

  it("nests an entry under the page or the group before it, within three levels", () => {
    expect(canIndent(NAVIGATION, [0])).toBe(false);
    expect(canIndent(NAVIGATION, [0, 0])).toBe(false);
    expect(canIndent(NAVIGATION, [0, 1])).toBe(true);
    const nested = indentEntry(NAVIGATION, [0, 1]);
    expect(nested[0]).toEqual({
      label: "Fondations",
      items: [{ page: "couleurs", items: [{ generated: "tokens" }] }],
    });
    const deep: Navigation = [
      { label: "A", items: [] },
      { label: "B", items: [{ page: "b", items: [{ page: "c" }] }] },
    ];
    expect(canIndent(deep, [1])).toBe(false);
    expect(outdentEntry(nested, [0, 0, 0])).toEqual(NAVIGATION);
  });

  it("adds, changes and removes an entry, and drops the items of a page without any", () => {
    const added = addEntry(NAVIGATION, [2], { label: "Aide", href: "https://aide.example" });
    expect(entryAt(added, [2, 1])).toEqual({ label: "Aide", href: "https://aide.example" });
    const changed = replaceEntry(added, [2, 0], { page: "couleurs", label: "Couleurs" });
    expect(entryAt(changed, [2, 0])).toEqual({ page: "couleurs", label: "Couleurs" });
    expect(removeEntry(changed, [2, 1])[2]).toEqual({
      label: "Patterns",
      items: [{ page: "couleurs", label: "Couleurs" }],
    });
    expect(removeEntry(NAVIGATION, [2, 0])[2]).toEqual({ label: "Patterns", items: [] });
  });

  it("lists the entries the build of the site refuses", () => {
    const navigation: Navigation = [
      ...NAVIGATION,
      { page: "absente" },
      { label: "", items: [] },
      { label: "Aide", href: "" },
    ];
    expect(navigationProblems(navigation, new Set(["couleurs", "offre"]))).toEqual([
      { path: [3], message: "La page « absente » n'existe pas." },
      { path: [4], message: "Ce groupe n'a pas de titre." },
      { path: [5], message: "Ce lien n'a pas d'adresse." },
    ]);
  });
});

describe("a new page", () => {
  it("takes no id of a section or a file of the site", () => {
    expect(newPageId("Tokens", [])).toBe("tokens-2");
    expect(newPageId("Icônes", ["icones-2"])).toBe("icones-3");
    expect(newPageId("Composants", [])).toBe("composants-2");
    expect(newPageId("Éditeur", [])).toBe("editeur-2");
    expect(newPageId("Media", [])).toBe("media-2");
    expect(newPageId("Storybook", [])).toBe("storybook-2");
    expect(newPageId("Tokens de couleur", [])).toBe("tokens-de-couleur");
  });

  it("takes an id from its title, that no page has", () => {
    expect(slugOf("Écrire un message d'erreur")).toBe("ecrire-un-message-d-erreur");
    expect(freeId("Couleurs", new Set(["couleurs", "couleurs-2"]))).toBe("couleurs-3");
    expect(newPageId("Couleurs", ["couleurs"])).toBe("couleurs-2");
    expect(readEntry(newPageSource("couleurs", "Couleurs : la palette"))).toEqual({
      kind: "entry",
      id: "couleurs",
      name: "Couleurs : la palette",
    });
  });

  it("is listed by the root document, after its other pages, one line added", () => {
    expect(relativePath("design-system.dsds.yaml", "pages/a.dsds.yaml")).toBe(
      "./pages/a.dsds.yaml",
    );
    expect(relativePath("docs/design-system.dsds.yaml", "pages/a.dsds.yaml")).toBe(
      "../pages/a.dsds.yaml",
    );
    const source = acme("design-system.dsds.yaml");
    const files = { folder: "pages", root: "design-system.dsds.yaml" };
    const root = withPageRef(readEntry(source), files, "pages/couleurs.dsds.yaml");
    expect(withPageRef(root, files, "pages/couleurs.dsds.yaml")).toBe(root);
    const written = writeEntry(source, root);
    expect(changedLines(source, written)).toEqual({
      removed: [],
      added: ["  - href: ./pages/couleurs.dsds.yaml"],
    });
    const lines = written.split("\n");
    const at = lines.indexOf("  - href: ./pages/couleurs.dsds.yaml");
    expect(lines[at - 2]).toBe("  - href: ./pages/presenter-une-offre.dsds.yaml");
    expect(lines[at + 1]).toBe("    rel: file");
  });

  it("goes in the navigation under the entry chosen, one line added", () => {
    const source = acme("navigation.yaml");
    const navigation = readYaml(source) as Navigation;
    const placed = placePage(navigation, "couleurs", [3]);
    expect(placePage(placed, "couleurs", [0])).toBe(placed);
    expect(placePage(navigation, "couleurs", undefined)).toBe(navigation);
    expect(changedLines(source, writeYaml(source, placed))).toEqual({
      removed: [],
      added: ["    - page: couleurs"],
    });
  });
});
