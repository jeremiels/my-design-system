import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./chunk-W22LQPXL-2iraCNOQ.js";import{C as n,S as r,x as i,y as a}from"./iframe-Dk-EjHG6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{title:`Documentation/ADR/0007 Champs de formulaire`}),`
`,(0,c.jsx)(t.h1,{id:`adr-0007--champs-de-formulaire`,children:`ADR 0007 — Champs de formulaire`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Statut :`}),` accepté · `,(0,c.jsx)(t.strong,{children:`Date :`}),` 14 novembre 2026`]}),`
`,(0,c.jsx)(t.h2,{id:`contexte`,children:`Contexte`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`text-field`}),` rend dans son shadow root un libellé, un indice, un `,(0,c.jsx)(t.code,{children:`<input>`}),` natif et un message d'erreur. Il porte aussi le comportement dans le formulaire : valeur, validité, reset, `,(0,c.jsx)(t.code,{children:`<fieldset disabled>`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Chaque type de champ a besoin du même libellé, du même indice et de la même erreur : zone de texte, liste, case à cocher. Recopier ce code dans chaque composant le multiplie.`}),`
`,(0,c.jsxs)(t.p,{children:[`Une piste est un composant `,(0,c.jsx)(t.code,{children:`form-field`}),` : il porte le libellé et l'indice, et reçoit le contrôle dans un slot.`]}),`
`,(0,c.jsx)(t.h3,{id:`la-contrainte--les-références-entre-shadow-roots`,children:`La contrainte : les références entre shadow roots`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Un `,(0,c.jsx)(t.code,{children:`<label for>`}),` nomme l'élément qui porte cet `,(0,c.jsx)(t.code,{children:`id`}),` « in the tree » : l'arbre du libellé (HTML). Un `,(0,c.jsx)(t.code,{children:`aria-labelledby`}),` ou un `,(0,c.jsx)(t.code,{children:`aria-describedby`}),` cherche aussi son `,(0,c.jsx)(t.code,{children:`id`}),` dans son propre arbre.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`ariaLabelledByElements`}),` et `,(0,c.jsx)(t.code,{children:`ariaDescribedByElements`}),` prennent des éléments, pas des `,(0,c.jsx)(t.code,{children:`id`}),`. Le navigateur garde un élément seulement s'il est « a descendant of any of element's shadow-including ancestors » (HTML).`]}),`
`,(0,c.jsx)(t.li,{children:`Un contrôle dans un shadow root peut donc viser le light DOM, mais pas le shadow root d'un composant voisin.`}),`
`,(0,c.jsx)(t.li,{children:`Au 14 novembre 2026, ces propriétés existent depuis Chrome et Edge 135, Firefox 136 et Safari 16.4.`}),`
`,(0,c.jsxs)(t.li,{children:[`Reference Target redirige un `,(0,c.jsx)(t.code,{children:`id`}),` du light DOM vers un élément d'un shadow root. Il « only works for ID references pointing into a shadow tree ».`]}),`
`,(0,c.jsx)(t.li,{children:`Au 14 novembre 2026, seuls Chrome et Edge 152 livrent Reference Target. Firefox et Safari ne le livrent pas.`}),`
`,(0,c.jsxs)(t.li,{children:[`La `,(0,c.jsx)(t.a,{href:`?path=/docs/documentation-r%C3%A9f%C3%A9rence-support-navigateurs--docs`,children:`matrice`}),` exige Chrome 111, Firefox 115 et Safari 16.4.`]}),`
`,(0,c.jsx)(t.li,{children:`Aucun polyfill ne crée de relation dans l'arbre d'accessibilité : le navigateur le construit seul, avec ces mécanismes.`}),`
`,(0,c.jsxs)(t.li,{children:[`Les contournements recopient le libellé dans un `,(0,c.jsx)(t.code,{children:`aria-label`}),` du contrôle. Le libellé visible et le nom accessible sont alors deux textes séparés. Un clic sur le libellé ne donne pas le focus au contrôle.`]}),`
`]}),`
`,(0,c.jsx)(t.h3,{id:`critères-de-décision`,children:`Critères de décision`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsx)(t.li,{children:`Le libellé, l'indice et l'erreur sont accessibles dans toute la matrice : nom accessible, description, clic sur le libellé.`}),`
`,(0,c.jsx)(t.li,{children:`Un type de champ reprend le libellé, l'indice, l'erreur et le comportement dans le formulaire sans les recopier.`}),`
`,(0,c.jsxs)(t.li,{children:[`Une application écrit un champ sans relier d'`,(0,c.jsx)(t.code,{children:`id`}),` à la main.`]}),`
`,(0,c.jsx)(t.li,{children:`Un composant ne modifie pas les enfants que le framework de l'application gère (Vue, React).`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`d1--où-vivent-le-libellé-lindice-et-lerreur`,children:`D1 — Où vivent le libellé, l'indice et l'erreur`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option A — `,(0,c.jsx)(t.code,{children:`form-field`}),` avec le libellé dans son shadow root et le contrôle dans un slot :`]}),` `,(0,c.jsx)(t.code,{children:`<u-form-field label="Nom"><u-input></u-input></u-form-field>`}),`.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le libellé et l'`,(0,c.jsx)(t.code,{children:`<input>`}),` sont dans deux shadow roots voisins.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ni un `,(0,c.jsx)(t.code,{children:`id`}),`, ni `,(0,c.jsx)(t.code,{children:`ariaLabelledByElements`}),`, ni Reference Target ne les relient : le critère 1 échoue.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option B — `,(0,c.jsx)(t.code,{children:`form-field`}),` avec un contrôle natif dans le light DOM :`]}),` `,(0,c.jsx)(t.code,{children:`<u-form-field label="Nom"><input name="name"></u-form-field>`}),`.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le formulaire natif fonctionne sans `,(0,c.jsx)(t.code,{children:`ElementInternals`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le `,(0,c.jsx)(t.code,{children:`form-field`}),` crée le libellé, l'indice et l'erreur dans le light DOM, avec leurs `,(0,c.jsx)(t.code,{children:`id`}),` : le critère 4 échoue.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Ses styles atteignent le contrôle seulement par `,(0,c.jsx)(t.code,{children:`::slotted()`}),`.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option C — `,(0,c.jsx)(t.code,{children:`form-field`}),` avec un libellé écrit par l'application dans le light DOM :`]}),` `,(0,c.jsx)(t.code,{children:`<label slot="label" for="name">`}),`.`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Il fonctionne dans toute la matrice.`}),`
`,(0,c.jsxs)(t.li,{children:[`L'application relie chaque `,(0,c.jsx)(t.code,{children:`id`}),` à la main : le critère 3 échoue.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Option D — Une classe de base abstraite `,(0,c.jsx)(t.code,{children:`FieldBase`}),` :`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Chaque champ rend son libellé, son indice, son contrôle natif et son erreur dans son propre shadow root.`}),`
`,(0,c.jsx)(t.li,{children:`La base porte ce code une seule fois.`}),`
`,(0,c.jsxs)(t.li,{children:[`C'est la convention du socle pour une famille de composants, comme `,(0,c.jsx)(t.code,{children:`ButtonBase`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Décision : D.`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`export abstract class FieldBase extends withInternals(withDisabled(DSBaseElement)) {
  // label, hint, value, required, error-message, error-label, validité, formulaire
  protected abstract renderControl(): unknown;
}

export class Textarea extends FieldBase {
  static override componentName = "textarea";

  protected renderControl() {
    return html\`<textarea part="textarea" class="control" id="control" …></textarea>\`;
  }
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`FieldBase`}),` rend, dans cet ordre :`,`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`le libellé, avec `,(0,c.jsx)(t.code,{children:`for="control"`}),` ;`]}),`
`,(0,c.jsx)(t.li,{children:`l'indice ;`}),`
`,(0,c.jsx)(t.li,{children:`le contrôle ;`}),`
`,(0,c.jsx)(t.li,{children:`l'erreur.`}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un champ écrit seulement `,(0,c.jsx)(t.code,{children:`renderControl()`}),` et ses contraintes : `,(0,c.jsx)(t.code,{children:`type`}),` et `,(0,c.jsx)(t.code,{children:`pattern`}),` pour `,(0,c.jsx)(t.code,{children:`text-field`}),`, `,(0,c.jsx)(t.code,{children:`rows`}),` pour `,(0,c.jsx)(t.code,{children:`textarea`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Les tokens `,(0,c.jsx)(t.code,{children:`--u-field-*`}),` sont communs à tous les champs.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Le contrat de `,(0,c.jsx)(t.code,{children:`renderControl()`}),` est dans la JSDoc de `,(0,c.jsx)(t.code,{children:`packages/components/src/bases/field/field-base.ts`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`récapitulatif`,children:`Récapitulatif`}),`
`,(0,c.jsxs)(`table`,{children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{children:`Option`}),(0,c.jsx)(`th`,{children:`1. Accessible dans la matrice`}),(0,c.jsx)(`th`,{children:`2. Sans recopie`}),(0,c.jsxs)(`th`,{children:[`3. Sans `,(0,c.jsx)(t.code,{children:`id`}),` à la main`]}),(0,c.jsx)(`th`,{children:`4. Enfants du framework intacts`})]})}),(0,c.jsxs)(`tbody`,{children:[(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`A — `,(0,c.jsx)(t.code,{children:`form-field`}),`, libellé dans son shadow root`]}),(0,c.jsx)(`td`,{children:`Non`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`B — `,(0,c.jsx)(t.code,{children:`form-field`}),`, contrôle natif dans le light DOM`]}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Non`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsxs)(`td`,{children:[`C — `,(0,c.jsx)(t.code,{children:`form-field`}),`, libellé écrit par l'application`]}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`En partie : le libellé et l'indice se recopient`}),(0,c.jsx)(`td`,{children:`Non`}),(0,c.jsx)(`td`,{children:`Oui`})]}),(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{children:(0,c.jsxs)(t.strong,{children:[`D — `,(0,c.jsx)(t.code,{children:`FieldBase`})]})}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`}),(0,c.jsx)(`td`,{children:`Oui`})]})]})]}),`
`,(0,c.jsx)(t.h2,{id:`conséquences`,children:`Conséquences`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Code :`}),` `,(0,c.jsx)(t.code,{children:`FieldBase`}),`, `,(0,c.jsx)(t.code,{children:`text-field`}),` et `,(0,c.jsx)(t.code,{children:`textarea`}),`, dans `,(0,c.jsx)(t.code,{children:`packages/components/src/components/`}),`. ACME propose les deux champs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens :`}),` le groupe `,(0,c.jsx)(t.code,{children:`field`}),`, commun aux champs.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tests :`}),` les stories des deux champs, le test d'ACME et celui de l'application Vue `,(0,c.jsx)(t.code,{children:`examples/acme-vue-app`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Limites :`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Le libellé et l'indice sont du texte : la propriété `,(0,c.jsx)(t.code,{children:`label`}),` ne porte ni lien ni mise en forme.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Un champ ne reçoit pas de contrôle de l'application : chaque contrôle est un composant qui étend `,(0,c.jsx)(t.code,{children:`FieldBase`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`L'ordre du rendu convient aux contrôles de texte. Une case à cocher a son libellé après le contrôle. Un groupe d'options demande un `,(0,c.jsx)(t.code,{children:`<fieldset>`}),` et sa `,(0,c.jsx)(t.code,{children:`<legend>`}),`. Ces composants surchargent `,(0,c.jsx)(t.code,{children:`render()`}),` ou ont leur propre base.`]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Documentation :`}),` cet ADR, le skill `,(0,c.jsx)(t.code,{children:`lit-component`}),` et `,(0,c.jsx)(t.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`questions-ouvertes`,children:`Questions ouvertes`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Reference Target dans toute la matrice :`}),` un `,(0,c.jsx)(t.code,{children:`<label for>`}),` du light DOM nomme alors le contrôle d'un composant. Un contrôle sans libellé, que l'application nomme comme un `,(0,c.jsx)(t.code,{children:`<input>`}),` natif, devient possible. Il complète `,(0,c.jsx)(t.code,{children:`FieldBase`}),` sans le remplacer.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Libellé enrichi :`}),` un libellé avec un lien ou une mise en forme demande un slot `,(0,c.jsx)(t.code,{children:`label`}),` dans le shadow root du champ. Son nom accessible est à vérifier dans les trois moteurs.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`sources`,children:`Sources`}),`
`,(0,c.jsx)(t.p,{children:`Consultées le 14 novembre 2026.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://html.spec.whatwg.org/multipage/forms.html#the-label-element`,rel:`nofollow`,children:`HTML Standard — The label element`}),` (WHATWG) : le contrôle nommé par `,(0,c.jsx)(t.code,{children:`for`}),` est « an element in the tree whose ID is equal to the value of the for attribute ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://html.spec.whatwg.org/multipage/common-dom-interfaces.html#reflecting-content-attributes-in-idl-attributes`,rel:`nofollow`,children:`HTML Standard — Reflecting content attributes in IDL attributes`}),` (WHATWG) : un élément référencé est gardé s'il est « a descendant of any of element's shadow-including ancestors ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://caniuse.com/mdn-api_element_arialabelledbyelements`,rel:`nofollow`,children:`Element API: ariaLabelledByElements`}),` (Can I use, données de MDN) : Chrome et Edge 135, Firefox 136, Safari 16.4.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://web-platform-dx.github.io/web-features-explorer/features/referencetarget/`,rel:`nofollow`,children:`Reference target`}),` (web-features explorer) : disponibilité limitée, Chrome et Edge 152 (août 2026), ni Firefox ni Safari.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://groups.google.com/a/chromium.org/g/blink-dev/c/eBx3sXIfJnw`,rel:`nofollow`,children:`Intent to Ship: Reference Target`}),` (blink-dev, juin 2026) : la livraison dans Chromium.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://microsoftedge.github.io/Demos/reference-target`,rel:`nofollow`,children:`Reference Target`}),` (démo de Microsoft Edge) : « The referenceTarget attribute only works for ID references pointing into a shadow tree ».`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`accessible-web-components`}),` (skill `,(0,c.jsx)(t.code,{children:`modern-web-guidance`}),`, `,(0,c.jsx)(t.code,{children:`.agents/skills/modern-web-guidance/guides/html/accessible-web-components.md`}),`) : les références par élément « do `,(0,c.jsx)(t.strong,{children:`not`}),` resolve `,(0,c.jsx)(t.strong,{children:`inward`}),` ». Son repli : « keep it within one tree (render the label in the same tree) ».`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),i()})))()}l();export{s as default};