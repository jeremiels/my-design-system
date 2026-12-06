import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),r(),{expect:s,fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u=o.meta({title:`Components/Notice`,component:n(`notice`),tags:[`autodocs`],argTypes:{variant:{control:{type:`select`},options:[`information`,`warning`,`danger`]},dismissible:{control:`boolean`}},args:{variant:`information`,dismissible:!1},parameters:{a11y:{disable:!1},docs:{description:{component:`A banner of important information for the whole service, above its header (ADR 0034). Not a live region: it reads as content. Its message says its nature first: the color and the icon don't say it alone.`}}}}),d=u.story({render:e=>a`
    <u-notice variant=${e.variant} ?dismissible=${e.dismissible}>
      Information: the service is closed on Monday 30 November, for maintenance.
    </u-notice>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-notice`));await n.updateComplete,s(n.shadowRoot.querySelector(`[role]`)).toBeNull()}}),f=u.story({render:()=>a`
    <div style="display: grid; gap: 1rem">
      <u-notice>Information: new opening hours from 1 December.</u-notice>
      <u-notice variant="warning">Warning: the requests of November close on the 30th.</u-notice>
      <u-notice variant="danger">Outage: the service can't receive files until 6 pm.</u-notice>
    </div>
  `}),p=u.story({parameters:{docs:{description:{story:"`dismissible` adds a close button, named by `close-label`. It hides the notice and fires `u-close`: the application keeps the choice, and moves the focus."}}},render:()=>a`
    <u-notice dismissible close-label="Fermer le bandeau" lang="fr"
      >Information : le service ferme lundi.</u-notice
    >
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-notice`));await n.updateComplete;let r=c();n.addEventListener(`u-close`,r);let i=n.shadowRoot.querySelector(`[part~="close-button"]`).shadowRoot.querySelector(`button`);await s(i).toHaveAccessibleName(`Fermer le bandeau`),await l.click(i),s(n.hidden).toBe(!0),s(r).toHaveBeenCalledOnce(),n.hidden=!1}}),m=[`Default`,`Variants`,`Dismissible`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  render: args => html\`
    <u-notice variant=\${args.variant} ?dismissible=\${args.dismissible}>
      Information: the service is closed on Monday 30 November, for maintenance.
    </u-notice>
  \`,
  play: async ({
    canvasElement
  }) => {
    const notice = canvasElement.querySelector<Notice>(css("u-notice"))!;
    await notice.updateComplete;
    // Content, not a live region.
    expect(notice.shadowRoot!.querySelector("[role]")).toBeNull();
  }
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <div style="display: grid; gap: 1rem">
      <u-notice>Information: new opening hours from 1 December.</u-notice>
      <u-notice variant="warning">Warning: the requests of November close on the 30th.</u-notice>
      <u-notice variant="danger">Outage: the service can't receive files until 6 pm.</u-notice>
    </div>
  \`
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`dismissible\` adds a close button, named by \`close-label\`. It hides the notice and fires \`u-close\`: the application keeps the choice, and moves the focus."
      }
    }
  },
  render: () => html\`
    <u-notice dismissible close-label="Fermer le bandeau" lang="fr"
      >Information : le service ferme lundi.</u-notice
    >
  \`,
  play: async ({
    canvasElement
  }) => {
    const notice = canvasElement.querySelector<Notice>(css("u-notice"))!;
    await notice.updateComplete;
    const onClose = fn();
    notice.addEventListener("u-close", onClose);
    const button = notice.shadowRoot!.querySelector<HTMLElement>('[part~="close-button"]')!;
    const control = button.shadowRoot!.querySelector("button")!;
    await expect(control).toHaveAccessibleName("Fermer le bandeau");
    await userEvent.click(control);
    expect(notice.hidden).toBe(true);
    expect(onClose).toHaveBeenCalledOnce();
    notice.hidden = false;
  }
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{d as Default,p as Dismissible,f as Variants,m as __namedExportsOrder};