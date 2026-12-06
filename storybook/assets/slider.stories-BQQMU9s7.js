import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p;function m(){return(m=e((()=>{o(),a(),i(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=c.meta({title:`Components/Slider`,component:r(`slider`),tags:[`autodocs`],argTypes:{disabled:{control:`boolean`}},args:{label:`Volume`,hint:``,min:`0`,max:`100`,step:`1`,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:'The `u-slider` component is a labelled native `<input type="range">`, restyled with its tokens. Its value shows after the track. It is never empty: without a value, the slider takes the middle of its bounds.'}}}}),d=u.story({parameters:{docs:{description:{story:"A slider from 0 to 100. The arrows move it by `step`."}}},render:e=>s`
    <u-slider
      label=${e.label}
      hint=${t(e.hint||void 0)}
      min=${t(e.min)}
      max=${t(e.max)}
      step=${t(e.step)}
      value="30"
      ?disabled=${e.disabled}
    ></u-slider>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-slider`));await t.updateComplete;let r=t.shadowRoot.querySelector(`input`);l(r).toHaveRole(`slider`),l(r).toHaveAccessibleName(`Volume`),t.value=`31`,await t.updateComplete,l(r.value).toBe(`31`),l(t.shadowRoot.querySelector(`[part~="value"]`).textContent).toBe(`31`)}}),f=u.story({parameters:{docs:{description:{story:`Without a value, at the middle; with a step of 10; disabled; and in right-to-left text, where the track fills from the right.`}}},render:()=>s`
    <div style="display: grid; gap: 1rem">
      <u-slider label="Middle"></u-slider>
      <u-slider label="By ten" step="10" value="70"></u-slider>
      <u-slider label="Disabled" value="20" disabled></u-slider>
      <u-slider label="الصوت" value="25" dir="rtl" lang="ar"></u-slider>
    </div>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-slider`))];await Promise.all(t.map(e=>e.updateComplete)),await Promise.all(t.map(e=>e.updateComplete)),l(t.map(e=>e.value)).toEqual([`50`,`70`,`20`,`25`])}}),p=[`Default`,`States`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A slider from 0 to 100. The arrows move it by \`step\`."
      }
    }
  },
  render: args => html\`
    <u-slider
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      min=\${ifDefined(args.min)}
      max=\${ifDefined(args.max)}
      step=\${ifDefined(args.step)}
      value="30"
      ?disabled=\${args.disabled}
    ></u-slider>
  \`,
  play: async ({
    canvasElement
  }) => {
    const slider = canvasElement.querySelector<Slider>(css("u-slider"))!;
    await slider.updateComplete;
    const input = slider.shadowRoot!.querySelector("input")!;
    expect(input).toHaveRole("slider");
    expect(input).toHaveAccessibleName("Volume");
    // The arrows are tested with the real keyboard (range-field-base.test.ts):
    // synthetic keys don't move a native range.
    slider.value = "31";
    await slider.updateComplete;
    expect(input.value).toBe("31");
    expect(slider.shadowRoot!.querySelector('[part~="value"]')!.textContent).toBe("31");
  }
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Without a value, at the middle; with a step of 10; disabled; and in right-to-left text, where the track fills from the right."
      }
    }
  },
  render: () => html\`
    <div style="display: grid; gap: 1rem">
      <u-slider label="Middle"></u-slider>
      <u-slider label="By ten" step="10" value="70"></u-slider>
      <u-slider label="Disabled" value="20" disabled></u-slider>
      <u-slider label="الصوت" value="25" dir="rtl" lang="ar"></u-slider>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const sliders = [...canvasElement.querySelectorAll<Slider>(css("u-slider"))];
    await Promise.all(sliders.map(slider => slider.updateComplete));
    await Promise.all(sliders.map(slider => slider.updateComplete));
    expect(sliders.map(slider => slider.value)).toEqual(["50", "70", "20", "25"]);
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Default,f as States,p as __namedExportsOrder};