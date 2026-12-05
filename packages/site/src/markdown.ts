/**
 * The Markdown of DSDS, as HTML for the site (ADR 0041, D8): CommonMark and
 * GFM tables, without raw HTML. A link is the design system's `link`
 * component; `<dsds:id>` and `[text](dsds:id)` lead to the page of an
 * entry; an image's relative URL goes through `asset()`, which publishes
 * its file.
 */
import MarkdownIt from "markdown-it";

/** The page of an entry a `dsds:` link names. */
export interface EntryLink {
  readonly href: string;
  /** The text of a bare `<dsds:id>` link. */
  readonly label: string;
}

export interface MarkdownOptions {
  /** The tag of the design system's `link` component: `acme-link`. */
  readonly linkTag: string;
  /** The page of an entry, by its `id`; a `dsds:` link to no page becomes code. */
  entry(id: string): EntryLink | undefined;
  /** The URL of an image, from its URL in the document: relative to its file. */
  asset(url: string): string;
}

export interface Markdown {
  /** Blocks: paragraphs, lists, quotes, code, tables. */
  block(source: string): string;
  /** One line of text: a rule's statement. */
  inline(source: string): string;
}

export function createMarkdown({ linkTag, entry, asset }: MarkdownOptions): Markdown {
  const md = new MarkdownIt("commonmark", { html: false }).enable("table");
  // `dsds:` links: to the entry's page, or to code when it has none.
  md.core.ruler.push("dsds_links", (state) => {
    for (const block of state.tokens) {
      const children = block.children;
      if (block.type !== "inline" || !children) {
        continue;
      }
      for (let i = 0; i < children.length; i++) {
        const open = children[i]!;
        const href = open.type === "link_open" ? String(open.attrGet("href") ?? "") : "";
        if (!href.startsWith("dsds:")) {
          continue;
        }
        const id = href.slice("dsds:".length);
        const close = children.findIndex((token, j) => j > i && token.type === "link_close");
        const target = entry(id);
        if (target) {
          open.attrSet("href", target.href);
          if (open.markup === "autolink" && children[i + 1]?.type === "text") {
            children[i + 1]!.content = target.label;
          }
        } else {
          const code = new state.Token("code_inline", "code", 0);
          code.content = open.markup === "autolink" ? id : textOf(children.slice(i + 1, close));
          children.splice(i, close - i + 1, code);
        }
      }
    }
  });
  md.renderer.rules.link_open = (tokens, index) =>
    `<${linkTag} href="${md.utils.escapeHtml(String(tokens[index]!.attrGet("href") ?? ""))}">`;
  md.renderer.rules.link_close = () => `</${linkTag}>`;
  md.renderer.rules.image = (tokens, index) => {
    const token = tokens[index]!;
    const src = String(token.attrGet("src") ?? "");
    const alt = textOf(token.children ?? []);
    return `<img src="${md.utils.escapeHtml(asset(src))}" alt="${md.utils.escapeHtml(alt)}">`;
  };
  return {
    block: (source) => md.render(source),
    inline: (source) => md.renderInline(source),
  };
}

const textOf = (tokens: readonly { content: string }[]) =>
  tokens.map(({ content }) => content).join("");
