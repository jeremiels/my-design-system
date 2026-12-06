import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e,t=n(`u-select`)){let r=e.querySelector(t);await r.updateComplete,await r.updateComplete;let i=r.shadowRoot;return{select:r,control:i.querySelector(`[part~="button"]`),popup:i.querySelector(`[part~="popup"]`),options:()=>[...i.querySelectorAll(`[part~="option"]`)]}}async function u(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{o(),a(),i(),{expect:d,fn:f,userEvent:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=c.meta({title:`Components/Select`,component:r(`select`),tags:[`autodocs`],argTypes:{required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Country`,hint:``,placeholder:`Choose a country`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-select` component lets the user pick one value among its options, in a list below the control. Its value is always one of the options: for a free text, use `u-autocomplete`. It takes part in its form like a native `<select>`."}}}}),g=h.story({parameters:{docs:{description:{story:"A select with `<option>` children. A click or ArrowDown opens the list; Enter picks the active option; typing the start of a label moves to it."}}},render:e=>s`
    <u-select
      label=${e.label}
      hint=${t(e.hint||void 0)}
      placeholder=${t(e.placeholder||void 0)}
      ?required=${e.required}
      ?disabled=${e.disabled}
    >
      <option value="fr">France</option>
      <option value="be">Belgique</option>
      <option value="ch">Suisse</option>
      <option value="ca">Canada</option>
    </u-select>
  `,play:async({canvasElement:e})=>{let{select:t,control:n,popup:r,options:i}=await l(e);d(n).toHaveRole(`combobox`),d(n).toHaveAccessibleName(`Country`),d(n.textContent).toContain(`Choose a country`);let a=f();t.addEventListener(`change`,a),await p.click(n),await m(()=>d(r.matches(`:popover-open`)).toBe(!0)),await p.click(i()[3]),d(t.value).toBe(`ca`),d(a).toHaveBeenCalledOnce(),await m(()=>d(r.matches(`:popover-open`)).toBe(!1)),d(n.textContent).toContain(`Canada`),await u(r)}}),_=h.story({parameters:{docs:{description:{story:`The list open on the selected option, which shows in bold. The active option follows the keys; a disabled one is skipped.`}}},render:()=>s`
    <u-select label="Delivery" value="express">
      <option value="standard">Standard, in 3 days</option>
      <option value="express">Express, tomorrow</option>
      <option value="night" disabled>Overnight, unavailable</option>
      <option value="pickup">Pick-up in store</option>
    </u-select>
  `,play:async({canvasElement:e})=>{let{select:t,control:n,popup:r,options:i}=await l(e);n.focus(),await p.keyboard(`{ArrowDown}`),await m(()=>d(r.matches(`:popover-open`)).toBe(!0)),await t.updateComplete;let a=i().find(e=>e.getAttribute(`aria-selected`)===`true`);d(a?.textContent).toContain(`Express`),d(i()[2].getAttribute(`aria-disabled`)).toBe(`true`),await u(r)}}),v=h.story({parameters:{docs:{description:{story:"The options given as data, in `options`: `{ value, label, disabled }`. They take precedence over the `<option>` children."}}},render:()=>s`
    <u-select
      label="Size"
      value="m"
      .options=${[{value:`s`,label:`Small`},{value:`m`,label:`Medium`},{value:`l`,label:`Large`}]}
    ></u-select>
  `,play:async({canvasElement:e})=>{let{control:t}=await l(e);d(t.textContent).toContain(`Medium`)}}),y=h.story({parameters:{docs:{description:{story:`A required select shows its error once the form is submitted empty. A disabled select can't be focused; a read-only one shows its value and doesn't open.`}}},render:()=>s`
    <form style="display: grid; gap: 1rem" @submit=${e=>e.preventDefault()}>
      <u-select
        id="required"
        label="Country"
        placeholder="Choose a country"
        error-message="Choose your country."
        required
      >
        <option value="fr">France</option>
        <option value="be">Belgique</option>
      </u-select>
      <u-select id="disabled" label="Currency" value="eur" disabled>
        <option value="eur">Euro</option>
      </u-select>
      <u-select id="readonly" label="Language" value="fr" readonly>
        <option value="fr">Français</option>
      </u-select>
    </form>
  `,play:async({canvasElement:e})=>{let t=await l(e,`#required`),n=e.querySelector(`form`);d(n.checkValidity()).toBe(!1),await m(()=>d(t.select.shadowRoot.querySelector(`[part~="error"]`).textContent).toContain(`Choose your country.`));let r=await l(e,`#disabled`);d(r.control.tabIndex).toBe(-1);let i=await l(e,`#readonly`);d(i.control.getAttribute(`aria-readonly`)).toBe(`true`)}}),b=h.story({parameters:{docs:{description:{story:"With `multiple`, Enter, Space and a click choose an option or leave it out; the list stays open. `values` holds the choices, and the form receives one entry per value."}}},render:()=>s`
    <u-select label="Languages" name="languages" placeholder="Choose languages" multiple>
      <option value="fr" selected>French</option>
      <option value="en" selected>English</option>
      <option value="de">German</option>
      <option value="es">Spanish</option>
    </u-select>
  `,play:async({canvasElement:e})=>{let{select:t,control:n,popup:r,options:i}=await l(e);d(t.values).toEqual([`fr`,`en`]),d(n.textContent).toContain(`French, English`),await p.click(n),await m(()=>d(r.matches(`:popover-open`)).toBe(!0)),await p.click(i()[2]),d(t.values).toEqual([`fr`,`en`,`de`]),d(r.matches(`:popover-open`)).toBe(!0),await u(r)}}),x=[`Default`,`Open`,`WithData`,`RequiredAndDisabled`,`Multiple`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A select with \`<option>\` children. A click or ArrowDown opens the list; Enter picks the active option; typing the start of a label moves to it."
      }
    }
  },
  render: args => html\`
    <u-select
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      placeholder=\${ifDefined(args.placeholder || undefined)}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    >
      <option value="fr">France</option>
      <option value="be">Belgique</option>
      <option value="ch">Suisse</option>
      <option value="ca">Canada</option>
    </u-select>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      select,
      control,
      popup,
      options
    } = await selectIn(canvasElement);
    expect(control).toHaveRole("combobox");
    expect(control).toHaveAccessibleName("Country");
    expect(control.textContent).toContain("Choose a country");
    const onChange = fn();
    select.addEventListener("change", onChange);
    await userEvent.click(control);
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await userEvent.click(options()[3]!);
    expect(select.value).toBe("ca");
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(false));
    expect(control.textContent).toContain("Canada");
    await popupSettled(popup);
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The list open on the selected option, which shows in bold. The active option follows the keys; a disabled one is skipped."
      }
    }
  },
  render: () => html\`
    <u-select label="Delivery" value="express">
      <option value="standard">Standard, in 3 days</option>
      <option value="express">Express, tomorrow</option>
      <option value="night" disabled>Overnight, unavailable</option>
      <option value="pickup">Pick-up in store</option>
    </u-select>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      select,
      control,
      popup,
      options
    } = await selectIn(canvasElement);
    control.focus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await select.updateComplete;
    const active = options().find(option => option.getAttribute("aria-selected") === "true");
    expect(active?.textContent).toContain("Express");
    expect(options()[2]!.getAttribute("aria-disabled")).toBe("true");
    await popupSettled(popup);
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The options given as data, in \`options\`: \`{ value, label, disabled }\`. They take precedence over the \`<option>\` children."
      }
    }
  },
  render: () => html\`
    <u-select
      label="Size"
      value="m"
      .options=\${[{
    value: "s",
    label: "Small"
  }, {
    value: "m",
    label: "Medium"
  }, {
    value: "l",
    label: "Large"
  }]}
    ></u-select>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      control
    } = await selectIn(canvasElement);
    expect(control.textContent).toContain("Medium");
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required select shows its error once the form is submitted empty. A disabled select can't be focused; a read-only one shows its value and doesn't open."
      }
    }
  },
  render: () => html\`
    <form style="display: grid; gap: 1rem" @submit=\${(event: Event) => event.preventDefault()}>
      <u-select
        id="required"
        label="Country"
        placeholder="Choose a country"
        error-message="Choose your country."
        required
      >
        <option value="fr">France</option>
        <option value="be">Belgique</option>
      </u-select>
      <u-select id="disabled" label="Currency" value="eur" disabled>
        <option value="eur">Euro</option>
      </u-select>
      <u-select id="readonly" label="Language" value="fr" readonly>
        <option value="fr">Français</option>
      </u-select>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const required = await selectIn(canvasElement, "#required");
    const form = canvasElement.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);
    await waitFor(() => expect(required.select.shadowRoot!.querySelector('[part~="error"]')!.textContent).toContain("Choose your country."));
    const disabled = await selectIn(canvasElement, "#disabled");
    expect(disabled.control.tabIndex).toBe(-1);
    const readonly = await selectIn(canvasElement, "#readonly");
    expect(readonly.control.getAttribute("aria-readonly")).toBe("true");
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "With \`multiple\`, Enter, Space and a click choose an option or leave it out; the list stays open. \`values\` holds the choices, and the form receives one entry per value."
      }
    }
  },
  render: () => html\`
    <u-select label="Languages" name="languages" placeholder="Choose languages" multiple>
      <option value="fr" selected>French</option>
      <option value="en" selected>English</option>
      <option value="de">German</option>
      <option value="es">Spanish</option>
    </u-select>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      select,
      control,
      popup,
      options
    } = await selectIn(canvasElement);
    expect(select.values).toEqual(["fr", "en"]);
    expect(control.textContent).toContain("French, English");
    await userEvent.click(control);
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await userEvent.click(options()[2]!);
    expect(select.values).toEqual(["fr", "en", "de"]);
    expect(popup.matches(":popover-open")).toBe(true);
    await popupSettled(popup);
  }
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{g as Default,b as Multiple,_ as Open,y as RequiredAndDisabled,v as WithData,x as __namedExportsOrder};