/**
 * The pages of the site, as Lit templates (ADR 0041, D8): drawn with the
 * design system's own components, under its prefix. They hold no Node API:
 * Lit SSR renders them at build time, and the editor's preview can render
 * them in a browser.
 */
import type {
  ComponentDoc,
  DesignSystemDocs,
  ExampleDoc,
  FreeformDoc,
  Guideline,
  Member,
  PageDoc,
  TokenDoc,
} from "@unicorne/catalog/entries";
import { nothing, type TemplateResult } from "lit";
import { html, unsafeStatic, type StaticValue } from "lit/static-html.js";
import { renderBlock, type SiteBlock } from "./blocks.ts";
import type { Markdown } from "./markdown.ts";
import {
  componentGroups,
  componentTitle,
  contains,
  hrefOf,
  tokenFamilies,
  type NavigationItem,
} from "./navigation.ts";
import type { Routes } from "./routes.ts";
import { siteScripts } from "./scripts.ts";
import { plural, type SiteTexts } from "./texts.ts";
import { NEXT, type SiteVersion } from "./versions.ts";

/** What every template reads. */
export interface SiteContext {
  readonly docs: DesignSystemDocs;
  readonly navigation: readonly NavigationItem[];
  readonly routes: Routes;
  readonly texts: SiteTexts;
  /** The Markdown of one document: its images are relative to its file. */
  markdown(file?: string): Markdown;
  /**
   * The URL of an image, published with the site: `url` is its URL in the
   * document, relative to `document`, the file of the document. The URL
   * starts with the document's page. Without a document, `url` stays.
   */
  asset(url: string, document?: string): string;
  /** The blocks outside DSDS the site draws, by kind (ADR 0041, D9). */
  readonly blocks: ReadonlyMap<string, SiteBlock>;
  /** The version the site is built for, when it has versions (D12). */
  readonly version?: SiteVersion;
  /** The `id` of each document the editor opens, when the site has an editor (D9). */
  readonly editable?: ReadonlySet<string>;
  /**
   * Says that the page loads a script in the browser, by package
   * specifier: one of `siteScripts`, or a block's. The renderer collects
   * them for each page; the editor's preview loads none.
   */
  use?(script: string): void;
}

/** The tag of a component of the design system, for a static template: `acme-button`. */
const tagOf = (context: SiteContext, name: string): StaticValue =>
  unsafeStatic(`${context.docs.prefix}-${name}`);

/** Trusted markup, rendered as is: Markdown the site rendered, an example of a DSDS document. */
const markup = (source: string) => html`${unsafeStatic(source)}`;

const BADGE: Record<Guideline["level"], string> = {
  must: "success",
  should: "success",
  may: "information",
  "should-not": "danger",
  "must-not": "danger",
};

/**
 * The choice of a version, in the header. The site knows its own version,
 * an `<option>` child: the hydrated select reads it as the server did. The
 * page script reads the others from `versions.json`, at the root.
 */
function versionSelect(context: SiteContext, version: SiteVersion): TemplateResult {
  const { texts } = context;
  const select = tagOf(context, "select");
  const label = version.name === NEXT ? texts.nextVersion : version.name;
  context.use?.(siteScripts.versionSelect);
  return html`<${select}
    slot="actions"
    class="site-version"
    label=${texts.version}
    label-hidden
    data-site-version=${version.name}
    data-site-root=${version.root}
    data-next-label=${texts.nextVersion}
    data-latest-label=${texts.latestVersion}
    ><option value=${version.name} selected>${label}</option></${select}
  >`;
}

/**
 * The banner of a version that is not the latest: the next one says so; an
 * older one shows its banner once the page script knows the latest.
 */
function versionBanners(context: SiteContext, version: SiteVersion): TemplateResult {
  const { texts } = context;
  const notice = tagOf(context, "notice");
  const link = tagOf(context, "link");
  return version.name === NEXT
    ? html`<${notice} slot="banner">${texts.nextNotice}</${notice}>`
    : html`<${notice} slot="banner" variant="warning" hidden data-site-outdated>
        ${texts.outdatedNotice} <${link} href=${version.root}>${texts.latestLink}</${link}>
      </${notice}>`;
}

/** The link of a page to the editor, which opens its document (D9). */
function editLink(context: SiteContext, document: string): TemplateResult {
  const link = tagOf(context, "link");
  const href = `${context.routes.editor}?document=${encodeURIComponent(document)}`;
  return html`<p class="site-edit"><${link} href=${href}>${context.texts.editPage}</${link}></p>`;
}

/**
 * A whole page: the design system's `page`, its header with the sections
 * of the navigation, the side navigation of the current section, and its
 * footer.
 */
export function layout(
  context: SiteContext,
  path: string,
  content: TemplateResult,
  document?: string,
): TemplateResult {
  const { docs, navigation, routes, texts } = context;
  const page = tagOf(context, "page");
  const header = tagOf(context, "header");
  const link = tagOf(context, "link");
  const footer = tagOf(context, "footer");
  const section = navigation.find((item) => contains(item, path));
  return html`<${page}
    skip-to-content-label=${texts.skipToContent}
    skip-links-label=${texts.skipLinks}
    banner-label=${texts.banner}
  >
    ${context.version ? versionBanners(context, context.version) : nothing}
    <${header} slot="header" service-name=${docs.name} href=${routes.home}>
      ${context.version ? versionSelect(context, context.version) : nothing}
      <nav slot="navigation" aria-label=${texts.sections}>
        <ul class="site-sections">
          ${navigation.map(
            (item) =>
              html`<li ?data-current=${item === section}>
                <${link} href=${hrefOf(item) ?? routes.home} ?current=${hrefOf(item) === path}
                  >${item.label}</${link}
                >
              </li>`,
          )}
        </ul>
      </nav>
    </${header}>
    ${section && section.items.length > 0 ? sideNavigation(context, section, path) : nothing}
    <article class="site-content">
      ${document && context.editable?.has(document) ? editLink(context, document) : nothing}
      ${content}
    </article>
    <${footer} slot="footer">${docs.name}. ${texts.footer}</${footer}>
  </${page}>`;
}

export function sideNavigation(context: SiteContext, section: NavigationItem, path: string) {
  const nav = tagOf(context, "side-nav");
  const navItem = tagOf(context, "side-nav-item");
  const item = (child: NavigationItem): TemplateResult =>
    child.items.length > 0
      ? html`<${navItem} label=${child.label} ?expanded=${contains(child, path)}
          >${child.href ? html`<${navItem} label=${child.label} href=${child.href} ?current=${child.href === path}></${navItem}>` : nothing}${child.items.map(item)}</${navItem}
        >`
      : html`<${navItem}
          label=${child.label}
          href=${child.href ?? ""}
          ?current=${child.href === path}
        ></${navItem}>`;
  return html`<${nav} slot="navigation" label=${section.label}>
    ${section.href ? html`<${navItem} label=${section.label} href=${section.href} ?current=${section.href === path}></${navItem}>` : nothing}
    ${section.items.map(item)}
  </${nav}>`;
}

/** The home page: the design system, and its sections. */
export function homePage(context: SiteContext): TemplateResult {
  const { docs, navigation, routes, texts } = context;
  const link = tagOf(context, "link");
  const counts = [
    plural(texts, texts.componentCount, docs.components.length),
    plural(
      texts,
      texts.semanticTokenCount,
      docs.tokens.filter(({ level }) => level === "semantic").length,
    ),
    plural(texts, texts.iconCount, docs.icons.length),
  ];
  return html`<h1>${docs.name}</h1>
    ${docs.description ? markup(context.markdown().block(docs.description)) : nothing}
    <p>${counts.join(" · ")}</p>
    <h2>${texts.sections}</h2>
    <ul class="site-cards">
      ${navigation.map(
        (item) =>
          html`<li><${link} href=${hrefOf(item) ?? routes.home}>${item.label}</${link}></li>`,
      )}
    </ul>`;
}

/** The list of the components, by group. */
export function componentsPage(context: SiteContext): TemplateResult {
  const { docs, routes, texts } = context;
  const link = tagOf(context, "link");
  const byName = new Map(docs.components.map((component) => [component.name, component]));
  return html`<h1>${texts.components}</h1>
    ${componentGroups(docs, texts).map(
      ([group, names]) =>
        html`<h2>${group}</h2>
          <ul class="site-cards">
            ${names.map((name) => {
              const component = byName.get(name)!;
              return html`<li>
                <${link} href=${routes.component(name)}>${componentTitle(name)}</${link}>
                <p>${component.usage ?? component.summary}</p>
              </li>`;
            })}
          </ul>`,
    )}`;
}

/** The page of a component: its usage, its examples, its rules, its import and its API. */
export function componentPage(context: SiteContext, component: ComponentDoc): TemplateResult {
  const { texts, docs } = context;
  const md = context.markdown(component.file);
  const rules = component.guidelines.filter(({ audience }) => audience !== "agent");
  return html`<h1>${componentTitle(component.name)}</h1>
    <p class="site-tag"><code>&lt;${component.tag}&gt;</code></p>
    <p class="site-lede">${component.usage ?? component.summary}</p>
    ${(component.freeform ?? []).map((block) => freeform(context, block, 2, component.file))}
    ${
      rules.length > 0
        ? html`<h2>${texts.rules}</h2>
            ${ruleSections(context, rules, component.file)}`
        : nothing
    }
    <h2>${texts.import}</h2>
    <pre><code>${docs.importCode(component)}</code></pre>
    <h2>${texts.api}</h2>
    ${component.description ? markup(md.block(component.description)) : nothing}
    ${members(context, texts.attributes, component.attributes, ["type", "default"])}
    ${members(context, texts.properties, component.properties, ["type", "default"])}
    ${members(context, texts.events, component.events, [])}
    ${members(
      context,
      texts.slots,
      component.slots.map((slot) => (slot.name ? slot : { ...slot, name: texts.defaultSlot })),
      [],
    )}
    ${members(context, texts.parts, component.parts, [])}
    ${members(context, texts.componentTokens, component.tokens, ["default"])}
    ${members(context, texts.methods, component.methods, [])}`;
}

/** The rules, by section: the title of their DSDS section, or when and how to use. */
function ruleSections(context: SiteContext, rules: readonly Guideline[], file?: string) {
  const sections = new Map<string, Guideline[]>();
  for (const rule of rules) {
    const title =
      rule.section ??
      (rule.framing === "when-to-use" ? context.texts.whenToUse : context.texts.howToUse);
    sections.set(title, [...(sections.get(title) ?? []), rule]);
  }
  return [...sections].map(
    ([title, list]) =>
      html`<h3>${title}</h3>
        ${ruleList(context, list, file)}`,
  );
}

/** A list of rules: the level, as a badge, then the statement. `file` is the document's. */
function ruleList(context: SiteContext, rules: readonly Guideline[], file?: string) {
  const badge = tagOf(context, "badge");
  const md = context.markdown(file);
  return html`<ul class="site-rules">
    ${rules.map(
      (rule) =>
        html`<li>
          <${badge} variant=${BADGE[rule.level]}>${context.texts.levels[rule.level]}</${badge}>
          <span>${markup(md.inline(rule.statement))}</span>
          ${rule.example ? example(context, rule.example, file) : nothing}
        </li>`,
    )}
  </ul>`;
}

/** A table of members: their name, the columns asked for, and their description. */
function members(
  context: SiteContext,
  title: string,
  list: readonly Member[],
  columns: readonly ("type" | "default")[],
) {
  if (list.length === 0) {
    return nothing;
  }
  const { texts } = context;
  const table = tagOf(context, "table");
  const row = tagOf(context, "table-row");
  const cell = tagOf(context, "table-cell");
  const headerCell = tagOf(context, "table-header-cell");
  const md = context.markdown();
  return html`<h3>${title}</h3>
    <${table} label=${title}>
      <${row} slot="head">
        <${headerCell}>${texts.name}</${headerCell}>
        ${columns.map((column) => html`<${headerCell}>${column === "type" ? texts.type : texts.default}</${headerCell}>`)}
        <${headerCell}>${texts.description}</${headerCell}>
      </${row}>
      ${list.map(
        (member) =>
          html`<${row}>
            <${headerCell} scope="row"><code>${member.name}</code></${headerCell}>
            ${columns.map((column) => html`<${cell}>${member[column] ? html`<code>${member[column]}</code>` : nothing}</${cell}>`)}
            <${cell}
              >${member.description ? markup(md.inline(member.description)) : nothing}</${cell}
            >
          </${row}>`,
      )}
    </${table}>`;
}

/** A block of free content: its title, its text, its examples, then its sub-blocks. */
function freeform(
  context: SiteContext,
  block: FreeformDoc,
  level: number,
  file?: string,
): TemplateResult {
  const heading = unsafeStatic(`h${Math.min(level, 4)}`);
  return html`<section class="site-block">
    ${block.title ? html`<${heading}>${block.title}</${heading}>` : nothing}
    ${block.body ? markup(context.markdown(file).block(block.body)) : nothing}
    ${block.examples.map((item) => example(context, item, file))}
    ${block.items.map((item) => freeform(context, item, level + 1, file))}
  </section>`;
}

/** An example: its markup, rendered with the design system's components, and its code; or its image. */
function example(context: SiteContext, item: ExampleDoc, file?: string): TemplateResult {
  return html`<figure class="site-example">
    ${item.html ? html`<div class="site-example-preview">${markup(item.html)}</div>` : nothing}
    ${item.image ? html`<img src=${context.asset(item.image.url, file)} alt=${item.image.alt} />` : nothing}
    ${
      item.title || item.description
        ? html`<figcaption>
            ${item.title ? html`<strong>${item.title}</strong>` : nothing}
            ${item.description ? html`<span>${markup(context.markdown(file).inline(item.description))}</span>` : nothing}
          </figcaption>`
        : nothing
    }
    ${
      item.html
        ? html`<details class="site-example-code">
            <summary>${context.texts.code}</summary>
            <pre><code>${item.html}</code></pre>
          </details>`
        : nothing
    }
  </figure>`;
}

/** An editorial page: its introduction, then its sections. */
export function editorialPage(context: SiteContext, page: PageDoc): TemplateResult {
  const md = context.markdown(page.file);
  return html`<h1>${page.name}</h1>
    ${page.description ? html`<div class="site-lede">${markup(md.block(page.description))}</div>` : nothing}
    ${page.sections.map((section) => {
      switch (section.kind) {
        case "guidelines":
          return html`<section class="site-block">
            ${section.title ? html`<h2>${section.title}</h2>` : nothing}
            ${ruleList(
              context,
              section.guidelines.filter(({ audience }) => audience !== "agent"),
              page.file,
            )}
          </section>`;
        case "block":
          return html`${section.title ? html`<h2>${section.title}</h2>` : nothing}
          ${renderBlock(context, section, page.file)}`;
        case "freeform":
          return html`${section.title ? html`<h2>${section.title}</h2>` : nothing}
          ${section.items.map((block) => freeform(context, block, section.title ? 3 : 2, page.file))}`;
      }
    })}`;
}

/**
 * The editor (ADR 0041, D9): `site-editor` reads `editor.json` beside the
 * page. It needs the editor's script, which only this page loads.
 */
export function editorPage(context: SiteContext): TemplateResult {
  const { routes, texts } = context;
  return html`<h1>${texts.editor}</h1>
    <site-editor src=${routes.editorData}></site-editor>`;
}

/** The families of tokens, and the usage of their groups. */
export function tokensPage(context: SiteContext): TemplateResult {
  const { docs, routes, texts } = context;
  const link = tagOf(context, "link");
  return html`<h1>${texts.tokens}</h1>
    <ul class="site-cards">
      ${tokenFamilies(docs).map((family) => {
        const count = docs.tokens.filter(
          ({ level, id }) => level === "semantic" && id.startsWith(`${family}.`),
        ).length;
        return html`<li>
          <${link} href=${routes.tokenFamily(family)}
            >${texts.tokenFamilies[family] ?? family}</${link}
          >
          <p>${plural(texts, texts.tokenCount, count)}</p>
        </li>`;
      })}
    </ul>`;
}

/** A family of semantic tokens: the usage of its groups, then each token, with a preview. */
export function tokenFamilyPage(context: SiteContext, family: string): TemplateResult {
  const { docs, texts } = context;
  const md = context.markdown();
  const tokens = docs.tokens.filter(
    ({ level, id }) => level === "semantic" && id.startsWith(`${family}.`),
  );
  const groups = docs.tokenGroups.filter(
    ({ name }) => name === family || name.startsWith(`${family}.`),
  );
  const table = tagOf(context, "table");
  const row = tagOf(context, "table-row");
  const cell = tagOf(context, "table-cell");
  const headerCell = tagOf(context, "table-header-cell");
  const title = texts.tokenFamilies[family] ?? family;
  return html`<h1>${title}</h1>
    ${groups.map(
      (group) =>
        html`${group.description ? markup(md.block(group.description)) : nothing}
        ${group.guidelines.length > 0 ? ruleList(context, group.guidelines) : nothing}`,
    )}
    <${table} label=${title}>
      <${row} slot="head">
        <${headerCell}>${texts.token}</${headerCell}>
        <${headerCell}>${texts.preview}</${headerCell}>
        <${headerCell}>${texts.value}</${headerCell}>
        <${headerCell}>${texts.usage}</${headerCell}>
      </${row}>
      ${tokens.map(
        (token) =>
          html`<${row}>
            <${headerCell} scope="row"><code>${token.name}</code></${headerCell}>
            <${cell}>${preview(token, context.texts)}</${cell}>
            <${cell}>${valueOf(context, token)}</${cell}>
            <${cell}>${markup(md.inline(token.usage ?? token.description ?? ""))}</${cell}>
          </${row}>`,
      )}
    </${table}>`;
}

/** What a token looks like: a swatch in a light and a dark zone, a bar, a text. */
function preview(token: TokenDoc, texts: SiteTexts) {
  const value = `var(${token.name})`;
  switch (token.type) {
    case "color":
      return html`<span class="site-swatches">
        <span class="site-swatch" style=${`background: ${value}`}></span>
        <span data-theme="dark" class="site-swatch-zone"
          ><span class="site-swatch" style=${`background: ${value}`}></span
        ></span>
      </span>`;
    case "dimension":
      return token.id.startsWith("radius.")
        ? html`<span class="site-radius" style=${`border-radius: ${value}`}></span>`
        : token.id.startsWith("font.")
          ? html`<span style=${`font-size: ${value}`}>Aa</span>`
          : html`<span class="site-bar" style=${`inline-size: ${value}`}></span>`;
    case "typography":
      return html`<span style=${`font: ${value}`}>${texts.sample}</span>`;
    case "fontFamily":
      return html`<span style=${`font-family: ${value}`}>${texts.sample}</span>`;
    case "fontWeight":
      return html`<span style=${`font-weight: ${value}`}>${texts.sample}</span>`;
    case "shadow":
      return html`<span class="site-radius" style=${`box-shadow: ${value}`}></span>`;
    default:
      return nothing;
  }
}

/** The value of a token, and its value in each context that changes it. */
function valueOf(context: SiteContext, token: TokenDoc) {
  const contexts = Object.entries(token.contexts);
  if (contexts.length === 0) {
    return html`<code>${token.value}</code>`;
  }
  const label = (name: string) =>
    name === "theme:dark" ? context.texts.dark : name.replace(/^[^:]+:/, "");
  return html`<code>${token.value}</code> (${context.texts.light})${contexts.map(
      ([name, { value }]) => html`<br /><code>${value}</code> (${label(name)})`,
    )}`;
}

/** The icons of the set, with a search by name, keyword and category. */
export function iconsPage(context: SiteContext): TemplateResult {
  const { docs, texts } = context;
  const icon = tagOf(context, "icon");
  const field = tagOf(context, "text-field");
  context.use?.(siteScripts.iconSearch);
  return html`<h1>${texts.icons}</h1>
    <${field} label=${texts.searchIcons} type="search" data-site-icon-search></${field}>
    <p role="status" data-site-icon-count data-all=${texts.iconsAll} data-shown=${texts.iconsShown}>
      ${texts.iconsAll.replace("{total}", String(docs.icons.length))}
    </p>
    <ul class="site-icons">
      ${docs.icons.map(
        (item) =>
          html`<li
            data-site-icon=${[item.name, ...item.tags, ...item.categories, ...(item.aliases ?? []).map(({ name }) => name)].join(" ").toLowerCase()}
          >
            <${icon} name=${item.name}></${icon}>
            <code>${item.name}</code>
            ${item.description ? html`<span>${item.description}</span>` : nothing}
          </li>`,
      )}
    </ul>`;
}
