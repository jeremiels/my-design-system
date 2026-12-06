import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{o(),a(),i(),{expect:l,fn:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=c.meta({title:`Components/Details`,component:r(`details`),tags:[`autodocs`],argTypes:{open:{control:`boolean`}},args:{label:`Shipping`,open:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-details` component shows or hides its content under a summary, on the native `<details>`. Details that share a `name` form an accordion: one open at a time."}}}}),m=p.story({parameters:{docs:{description:{story:"A click or Enter on the summary opens it, and fires `toggle`."}}},render:e=>s`
    <u-details label=${t(e.label)} ?open=${e.open}>
      Free delivery from 50 €, within 3 days.
    </u-details>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-details`));await t.updateComplete;let r=t.shadowRoot.querySelector(`summary`);l(r).toHaveAccessibleName(`Shipping`);let i=u();t.addEventListener(`toggle`,i),await d.click(r),await f(()=>l(t.open).toBe(!0)),await f(()=>l(i).toHaveBeenCalledOnce())}}),h=p.story({parameters:{docs:{description:{story:'Three details with `name="faq"`: opening one closes the open one.'}}},render:()=>s`
    <div style="display: grid; gap: 0.5rem">
      <u-details label="How do I return an item?" name="faq" open>
        Within 30 days, from your account.
      </u-details>
      <u-details label="When am I refunded?" name="faq">Within 5 days of the return.</u-details>
      <u-details label="Can I change my order?" name="faq">Until it ships.</u-details>
    </div>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-details`))];await Promise.all(t.map(e=>e.updateComplete)),t[1].open=!0,await f(()=>l(t.map(e=>e.open)).toEqual([!1,!0,!1]))}}),g=[`Default`,`Accordion`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A click or Enter on the summary opens it, and fires \`toggle\`."
      }
    }
  },
  render: args => html\`
    <u-details label=\${ifDefined(args.label)} ?open=\${args.open}>
      Free delivery from 50 €, within 3 days.
    </u-details>
  \`,
  play: async ({
    canvasElement
  }) => {
    const details = canvasElement.querySelector<Details>(css("u-details"))!;
    await details.updateComplete;
    const summary = details.shadowRoot!.querySelector("summary")!;
    expect(summary).toHaveAccessibleName("Shipping");
    const onToggle = fn();
    details.addEventListener("toggle", onToggle);
    await userEvent.click(summary);
    await waitFor(() => expect(details.open).toBe(true));
    await waitFor(() => expect(onToggle).toHaveBeenCalledOnce());
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'Three details with \`name="faq"\`: opening one closes the open one.'
      }
    }
  },
  render: () => html\`
    <div style="display: grid; gap: 0.5rem">
      <u-details label="How do I return an item?" name="faq" open>
        Within 30 days, from your account.
      </u-details>
      <u-details label="When am I refunded?" name="faq">Within 5 days of the return.</u-details>
      <u-details label="Can I change my order?" name="faq">Until it ships.</u-details>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const all = [...canvasElement.querySelectorAll<Details>(css("u-details"))];
    await Promise.all(all.map(details => details.updateComplete));
    all[1]!.open = true;
    await waitFor(() => expect(all.map(details => details.open)).toEqual([false, true, false]));
  }
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{h as Accordion,m as Default,g as __namedExportsOrder};