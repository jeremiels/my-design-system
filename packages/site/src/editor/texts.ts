/** The texts of the editor (ADR 0041, D9), in French by default. */
import { frenchProblems, type ProblemTexts } from "./model.ts";

export interface EditorTexts {
  readonly title: string;
  readonly signIn: string;
  readonly signInWithToken: string;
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
  readonly saved: (number: number) => string;
  readonly draft: (number: number) => string;
  readonly conflict: string;
  readonly failed: (message: string) => string;
  readonly problemsTitle: (count: number) => string;
  readonly insertBlock: string;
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
  readonly commitMessage: (name: string) => string;
  readonly pullRequestTitle: (name: string) => string;
  readonly pullRequestBody: string;
  readonly blockChoices: Readonly<Record<BlockChoice, string>>;
  readonly problems: ProblemTexts;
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
  | "rules";

export const frenchEditorTexts: EditorTexts = {
  title: "Éditeur",
  signIn: "Se connecter avec GitHub",
  signInWithToken: "Se connecter avec un jeton",
  token: "Jeton d'accès",
  tokenHint: "Un jeton de GitHub qui peut écrire dans le dépôt.",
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
  saved: (number) => `Enregistré dans la proposition n° ${number}.`,
  draft: (number) => `Proposition n° ${number} en cours`,
  conflict:
    "Ce document a changé depuis son ouverture. Il est rechargé : refaites votre modification.",
  failed: (message) => `L'enregistrement a échoué : ${message}`,
  problemsTitle: (count) =>
    count === 1
      ? "Un bloc à corriger avant d'enregistrer"
      : `${count} blocs à corriger avant d'enregistrer`,
  insertBlock: "Insérer un bloc",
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
    rules: "Groupe de règles",
  },
  problems: frenchProblems,
};
