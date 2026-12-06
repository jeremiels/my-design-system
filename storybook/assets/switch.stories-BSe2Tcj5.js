import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{o(),a(),i(),{expect:l,fn:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f=c.meta({title:`Components/Switch`,component:r(`switch`),tags:[`autodocs`],argTypes:{checked:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Notifications`,hint:``,checked:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-switch` component turns on or off a setting that applies at once. It is a native checkbox with the `switch` role: it takes part in its form like `u-checkbox`."}}}}),p=f.story({parameters:{docs:{description:{story:`A switch with its label. A click or Space turns it on and off.`}}},render:e=>s`
    <u-switch
      label=${e.label}
      hint=${t(e.hint||void 0)}
      ?checked=${e.checked}
      ?disabled=${e.disabled}
    ></u-switch>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-switch`));await t.updateComplete;let r=t.shadowRoot.querySelector(`[part~="input"]`);l(r).toHaveRole(`switch`),l(r).toHaveAccessibleName(`Notifications`);let i=u();t.addEventListener(`change`,i),await d.click(r),l(t.checked).toBe(!0),l(i).toHaveBeenCalledOnce()}}),m=f.story({parameters:{docs:{description:{story:`Off, on, and disabled. The thumb moves to the end of the track, along the text.`}}},render:()=>s`
    <div style="display: grid; gap: 0.5rem">
      <u-switch label="Off"></u-switch>
      <u-switch label="On" checked></u-switch>
      <u-switch label="Disabled" disabled></u-switch>
      <u-switch label="Disabled and on" disabled checked></u-switch>
      <u-switch label="مفعّل" checked dir="rtl" lang="ar"></u-switch>
    </div>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-switch`))];await Promise.all(t.map(e=>e.updateComplete));let r=t.map(e=>e.shadowRoot.querySelector(`[part~="thumb"]`).getBoundingClientRect().left),i=t.map(e=>e.shadowRoot.querySelector(`[part~="track"]`).getBoundingClientRect().left);l(r[1]-i[1]).toBeGreaterThan(r[0]-i[0]),l(r[4]-i[4]).toBeLessThan(r[1]-i[1])}}),h=[`Default`,`States`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A switch with its label. A click or Space turns it on and off."
      }
    }
  },
  render: args => html\`
    <u-switch
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      ?checked=\${args.checked}
      ?disabled=\${args.disabled}
    ></u-switch>
  \`,
  play: async ({
    canvasElement
  }) => {
    const control = canvasElement.querySelector<Switch>(css("u-switch"))!;
    await control.updateComplete;
    const input = control.shadowRoot!.querySelector<HTMLInputElement>('[part~="input"]')!;
    expect(input).toHaveRole("switch");
    expect(input).toHaveAccessibleName("Notifications");
    const onChange = fn();
    control.addEventListener("change", onChange);
    await userEvent.click(input);
    expect(control.checked).toBe(true);
    expect(onChange).toHaveBeenCalledOnce();
  }
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Off, on, and disabled. The thumb moves to the end of the track, along the text."
      }
    }
  },
  render: () => html\`
    <div style="display: grid; gap: 0.5rem">
      <u-switch label="Off"></u-switch>
      <u-switch label="On" checked></u-switch>
      <u-switch label="Disabled" disabled></u-switch>
      <u-switch label="Disabled and on" disabled checked></u-switch>
      <u-switch label="مفعّل" checked dir="rtl" lang="ar"></u-switch>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const switches = [...canvasElement.querySelectorAll<Switch>(css("u-switch"))];
    await Promise.all(switches.map(control => control.updateComplete));
    const thumbs = switches.map(control => control.shadowRoot!.querySelector('[part~="thumb"]')!.getBoundingClientRect().left);
    const tracks = switches.map(control => control.shadowRoot!.querySelector('[part~="track"]')!.getBoundingClientRect().left);
    // On: the thumb is further from the start of the track.
    expect(thumbs[1]! - tracks[1]!).toBeGreaterThan(thumbs[0]! - tracks[0]!);
    // In right-to-left text, the start is on the right: an on thumb is on the left.
    expect(thumbs[4]! - tracks[4]!).toBeLessThan(thumbs[1]! - tracks[1]!);
  }
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{p as Default,m as States,h as __namedExportsOrder};