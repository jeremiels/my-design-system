import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{o(),a(),i(),{expect:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=c.meta({title:`Components/Date field`,component:r(`date-field`),tags:[`autodocs`],argTypes:{required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Arrival`,hint:``,min:``,max:``,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:'The `u-date-field` component is a labelled native `<input type="date">`: the browser shows the date in the user\'s format, offers its calendar, and validates `min` and `max`. The value is in the format of HTML, `YYYY-MM-DD`.'}}}}),f=d.story({parameters:{docs:{description:{story:"A date, in the format of HTML in `value`."}}},render:e=>s`
    <u-date-field
      label=${e.label}
      hint=${t(e.hint||void 0)}
      min=${t(e.min||void 0)}
      max=${t(e.max||void 0)}
      value="2026-12-24"
      ?required=${e.required}
      ?disabled=${e.disabled}
    ></u-date-field>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-date-field`));await t.updateComplete;let r=t.shadowRoot.querySelector(`input`);l(r.type).toBe(`date`),l(r.value).toBe(`2026-12-24`),l(r).toHaveAccessibleName(`Arrival`)}}),p=d.story({parameters:{docs:{description:{story:"A date before `min`: once validation has run, the browser's message shows."}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-date-field
        label="Departure"
        hint="From January 1, 2027."
        value="2026-12-31"
        min="2027-01-01"
      ></u-date-field>
    </form>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-date-field`));await t.updateComplete,l(e.querySelector(`form`).checkValidity()).toBe(!1),await u(()=>l(t.shadowRoot.querySelector(`[part~="error"]`).textContent.trim()).not.toBe(``))}}),m=[`Default`,`Bounds`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A date, in the format of HTML in \`value\`."
      }
    }
  },
  render: args => html\`
    <u-date-field
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      min=\${ifDefined(args.min || undefined)}
      max=\${ifDefined(args.max || undefined)}
      value="2026-12-24"
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    ></u-date-field>
  \`,
  play: async ({
    canvasElement
  }) => {
    const field = canvasElement.querySelector<DateField>(css("u-date-field"))!;
    await field.updateComplete;
    const input = field.shadowRoot!.querySelector("input")!;
    expect(input.type).toBe("date");
    expect(input.value).toBe("2026-12-24");
    expect(input).toHaveAccessibleName("Arrival");
  }
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A date before \`min\`: once validation has run, the browser's message shows."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: Event) => event.preventDefault()}>
      <u-date-field
        label="Departure"
        hint="From January 1, 2027."
        value="2026-12-31"
        min="2027-01-01"
      ></u-date-field>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const field = canvasElement.querySelector<DateField>(css("u-date-field"))!;
    await field.updateComplete;
    expect(canvasElement.querySelector("form")!.checkValidity()).toBe(false);
    await waitFor(() => expect(field.shadowRoot!.querySelector('[part~="error"]')!.textContent!.trim()).not.toBe(""));
  }
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{p as Bounds,f as Default,m as __namedExportsOrder};