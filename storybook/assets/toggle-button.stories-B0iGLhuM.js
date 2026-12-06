import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{o(),a(),i(),{expect:l,fn:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=c.meta({title:`Components/Toggle button`,component:r(`toggle-button`),tags:[`autodocs`],argTypes:{size:{control:{type:`select`},options:[`small`,`medium`,`large`]},variant:{control:{type:`select`},options:[`primary`,`secondary`,`neutral`,`success`,`danger`,`warning`,`information`]},appearance:{control:{type:`select`},options:[`filled`,`outlined`,`plain`]},pressed:{control:`boolean`},disabled:{control:`boolean`},slot:{control:`text`}},args:{size:`medium`,variant:`neutral`,appearance:`outlined`,pressed:!1,disabled:!1,slot:`Bold`},parameters:{a11y:{disable:!1},docs:{description:{component:"A button that stays pressed or released (`aria-pressed`): the bold of a text editor, a filter of a list. A click flips `pressed`, then fires `input` and `change`. Its label stays the same in both states. Released, it is drawn like a `button`; pressed, the tokens of `toggle-button` paint it (ADR 0032)."}}}}),m=p.story({render:e=>s`
    <u-toggle-button
      size=${t(e.size)}
      variant=${t(e.variant)}
      appearance=${t(e.appearance)}
      ?pressed=${e.pressed}
      ?disabled=${e.disabled}
      >${e.slot}</u-toggle-button
    >
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-toggle-button`));await t.updateComplete;let r=t.shadowRoot.querySelector(`button`);l(r.getAttribute(`aria-pressed`)).toBe(`false`);let i=u(),a=u();t.addEventListener(`input`,i),t.addEventListener(`change`,a),await d.click(r),await t.updateComplete,l(t.pressed).toBe(!0),l(t.hasAttribute(`pressed`)).toBe(!0),l(r.getAttribute(`aria-pressed`)).toBe(`true`),l(i).toHaveBeenCalledOnce(),l(a).toHaveBeenCalledOnce(),await f(()=>l(getComputedStyle(r).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`)),await d.keyboard(` `),await t.updateComplete,l(t.pressed).toBe(!1),t.pressed=!0,await t.updateComplete,l(a).toHaveBeenCalledTimes(2),t.pressed=!1,await f(()=>l(getComputedStyle(r).backgroundColor).toBe(`rgba(0, 0, 0, 0)`))}}),h=p.story({parameters:{docs:{description:{story:"Toggle buttons in a `toolbar`: one Tab stop, the arrow keys move between them, Space or Enter presses one. An icon-only toggle button takes `label`; its label stays the same pressed or released."}}},render:()=>s`
    <u-toolbar label="Format">
      <u-toggle-button pressed>Bold</u-toggle-button>
      <u-toggle-button>Italic</u-toggle-button>
      <u-toggle-button appearance="plain" label="Underline"><u>U</u></u-toggle-button>
    </u-toolbar>
  `,play:async({canvasElement:e})=>{let[t,r,i]=[...e.querySelectorAll(n(`u-toggle-button`))];await Promise.all([t,r,i].map(e=>e.updateComplete)),t.focus(),await d.keyboard(`{ArrowRight}`),l(r.shadowRoot.activeElement).toBe(r.shadowRoot.querySelector(`button`)),await d.keyboard(`{Enter}`),await r.updateComplete,l(r.pressed).toBe(!0),l(t.pressed).toBe(!0);let a=getComputedStyle(t.shadowRoot.querySelector(`button`)).backgroundColor;await f(()=>l(getComputedStyle(r.shadowRoot.querySelector(`button`)).backgroundColor).toBe(a));let o=i.shadowRoot.querySelector(`button`);l(o.getAttribute(`aria-label`)).toBe(`Underline`),l(o.getAttribute(`aria-pressed`)).toBe(`false`)}}),g=p.story({render:()=>s`<u-toggle-button disabled pressed>Bold</u-toggle-button>`,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-toggle-button`));await t.updateComplete;let r=u();t.addEventListener(`change`,r),t.click(),l(r).not.toHaveBeenCalled(),l(t.pressed).toBe(!0)}}),_=[`Default`,`InAToolbar`,`Disabled`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  render: args => html\`
    <u-toggle-button
      size=\${ifDefined(args.size)}
      variant=\${ifDefined(args.variant)}
      appearance=\${ifDefined(args.appearance)}
      ?pressed=\${args.pressed}
      ?disabled=\${args.disabled}
      >\${args.slot}</u-toggle-button
    >
  \`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<ToggleButton>(css("u-toggle-button"))!;
    await button.updateComplete;
    const control = button.shadowRoot!.querySelector("button")!;
    expect(control.getAttribute("aria-pressed")).toBe("false");
    const onInput = fn();
    const onChange = fn();
    button.addEventListener("input", onInput);
    button.addEventListener("change", onChange);
    await userEvent.click(control);
    await button.updateComplete;
    expect(button.pressed).toBe(true);
    expect(button.hasAttribute("pressed")).toBe(true);
    expect(control.getAttribute("aria-pressed")).toBe("true");
    expect(onInput).toHaveBeenCalledOnce();
    expect(onChange).toHaveBeenCalledOnce();
    // Its colors change: the pressed tokens paint the control, once its transition ends.
    await waitFor(() => expect(getComputedStyle(control).backgroundColor).not.toBe("rgba(0, 0, 0, 0)"));
    // Space flips it back, from the keyboard.
    await userEvent.keyboard(" ");
    await button.updateComplete;
    expect(button.pressed).toBe(false);
    // Setting the property fires nothing.
    button.pressed = true;
    await button.updateComplete;
    expect(onChange).toHaveBeenCalledTimes(2);
    button.pressed = false;
    // axe checks the contrast once the colors stop changing.
    await waitFor(() => expect(getComputedStyle(control).backgroundColor).toBe("rgba(0, 0, 0, 0)"));
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Toggle buttons in a \`toolbar\`: one Tab stop, the arrow keys move between them, Space or Enter presses one. An icon-only toggle button takes \`label\`; its label stays the same pressed or released."
      }
    }
  },
  render: () => html\`
    <u-toolbar label="Format">
      <u-toggle-button pressed>Bold</u-toggle-button>
      <u-toggle-button>Italic</u-toggle-button>
      <u-toggle-button appearance="plain" label="Underline"><u>U</u></u-toggle-button>
    </u-toolbar>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [bold, italic, underline] = [...canvasElement.querySelectorAll<ToggleButton>(css("u-toggle-button"))];
    await Promise.all([bold, italic, underline].map(button => button!.updateComplete));
    bold!.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(italic!.shadowRoot!.activeElement).toBe(italic!.shadowRoot!.querySelector("button"));
    await userEvent.keyboard("{Enter}");
    await italic!.updateComplete;
    expect(italic!.pressed).toBe(true);
    expect(bold!.pressed).toBe(true);
    // axe checks the contrast once the colors stop changing.
    const pressed = getComputedStyle(bold!.shadowRoot!.querySelector("button")!).backgroundColor;
    await waitFor(() => expect(getComputedStyle(italic!.shadowRoot!.querySelector("button")!).backgroundColor).toBe(pressed));
    const control = underline!.shadowRoot!.querySelector("button")!;
    expect(control.getAttribute("aria-label")).toBe("Underline");
    expect(control.getAttribute("aria-pressed")).toBe("false");
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`<u-toggle-button disabled pressed>Bold</u-toggle-button>\`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<ToggleButton>(css("u-toggle-button"))!;
    await button.updateComplete;
    const onChange = fn();
    button.addEventListener("change", onChange);
    button.click();
    expect(onChange).not.toHaveBeenCalled();
    expect(button.pressed).toBe(true);
  }
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{m as Default,g as Disabled,h as InAToolbar,_ as __namedExportsOrder};