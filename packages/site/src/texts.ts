/**
 * The texts of the site, in French: its headings, its labels and the names
 * of the rule levels. A design system replaces any of them with
 * `createSite({ texts })`.
 */
export interface SiteTexts {
  readonly components: string;
  readonly tokens: string;
  readonly icons: string;
  readonly editor: string;
  readonly sections: string;
  readonly skipToContent: string;
  readonly skipLinks: string;
  readonly examples: string;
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
  readonly count: (count: number, one: string, many: string) => string;
  /** The number of icons, all shown: `{total}` is replaced. */
  readonly iconsAll: string;
  /** The number of icons a search shows: `{shown}` and `{total}` are replaced. */
  readonly iconsShown: string;
}

export const frenchTexts: SiteTexts = {
  components: "Composants",
  tokens: "Tokens",
  editor: "Éditeur",
  icons: "Icônes",
  sections: "Rubriques",
  skipToContent: "Aller au contenu",
  skipLinks: "Accès rapide",
  examples: "Exemples",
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
  count: (count, one, many) => `${count} ${count === 1 ? one : many}`,
  iconsAll: "{total} icônes",
  iconsShown: "{shown} icônes sur {total}",
};
