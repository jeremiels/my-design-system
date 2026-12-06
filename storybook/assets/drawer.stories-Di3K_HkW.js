import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";async function s(e){let t=e.shadowRoot.querySelector(`dialog`);for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let e=t.getAnimations({subtree:!0});if(e.length===0)return;await Promise.allSettled(e.map(e=>e.finished))}}var c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),r(),{expect:c,userEvent:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=o.meta({title:`Components/Drawer`,component:n(`drawer`),tags:[`autodocs`],argTypes:{placement:{control:{type:`select`},options:[`start`,`end`]}},args:{label:`Filters`,placement:`start`},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-drawer` component is a modal panel along an edge of the page. It behaves as `u-modal`: a native `<dialog>`, opened by the `--show-modal` command, closed by its button, Escape or `--close`."}}}}),f=d.story({parameters:{docs:{description:{story:`A button opens the drawer with a command. It slides from the start edge.`}}},render:e=>a`
    <u-button commandfor="drawer" command="--show-modal">Show the filters</u-button>
    <u-drawer id="drawer" label=${e.label} placement=${e.placement}>
      <p>Filter the orders by date and by status.</p>
    </u-drawer>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-drawer`));await n.updateComplete,await l.click(e.querySelector(t(`u-button`)).shadowRoot.querySelector(`button`)),await u(()=>c(n.open).toBe(!0)),await s(n);let r=n.shadowRoot.querySelector(`dialog`);c(r).toHaveAccessibleName(`Filters`),c(r.getBoundingClientRect().left).toBe(0)}}),p=d.story({parameters:{docs:{description:{story:'`placement="end"`: the drawer slides from the end edge.'}}},render:()=>a`
    <u-drawer label="Order 42" placement="end" open>
      <p>Placed on November 20. Delivered tomorrow.</p>
    </u-drawer>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-drawer`));await n.updateComplete,await s(n);let r=n.shadowRoot.querySelector(`dialog`).getBoundingClientRect();c(Math.round(r.right)).toBe(document.documentElement.clientWidth)}}),m=[`Default`,`End`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A button opens the drawer with a command. It slides from the start edge."
      }
    }
  },
  render: args => html\`
    <u-button commandfor="drawer" command="--show-modal">Show the filters</u-button>
    <u-drawer id="drawer" label=\${args.label} placement=\${args.placement}>
      <p>Filter the orders by date and by status.</p>
    </u-drawer>
  \`,
  play: async ({
    canvasElement
  }) => {
    const drawer = canvasElement.querySelector<Drawer>(css("u-drawer"))!;
    await drawer.updateComplete;
    await userEvent.click(canvasElement.querySelector(css("u-button"))!.shadowRoot!.querySelector("button")!);
    await waitFor(() => expect(drawer.open).toBe(true));
    await settled(drawer);
    const dialog = drawer.shadowRoot!.querySelector("dialog")!;
    expect(dialog).toHaveAccessibleName("Filters");
    expect(dialog.getBoundingClientRect().left).toBe(0);
  }
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`placement="end"\`: the drawer slides from the end edge.'
      }
    }
  },
  render: () => html\`
    <u-drawer label="Order 42" placement="end" open>
      <p>Placed on November 20. Delivered tomorrow.</p>
    </u-drawer>
  \`,
  play: async ({
    canvasElement
  }) => {
    const drawer = canvasElement.querySelector<Drawer>(css("u-drawer"))!;
    await drawer.updateComplete;
    await settled(drawer);
    const box = drawer.shadowRoot!.querySelector("dialog")!.getBoundingClientRect();
    expect(Math.round(box.right)).toBe(document.documentElement.clientWidth);
  }
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{f as Default,p as End,m as __namedExportsOrder};