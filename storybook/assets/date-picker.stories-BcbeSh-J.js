import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{o(),a(),i(),{expect:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=c.meta({title:`Components/Date picker`,component:r(`date-picker`),tags:[`autodocs`],argTypes:{required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Arrival`,hint:``,placeholder:`Choose a date`,min:``,max:``,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-date-picker` component picks a date in a `u-calendar` below its control. The value is in the format of HTML, `YYYY-MM-DD`; the control shows it in the language of the page. To type a date, use `u-date-field`."}}}}),m=p.story({parameters:{docs:{description:{story:"A click or ArrowDown opens the calendar and gives it the focus. A picked day closes it and fires `change`."}}},render:e=>s`
    <u-date-picker
      label=${e.label}
      hint=${t(e.hint||void 0)}
      placeholder=${t(e.placeholder||void 0)}
      min=${t(e.min||void 0)}
      max=${t(e.max||void 0)}
      value="2026-11-21"
      ?required=${e.required}
      ?disabled=${e.disabled}
    ></u-date-picker>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-date-picker`));await t.updateComplete;let r=t.shadowRoot,i=r.querySelector(`[part~="button"]`),a=r.querySelector(`[part~="popup"]`);u(i).toHaveRole(`combobox`),await d.click(i),await f(()=>u(a.matches(`:popover-open`)).toBe(!0));let o=r.querySelector(`[part~="calendar"]`);await d.click(o.shadowRoot.querySelector(`[data-date="2026-11-24"]`)),u(t.value).toBe(`2026-11-24`),await f(()=>u(a.matches(`:popover-open`)).toBe(!1)),await l(a)}}),h=p.story({parameters:{docs:{description:{story:"The calendar open, in French: the weeks start on Monday, the days outside `min` and `max` can't be picked."}}},render:()=>s`
    <div lang="fr">
      <u-date-picker
        label="Date de livraison"
        value="2026-11-21"
        min="2026-11-16"
        previous-month-label="Mois précédent"
        next-month-label="Mois suivant"
      ></u-date-picker>
    </div>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-date-picker`));await t.updateComplete;let r=t.shadowRoot,i=r.querySelector(`[part~="button"]`);u(i.textContent).toContain(`21 novembre 2026`),i.focus(),await d.keyboard(`{ArrowDown}`);let a=r.querySelector(`[part~="popup"]`);await f(()=>u(a.matches(`:popover-open`)).toBe(!0)),await l(a)}}),g=p.story({parameters:{docs:{description:{story:"With `range`, the calendar picks a first day, then a last one, and closes. The value is an ISO 8601 interval, `2026-11-02/2026-11-06`; the control shows the range in the language of the page."}}},render:()=>s`
    <div lang="fr">
      <u-date-picker label="Période de congés" range value="2026-11-02/2026-11-06"></u-date-picker>
    </div>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-date-picker`));await t.updateComplete;let r=t.shadowRoot,i=r.querySelector(`[part~="button"]`),a=()=>i.textContent.replace(/\s/g,``);u(a()).toBe(`2–6novembre2026`),await d.click(i);let o=r.querySelector(`[part~="popup"]`);await f(()=>u(o.matches(`:popover-open`)).toBe(!0));let s=r.querySelector(`[part~="calendar"]`),c=e=>s.shadowRoot.querySelector(`[data-date="${e}"]`);await d.click(c(`2026-11-09`)),u(o.matches(`:popover-open`)).toBe(!0),await d.click(c(`2026-11-13`)),await f(()=>u(o.matches(`:popover-open`)).toBe(!1)),u(t.value).toBe(`2026-11-09/2026-11-13`),u(a()).toBe(`9–13novembre2026`),await l(o)}}),_=[`Default`,`Open`,`Range`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A click or ArrowDown opens the calendar and gives it the focus. A picked day closes it and fires \`change\`."
      }
    }
  },
  render: args => html\`
    <u-date-picker
      label=\${args.label}
      hint=\${ifDefined(args.hint || undefined)}
      placeholder=\${ifDefined(args.placeholder || undefined)}
      min=\${ifDefined(args.min || undefined)}
      max=\${ifDefined(args.max || undefined)}
      value="2026-11-21"
      ?required=\${args.required}
      ?disabled=\${args.disabled}
    ></u-date-picker>
  \`,
  play: async ({
    canvasElement
  }) => {
    const picker = canvasElement.querySelector<DatePicker>(css("u-date-picker"))!;
    await picker.updateComplete;
    const root = picker.shadowRoot!;
    const control = root.querySelector<HTMLElement>('[part~="button"]')!;
    const popup = root.querySelector<HTMLElement>('[part~="popup"]')!;
    expect(control).toHaveRole("combobox");
    await userEvent.click(control);
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    const calendar = root.querySelector<Calendar>('[part~="calendar"]')!;
    await userEvent.click(calendar.shadowRoot!.querySelector('[data-date="2026-11-24"]')!);
    expect(picker.value).toBe("2026-11-24");
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(false));
    await popupSettled(popup);
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The calendar open, in French: the weeks start on Monday, the days outside \`min\` and \`max\` can't be picked."
      }
    }
  },
  render: () => html\`
    <div lang="fr">
      <u-date-picker
        label="Date de livraison"
        value="2026-11-21"
        min="2026-11-16"
        previous-month-label="Mois précédent"
        next-month-label="Mois suivant"
      ></u-date-picker>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const picker = canvasElement.querySelector<DatePicker>(css("u-date-picker"))!;
    await picker.updateComplete;
    const root = picker.shadowRoot!;
    const control = root.querySelector<HTMLElement>('[part~="button"]')!;
    expect(control.textContent).toContain("21 novembre 2026");
    control.focus();
    await userEvent.keyboard("{ArrowDown}");
    const popup = root.querySelector<HTMLElement>('[part~="popup"]')!;
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await popupSettled(popup);
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "With \`range\`, the calendar picks a first day, then a last one, and closes. The value is an ISO 8601 interval, \`2026-11-02/2026-11-06\`; the control shows the range in the language of the page."
      }
    }
  },
  render: () => html\`
    <div lang="fr">
      <u-date-picker label="Période de congés" range value="2026-11-02/2026-11-06"></u-date-picker>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const picker = canvasElement.querySelector<DatePicker>(css("u-date-picker"))!;
    await picker.updateComplete;
    const root = picker.shadowRoot!;
    const control = root.querySelector<HTMLElement>('[part~="button"]')!;
    const text = () => control.textContent!.replace(/\\s/g, "");
    expect(text()).toBe("2–6novembre2026");
    await userEvent.click(control);
    const popup = root.querySelector<HTMLElement>('[part~="popup"]')!;
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    const calendar = root.querySelector<Calendar>('[part~="calendar"]')!;
    const day = (date: string) => calendar.shadowRoot!.querySelector<HTMLElement>(\`[data-date="\${date}"]\`)!;
    await userEvent.click(day("2026-11-09"));
    expect(popup.matches(":popover-open")).toBe(true);
    await userEvent.click(day("2026-11-13"));
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(false));
    expect(picker.value).toBe("2026-11-09/2026-11-13");
    expect(text()).toBe("9–13novembre2026");
    // axe runs after the play function: on the closed popup, not on its fade.
    await popupSettled(popup);
  }
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{m as Default,h as Open,g as Range,_ as __namedExportsOrder};