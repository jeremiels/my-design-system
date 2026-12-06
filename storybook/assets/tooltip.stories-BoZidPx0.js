import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";async function s(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var c,l,u,d,f,p;function m(){return(m=e((()=>{i(),r(),{expect:c,userEvent:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=o.meta({title:`Components/Tooltip`,component:n(`tooltip`),tags:[`autodocs`],parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-tooltip` component shows a short description of its trigger while the pointer rests on it or the keyboard focuses it. The trigger and the text are its children: the trigger's `aria-describedby` reaches the text."}}}}),f=d.story({parameters:{docs:{description:{story:`A native button with its tooltip. Tab shows it at once; Escape hides it.`}}},render:()=>a`
    <u-tooltip>
      <button type="button">Copy</button>
      <span slot="content">Copy the link to this page</span>
    </u-tooltip>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-tooltip`));await n.updateComplete;let r=e.querySelector(`button`),i=n.shadowRoot.querySelector(`[part~="bubble"]`);c(r).toHaveAccessibleDescription(`Copy the link to this page`),n.show(),await u(()=>c(i.matches(`:popover-open`)).toBe(!0)),await l.keyboard(`{Escape}`),n.show(),await s(i)}}),p=[`Default`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A native button with its tooltip. Tab shows it at once; Escape hides it."
      }
    }
  },
  render: () => html\`
    <u-tooltip>
      <button type="button">Copy</button>
      <span slot="content">Copy the link to this page</span>
    </u-tooltip>
  \`,
  play: async ({
    canvasElement
  }) => {
    const tooltip = canvasElement.querySelector<Tooltip>(css("u-tooltip"))!;
    await tooltip.updateComplete;
    const trigger = canvasElement.querySelector("button")!;
    const bubble = tooltip.shadowRoot!.querySelector<HTMLElement>('[part~="bubble"]')!;
    expect(trigger).toHaveAccessibleDescription("Copy the link to this page");
    tooltip.show();
    await waitFor(() => expect(bubble.matches(":popover-open")).toBe(true));
    await userEvent.keyboard("{Escape}");
    tooltip.show();
    await settled(bubble);
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as Default,p as __namedExportsOrder};