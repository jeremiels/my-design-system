import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{o(),a(),i(),{expect:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=c.meta({title:`Components/Number field`,component:r(`number-field`),tags:[`autodocs`],argTypes:{required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Quantity`,hint:``,min:`1`,max:`10`,step:`1`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:'The `u-number-field` component is a labelled native `<input type="number">`: the browser validates the number, `min`, `max` and `step`, and steps the value with its arrows. For a code made of digits, use `u-text-field`.'}}}}),f=d.story({parameters:{docs:{description:{story:`A number between 1 and 10. ArrowUp and ArrowDown step it.`}}},render:e=>s`
    <u-number-field
      label=${e.label}
      hint=${t(e.hint||void 0)}
      min=${t(e.min)}
      max=${t(e.max)}
      step=${t(e.step)}
      value="2"
      ?required=${e.required}
      ?disabled=${e.disabled}
    ></u-number-field>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-number-field`));await t.updateComplete;let r=t.shadowRoot.querySelector(`input`);l(r).toHaveRole(`spinbutton`),l(r).toHaveAccessibleName(`Quantity`),l([r.min,r.max,r.step]).toEqual([`1`,`10`,`1`]),t.value=`5`,await t.updateComplete,l(r.value).toBe(`5`)}}),p=d.story({parameters:{docs:{description:{story:"A value above `max`: once validation has run, the browser's message shows."}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-number-field label="Guests" hint="10 at most." value="12" max="10"></u-number-field>
    </form>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-number-field`));await t.updateComplete,l(e.querySelector(`form`).checkValidity()).toBe(!1),await u(()=>l(t.shadowRoot.querySelector(`[part~="error"]`).textContent.trim()).not.toBe(``))}}),m=d.story({parameters:{docs:{description:{story:"`formatOptions` shows the number formatted in the language of the page, while the field doesn't have the focus: a currency, a percentage, a unit. With the focus, the user edits the number alone. The value stays in the format of HTML: `1250.5`."}}},render:()=>s`
    <div lang="fr" style="display: grid; gap: 1rem; max-inline-size: 20rem">
      <u-number-field
        label="Montant demandé"
        value="1250.5"
        min="0"
        .formatOptions=${{style:`currency`,currency:`EUR`}}
      ></u-number-field>
      <u-number-field
        label="Taux de prise en charge"
        value="0.25"
        step="0.01"
        .formatOptions=${{style:`percent`}}
      ></u-number-field>
      <u-number-field
        label="Distance du domicile"
        value="12.5"
        .formatOptions=${{style:`unit`,unit:`kilometer`}}
      ></u-number-field>
    </div>
  `,play:async({canvasElement:e})=>{let[t]=[...e.querySelectorAll(n(`u-number-field`))];await t.updateComplete;let r=t.shadowRoot.querySelector(`[part~="input"]`);l(r.value.replace(/[\u00a0\u202f]/g,` `)).toBe(`1 250,50 €`),r.focus(),await u(()=>l(r.value).toBe(`1250,5`)),r.blur()}}),h=[`Default`,`OutOfBounds`,`Formatted`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A number between 1 and 10. ArrowUp and ArrowDown step it."
      }
    }
  },
  render: args => html\`
    <u-number-field
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      min=\${ifDefined(args.min)}
      max=\${ifDefined(args.max)}
      step=\${ifDefined(args.step)}
      value="2"
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    ></u-number-field>
  \`,
  play: async ({
    canvasElement
  }) => {
    const field = canvasElement.querySelector<NumberField>(css("u-number-field"))!;
    await field.updateComplete;
    const input = field.shadowRoot!.querySelector("input")!;
    expect(input).toHaveRole("spinbutton");
    expect(input).toHaveAccessibleName("Quantity");
    // The bounds reach the native input. The arrows are tested with the
    // real keyboard (range-field-base.test.ts): synthetic keys don't step it.
    expect([input.min, input.max, input.step]).toEqual(["1", "10", "1"]);
    field.value = "5";
    await field.updateComplete;
    expect(input.value).toBe("5");
  }
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A value above \`max\`: once validation has run, the browser's message shows."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: Event) => event.preventDefault()}>
      <u-number-field label="Guests" hint="10 at most." value="12" max="10"></u-number-field>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const field = canvasElement.querySelector<NumberField>(css("u-number-field"))!;
    await field.updateComplete;
    expect(canvasElement.querySelector("form")!.checkValidity()).toBe(false);
    await waitFor(() => expect(field.shadowRoot!.querySelector('[part~="error"]')!.textContent!.trim()).not.toBe(""));
  }
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`formatOptions\` shows the number formatted in the language of the page, while the field doesn't have the focus: a currency, a percentage, a unit. With the focus, the user edits the number alone. The value stays in the format of HTML: \`1250.5\`."
      }
    }
  },
  render: () => html\`
    <div lang="fr" style="display: grid; gap: 1rem; max-inline-size: 20rem">
      <u-number-field
        label="Montant demandé"
        value="1250.5"
        min="0"
        .formatOptions=\${{
    style: "currency",
    currency: "EUR"
  }}
      ></u-number-field>
      <u-number-field
        label="Taux de prise en charge"
        value="0.25"
        step="0.01"
        .formatOptions=\${{
    style: "percent"
  }}
      ></u-number-field>
      <u-number-field
        label="Distance du domicile"
        value="12.5"
        .formatOptions=\${{
    style: "unit",
    unit: "kilometer"
  }}
      ></u-number-field>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [amount] = [...canvasElement.querySelectorAll<NumberField>(css("u-number-field"))];
    await amount!.updateComplete;
    const input = amount!.shadowRoot!.querySelector<HTMLInputElement>('[part~="input"]')!;
    expect(input.value.replace(/[\\u00a0\\u202f]/g, " ")).toBe("1 250,50 €");
    input.focus();
    await waitFor(() => expect(input.value).toBe("1250,5"));
    input.blur();
  }
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{f as Default,m as Formatted,p as OutOfBounds,h as __namedExportsOrder};