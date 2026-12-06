import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d;function f(){return(f=e((()=>{i(),r(),{expect:s,waitFor:c}=__STORYBOOK_MODULE_TEST__,l=o.meta({title:`Components/Toaster`,component:n(`toaster`),tags:[`autodocs`],parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-toaster` component shows the short messages that follow an action, in a corner of the page, above everything else. The application calls `show(message, { variant, duration })`; each closing fires `u-close` with its `reason`."}}}}),u=l.story({parameters:{docs:{description:{story:"Three messages that stay until the user closes them (`duration: 0`). A live region announces each one."}}},render:()=>a`<u-toaster close-label="Close"></u-toaster>`,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-toaster`));await n.updateComplete,n.show(`Your changes are saved.`,{variant:`success`,duration:0}),n.show(`A new version is available.`,{duration:0}),n.show(`The payment was refused.`,{variant:`danger`,duration:0}),await n.updateComplete;let r=n.shadowRoot.querySelector(`[part~="list"]`);await c(()=>s(r.matches(`:popover-open`)).toBe(!0));let i=[...n.shadowRoot.querySelectorAll(`[part~="close-button"]`)];await i[0].updateComplete,await s(i[0].shadowRoot.querySelector(`button`)).toHaveAccessibleName(`Close`),await Promise.allSettled(r.getAnimations({subtree:!0}).map(e=>e.finished))}}),d=[`Default`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Three messages that stay until the user closes them (\`duration: 0\`). A live region announces each one."
      }
    }
  },
  render: () => html\`<u-toaster close-label="Close"></u-toaster>\`,
  play: async ({
    canvasElement
  }) => {
    const toaster = canvasElement.querySelector<Toaster>(css("u-toaster"))!;
    await toaster.updateComplete;
    toaster.show("Your changes are saved.", {
      variant: "success",
      duration: 0
    });
    toaster.show("A new version is available.", {
      duration: 0
    });
    toaster.show("The payment was refused.", {
      variant: "danger",
      duration: 0
    });
    await toaster.updateComplete;
    const list = toaster.shadowRoot!.querySelector<HTMLElement>('[part~="list"]')!;
    await waitFor(() => expect(list.matches(":popover-open")).toBe(true));
    // The close buttons are \`u-button\` elements; the native control carries the name.
    const closes = [...toaster.shadowRoot!.querySelectorAll<Button>('[part~="close-button"]')];
    await closes[0]!.updateComplete;
    await expect(closes[0]!.shadowRoot!.querySelector("button")!).toHaveAccessibleName("Close");
    await Promise.allSettled(list.getAnimations({
      subtree: true
    }).map(animation => animation.finished));
  }
})`,...u.input.parameters?.docs?.source}}}})))()}f();export{u as Default,d as __namedExportsOrder};