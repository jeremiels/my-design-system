import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{o(),a(),i(),{expect:l,fn:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f=c.meta({title:`Components/Calendar`,component:r(`calendar`),tags:[`autodocs`],args:{value:`2026-11-21`,min:``,max:``},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-calendar` component shows the days of a month in a grid, to pick a date. The keys follow the ARIA date picker; the names and the first day of the week follow the language of the page. `u-date-picker` shows one in its popup."}}}}),p=f.story({parameters:{docs:{description:{story:"A click or Enter picks a day: `value` takes it, in the format of HTML, and `change` fires."}}},render:e=>s`
    <u-calendar
      value=${t(e.value||void 0)}
      min=${t(e.min||void 0)}
      max=${t(e.max||void 0)}
    ></u-calendar>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-calendar`));await t.updateComplete;let r=u();t.addEventListener(`change`,r),await d.click(t.shadowRoot.querySelector(`[data-date="2026-11-24"]`)),l(t.value).toBe(`2026-11-24`),l(r).toHaveBeenCalledOnce()}}),m=f.story({parameters:{docs:{description:{story:"With `min` and `max`, the days outside show but can't be picked; the buttons stop at their months. Here in French: the weeks start on Monday."}}},render:()=>s`
    <div lang="fr">
      <u-calendar
        value="2026-11-21"
        min="2026-11-09"
        max="2026-11-27"
        previous-month-label="Mois précédent"
        next-month-label="Mois suivant"
      ></u-calendar>
    </div>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-calendar`));await t.updateComplete;let r=t.shadowRoot;l(r.querySelector(`th`).getAttribute(`abbr`)).toBe(`lundi`),l(r.querySelector(`[data-date="2026-11-30"]`).getAttribute(`aria-disabled`)).toBe(`true`)}}),h=f.story({parameters:{docs:{description:{story:"With `range`, the user picks a first day, then a last one: `value` is an ISO 8601 interval, `2026-11-02/2026-11-06`, and `change` fires once. Between the two picks, a live region says to pick the last day, and the days up to the focused or hovered one show the range to come."}}},render:()=>s`<u-calendar lang="en-GB" range value="2026-11-02/2026-11-06"></u-calendar>`,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-calendar`));await t.updateComplete;let r=e=>t.shadowRoot.querySelector(`[data-date="${e}"]`);l(r(`2026-11-04`).getAttribute(`aria-selected`)).toBe(`true`);let i=u();t.addEventListener(`change`,i),await d.click(r(`2026-11-16`)),l(i).not.toHaveBeenCalled(),await d.click(r(`2026-11-12`)),l(i).toHaveBeenCalledOnce(),l(t.value).toBe(`2026-11-12/2026-11-16`)}}),g=[`Default`,`Bounds`,`Range`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A click or Enter picks a day: \`value\` takes it, in the format of HTML, and \`change\` fires."
      }
    }
  },
  render: args => html\`
    <u-calendar
      value=\${ifDefined(args.value || undefined)}
      min=\${ifDefined(args.min || undefined)}
      max=\${ifDefined(args.max || undefined)}
    ></u-calendar>
  \`,
  play: async ({
    canvasElement
  }) => {
    const calendar = canvasElement.querySelector<Calendar>(css("u-calendar"))!;
    await calendar.updateComplete;
    const onChange = fn();
    calendar.addEventListener("change", onChange);
    await userEvent.click(calendar.shadowRoot!.querySelector('[data-date="2026-11-24"]')!);
    expect(calendar.value).toBe("2026-11-24");
    expect(onChange).toHaveBeenCalledOnce();
  }
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "With \`min\` and \`max\`, the days outside show but can't be picked; the buttons stop at their months. Here in French: the weeks start on Monday."
      }
    }
  },
  render: () => html\`
    <div lang="fr">
      <u-calendar
        value="2026-11-21"
        min="2026-11-09"
        max="2026-11-27"
        previous-month-label="Mois précédent"
        next-month-label="Mois suivant"
      ></u-calendar>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const calendar = canvasElement.querySelector<Calendar>(css("u-calendar"))!;
    await calendar.updateComplete;
    const root = calendar.shadowRoot!;
    expect(root.querySelector("th")!.getAttribute("abbr")).toBe("lundi");
    expect(root.querySelector('[data-date="2026-11-30"]')!.getAttribute("aria-disabled")).toBe("true");
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "With \`range\`, the user picks a first day, then a last one: \`value\` is an ISO 8601 interval, \`2026-11-02/2026-11-06\`, and \`change\` fires once. Between the two picks, a live region says to pick the last day, and the days up to the focused or hovered one show the range to come."
      }
    }
  },
  render: () => html\`<u-calendar lang="en-GB" range value="2026-11-02/2026-11-06"></u-calendar>\`,
  play: async ({
    canvasElement
  }) => {
    const calendar = canvasElement.querySelector<Calendar>(css("u-calendar"))!;
    await calendar.updateComplete;
    const day = (date: string) => calendar.shadowRoot!.querySelector<HTMLElement>(\`[data-date="\${date}"]\`)!;
    expect(day("2026-11-04").getAttribute("aria-selected")).toBe("true");
    const onChange = fn();
    calendar.addEventListener("change", onChange);
    await userEvent.click(day("2026-11-16"));
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(day("2026-11-12"));
    expect(onChange).toHaveBeenCalledOnce();
    expect(calendar.value).toBe("2026-11-12/2026-11-16");
  }
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Bounds,p as Default,h as Range,g as __namedExportsOrder};