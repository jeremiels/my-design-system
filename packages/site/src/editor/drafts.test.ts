import { describe, expect, it } from "vitest";
import { FakeGitHub } from "../testing.ts";
import { ConflictError, Draft, type EditableDocument } from "./drafts.ts";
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
      SOURCE.replace("Une offre.", "Une offre, en été."),
      "docs: Offre",
      pullRequest,
    );
    expect(first.number).toBe(1);
    expect(fake.file("docs/offre", PATH)).toContain("en été");
    expect(fake.file("main", PATH)).toBe(SOURCE);
    expect(fake.pulls).toMatchObject([{ head: "docs/offre", base: "main", title: "docs: Offre" }]);

    const second = await draft.save(
      SOURCE.replace("Une offre.", "Une offre, en hiver."),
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

  it("refuses to save over a change it did not read", async () => {
    const { fake, github } = setup();
    const draft = await Draft.open(github, document);
    fake.write("main", PATH, SOURCE.replace("Offre", "Offre d'été"));
    await expect(draft.save(SOURCE, "docs: Offre", pullRequest)).rejects.toBeInstanceOf(
      ConflictError,
    );
    expect(fake.pulls).toEqual([]);
  });

  it("finds the GraphQL API of GitHub Enterprise beside its REST API", () => {
    expect(graphqlOf("https://github.example/api/v3")).toBe("https://github.example/api/graphql");
    expect(graphqlOf("https://api.github.com")).toBe("https://api.github.com/graphql");
  });
});
