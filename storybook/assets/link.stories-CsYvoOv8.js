import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{i(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=o.meta({title:`Components/Link`,component:n(`link`),tags:[`autodocs`],parameters:{a11y:{disable:!1},docs:{description:{component:'A link to a page: a native `<a>` that takes the focus of the host, inline in a sentence. With `target="_blank"`, an icon follows its text and `new-window-label` ends its accessible name (ADR 0034). A link that looks like a button is a `u-button-link`.'}}}}),l=c.story({render:()=>a`
    <p>Read the <u-link href="#help">help of the service</u-link> before you send a request.</p>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-link`));await n.updateComplete;let r=n.shadowRoot.querySelector(`a`);await s(r).toHaveAccessibleName(`help of the service`),n.focus(),s(n.shadowRoot.activeElement).toBe(r)}}),u=c.story({parameters:{docs:{description:{story:'`target="_blank"` opens a new window: the icon shows it, and the accessible name ends with `new-window-label`, here in French. `rel` is `noopener` by default.'}}},render:()=>a`
    <p lang="fr">
      Consultez la
      <u-link
        href="https://www.service-public.fr"
        target="_blank"
        new-window-label="(nouvelle fenêtre)"
        >fiche du service public</u-link
      >.
    </p>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-link`));await n.updateComplete;let r=n.shadowRoot.querySelector(`a`);await s(r).toHaveAccessibleName(`fiche du service public (nouvelle fenêtre)`),s(r.rel).toBe(`noopener`),s(n.shadowRoot.querySelector(`[part~="icon"]`).shadowRoot.querySelector(`svg`)).toBeTruthy()}}),d=c.story({parameters:{docs:{description:{story:'`current` marks the link of the page the user is on: `aria-current="page"`.'}}},render:()=>a`
    <ul>
      <li><u-link href="#requests" current>Requests</u-link></li>
      <li><u-link href="#archive">Archive</u-link></li>
    </ul>
  `,play:async({canvasElement:e})=>{let[n,r]=[...e.querySelectorAll(t(`u-link`))];await n.updateComplete,s(n.shadowRoot.querySelector(`a`).getAttribute(`aria-current`)).toBe(`page`),s(r.shadowRoot.querySelector(`a`).hasAttribute(`aria-current`)).toBe(!1)}}),f=[`Default`,`NewWindow`,`Current`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <p>Read the <u-link href="#help">help of the service</u-link> before you send a request.</p>
  \`,
  play: async ({
    canvasElement
  }) => {
    const link = canvasElement.querySelector<Link>(css("u-link"))!;
    await link.updateComplete;
    const anchor = link.shadowRoot!.querySelector("a")!;
    await expect(anchor).toHaveAccessibleName("help of the service");
    // The host takes the focus for its link.
    link.focus();
    expect(link.shadowRoot!.activeElement).toBe(anchor);
  }
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`target="_blank"\` opens a new window: the icon shows it, and the accessible name ends with \`new-window-label\`, here in French. \`rel\` is \`noopener\` by default.'
      }
    }
  },
  render: () => html\`
    <p lang="fr">
      Consultez la
      <u-link
        href="https://www.service-public.fr"
        target="_blank"
        new-window-label="(nouvelle fenêtre)"
        >fiche du service public</u-link
      >.
    </p>
  \`,
  play: async ({
    canvasElement
  }) => {
    const link = canvasElement.querySelector<Link>(css("u-link"))!;
    await link.updateComplete;
    const anchor = link.shadowRoot!.querySelector("a")!;
    await expect(anchor).toHaveAccessibleName("fiche du service public (nouvelle fenêtre)");
    expect(anchor.rel).toBe("noopener");
    expect(link.shadowRoot!.querySelector('[part~="icon"]')!.shadowRoot!.querySelector("svg")).toBeTruthy();
  }
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`current\` marks the link of the page the user is on: \`aria-current="page"\`.'
      }
    }
  },
  render: () => html\`
    <ul>
      <li><u-link href="#requests" current>Requests</u-link></li>
      <li><u-link href="#archive">Archive</u-link></li>
    </ul>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [current, other] = [...canvasElement.querySelectorAll<Link>(css("u-link"))];
    await current!.updateComplete;
    expect(current!.shadowRoot!.querySelector("a")!.getAttribute("aria-current")).toBe("page");
    expect(other!.shadowRoot!.querySelector("a")!.hasAttribute("aria-current")).toBe(false);
  }
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as Current,l as Default,u as NewWindow,f as __namedExportsOrder};