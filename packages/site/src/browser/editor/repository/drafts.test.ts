import { describe, expect, it } from "vitest";
import { FakeGitHub } from "../../testing.ts";
import { ConflictError, Draft, draftBranch, type EditableDocument } from "./drafts.ts";
import { GitHub, graphqlOf } from "./github.ts";

const PATH = "pages/offre.dsds.yaml";
const SOURCE = "kind: entry\nid: offre\nname: Offre\ndescription: Une offre.\n";
const document: EditableDocument = { id: "offre", name: "Offre", kind: "entry", path: PATH };
const pullRequest = { title: "docs: Offre", body: "Depuis l'éditeur." };

function setup() {
  const fake = new FakeGitHub({ repository: "dsi/acme", files: { [PATH]: SOURCE } });
  const github = new GitHub({ repository: "dsi/acme" }, "jeton", fake.fetch());
  return { fake, github };
}

describe("a draft", () => {
  it("reads the document from the base branch while it has no draft", async () => {
    const { github } = setup();
    const draft = await Draft.open(github, document);
    expect(draft.ref).toBe("main");
    expect(draft.source).toBe(SOURCE);
    expect(draft.pullRequest).toBeUndefined();
  });

  it("opens docs/<id> and its pull request on the first save, then adds commits", async () => {
    const { fake, github } = setup();
    const draft = await Draft.open(github, document);
    const first = await draft.save(
      [{ path: PATH, text: SOURCE.replace("Une offre.", "Une offre, en été.") }],
      "docs: Offre",
      pullRequest,
    );
    expect(first?.number).toBe(1);
    expect(fake.file("docs/offre", PATH)).toContain("en été");
    expect(fake.file("main", PATH)).toBe(SOURCE);
    expect(fake.pulls).toMatchObject([{ head: "docs/offre", base: "main", title: "docs: Offre" }]);

    const second = await draft.save(
      [{ path: PATH, text: SOURCE.replace("Une offre.", "Une offre, en hiver.") }],
      "docs: Offre",
      pullRequest,
    );
    expect(second).toEqual(first);
    expect(fake.commits).toEqual(["docs: Offre", "docs: Offre"]);
    expect(fake.pulls).toHaveLength(1);

    const reopened = await Draft.open(github, document);
    expect(reopened.ref).toBe("docs/offre");
    expect(reopened.source).toContain("en hiver");
    expect(reopened.pullRequest).toEqual(first);
  });

  it("corrects a published version on its maintenance branch: its draft and its pull request go back to it (D12)", async () => {
    const { fake, github } = setup();
    fake.branch("release/2.3");
    fake.write("main", PATH, SOURCE.replace("Une offre.", "Une offre, dans la prochaine version."));
    const maintenance = github.onBranch("release/2.3");
    expect(draftBranch("offre", github)).toBe("docs/offre");
    expect(draftBranch("offre", maintenance)).toBe("docs/offre--release-2.3");

    const draft = await Draft.open(maintenance, document);
    expect(draft.ref).toBe("release/2.3");
    expect(draft.source).toBe(SOURCE);
    await draft.save(
      [{ path: PATH, text: SOURCE.replace("Une offre.", "Une offre corrigée.") }],
      "docs: Offre",
      pullRequest,
    );
    expect(fake.file("docs/offre--release-2.3", PATH)).toContain("Une offre corrigée.");
    expect(fake.pulls).toMatchObject([{ head: "docs/offre--release-2.3", base: "release/2.3" }]);
    // The draft of the next version is another one.
    expect((await Draft.open(github, document)).ref).toBe("main");
  });

  it("refuses to save over a change it did not read", async () => {
    const { fake, github } = setup();
    const draft = await Draft.open(github, document);
    fake.write("main", PATH, SOURCE.replace("Offre", "Offre d'été"));
    await expect(
      draft.save([{ path: PATH, text: SOURCE }], "docs: Offre", pullRequest),
    ).rejects.toBeInstanceOf(ConflictError);
    expect(fake.pulls).toEqual([]);
  });

  it("creates a document, with the files it adds, in one commit", async () => {
    const { fake, github } = setup();
    const page: EditableDocument = {
      id: "couleurs",
      name: "Couleurs",
      kind: "entry",
      path: "pages/couleurs.dsds.yaml",
    };
    const draft = await Draft.create(github, page);
    expect(draft.source).toBe("");
    await expect(Draft.create(github, document)).rejects.toThrow("existe déjà");
    const image = Uint8Array.of(0x89, 0x50, 0x4e, 0x47, 0, 255);
    await draft.save(
      [
        { path: page.path, text: "kind: entry\nid: couleurs\n" },
        { path: "pages/media/palette.png", bytes: image },
      ],
      "docs: Couleurs",
      pullRequest,
    );
    expect(fake.commits).toEqual(["docs: Couleurs"]);
    expect(fake.file("docs/couleurs", page.path)).toBe("kind: entry\nid: couleurs\n");
    expect(fake.bytes("docs/couleurs", "pages/media/palette.png")).toEqual(image);
    expect(await github.list("pages/media", "docs/couleurs")).toEqual([
      { name: "palette.png", path: "pages/media/palette.png", type: "file" },
    ]);
    expect(await github.list("pages", "main")).toEqual([
      { name: "offre.dsds.yaml", path: PATH, type: "file" },
    ]);
    expect(await github.list("media", "main")).toEqual([]);
    expect(await github.branches("docs/")).toEqual(["docs/couleurs"]);
  });

  it("refuses to save over a file read since, changed by someone else", async () => {
    const { fake, github } = setup();
    fake.write("main", "navigation.yaml", "- page: offre\n");
    const draft = await Draft.open(github, document);
    expect(await draft.read("navigation.yaml")).toBe("- page: offre\n");
    fake.write("main", "navigation.yaml", "- page: autre\n");
    await expect(
      draft.save(
        [
          { path: PATH, text: SOURCE },
          { path: "navigation.yaml", text: "- page: offre\n- page: offre\n" },
        ],
        "docs: Offre",
        pullRequest,
      ),
    ).rejects.toBeInstanceOf(ConflictError);
  });

  it("finds the GraphQL API of GitHub Enterprise beside its REST API", () => {
    expect(graphqlOf("https://github.example/api/v3")).toBe("https://github.example/api/graphql");
    expect(graphqlOf("https://api.github.com")).toBe("https://api.github.com/graphql");
  });
});
