/**
 * Writes an edited entry back into the YAML of its document (ADR 0041, D9):
 * through the `Document` API of `yaml`, only the nodes whose value changed
 * change. Order, comments, quoting and blank lines stay.
 */
import { isMap, isScalar, isSeq, parseDocument, Scalar, type Document, type Node } from "yaml";

/** How the documents of the base are written: no folded lines, no padding in `[a]`. */
const OPTIONS = { lineWidth: 0, flowCollectionPadding: false } as const;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** The new node of a value: a string of several lines is a block scalar. */
function create(doc: Document, value: unknown): unknown {
  const node = doc.createNode(value);
  const blocks = (n: unknown) => {
    if (isScalar(n) && typeof n.value === "string" && n.value.includes("\n")) {
      n.type = Scalar.BLOCK_LITERAL;
    } else if (isMap(n)) {
      n.items.forEach((pair) => blocks(pair.value));
    } else if (isSeq(n)) {
      n.items.forEach(blocks);
    }
  };
  blocks(node);
  return node;
}

/** The node of `value`, from `node` when it can keep it: changed in place, else new. */
function patch(doc: Document, node: unknown, value: unknown): unknown {
  const current = isScalar(node) || isMap(node) || isSeq(node) ? (node as Node).toJSON() : node;
  if (same(current, value)) {
    return node;
  }
  if (isScalar(node) && (typeof value !== "object" || value === null)) {
    node.value = value;
    if (typeof value === "string" && value.includes("\n")) {
      node.type = Scalar.BLOCK_LITERAL;
    } else if (node.type === Scalar.BLOCK_LITERAL || node.type === Scalar.BLOCK_FOLDED) {
      node.type = undefined;
    }
    return node;
  }
  if (isMap(node) && isObject(value)) {
    const keyOf = (pair: (typeof node.items)[number]) =>
      isScalar(pair.key) ? String(pair.key.value) : String(pair.key);
    node.items = node.items.filter((pair) => keyOf(pair) in value);
    let previous = -1;
    for (const [key, child] of Object.entries(value)) {
      const index = node.items.findIndex((pair) => keyOf(pair) === key);
      if (index >= 0) {
        node.items[index]!.value = patch(doc, node.items[index]!.value, child);
        previous = index;
      } else {
        node.items.splice(previous + 1, 0, doc.createPair(key, create(doc, child)) as never);
        previous += 1;
      }
    }
    return node;
  }
  if (isSeq(node) && Array.isArray(value)) {
    node.items = sequence(doc, node.items, value) as never;
    return node;
  }
  return create(doc, value);
}

/**
 * The items of a sequence: an item equal to one of `items`, in the longest
 * common run, keeps its node; a changed item between two kept ones is
 * patched in place; the others are new.
 */
function sequence(doc: Document, items: unknown[], values: unknown[]): unknown[] {
  const json = items.map((item) =>
    isScalar(item) || isMap(item) || isSeq(item) ? item.toJSON() : item,
  );
  // The longest common subsequence of equal items.
  const table = Array.from({ length: items.length + 1 }, () =>
    Array<number>(values.length + 1).fill(0),
  );
  for (let i = items.length - 1; i >= 0; i--) {
    for (let j = values.length - 1; j >= 0; j--) {
      table[i]![j] = same(json[i], values[j])
        ? table[i + 1]![j + 1]! + 1
        : Math.max(table[i + 1]![j]!, table[i]![j + 1]!);
    }
  }
  // Keep an item, drop one, or add a value, from the start.
  const ops: ({ keep: number } | { drop: number } | { add: number })[] = [];
  let i = 0;
  let j = 0;
  while (i < items.length && j < values.length) {
    if (same(json[i], values[j])) {
      ops.push({ keep: i++ });
      j++;
    } else if (table[i + 1]![j]! >= table[i]![j + 1]!) {
      ops.push({ drop: i++ });
    } else {
      ops.push({ add: j++ });
    }
  }
  while (i < items.length) {
    ops.push({ drop: i++ });
  }
  while (j < values.length) {
    ops.push({ add: j++ });
  }
  const out: unknown[] = [];
  // The items dropped since the last kept one: a value added in the same gap patches them, in order.
  let dropped: unknown[] = [];
  for (const op of ops) {
    if ("keep" in op) {
      out.push(items[op.keep]);
      dropped = [];
    } else if ("drop" in op) {
      dropped.push(items[op.drop]);
    } else {
      const old = dropped.shift();
      out.push(old === undefined ? create(doc, values[op.add]) : patch(doc, old, values[op.add]));
    }
  }
  return out;
}

/**
 * The YAML of a document whose value is now `value`: an entry, the
 * navigation. The source comes back as is when the value did not change.
 */
export function writeYaml(source: string, value: unknown): string {
  const doc = parseDocument(source);
  if (same(doc.toJSON(), value)) {
    return source;
  }
  // The comment at the top of a list, as `navigation.yaml`'s, is the first item's for
  // `yaml`: it stays at the top when that item moves.
  const first = isSeq(doc.contents) ? (doc.contents.items[0] as Node | undefined) : undefined;
  const header = first?.commentBefore;
  const contents = patch(doc, doc.contents, value);
  doc.contents = contents as never;
  if (header && isSeq(contents)) {
    const items = contents.items as Node[];
    if (items[0] && items[0] !== first) {
      if (first && items.includes(first)) {
        first.commentBefore = undefined;
      }
      items[0].commentBefore = header;
    }
  }
  return doc.toString(OPTIONS);
}

/** The YAML of a document whose root entry is now `entry`. */
export const writeEntry = (source: string, entry: Record<string, unknown>): string =>
  writeYaml(source, entry);

/** The value of a YAML document: the navigation. */
export const readYaml = (source: string): unknown => parseDocument(source).toJSON() as unknown;

/** The root entry of a document. */
export function readEntry(source: string): Record<string, unknown> {
  const entry = parseDocument(source).toJSON() as unknown;
  if (!isObject(entry)) {
    throw new Error("Ce document DSDS n'a pas d'entrée.");
  }
  return entry;
}
