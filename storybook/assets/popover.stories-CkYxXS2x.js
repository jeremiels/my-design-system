import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var u,d,f,p,m,h;function g(){return(g=e((()=>{o(),a(),i(),{expect:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=c.meta({title:`Components/Popover`,component:r(`popover`),tags:[`autodocs`],args:{label:`Shipping`},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-popover` component is a button that shows a panel of content below it, a non-modal dialog. Escape, a press outside or the focus leaving close it. Each opening and closing fires `u-toggle`."}}}}),m=p.story({parameters:{docs:{description:{story:`The panel open: a text and a link, which Tab reaches.`}}},render:e=>s`
    <u-popover label=${t(e.label)}>
      <p style="margin: 0 0 0.5rem">Free delivery from 50 €, within 3 days.</p>
      <a href="#rates">See all the rates</a>
    </u-popover>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-popover`));await t.updateComplete;let r=t.shadowRoot.querySelector(`[part~="trigger"]`);await r.updateComplete;let i=r.shadowRoot.querySelector(`button`),a=t.shadowRoot.querySelector(`[part~="panel"]`);await u(i).toHaveAccessibleName(`Shipping`),await d.click(r),await f(()=>u(a.matches(`:popover-open`)).toBe(!0)),await f(()=>u(i.getAttribute(`aria-expanded`)).toBe(`true`)),await l(a)}}),h=[`Default`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The panel open: a text and a link, which Tab reaches."
      }
    }
  },
  render: args => html\`
    <u-popover label=\${ifDefined(args.label)}>
      <p style="margin: 0 0 0.5rem">Free delivery from 50 €, within 3 days.</p>
      <a href="#rates">See all the rates</a>
    </u-popover>
  \`,
  play: async ({
    canvasElement
  }) => {
    const popover = canvasElement.querySelector<Popover>(css("u-popover"))!;
    await popover.updateComplete;
    // The trigger is a \`u-button\`; its native control carries the name and the ARIA.
    const trigger = popover.shadowRoot!.querySelector<Button>('[part~="trigger"]')!;
    await trigger.updateComplete;
    const control = trigger.shadowRoot!.querySelector("button")!;
    const panel = popover.shadowRoot!.querySelector<HTMLElement>('[part~="panel"]')!;
    await expect(control).toHaveAccessibleName("Shipping");
    await userEvent.click(trigger);
    await waitFor(() => expect(panel.matches(":popover-open")).toBe(true));
    await waitFor(() => expect(control.getAttribute("aria-expanded")).toBe("true"));
    await settled(panel);
  }
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{m as Default,h as __namedExportsOrder};