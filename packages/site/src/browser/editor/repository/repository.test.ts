import { describe, expect, it } from "vitest";
import { LOCAL_API, LOCAL_BRANCH } from "../../../shared/contracts.ts";
import { FakeGitHub } from "../../testing.ts";
import { GitHub } from "./github.ts";
import { LocalRepository } from "./local.ts";
import type { Repository } from "./repository.ts";

const PATH = "pages/offre.dsds.yaml";
const SOURCE = "kind: entry\nid: offre\nname: Offre\n";
const PIXEL = Uint8Array.of(137, 80, 78, 71);
const text = { title: "docs: Offre", body: "Depuis l'éditeur." };

/** GitHub, on a repository in memory. */
function github() {
  const fake = new FakeGitHub({
    repository: "dsi/demo",
    files: { [PATH]: SOURCE, "pages/media/carte.png": PIXEL },
  });
  return { fake, repository: new GitHub({ repository: "dsi/demo" }, "jeton", fake.fetch()) };
}

/** The repository on disk, behind a server of `dev` in memory. */
function local() {
  const disk = new Map<string, string | Uint8Array>([
    [PATH, SOURCE],
    ["pages/media/carte.png", PIXEL],
  ]);
  const posts: unknown[] = [];
  const fetcher: typeof fetch = async (input, init) => {
    const url = new URL(String(input), "http://localhost");
    expect(url.pathname).toBe(LOCAL_API);
    if (init?.method === "POST") {
      const { files } = JSON.parse(String(init.body)) as {
        files: { path: string; text?: string; base64?: string }[];
      };
      posts.push(files);
      for (const file of files) {
        disk.set(
          file.path,
          file.text ?? Uint8Array.from(atob(file.base64!), (c) => c.charCodeAt(0)),
        );
      }
      return new Response(null, { status: 204 });
    }
    const [[query, path = ""]] = [...url.searchParams];
    if (query === "folder") {
      return Response.json(
        [...disk.keys()]
          .filter(
            (file) => file.startsWith(`${path}/`) && !file.slice(path.length + 1).includes("/"),
          )
          .map((file) => ({ name: file.slice(path.length + 1), path: file, type: "file" })),
      );
    }
    const contents = disk.get(path);
    if (contents === undefined) {
      return new Response(null, { status: 404 });
    }
    return query === "raw"
      ? new Response(typeof contents === "string" ? contents : Uint8Array.from(contents))
      : Response.json({ text: contents, sha: `${String(contents).length}` });
  };
  return { disk, posts, repository: new LocalRepository(LOCAL_API, fetcher) };
}

describe.each([
  ["GitHub", () => github().repository],
  ["the repository on disk", () => local().repository],
] as const)("%s, as a repository of the editor", (_, create: () => Repository) => {
  it("reads a file, the files of a folder and the bytes of an image", async () => {
    const repository = create();
    expect((await repository.read(PATH, repository.branch))?.text).toBe(SOURCE);
    expect(await repository.read("pages/absente.dsds.yaml", repository.branch)).toBeUndefined();
    expect(
      (await repository.list("pages/media", repository.branch)).map(({ name }) => name),
    ).toEqual(["carte.png"]);
    const blob = await repository.blob("pages/media/carte.png", repository.branch);
    expect(blob?.type).toBe("image/png");
    expect(new Uint8Array(await blob!.arrayBuffer())).toEqual(PIXEL);
  });

  it("saves a text and an image, and reads them back where the save says", async () => {
    const repository = create();
    const place = await repository.save(
      "docs/offre",
      [
        { path: PATH, text: `${SOURCE}description: Une offre.\n` },
        { path: "pages/media/plan.png", bytes: PIXEL },
      ],
      "docs: Offre",
      text,
    );
    expect((await repository.read(PATH, place.ref))?.text).toContain("Une offre.");
    expect(
      (await repository.list("pages/media", place.ref)).map(({ name }) => name).sort(),
    ).toEqual(["carte.png", "plan.png"]);
  });
});

describe("GitHub, as a repository of the editor", () => {
  it("opens the draft's branch from its own, then its pull request, once", async () => {
    const { fake, repository } = github();
    expect(repository.proposes).toBe(true);
    expect(await repository.draft("docs/offre")).toBeUndefined();
    const first = await repository.save(
      "docs/offre",
      [{ path: PATH, text: "x\n" }],
      "docs: 1",
      text,
    );
    const second = await repository.save(
      "docs/offre",
      [{ path: PATH, text: "y\n" }],
      "docs: 2",
      text,
    );
    expect(first).toEqual({ ref: "docs/offre", pullRequest: first.pullRequest });
    expect(second.pullRequest).toEqual(first.pullRequest);
    expect(await repository.draft("docs/offre")).toEqual(first);
    expect(fake.commits).toEqual(["docs: 1", "docs: 2"]);
    expect(fake.pulls).toMatchObject([{ head: "docs/offre", base: "main" }]);
    expect(fake.file("main", PATH)).toBe(SOURCE);
  });

  it("starts a draft of a maintenance branch from it, and proposes it back (D12)", async () => {
    const { fake, repository } = github();
    fake.branch("release/2.3");
    fake.write("main", PATH, "suivante\n");
    const maintenance = repository.onBranch("release/2.3");
    expect(maintenance.branch).toBe("release/2.3");
    expect(maintenance.main).toBe("main");
    expect(await repository.branches("release/")).toEqual(["release/2.3"]);
    await maintenance.save("docs/offre--release-2.3", [], "docs: Offre", text);
    expect(fake.file("docs/offre--release-2.3", PATH)).toBe(SOURCE);
    expect(fake.pulls).toMatchObject([{ head: "docs/offre--release-2.3", base: "release/2.3" }]);
  });
});

describe("the repository on disk, as a repository of the editor", () => {
  it("writes the files in the working tree: no branch, no draft, no pull request", async () => {
    const { posts, repository: disk } = local();
    const repository: Repository = disk;
    expect(repository.proposes).toBe(false);
    expect([repository.branch, repository.main]).toEqual([LOCAL_BRANCH, LOCAL_BRANCH]);
    expect(repository.onBranch("release/2.3")).toBe(repository);
    expect(await repository.branches("release/")).toEqual([]);
    expect(await repository.draft("docs/offre")).toBeUndefined();
    expect(await repository.save("docs/offre", [], "docs: Offre", text)).toEqual({
      ref: LOCAL_BRANCH,
    });
    expect(posts).toEqual([]);
    await repository.save("docs/offre", [{ path: PATH, text: "x\n" }], "docs: Offre", text);
    expect(posts).toEqual([[{ path: PATH, text: "x\n" }]]);
  });
});
