// Archives for the page of two brands on two versions of the base
// (examples/multi-brand-page). `laterBase()` writes a version 2.0.0 of the
// base's runtime packages from the packed 0.0.0 ones, with the changes a later
// version makes: a renamed token, a changed value, its version number.
// `retarget()` points a brand's archive to the archives it was built on.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const LATER = "2.0.0";

/** The base's packages a brand runs on, in the browser. */
export const RUNTIME = ["tokens", "icons", "components"];

/**
 * What 2.0.0 changes, in the CSS and the JavaScript the packages publish:
 * `pattern` → `replacement`, in the files `where` accepts, at least once.
 */
const CHANGES = [
  {
    // A renamed semantic token, and the component tokens that read it.
    pattern: /--u-color-action-background/g,
    replacement: "--u-color-action-fill",
    where: (file) => /\.(css|js)$/.test(file),
  },
  {
    // A changed value: rounder corners.
    pattern: /--u-radius-md: var\(--u-dimension-100\)/g,
    replacement: "--u-radius-md: var(--u-dimension-200)",
    where: (file) => file.endsWith(".css"),
  },
  {
    // The version that defineComponents() records (baseVersion).
    pattern: /"0\.0\.0"/g,
    replacement: `"${LATER}"`,
    where: (file) => /\/dist\/define-components-[^/]+\.js$/.test(file),
  },
];

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      yield* files(path);
    } else {
      yield path;
    }
  }
}

/** Unpacks `tarball`, lets `edit` change its `package/` folder, then packs it as `output`. */
function repack(tarball, output, edit) {
  const work = mkdtempSync(join(tmpdir(), "unicorne-repack-"));
  try {
    execFileSync("tar", ["-xzf", tarball, "-C", work]);
    edit(join(work, "package"));
    execFileSync("tar", ["-czf", output, "-C", work, "package"]);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

function editManifest(dir, edit) {
  const path = join(dir, "package.json");
  const manifest = JSON.parse(readFileSync(path, "utf8"));
  edit(manifest);
  writeFileSync(path, `${JSON.stringify(manifest, null, 2)}\n`);
}

/** Writes `unicorne-<name>-2.0.0.tgz` in `to`, for each runtime package packed in `from`. */
export function laterBase(from, to) {
  const applied = CHANGES.map(() => 0);
  for (const name of RUNTIME) {
    repack(
      join(from, `unicorne-${name}-0.0.0.tgz`),
      join(to, `unicorne-${name}-${LATER}.tgz`),
      (dir) => {
        editManifest(dir, (manifest) => {
          manifest.version = LATER;
          // @unicorne/components asks for the tokens and icons of its version.
          for (const name of Object.keys(manifest.peerDependencies ?? {})) {
            if (name.startsWith("@unicorne/")) {
              manifest.peerDependencies[name] = `^${LATER}`;
            }
          }
        });
        for (const file of files(dir)) {
          const text = readFileSync(file, "utf8");
          let changed = text;
          CHANGES.forEach(({ pattern, replacement, where }, index) => {
            if (!where(file)) {
              return;
            }
            changed = changed.replace(pattern, () => {
              applied[index]++;
              return replacement;
            });
          });
          if (changed !== text) {
            writeFileSync(file, changed);
          }
        }
      },
    );
  }
  CHANGES.forEach(({ pattern }, index) => {
    if (applied[index] === 0) {
      throw new Error(`laterBase(): ${pattern} matches nothing.`);
    }
  });
}

/**
 * Points the `@unicorne/*` dependencies of a brand's archive to the archives
 * of `base`, by absolute path: npm then installs each brand's own copy of the
 * base, as a registry would.
 */
export function retarget(tarball, base) {
  repack(tarball, tarball, (dir) => {
    editManifest(dir, (manifest) => {
      for (const name of Object.keys(manifest.dependencies ?? {})) {
        if (!name.startsWith("@unicorne/")) {
          continue;
        }
        const archive = readdirSync(base).find((file) =>
          file.startsWith(`unicorne-${name.slice("@unicorne/".length)}-`),
        );
        if (!archive) {
          throw new Error(`retarget(): no archive of ${name} in ${base}.`);
        }
        manifest.dependencies[name] = `file:${join(base, archive)}`;
      }
    });
  });
}
