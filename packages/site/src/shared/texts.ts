/**
 * The texts of the site, in French: its headings, its labels and the names
 * of the rule levels. A design system replaces any of them with
 * `createSite({ texts })`. Strings only: the editor reads them in JSON.
 */
export interface SiteTexts {
  /** The language of the texts: their plural forms follow its rules. */
  readonly lang: string;
  readonly components: string;
  readonly tokens: string;
  readonly icons: string;
  readonly editor: string;
  /** The link of a page to the editor. */
  readonly editPage: string;
  readonly sections: string;
  readonly skipToContent: string;
  readonly skipLinks: string;
  readonly code: string;
  readonly rules: string;
  readonly whenToUse: string;
  readonly howToUse: string;
  readonly import: string;
  readonly api: string;
  readonly attributes: string;
  readonly properties: string;
  readonly events: string;
  readonly slots: string;
  readonly parts: string;
  readonly componentTokens: string;
  readonly methods: string;
  readonly name: string;
  readonly type: string;
  readonly default: string;
  readonly description: string;
  readonly token: string;
  readonly preview: string;
  readonly value: string;
  readonly usage: string;
  readonly light: string;
  readonly dark: string;
  readonly defaultSlot: string;
  readonly searchIcons: string;
  readonly otherComponents: string;
  readonly footer: string;
  readonly levels: Readonly<Record<"must" | "should" | "may" | "should-not" | "must-not", string>>;
  /** The title of a family of tokens, by the first segment of their IDs. */
  readonly tokenFamilies: Readonly<Record<string, string>>;
  /**
   * The numbers of the home page and of the families of tokens: `{count}` is
   * replaced, `|` separates the singular from the plural (`plural()`).
   */
  readonly componentCount: string;
  readonly semanticTokenCount: string;
  readonly iconCount: string;
  readonly tokenCount: string;
  /** The text a typography token shows. */
  readonly sample: string;
  /** The number of icons, all shown: `{total}` is replaced. */
  readonly iconsAll: string;
  /** The number of icons a search shows: `{shown}` and `{total}` are replaced. */
  readonly iconsShown: string;
  /** The choice of a version, in the header (ADR 0041, D12). */
  readonly version: string;
  /** The version of the main branch. */
  readonly nextVersion: string;
  /** The latest published version: `{name}` is replaced. */
  readonly latestVersion: string;
  /** The banner of the next version: its nature first. */
  readonly nextNotice: string;
  /** The banner of an older version. */
  readonly outdatedNotice: string;
  readonly latestLink: string;
  /** The name of the region of the banner, above the header: `banner-label` of `page`. */
  readonly banner: string;
  /** The root of the versions, while it leads to one. */
  readonly versionRedirect: string;
  readonly versionNotFound: string;
  readonly versionHome: string;
}

export const frenchTexts: SiteTexts = {
  lang: "fr",
  components: "Composants",
  tokens: "Tokens",
  editor: "Éditeur",
  editPage: "Modifier cette page",
  icons: "Icônes",
  sections: "Rubriques",
  skipToContent: "Aller au contenu",
  skipLinks: "Accès rapide",
  code: "Code",
  rules: "Règles d'usage",
  whenToUse: "Quand l'utiliser",
  howToUse: "Comment l'utiliser",
  import: "Importer",
  api: "API",
  attributes: "Attributs",
  properties: "Propriétés",
  events: "Événements",
  slots: "Slots",
  parts: "Parts",
  componentTokens: "Tokens du composant",
  methods: "Méthodes",
  name: "Nom",
  type: "Type",
  default: "Défaut",
  description: "Description",
  token: "Token",
  preview: "Aperçu",
  value: "Valeur",
  usage: "Usage",
  light: "clair",
  dark: "sombre",
  defaultSlot: "(par défaut)",
  searchIcons: "Chercher une icône",
  otherComponents: "Autres",
  footer: "Cette documentation est construite depuis les documents DSDS du design system.",
  levels: {
    must: "Doit",
    should: "Devrait",
    may: "Peut",
    "should-not": "Ne devrait pas",
    "must-not": "Ne doit pas",
  },
  tokenFamilies: {
    color: "Couleurs",
    spacing: "Espacements",
    size: "Tailles",
    radius: "Arrondis",
    border: "Bordures",
    "focus-ring": "Anneau de focus",
    font: "Typographie",
    text: "Styles de texte",
    motion: "Mouvement",
    shadow: "Ombres",
    opacity: "Opacité",
    "z-index": "Empilement",
  },
  componentCount: "{count} composant|{count} composants",
  semanticTokenCount: "{count} token sémantique|{count} tokens sémantiques",
  iconCount: "{count} icône|{count} icônes",
  tokenCount: "{count} token|{count} tokens",
  sample: "Portez ce vieux whisky",
  iconsAll: "{total} icônes",
  iconsShown: "{shown} icônes sur {total}",
  version: "Version",
  nextVersion: "Prochaine version",
  latestVersion: "{name} (dernière)",
  nextNotice: "Information : cette documentation décrit la prochaine version, pas encore publiée.",
  outdatedNotice: "Attention : cette documentation décrit une version plus ancienne.",
  latestLink: "Lire la dernière version",
  banner: "Information importante",
  versionRedirect: "La documentation s'ouvre dans sa dernière version.",
  versionNotFound: "Cette page n'existe pas dans cette version.",
  versionHome: "Aller à la documentation",
};

/**
 * A text with a number: `{count}` becomes the number, and the form is the
 * singular, before `|`, or the plural, after, by the plural rules of the
 * texts' language. A text without `|` has one form.
 */
export function plural(texts: Pick<SiteTexts, "lang">, text: string, count: number): string {
  const [one, other = one] = text.split("|");
  const form = new Intl.PluralRules(texts.lang).select(count) === "one" ? one : other;
  return form!.replaceAll("{count}", String(count));
}
