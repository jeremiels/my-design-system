import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){let t=[...e.querySelectorAll(n(`u-checkbox`))];return await Promise.all(t.map(e=>e.updateComplete)),t.map(e=>({checkbox:e,input:e.shadowRoot.querySelector(`[part~="input"]`),box:e.shadowRoot.querySelector(`[part~="box"]`)}))}var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),a(),i(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=c.meta({title:`Components/Checkbox`,component:r(`checkbox`),tags:[`autodocs`],argTypes:{checked:{control:`boolean`},indeterminate:{control:`boolean`},required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Send me the newsletter`,hint:``,checked:!1,indeterminate:!1,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-checkbox` component is a labelled checkbox that takes part in its form like a native one: it submits its value while checked, follows the form's reset and a `<fieldset disabled>`, and blocks the submission while `required` and unchecked."}}}}),h=m.story({parameters:{docs:{description:{story:`A checkbox with its label after the box. A click on the box or on the label checks it.`}}},render:e=>s`
    <u-checkbox
      label=${e.label}
      hint=${t(e.hint||void 0)}
      ?checked=${e.checked}
      ?indeterminate=${e.indeterminate}
      ?required=${e.required}
      ?disabled=${e.disabled}
    ></u-checkbox>
  `,play:async({canvasElement:e})=>{let[{checkbox:t,input:n,box:r}]=await l(e);u(n).toHaveAccessibleName(`Send me the newsletter`),u(r.getBoundingClientRect().width).toBeGreaterThan(0);let i=d();t.addEventListener(`change`,i),await f.click(n),u(t.checked).toBe(!0),u(i).toHaveBeenCalledOnce(),await f.click(t.shadowRoot.querySelector(`label`)),u(t.checked).toBe(!1)}}),g=m.story({parameters:{docs:{description:{story:"Unchecked, checked, indeterminate, and disabled. `indeterminate` stands for a group of options of which some are checked."}}},render:()=>s`
    <div style="display: grid; gap: 0.5rem">
      <u-checkbox label="Unchecked"></u-checkbox>
      <u-checkbox label="Checked" checked></u-checkbox>
      <u-checkbox label="Some of the options" indeterminate></u-checkbox>
      <u-checkbox label="Disabled" disabled></u-checkbox>
      <u-checkbox label="Disabled and checked" disabled checked></u-checkbox>
    </div>
  `,play:async({canvasElement:e})=>{let t=await l(e);u(t.map(({input:e})=>e.checked)).toEqual([!1,!0,!1,!1,!0]),u(t[2].input.indeterminate).toBe(!0),u(t[3].input.disabled).toBe(!0);let n=t.map(({box:e})=>getComputedStyle(e).backgroundColor);u(n[1]).not.toBe(n[0]),u(n[2]).toBe(n[1])}}),_=m.story({parameters:{docs:{description:{story:"A required checkbox with a hint. Once the form is submitted unchecked, its error shows, with the message of `error-message`."}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-checkbox
        label="I accept the terms of use"
        hint="You can read them on the next page."
        error-message="Accept the terms of use to go on."
        required
      ></u-checkbox>
    </form>
  `,play:async({canvasElement:e})=>{let[{checkbox:t,input:n}]=await l(e),r=e.querySelector(`form`);u(r.checkValidity()).toBe(!1),await p(()=>u(t.shadowRoot.querySelector(`[part~="error"]`).textContent).toContain(`Accept the terms of use to go on.`)),u(n.getAttribute(`aria-invalid`)).toBe(`true`),u(n.getAttribute(`aria-describedby`)).toBe(`hint error`)}}),v=[`Default`,`States`,`WithHintAndError`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A checkbox with its label after the box. A click on the box or on the label checks it."
      }
    }
  },
  render: args => html\`
    <u-checkbox
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      ?checked=\${args.checked}
      ?indeterminate=\${args.indeterminate}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    ></u-checkbox>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [{
      checkbox,
      input,
      box
    }] = await checkboxesIn(canvasElement);
    expect(input).toHaveAccessibleName("Send me the newsletter");
    expect(box.getBoundingClientRect().width).toBeGreaterThan(0);
    const onChange = fn();
    checkbox.addEventListener("change", onChange);
    await userEvent.click(input);
    expect(checkbox.checked).toBe(true);
    expect(onChange).toHaveBeenCalledOnce();
    await userEvent.click(checkbox.shadowRoot!.querySelector("label")!);
    expect(checkbox.checked).toBe(false);
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Unchecked, checked, indeterminate, and disabled. \`indeterminate\` stands for a group of options of which some are checked."
      }
    }
  },
  render: () => html\`
    <div style="display: grid; gap: 0.5rem">
      <u-checkbox label="Unchecked"></u-checkbox>
      <u-checkbox label="Checked" checked></u-checkbox>
      <u-checkbox label="Some of the options" indeterminate></u-checkbox>
      <u-checkbox label="Disabled" disabled></u-checkbox>
      <u-checkbox label="Disabled and checked" disabled checked></u-checkbox>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const items = await checkboxesIn(canvasElement);
    expect(items.map(({
      input
    }) => input.checked)).toEqual([false, true, false, false, true]);
    expect(items[2]!.input.indeterminate).toBe(true);
    expect(items[3]!.input.disabled).toBe(true);
    // The drawn box follows the state: checked boxes take another color.
    const colors = items.map(({
      box
    }) => getComputedStyle(box).backgroundColor);
    expect(colors[1]).not.toBe(colors[0]);
    expect(colors[2]).toBe(colors[1]);
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required checkbox with a hint. Once the form is submitted unchecked, its error shows, with the message of \`error-message\`."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: Event) => event.preventDefault()}>
      <u-checkbox
        label="I accept the terms of use"
        hint="You can read them on the next page."
        error-message="Accept the terms of use to go on."
        required
      ></u-checkbox>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [{
      checkbox,
      input
    }] = await checkboxesIn(canvasElement);
    const form = canvasElement.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);
    await waitFor(() => expect(checkbox.shadowRoot!.querySelector('[part~="error"]')!.textContent).toContain("Accept the terms of use to go on."));
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe("hint error");
  }
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{h as Default,g as States,_ as WithHintAndError,v as __namedExportsOrder};