import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e,t=n(`u-text-field`)){let r=e.querySelector(t);await r.updateComplete;let i=r.shadowRoot;return{field:r,input:i.querySelector(`[part~="input"]`),error:i.querySelector(`[part~="error"]`)}}var u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{o(),a(),i(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=c.meta({title:`Components/Text field`,component:r(`text-field`),tags:[`autodocs`],argTypes:{type:{control:{type:`select`},options:[`text`,`email`,`password`,`tel`,`url`,`search`]},required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Name`,hint:``,type:`text`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-text-field` component is a labelled text input that takes part in its form like a native `<input>`: it submits its value, blocks the submission while invalid, follows the form's reset and a `<fieldset disabled>`. Its error shows once the user has left the field, or once the form has been submitted."}}}}),h=m.story({parameters:{docs:{description:{story:"A text field with its label. Its `input` and `change` events reach the host."}}},render:e=>s`
    <u-text-field
      label=${e.label}
      hint=${t(e.hint||void 0)}
      type=${t(e.type)}
      ?required=${e.required}
      ?disabled=${e.disabled}
    ></u-text-field>
  `,play:async({canvasElement:e})=>{let{field:t,input:n}=await l(e);t.focus(),u(t.shadowRoot.activeElement).toBe(n),u(n.labels?.[0]?.id).toBe(`label`),u(n).toHaveAccessibleName(`Name`);let r=d(),i=d();t.addEventListener(`input`,r),t.addEventListener(`change`,i),await f.type(n,`Ada`),u(t.value).toBe(`Ada`),u(r).toHaveBeenCalledTimes(3),u(i).not.toHaveBeenCalled(),n.dispatchEvent(new Event(`change`,{bubbles:!0})),u(i).toHaveBeenCalledOnce(),t.value=`Grace`,await t.updateComplete,u(n.value).toBe(`Grace`)}}),g=m.story({parameters:{docs:{description:{story:`The hint sits between the label and the input, so the browser's autofill doesn't cover it. Assistive technologies read it with the input.`}}},render:()=>s`
    <u-text-field
      label="Email"
      type="email"
      autocomplete="email"
      hint="Format: name@example.com"
    ></u-text-field>
  `,play:async({canvasElement:e})=>{let{field:t,input:n}=await l(e),r=t.shadowRoot.querySelector(`[part~="hint"]`);u(r.hidden).toBe(!1),u(n.getAttribute(`aria-describedby`)).toBe(r.id),u(n.getAttribute(`autocomplete`)).toBe(`email`)}}),_=m.story({parameters:{docs:{description:{story:'A required field shows `required-indicator` (`*` by default) after its label. Assistive technologies don\'t read it: they announce the input as required. Where every field of the form is required, set `required-indicator=""` and say it once above the form.'}}},render:()=>s`
    <u-text-field label="Name" required></u-text-field>
    <u-text-field label="City" required required-indicator="(required)"></u-text-field>
  `,play:async({canvasElement:e})=>{let{input:t}=await l(e);u(t).toHaveAccessibleName(`Name`),u(t.required).toBe(!0)}}),v=m.story({parameters:{docs:{description:{story:"A required email field. The submission is blocked while it's invalid: the browser focuses the input and the error shows, then follows each keystroke. `error-message` replaces the browser's message."}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-text-field
        label="Email"
        name="email"
        type="email"
        required
        error-message="Enter an email address in the format name@example.com."
      ></u-text-field>
      <u-button type="submit">Submit</u-button>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,input:r,error:i}=await l(e),a=e.querySelector(`form`),o=d();a.addEventListener(`submit`,o),u(t.validity.valueMissing).toBe(!0),u(i.hidden).toBe(!0),u(r.getAttribute(`aria-invalid`)).toBe(`false`);let s=e.querySelector(n(`u-button`)).shadowRoot.querySelector(`button`);await f.click(s),u(o).not.toHaveBeenCalled(),await t.updateComplete,u(i.hidden).toBe(!1),u(i.textContent).toContain(`Enter an email address in the format name@example.com.`),u(r.getAttribute(`aria-invalid`)).toBe(`true`),u(r.getAttribute(`aria-describedby`)).toBe(i.id),await p(()=>u(t.shadowRoot.activeElement).toBe(r)),await f.type(r,`ada`),await t.updateComplete,u(t.validity.typeMismatch).toBe(!0),u(i.hidden).toBe(!1),await f.type(r,`@example.com`),await t.updateComplete,u(i.hidden).toBe(!0),u(r.getAttribute(`aria-invalid`)).toBe(`false`),u(r.hasAttribute(`aria-describedby`)).toBe(!1),await f.click(s),u(o).toHaveBeenCalledOnce()}}),y=m.story({parameters:{docs:{description:{story:"The form submits the value under `name`. Its reset restores the `value` attribute and hides the error."}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-text-field id="name" label="Name" name="name" value="Ada"></u-text-field>
      <u-text-field id="email" label="Email" name="email" type="email" required></u-text-field>
      <u-button type="reset" variant="secondary">Reset</u-button>
    </form>
  `,play:async({canvasElement:e})=>{let t=await l(e,`#name`),r=await l(e,`#email`),i=e.querySelector(`form`);u(t.field.form).toBe(i),u(new FormData(i).get(`name`)).toBe(`Ada`),u(new FormData(i).get(`email`)).toBe(``),await f.type(t.input,` Lovelace`),await t.field.updateComplete,u(new FormData(i).get(`name`)).toBe(`Ada Lovelace`),u(i.checkValidity()).toBe(!1),await r.field.updateComplete,u(r.error.hidden).toBe(!1);let a=e.querySelector(n(`u-button`)).shadowRoot.querySelector(`button`);await f.click(a),await Promise.all([t.field.updateComplete,r.field.updateComplete]),u(t.field.value).toBe(`Ada`),u(t.input.value).toBe(`Ada`),u(new FormData(i).get(`name`)).toBe(`Ada`),u(r.error.hidden).toBe(!0),u(r.input.getAttribute(`aria-invalid`)).toBe(`false`)}}),b=m.story({parameters:{docs:{description:{story:"A check of the application, through `setCustomValidity()`, as on a native input: its message comes before the others."}}},render:()=>s`
    <u-text-field label="Username" name="username" value="admin"></u-text-field>
  `,play:async({canvasElement:e})=>{let{field:t,error:n}=await l(e);t.setCustomValidity(`This username is taken.`),u(t.checkValidity()).toBe(!1),await t.updateComplete,u(t.validity.customError).toBe(!0),u(t.validationMessage).toBe(`This username is taken.`),u(n.textContent).toContain(`This username is taken.`),t.setCustomValidity(``),await t.updateComplete,u(t.checkValidity()).toBe(!0),u(n.hidden).toBe(!0)}}),x=m.story({parameters:{docs:{description:{story:`A disabled field: its form neither submits nor validates it.`}}},render:()=>s`
    <form>
      <u-text-field label="Name" name="name" value="Ada" required disabled></u-text-field>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,input:n}=await l(e);u(n.disabled).toBe(!0),u(t.getAttribute(`aria-disabled`)).toBe(`true`),u(t.willValidate).toBe(!1),u(new FormData(e.querySelector(`form`)).has(`name`)).toBe(!1)}}),S=m.story({parameters:{docs:{description:{story:"Inside a `<fieldset disabled>`, the field is disabled like a native input."}}},render:()=>s`
    <form>
      <fieldset disabled>
        <legend>Disabled fieldset</legend>
        <u-text-field label="Name" name="name" required></u-text-field>
      </fieldset>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,input:n}=await l(e);await p(()=>u(n.disabled).toBe(!0)),u(t.matches(`:disabled`)).toBe(!0);let r=e.querySelector(`form`);u(r.checkValidity()).toBe(!0),u(new FormData(r).has(`name`)).toBe(!1)}}),C=[`Default`,`WithHint`,`Required`,`Validation`,`InForm`,`CustomValidity`,`Disabled`,`InDisabledFieldset`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A text field with its label. Its \`input\` and \`change\` events reach the host."
      }
    }
  },
  render: args => html\`
    <u-text-field
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      type=\${ifDefined(args.type)}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    ></u-text-field>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input
    } = await fieldIn(canvasElement);
    // Focus is delegated to the native <input>: focus() and the label work on the host.
    field.focus();
    expect(field.shadowRoot!.activeElement).toBe(input);
    expect(input.labels?.[0]?.id).toBe("label");
    expect(input).toHaveAccessibleName("Name");
    const onInput = fn();
    const onChange = fn();
    field.addEventListener("input", onInput);
    field.addEventListener("change", onChange);
    await userEvent.type(input, "Ada");
    expect(field.value).toBe("Ada");
    expect(onInput).toHaveBeenCalledTimes(3);
    expect(onChange).not.toHaveBeenCalled();
    // The browser commits the change when the user leaves the field, on the
    // inner input: user-event doesn't fire it across a shadow root, so fire it the
    // same way. It doesn't leave the shadow root: the host fires its own, once.
    input.dispatchEvent(new Event("change", {
      bubbles: true
    }));
    expect(onChange).toHaveBeenCalledOnce();
    // A value set by the application reaches the input.
    field.value = "Grace";
    await field.updateComplete;
    expect(input.value).toBe("Grace");
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The hint sits between the label and the input, so the browser's autofill doesn't cover it. Assistive technologies read it with the input."
      }
    }
  },
  render: () => html\`
    <u-text-field
      label="Email"
      type="email"
      autocomplete="email"
      hint="Format: name@example.com"
    ></u-text-field>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input
    } = await fieldIn(canvasElement);
    const hint = field.shadowRoot!.querySelector<HTMLElement>('[part~="hint"]')!;
    expect(hint.hidden).toBe(false);
    expect(input.getAttribute("aria-describedby")).toBe(hint.id);
    expect(input.getAttribute("autocomplete")).toBe("email");
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'A required field shows \`required-indicator\` (\`*\` by default) after its label. Assistive technologies don\\'t read it: they announce the input as required. Where every field of the form is required, set \`required-indicator=""\` and say it once above the form.'
      }
    }
  },
  render: () => html\`
    <u-text-field label="Name" required></u-text-field>
    <u-text-field label="City" required required-indicator="(required)"></u-text-field>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      input
    } = await fieldIn(canvasElement);
    expect(input).toHaveAccessibleName("Name");
    expect(input.required).toBe(true);
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required email field. The submission is blocked while it's invalid: the browser focuses the input and the error shows, then follows each keystroke. \`error-message\` replaces the browser's message."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: SubmitEvent) => event.preventDefault()}>
      <u-text-field
        label="Email"
        name="email"
        type="email"
        required
        error-message="Enter an email address in the format name@example.com."
      ></u-text-field>
      <u-button type="submit">Submit</u-button>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      error
    } = await fieldIn(canvasElement);
    const form = canvasElement.querySelector("form")!;
    const onSubmit = fn();
    form.addEventListener("submit", onSubmit);
    // No error before any interaction.
    expect(field.validity.valueMissing).toBe(true);
    expect(error.hidden).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("false");
    const submit = canvasElement.querySelector(css("u-button"))!.shadowRoot!.querySelector("button")!;
    await userEvent.click(submit);
    expect(onSubmit).not.toHaveBeenCalled();
    await field.updateComplete;
    expect(error.hidden).toBe(false);
    expect(error.textContent).toContain("Enter an email address in the format name@example.com.");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(error.id);
    await waitFor(() => expect(field.shadowRoot!.activeElement).toBe(input));
    await userEvent.type(input, "ada");
    await field.updateComplete;
    expect(field.validity.typeMismatch).toBe(true);
    expect(error.hidden).toBe(false);
    await userEvent.type(input, "@example.com");
    await field.updateComplete;
    expect(error.hidden).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("false");
    expect(input.hasAttribute("aria-describedby")).toBe(false);
    await userEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledOnce();
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The form submits the value under \`name\`. Its reset restores the \`value\` attribute and hides the error."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: SubmitEvent) => event.preventDefault()}>
      <u-text-field id="name" label="Name" name="name" value="Ada"></u-text-field>
      <u-text-field id="email" label="Email" name="email" type="email" required></u-text-field>
      <u-button type="reset" variant="secondary">Reset</u-button>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const name = await fieldIn(canvasElement, "#name");
    const email = await fieldIn(canvasElement, "#email");
    const form = canvasElement.querySelector("form")!;
    expect(name.field.form).toBe(form);
    expect(new FormData(form).get("name")).toBe("Ada");
    expect(new FormData(form).get("email")).toBe("");
    await userEvent.type(name.input, " Lovelace");
    await name.field.updateComplete;
    expect(new FormData(form).get("name")).toBe("Ada Lovelace");
    // Validation shows the error of the empty required field.
    expect(form.checkValidity()).toBe(false);
    await email.field.updateComplete;
    expect(email.error.hidden).toBe(false);
    const reset = canvasElement.querySelector(css("u-button"))!.shadowRoot!.querySelector("button")!;
    await userEvent.click(reset);
    await Promise.all([name.field.updateComplete, email.field.updateComplete]);
    expect(name.field.value).toBe("Ada");
    expect(name.input.value).toBe("Ada");
    expect(new FormData(form).get("name")).toBe("Ada");
    expect(email.error.hidden).toBe(true);
    expect(email.input.getAttribute("aria-invalid")).toBe("false");
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A check of the application, through \`setCustomValidity()\`, as on a native input: its message comes before the others."
      }
    }
  },
  render: () => html\`
    <u-text-field label="Username" name="username" value="admin"></u-text-field>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      error
    } = await fieldIn(canvasElement);
    field.setCustomValidity("This username is taken.");
    expect(field.checkValidity()).toBe(false);
    await field.updateComplete;
    expect(field.validity.customError).toBe(true);
    expect(field.validationMessage).toBe("This username is taken.");
    expect(error.textContent).toContain("This username is taken.");
    field.setCustomValidity("");
    await field.updateComplete;
    expect(field.checkValidity()).toBe(true);
    expect(error.hidden).toBe(true);
  }
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A disabled field: its form neither submits nor validates it."
      }
    }
  },
  render: () => html\`
    <form>
      <u-text-field label="Name" name="name" value="Ada" required disabled></u-text-field>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input
    } = await fieldIn(canvasElement);
    expect(input.disabled).toBe(true);
    expect(field.getAttribute("aria-disabled")).toBe("true");
    expect(field.willValidate).toBe(false);
    expect(new FormData(canvasElement.querySelector("form")!).has("name")).toBe(false);
  }
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Inside a \`<fieldset disabled>\`, the field is disabled like a native input."
      }
    }
  },
  render: () => html\`
    <form>
      <fieldset disabled>
        <legend>Disabled fieldset</legend>
        <u-text-field label="Name" name="name" required></u-text-field>
      </fieldset>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input
    } = await fieldIn(canvasElement);
    await waitFor(() => expect(input.disabled).toBe(true));
    expect(field.matches(":disabled")).toBe(true);
    const form = canvasElement.querySelector("form")!;
    expect(form.checkValidity()).toBe(true);
    expect(new FormData(form).has("name")).toBe(false);
  }
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{b as CustomValidity,h as Default,x as Disabled,S as InDisabledFieldset,y as InForm,_ as Required,v as Validation,g as WithHint,C as __namedExportsOrder};