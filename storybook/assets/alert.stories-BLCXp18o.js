import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p;function m(){return(m=e((()=>{o(),a(),i(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=c.meta({title:`Components/Alert`,component:r(`alert`),tags:[`autodocs`],argTypes:{variant:{control:{type:`select`},options:[`information`,`success`,`warning`,`danger`],defaultValue:`information`},slot:{control:`text`}},args:{variant:`information`,slot:`This is an alert message.`},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-alert` component is used to display important messages to users. It supports four variants (information, success, warning, error) that determine the visual style of the alert. The content of the alert can be customized using the default slot."}}}}),d=u.story({parameters:{docs:{description:{story:`The default alert with customizable variant and content.`}}},render:e=>s` <u-alert variant="${t(e.variant)}">${e.slot}</u-alert> `}),f=u.story({parameters:{docs:{description:{story:`Alerts in different variants: information, success, warning, and error.`}}},render:()=>s`
    <u-alert variant="information">This is an information alert.</u-alert>
    <u-alert variant="success">This is a success alert.</u-alert>
    <u-alert variant="warning">This is a warning alert.</u-alert>
    <u-alert variant="danger">This is an error alert.</u-alert>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-alert`))];await Promise.all(t.map(e=>e.updateComplete));let r=t.map(e=>e.shadowRoot.querySelector(`.alert`));l(r.map(e=>e.getAttribute(`role`))).toEqual([`status`,`status`,`alert`,`alert`]);let i=r.map(e=>getComputedStyle(e).backgroundColor);l(new Set(i).size).toBe(t.length);let a=t.map(e=>e.shadowRoot.querySelector(`[part~="icon"]`));await Promise.all(a.map(e=>e.updateComplete)),l(a.map(e=>e.name)).toEqual(t.map(e=>e.variant));for(let e of a)l(e.shadowRoot.querySelector(`svg`),e.name).not.toBeNull()}}),p=[`Default`,`Variants`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The default alert with customizable variant and content."
      }
    }
  },
  render: args => html\` <u-alert variant="\${ifDefined(args.variant)}">\${args.slot}</u-alert> \`
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Alerts in different variants: information, success, warning, and error."
      }
    }
  },
  render: () => html\`
    <u-alert variant="information">This is an information alert.</u-alert>
    <u-alert variant="success">This is a success alert.</u-alert>
    <u-alert variant="warning">This is a warning alert.</u-alert>
    <u-alert variant="danger">This is an error alert.</u-alert>
  \`,
  play: async ({
    canvasElement
  }) => {
    const alerts = [...canvasElement.querySelectorAll<Alert>(css("u-alert"))];
    await Promise.all(alerts.map(alert => alert.updateComplete));
    const inner = alerts.map(alert => alert.shadowRoot!.querySelector(".alert")!);
    // warning/danger interrupt (role="alert"); information/success are polite.
    expect(inner.map(el => el.getAttribute("role"))).toEqual(["status", "status", "alert", "alert"]);
    // Each variant resolves to its own semantic token.
    const backgrounds = inner.map(el => getComputedStyle(el).backgroundColor);
    expect(new Set(backgrounds).size).toBe(alerts.length);
    // Each variant has its icon in the set of the base, by the same name.
    const icons = alerts.map(alert => alert.shadowRoot!.querySelector<Icon>('[part~="icon"]')!);
    await Promise.all(icons.map(icon => icon.updateComplete));
    expect(icons.map(icon => icon.name)).toEqual(alerts.map(alert => alert.variant));
    for (const icon of icons) {
      expect(icon.shadowRoot!.querySelector("svg"), icon.name).not.toBeNull();
    }
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Default,f as Variants,p as __namedExportsOrder};