/** The texts of the editor (ADR 0041, D9), in French by default. */
import { frenchProblems, type ProblemTexts } from "./state/model.ts";
import { frenchNavigationProblems, type NavigationProblemTexts } from "./state/navigation.ts";

export interface EditorTexts {
  readonly title: string;
  readonly signIn: string;
  readonly signInWithToken: string;
  /** What the editor does, before the sign-in: the repository it proposes changes to. */
  readonly signInIntro: (repository: string) => string;
  readonly token: string;
  readonly tokenHint: string;
  readonly signedInAs: (login: string) => string;
  readonly signOut: string;
  readonly document: string;
  readonly chooseDocument: string;
  readonly page: string;
  readonly component: string;
  readonly name: string;
  readonly emptyName: string;
  readonly group: string;
  readonly blocks: string;
  readonly preview: string;
  readonly save: string;
  /** The save of the repository on disk: no proposal. */
  readonly saveLocally: string;
  readonly saved: (number: number) => string;
  /** A save in the repository on disk: no pull request. */
  readonly savedLocally: string;
  /** In the bar, in place of the signed-in user: the repository on disk. */
  readonly localFiles: string;
  readonly draft: (number: number) => string;
  readonly conflict: string;
  readonly failed: (message: string) => string;
  readonly problemsTitle: (count: number) => string;
  readonly insertBlock: string;
  /** The `+` beside a block: a new block after it. */
  readonly addBlock: string;
  /** The `⋮⋮` beside a block: it drags it, or opens its actions. */
  readonly blockActions: string;
  readonly duplicate: string;
  readonly removeBlock: string;
  /** The kinds a block turns into, in the actions of its `⋮⋮`. */
  readonly turnInto: string;
  /** How to add and move blocks, above the surface. */
  readonly blocksHint: string;
  /** The formatting bar, above a selected text: its name, its buttons. */
  readonly formatting: string;
  readonly bold: string;
  readonly italic: string;
  readonly inlineCode: string;
  readonly link: string;
  readonly linkAddress: string;
  readonly applyLink: string;
  readonly removeLink: string;
  readonly ruleLevel: string;
  readonly checked: string;
  readonly forAgents: string;
  readonly whenToUse: string;
  readonly howToUse: string;
  readonly rules: string;
  readonly groupTitle: string;
  readonly rawSection: (kind: string) => string;
  readonly rawBody: string;
  readonly example: string;
  readonly exampleTitle: string;
  readonly exampleAlt: string;
  readonly exampleCode: string;
  readonly emptyExample: string;
  readonly exampleErrors: (count: number) => string;
  /** A required field of a block outside DSDS, empty: « Encadré : le champ Texte est vide. » */
  readonly emptyBlockField: (block: string, field: string) => string;
  readonly diagnostic: (line: number, message: string) => string;
  readonly imageAlt: string;
  readonly imageAltHint: string;
  readonly chooseImage: string;
  readonly addImage: string;
  readonly addImageHint: string;
  readonly imageTooLarge: (size: string) => string;
  readonly noImages: string;
  readonly table: string;
  readonly addRow: string;
  readonly addColumn: string;
  readonly deleteRow: string;
  readonly deleteColumn: string;
  readonly newPage: string;
  /** The choice of the version to edit (D12). */
  readonly version: string;
  /** The main branch: « Prochaine version (main) ». */
  readonly nextVersion: (branch: string) => string;
  readonly nextVersionHint: string;
  readonly maintenanceHint: string;
  readonly newPageTitle: string;
  readonly createPage: string;
  readonly cancel: string;
  readonly placement: string;
  readonly placementHint: string;
  readonly nowhere: string;
  readonly header: string;
  readonly navigation: string;
  readonly navigationEntries: string;
  readonly entryLabel: string;
  readonly entryPage: string;
  readonly entryHref: string;
  readonly entrySection: string;
  readonly entryKinds: Readonly<Record<"page" | "group" | "link" | "generated", string>>;
  readonly sections: Readonly<Record<"components" | "tokens" | "icons", string>>;
  readonly addEntry: string;
  readonly moveUp: string;
  readonly moveDown: string;
  readonly indent: string;
  readonly outdent: string;
  readonly remove: string;
  readonly dark: string;
  readonly rtl: string;
  readonly commitMessage: (name: string) => string;
  readonly pullRequestTitle: (name: string) => string;
  readonly pullRequestBody: string;
  readonly blockChoices: Readonly<Record<BlockChoice, string>>;
  readonly problems: ProblemTexts;
  readonly navigationProblems: NavigationProblemTexts;
}

/** The blocks of the `/` menu. */
export type BlockChoice =
  | "h2"
  | "h3"
  | "h4"
  | "paragraph"
  | "bullets"
  | "numbers"
  | "quote"
  | "code"
  | "table"
  | "image"
  | "example"
  | "rules";

export const frenchEditorTexts: EditorTexts = {
  title: "Éditeur",
  signIn: "Se connecter avec GitHub",
  signInWithToken: "Se connecter avec un jeton",
  token: "Jeton d'accès",
  signInIntro: (repository) =>
    `Connectez-vous à GitHub pour modifier les documents du dépôt ${repository}. Chaque modification devient une proposition : une pull request, relue avant sa fusion.`,
  tokenHint:
    "Un jeton d'accès personnel de GitHub, à accès fin, avec les droits Contents et Pull requests en écriture sur ce dépôt.",
  signedInAs: (login) => `Connecté : ${login}`,
  signOut: "Se déconnecter",
  document: "Document",
  chooseDocument: "Choisissez un document",
  page: "Page",
  component: "Composant",
  name: "Titre",
  emptyName: "Le titre du document est vide.",
  group: "Groupe",
  blocks: "Contenu de la page",
  preview: "Aperçu",
  save: "Enregistrer et proposer",
  saveLocally: "Enregistrer",
  saved: (number) => `Enregistré dans la proposition n° ${number}.`,
  savedLocally:
    "Enregistré dans les fichiers du dépôt. Le site se reconstruit : rechargez ses pages dans un instant.",
  localFiles: "Fichiers du dépôt, sur ce poste",
  draft: (number) => `Proposition n° ${number} en cours`,
  conflict:
    "Ce document a changé depuis son ouverture. Il est rechargé : refaites votre modification.",
  failed: (message) => `L'enregistrement a échoué : ${message}`,
  problemsTitle: (count) =>
    count === 1
      ? "Un bloc à corriger avant d'enregistrer"
      : `${count} blocs à corriger avant d'enregistrer`,
  insertBlock: "Insérer un bloc",
  addBlock: "Ajouter un bloc après",
  blockActions: "Déplacer ou modifier le bloc",
  duplicate: "Dupliquer",
  removeBlock: "Supprimer",
  turnInto: "Transformer en",
  blocksHint:
    "Survolez un bloc : + en ajoute un après lui, ⋮⋮ le déplace par glisser-déposer ou ouvre ses actions, dont « Transformer en ». Sur une ligne vide, tapez / pour choisir un titre, une liste, un tableau, une image, un exemple, des règles ou un encadré. Sélectionnez du texte pour le mettre en forme : Alt+F10 atteint sa barre au clavier.",
  formatting: "Mise en forme",
  bold: "Gras",
  italic: "Italique",
  inlineCode: "Code",
  link: "Lien",
  linkAddress: "Adresse du lien",
  applyLink: "Appliquer",
  removeLink: "Retirer le lien",
  ruleLevel: "Niveau de la règle",
  checked: "Vérifiée par check",
  forAgents: "Pour les agents",
  whenToUse: "Quand l'utiliser",
  howToUse: "Comment l'utiliser",
  rules: "Règles",
  groupTitle: "Titre du groupe",
  rawSection: (kind) => `Section ${kind}, gardée telle quelle`,
  rawBody: "Texte gardé tel quel : l'éditeur ne le modifie pas encore",
  example: "Exemple",
  exampleTitle: "Titre de l'exemple",
  exampleAlt: "Ce que montre l'exemple",
  exampleCode: "Code HTML",
  emptyExample: "Cet exemple n'a pas de code : écrivez son HTML.",
  emptyBlockField: (block, field) => `${block} : le champ ${field} est vide.`,
  exampleErrors: (count) =>
    count === 1
      ? "Le code de cet exemple a une erreur."
      : `Le code de cet exemple a ${count} erreurs.`,
  diagnostic: (line, message) => `Ligne ${line} : ${message}`,
  imageAlt: "Texte alternatif",
  imageAltHint: "Ce que l'image montre, pour qui ne la voit pas.",
  chooseImage: "Choisir une image",
  addImage: "Ajouter une image",
  addImageHint: "Elle rejoint le dossier media/ de la page.",
  imageTooLarge: (size) => `Cette image dépasse ${size} : réduisez-la.`,
  noImages: "Aucune image dans media/.",
  table: "Tableau",
  addRow: "Ajouter une ligne",
  addColumn: "Ajouter une colonne",
  deleteRow: "Retirer la ligne",
  deleteColumn: "Retirer la colonne",
  newPage: "Nouvelle page",
  version: "Version",
  nextVersion: (branch) => `Prochaine version (${branch})`,
  nextVersionHint: "Une modification paraît dans la prochaine version.",
  maintenanceHint: "Une correction de cette version : la PR vise sa branche.",
  newPageTitle: "Titre de la page",
  createPage: "Créer la page",
  cancel: "Annuler",
  placement: "Place dans la navigation",
  placementHint: "La page s'ajoute à la fin de cette rubrique.",
  nowhere: "Hors de la navigation",
  header: "En-tête",
  navigation: "Navigation",
  navigationEntries: "Entrées de la navigation",
  entryLabel: "Libellé",
  entryPage: "Page",
  entryHref: "Adresse",
  entrySection: "Rubrique",
  entryKinds: { page: "Page", group: "Groupe", link: "Lien", generated: "Rubrique générée" },
  sections: { components: "Composants", tokens: "Tokens", icons: "Icônes" },
  addEntry: "Ajouter une entrée",
  moveUp: "Monter",
  moveDown: "Descendre",
  indent: "Imbriquer",
  outdent: "Désimbriquer",
  remove: "Retirer",
  dark: "Thème sombre",
  rtl: "De droite à gauche",
  commitMessage: (name) => `docs: ${name}`,
  pullRequestTitle: (name) => `docs: ${name}`,
  pullRequestBody: "Proposée depuis l'éditeur du site de documentation.",
  blockChoices: {
    h2: "Titre 2",
    h3: "Titre 3",
    h4: "Titre 4",
    paragraph: "Texte",
    bullets: "Liste à puces",
    numbers: "Liste numérotée",
    quote: "Citation",
    code: "Code",
    table: "Tableau",
    image: "Image",
    example: "Exemple de composant",
    rules: "Groupe de règles",
  },
  problems: frenchProblems,
  navigationProblems: frenchNavigationProblems,
};
