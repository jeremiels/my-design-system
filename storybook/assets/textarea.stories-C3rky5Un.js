import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){let t=e.querySelector(n(`u-textarea`));await t.updateComplete;let r=t.shadowRoot;return{field:t,textarea:r.querySelector(`[part~="textarea"]`),error:r.querySelector(`[part~="error"]`)}}var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{o(),a(),i(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=c.meta({title:`Components/Textarea`,component:r(`textarea`),tags:[`autodocs`],argTypes:{required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Message`,hint:``,rows:4,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-textarea` component is a labelled multi-line text input. It shares its label, hint, error message and form behavior with `u-text-field` (`FieldBase`): it submits its value, blocks the submission while invalid, follows the form's reset and a `<fieldset disabled>`."}}}}),h=m.story({parameters:{docs:{description:{story:"A textarea with its label. Its `input` and `change` events reach the host."}}},render:e=>s`
    <u-textarea
      label=${e.label}
      hint=${t(e.hint||void 0)}
      rows=${t(e.rows)}
      ?required=${e.required}
      ?disabled=${e.disabled}
    ></u-textarea>
  `,play:async({canvasElement:e})=>{let{field:t,textarea:n}=await l(e);t.focus(),u(t.shadowRoot.activeElement).toBe(n),u(n.labels?.[0]?.id).toBe(`label`),u(n).toHaveAccessibleName(`Message`),u(n.rows).toBe(4);let r=d(),i=d();t.addEventListener(`input`,r),t.addEventListener(`change`,i),await f.type(n,`Hi{Enter}Ada`),u(t.value).toBe(`Hi
Ada`),u(r).toHaveBeenCalledTimes(6),n.dispatchEvent(new Event(`change`,{bubbles:!0})),u(i).toHaveBeenCalledOnce()}}),g=m.story({parameters:{docs:{description:{story:`A required textarea. The submission is blocked while it's empty: the browser focuses the textarea and the error shows, then follows each keystroke.`}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-textarea
        label="Message"
        name="message"
        hint="Your question, in a few sentences."
        required
        error-message="Enter your message."
      ></u-textarea>
      <u-button type="submit">Send</u-button>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,textarea:r,error:i}=await l(e),a=e.querySelector(`form`),o=d();a.addEventListener(`submit`,o),u(i.hidden).toBe(!0),u(r.getAttribute(`aria-invalid`)).toBe(`false`),u(r.getAttribute(`aria-describedby`)).toBe(`hint`);let s=e.querySelector(n(`u-button`)).shadowRoot.querySelector(`button`);await f.click(s),u(o).not.toHaveBeenCalled(),await t.updateComplete,u(i.hidden).toBe(!1),u(i.textContent).toContain(`Enter your message.`),u(r.getAttribute(`aria-invalid`)).toBe(`true`),u(r.getAttribute(`aria-describedby`)).toBe(`hint error`),await p(()=>u(t.shadowRoot.activeElement).toBe(r)),await f.type(r,`Hello`),await t.updateComplete,u(i.hidden).toBe(!0),await f.click(s),u(o).toHaveBeenCalledOnce()}}),_=m.story({parameters:{docs:{description:{story:"The form submits the value under `name`, line breaks included. Its reset restores the `value` attribute."}}},render:()=>s`
    <form>
      <u-textarea label="Message" name="message" value="Hi"></u-textarea>
      <u-button type="reset" variant="secondary">Reset</u-button>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,textarea:r}=await l(e),i=e.querySelector(`form`);u(t.form).toBe(i),u(new FormData(i).get(`message`)).toBe(`Hi`),await f.type(r,`{Enter}Ada`),await t.updateComplete,u(new FormData(i).get(`message`)).toBe(`Hi
Ada`);let a=e.querySelector(n(`u-button`)).shadowRoot.querySelector(`button`);await f.click(a),await t.updateComplete,u(t.value).toBe(`Hi`),u(r.value).toBe(`Hi`)}}),v=m.story({parameters:{docs:{description:{story:`A disabled textarea: its form neither submits nor validates it.`}}},render:()=>s`
    <form>
      <u-textarea label="Message" name="message" value="Hi" required disabled></u-textarea>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,textarea:n}=await l(e);u(n.disabled).toBe(!0),u(t.willValidate).toBe(!1),u(new FormData(e.querySelector(`form`)).has(`message`)).toBe(!1)}}),y=[`Default`,`Validation`,`InForm`,`Disabled`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A textarea with its label. Its \`input\` and \`change\` events reach the host."
      }
    }
  },
  render: args => html\`
    <u-textarea
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      rows=\${ifDefined(args.rows)}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    ></u-textarea>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      textarea
    } = await fieldIn(canvasElement);
    // Focus is delegated to the native <textarea>: focus() and the label work on the host.
    field.focus();
    expect(field.shadowRoot!.activeElement).toBe(textarea);
    expect(textarea.labels?.[0]?.id).toBe("label");
    expect(textarea).toHaveAccessibleName("Message");
    expect(textarea.rows).toBe(4);
    const onInput = fn();
    const onChange = fn();
    field.addEventListener("input", onInput);
    field.addEventListener("change", onChange);
    await userEvent.type(textarea, "Hi{Enter}Ada");
    expect(field.value).toBe("Hi\\nAda");
    expect(onInput).toHaveBeenCalledTimes(6);
    // user-event doesn't fire \`change\` across a shadow root: fire it on the
    // inner textarea, as the browser does when the user leaves the field.
    textarea.dispatchEvent(new Event("change", {
      bubbles: true
    }));
    expect(onChange).toHaveBeenCalledOnce();
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required textarea. The submission is blocked while it's empty: the browser focuses the textarea and the error shows, then follows each keystroke."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: SubmitEvent) => event.preventDefault()}>
      <u-textarea
        label="Message"
        name="message"
        hint="Your question, in a few sentences."
        required
        error-message="Enter your message."
      ></u-textarea>
      <u-button type="submit">Send</u-button>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      textarea,
      error
    } = await fieldIn(canvasElement);
    const form = canvasElement.querySelector("form")!;
    const onSubmit = fn();
    form.addEventListener("submit", onSubmit);
    expect(error.hidden).toBe(true);
    expect(textarea.getAttribute("aria-invalid")).toBe("false");
    expect(textarea.getAttribute("aria-describedby")).toBe("hint");
    const submit = canvasElement.querySelector(css("u-button"))!.shadowRoot!.querySelector("button")!;
    await userEvent.click(submit);
    expect(onSubmit).not.toHaveBeenCalled();
    await field.updateComplete;
    expect(error.hidden).toBe(false);
    expect(error.textContent).toContain("Enter your message.");
    expect(textarea.getAttribute("aria-invalid")).toBe("true");
    expect(textarea.getAttribute("aria-describedby")).toBe("hint error");
    await waitFor(() => expect(field.shadowRoot!.activeElement).toBe(textarea));
    await userEvent.type(textarea, "Hello");
    await field.updateComplete;
    expect(error.hidden).toBe(true);
    await userEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledOnce();
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The form submits the value under \`name\`, line breaks included. Its reset restores the \`value\` attribute."
      }
    }
  },
  render: () => html\`
    <form>
      <u-textarea label="Message" name="message" value="Hi"></u-textarea>
      <u-button type="reset" variant="secondary">Reset</u-button>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      textarea
    } = await fieldIn(canvasElement);
    const form = canvasElement.querySelector("form")!;
    expect(field.form).toBe(form);
    expect(new FormData(form).get("message")).toBe("Hi");
    await userEvent.type(textarea, "{Enter}Ada");
    await field.updateComplete;
    expect(new FormData(form).get("message")).toBe("Hi\\nAda");
    const reset = canvasElement.querySelector(css("u-button"))!.shadowRoot!.querySelector("button")!;
    await userEvent.click(reset);
    await field.updateComplete;
    expect(field.value).toBe("Hi");
    expect(textarea.value).toBe("Hi");
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A disabled textarea: its form neither submits nor validates it."
      }
    }
  },
  render: () => html\`
    <form>
      <u-textarea label="Message" name="message" value="Hi" required disabled></u-textarea>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      textarea
    } = await fieldIn(canvasElement);
    expect(textarea.disabled).toBe(true);
    expect(field.willValidate).toBe(false);
    expect(new FormData(canvasElement.querySelector("form")!).has("message")).toBe(false);
  }
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{h as Default,v as Disabled,_ as InForm,g as Validation,y as __namedExportsOrder};