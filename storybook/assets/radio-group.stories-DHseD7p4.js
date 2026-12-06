import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e,t=n(`u-radio-group`)){let r=e.querySelector(t),i=[...r.querySelectorAll(n(`u-radio`))];return await Promise.all([r,...i].map(e=>e.updateComplete)),await r.updateComplete,{group:r,radios:i}}var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),a(),i(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=c.meta({title:`Components/Radio group`,component:r(`radio-group`),tags:[`autodocs`],argTypes:{orientation:{control:{type:`select`},options:[`vertical`,`horizontal`]},required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Delivery`,hint:``,value:`standard`,orientation:`vertical`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-radio-group` component lets the user pick one value among its `u-radio` children. The group is the form control: it submits the value of the checked radio, and blocks the submission while `required` and empty. Tab reaches the checked radio; the arrow keys check the next and previous ones."}}}}),h=m.story({parameters:{docs:{description:{story:`A group of three radios. The arrow keys move through them and check them.`}}},render:e=>s`
    <u-radio-group
      label=${e.label}
      hint=${t(e.hint||void 0)}
      value=${t(e.value)}
      orientation=${t(e.orientation)}
      ?required=${e.required}
      ?disabled=${e.disabled}
    >
      <u-radio value="standard" label="Standard, in 3 days"></u-radio>
      <u-radio value="express" label="Express, tomorrow"></u-radio>
      <u-radio value="pickup" label="Pick-up in store"></u-radio>
    </u-radio-group>
  `,play:async({canvasElement:e})=>{let{group:t,radios:n}=await l(e),r=t.shadowRoot.querySelector(`[part~="group"]`);u(r).toHaveRole(`radiogroup`),u(r).toHaveAccessibleName(`Delivery`),u(n[0]).toHaveRole(`radio`),u(n.map(e=>e.tabIndex)).toEqual([0,-1,-1]);let i=d();t.addEventListener(`change`,i),await f.click(n[2]),u(t.value).toBe(`pickup`),u(i).toHaveBeenCalledOnce(),await p(()=>u(n[2].getAttribute(`aria-checked`)).toBe(`true`)),u(n.map(e=>e.tabIndex)).toEqual([-1,-1,0])}}),g=m.story({parameters:{docs:{description:{story:'`orientation="horizontal"` puts the radios side by side. The keys stay the same.'}}},render:()=>s`
    <u-radio-group label="Size" value="m" orientation="horizontal">
      <u-radio value="s" label="Small"></u-radio>
      <u-radio value="m" label="Medium"></u-radio>
      <u-radio value="l" label="Large"></u-radio>
    </u-radio-group>
  `,play:async({canvasElement:e})=>{let{radios:t}=await l(e),[n,r]=t.map(e=>e.getBoundingClientRect());u(r.top).toBe(n.top),u(t[1].checked).toBe(!0)}}),_=m.story({parameters:{docs:{description:{story:`A disabled radio, which the keys skip, and a required group whose error shows once the form is submitted. A disabled group disables all its radios.`}}},render:()=>s`
    <form style="display: grid; gap: 1rem" @submit=${e=>e.preventDefault()}>
      <u-radio-group
        id="required"
        label="Contact me by"
        hint="Pick one."
        error-message="Choose how to contact you."
        required
      >
        <u-radio value="email" label="Email"></u-radio>
        <u-radio value="phone" label="Phone" disabled></u-radio>
        <u-radio value="mail" label="Mail"></u-radio>
      </u-radio-group>
      <u-radio-group id="disabled" label="Plan" value="free" disabled>
        <u-radio value="free" label="Free"></u-radio>
        <u-radio value="pro" label="Pro"></u-radio>
      </u-radio-group>
    </form>
  `,play:async({canvasElement:e})=>{let{group:t,radios:n}=await l(e,`#required`),r=e.querySelector(`form`);u(r.checkValidity()).toBe(!1),await p(()=>u(t.shadowRoot.querySelector(`[part~="error"]`).textContent).toContain(`Choose how to contact you.`)),u(n[1].getAttribute(`aria-disabled`)).toBe(`true`);let i=await l(e,`#disabled`);u(i.radios.map(e=>e.tabIndex)).toEqual([-1,-1])}}),v=[`Default`,`Horizontal`,`DisabledAndError`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A group of three radios. The arrow keys move through them and check them."
      }
    }
  },
  render: args => html\`
    <u-radio-group
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      value=\${ifDefined(args.value)}
      orientation=\${ifDefined(args.orientation)}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    >
      <u-radio value="standard" label="Standard, in 3 days"></u-radio>
      <u-radio value="express" label="Express, tomorrow"></u-radio>
      <u-radio value="pickup" label="Pick-up in store"></u-radio>
    </u-radio-group>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      group,
      radios
    } = await groupIn(canvasElement);
    const role = group.shadowRoot!.querySelector<HTMLElement>('[part~="group"]')!;
    expect(role).toHaveRole("radiogroup");
    expect(role).toHaveAccessibleName("Delivery");
    expect(radios[0]).toHaveRole("radio");
    expect(radios.map(radio => radio.tabIndex)).toEqual([0, -1, -1]);
    const onChange = fn();
    group.addEventListener("change", onChange);
    await userEvent.click(radios[2]!);
    expect(group.value).toBe("pickup");
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(radios[2]!.getAttribute("aria-checked")).toBe("true"));
    expect(radios.map(radio => radio.tabIndex)).toEqual([-1, -1, 0]);
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`orientation="horizontal"\` puts the radios side by side. The keys stay the same.'
      }
    }
  },
  render: () => html\`
    <u-radio-group label="Size" value="m" orientation="horizontal">
      <u-radio value="s" label="Small"></u-radio>
      <u-radio value="m" label="Medium"></u-radio>
      <u-radio value="l" label="Large"></u-radio>
    </u-radio-group>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      radios
    } = await groupIn(canvasElement);
    const [first, second] = radios.map(radio => radio.getBoundingClientRect());
    expect(second!.top).toBe(first!.top);
    expect(radios[1]!.checked).toBe(true);
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A disabled radio, which the keys skip, and a required group whose error shows once the form is submitted. A disabled group disables all its radios."
      }
    }
  },
  render: () => html\`
    <form style="display: grid; gap: 1rem" @submit=\${(event: Event) => event.preventDefault()}>
      <u-radio-group
        id="required"
        label="Contact me by"
        hint="Pick one."
        error-message="Choose how to contact you."
        required
      >
        <u-radio value="email" label="Email"></u-radio>
        <u-radio value="phone" label="Phone" disabled></u-radio>
        <u-radio value="mail" label="Mail"></u-radio>
      </u-radio-group>
      <u-radio-group id="disabled" label="Plan" value="free" disabled>
        <u-radio value="free" label="Free"></u-radio>
        <u-radio value="pro" label="Pro"></u-radio>
      </u-radio-group>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      group,
      radios
    } = await groupIn(canvasElement, "#required");
    const form = canvasElement.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);
    await waitFor(() => expect(group.shadowRoot!.querySelector('[part~="error"]')!.textContent).toContain("Choose how to contact you."));
    expect(radios[1]!.getAttribute("aria-disabled")).toBe("true");
    const disabled = await groupIn(canvasElement, "#disabled");
    expect(disabled.radios.map(radio => radio.tabIndex)).toEqual([-1, -1]);
  }
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{h as Default,_ as DisabledAndError,g as Horizontal,v as __namedExportsOrder};