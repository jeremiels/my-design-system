import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f;function p(){return(p=e((()=>{o(),a(),i(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=c.meta({title:`Components/Toolbar`,component:r(`toolbar`),tags:[`autodocs`],argTypes:{orientation:{control:{type:`select`},options:[`horizontal`,`vertical`]}},args:{label:`Format`,orientation:`horizontal`},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-toolbar` component groups controls under a single Tab stop. The arrow keys move between them; Tab comes back to the one the user left."}}}}),d=u.story({parameters:{docs:{description:{story:`Three buttons, one of them disabled: the arrow keys skip it.`}}},render:e=>s`
    <u-toolbar label=${t(e.label)} orientation=${t(e.orientation)}>
      <u-button variant="secondary">Bold</u-button>
      <u-button variant="secondary" disabled>Italic</u-button>
      <u-button variant="secondary">Underline</u-button>
    </u-toolbar>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-toolbar`)),r=[...t.querySelectorAll(n(`u-button`))];await Promise.all([t,...r].map(e=>e.updateComplete)),await t.updateComplete,l(t.shadowRoot.querySelector(`[part~="toolbar"]`)).toHaveAccessibleName(`Format`),l(r.map(e=>e.tabIndex)).toEqual([0,-1,-1])}}),f=[`Default`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Three buttons, one of them disabled: the arrow keys skip it."
      }
    }
  },
  render: args => html\`
    <u-toolbar label=\${ifDefined(args.label)} orientation=\${ifDefined(args.orientation)}>
      <u-button variant="secondary">Bold</u-button>
      <u-button variant="secondary" disabled>Italic</u-button>
      <u-button variant="secondary">Underline</u-button>
    </u-toolbar>
  \`,
  play: async ({
    canvasElement
  }) => {
    const toolbar = canvasElement.querySelector<Toolbar>(css("u-toolbar"))!;
    const buttons = [...toolbar.querySelectorAll<Button>(css("u-button"))];
    await Promise.all([toolbar, ...buttons].map(element => element.updateComplete));
    await toolbar.updateComplete;
    expect(toolbar.shadowRoot!.querySelector('[part~="toolbar"]')).toHaveAccessibleName("Format");
    expect(buttons.map(button => button.tabIndex)).toEqual([0, -1, -1]);
  }
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as Default,f as __namedExportsOrder};