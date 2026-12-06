import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e,t=n(`u-checkbox-group`)){let r=e.querySelector(t),i=[...r.querySelectorAll(n(`u-checkbox`))];return await Promise.all([r,...i].map(e=>e.updateComplete)),await r.updateComplete,{group:r,boxes:i}}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{o(),a(),i(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=c.meta({title:`Components/Checkbox group`,component:r(`checkbox-group`),tags:[`autodocs`],argTypes:{orientation:{control:{type:`select`},options:[`vertical`,`horizontal`]},required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Topics`,hint:``,orientation:`vertical`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-checkbox-group` component gathers `u-checkbox` children under one label, hint and error. It submits each checked value under its `name`, as a `<select multiple>`: `values` holds them."}}}}),h=m.story({parameters:{docs:{description:{story:"Three options, one checked by default. Each checkbox fires its own `change`."}}},render:e=>s`
    <u-checkbox-group
      label=${e.label}
      hint=${t(e.hint||void 0)}
      orientation=${t(e.orientation)}
      name="topics"
      ?required=${e.required}
      ?disabled=${e.disabled}
    >
      <u-checkbox label="News" value="news" checked></u-checkbox>
      <u-checkbox label="Offers" value="offers"></u-checkbox>
      <u-checkbox label="Events" value="events"></u-checkbox>
    </u-checkbox-group>
  `,play:async({canvasElement:e})=>{let{group:t,boxes:n}=await l(e),r=t.shadowRoot.querySelector(`[part~="group"]`);u(r).toHaveRole(`group`),u(r).toHaveAccessibleName(`Topics`),u(t.values).toEqual([`news`]);let i=d();t.addEventListener(`change`,i),await f.click(n[2].shadowRoot.querySelector(`input`)),u(i).toHaveBeenCalledOnce(),await p(()=>u(t.values).toEqual([`news`,`events`]))}}),g=m.story({parameters:{docs:{description:{story:`A required group shows its error once the form is submitted with nothing checked. A disabled group disables its checkboxes.`}}},render:()=>s`
    <form style="display: grid; gap: 1rem" @submit=${e=>e.preventDefault()}>
      <u-checkbox-group
        id="required"
        label="Days"
        hint="One at least."
        error-message="Choose a day at least."
        orientation="horizontal"
        required
      >
        <u-checkbox label="Monday" value="mon"></u-checkbox>
        <u-checkbox label="Tuesday" value="tue"></u-checkbox>
        <u-checkbox label="Wednesday" value="wed"></u-checkbox>
      </u-checkbox-group>
      <u-checkbox-group id="disabled" label="Alerts" disabled>
        <u-checkbox label="By email" value="email" checked></u-checkbox>
        <u-checkbox label="By text" value="sms"></u-checkbox>
      </u-checkbox-group>
    </form>
  `,play:async({canvasElement:e})=>{let{group:t}=await l(e,`#required`);u(e.querySelector(`form`).checkValidity()).toBe(!1),await p(()=>u(t.shadowRoot.querySelector(`[part~="error"]`).textContent).toContain(`Choose a day at least.`));let n=await l(e,`#disabled`);await p(()=>u(n.boxes.every(e=>e.shadowRoot.querySelector(`input`).disabled)).toBe(!0))}}),_=[`Default`,`RequiredAndDisabled`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Three options, one checked by default. Each checkbox fires its own \`change\`."
      }
    }
  },
  render: args => html\`
    <u-checkbox-group
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      orientation=\${ifDefined(args.orientation)}
      name="topics"
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    >
      <u-checkbox label="News" value="news" checked></u-checkbox>
      <u-checkbox label="Offers" value="offers"></u-checkbox>
      <u-checkbox label="Events" value="events"></u-checkbox>
    </u-checkbox-group>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      group,
      boxes
    } = await groupIn(canvasElement);
    const role = group.shadowRoot!.querySelector<HTMLElement>('[part~="group"]')!;
    expect(role).toHaveRole("group");
    expect(role).toHaveAccessibleName("Topics");
    expect(group.values).toEqual(["news"]);
    const onChange = fn();
    group.addEventListener("change", onChange);
    await userEvent.click(boxes[2]!.shadowRoot!.querySelector("input")!);
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(group.values).toEqual(["news", "events"]));
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required group shows its error once the form is submitted with nothing checked. A disabled group disables its checkboxes."
      }
    }
  },
  render: () => html\`
    <form style="display: grid; gap: 1rem" @submit=\${(event: Event) => event.preventDefault()}>
      <u-checkbox-group
        id="required"
        label="Days"
        hint="One at least."
        error-message="Choose a day at least."
        orientation="horizontal"
        required
      >
        <u-checkbox label="Monday" value="mon"></u-checkbox>
        <u-checkbox label="Tuesday" value="tue"></u-checkbox>
        <u-checkbox label="Wednesday" value="wed"></u-checkbox>
      </u-checkbox-group>
      <u-checkbox-group id="disabled" label="Alerts" disabled>
        <u-checkbox label="By email" value="email" checked></u-checkbox>
        <u-checkbox label="By text" value="sms"></u-checkbox>
      </u-checkbox-group>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      group
    } = await groupIn(canvasElement, "#required");
    expect(canvasElement.querySelector("form")!.checkValidity()).toBe(false);
    await waitFor(() => expect(group.shadowRoot!.querySelector('[part~="error"]')!.textContent).toContain("Choose a day at least."));
    const disabled = await groupIn(canvasElement, "#disabled");
    await waitFor(() => expect(disabled.boxes.every(box => box.shadowRoot!.querySelector("input")!.disabled)).toBe(true));
  }
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{h as Default,g as RequiredAndDisabled,_ as __namedExportsOrder};