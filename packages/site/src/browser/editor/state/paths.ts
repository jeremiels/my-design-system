/** The paths of the files of a repository, from its root: `pages/offre.dsds.yaml`. */

/** The path of `url`, relative to the file at `path`, from the root of the repository. */
export const resolvePath = (path: string, url: string) =>
  decodeURIComponent(new URL(url, `file:///${path}`).pathname.slice(1));

/** The folder of a file, from the root: `pages` for `pages/a.dsds.yaml`, `""` at the root. */
export const folderOf = (path: string) => path.slice(0, Math.max(0, path.lastIndexOf("/")));

/** A path in `folder`, without a leading `/` when the folder is the root. */
export const inFolder = (folder: string, name: string) => (folder ? `${folder}/${name}` : name);

/** The extension of a file, lowercase: `png`; `""` without one. */
export const extensionOf = (name: string) => /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "";

/** A name free in a folder: `base.ext`, else `base-2.ext`, `base-3.ext`… */
export function freeName(base: string, extension: string, taken: (name: string) => boolean) {
  let name = `${base}.${extension}`;
  for (let n = 2; taken(name); n++) {
    name = `${base}-${n}.${extension}`;
  }
  return name;
}
