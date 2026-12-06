import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{i(),r(),{expect:s,fn:c}=__STORYBOOK_MODULE_TEST__,l=o.meta({title:`Components/Button link`,component:n(`button-link`),tags:[`autodocs`],parameters:{docs:{description:{component:"The `u-button-link` component is a link styled as a button, for navigation. It keeps the semantics of a link (announced as a link, followed with Enter); use `u-button` for actions."}}}}),u=l.story({render:()=>a`<u-button-link href="#section">Go to the section</u-button-link>`,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-button-link`));await n.updateComplete;let r=n.shadowRoot.querySelector(`a`);s(r.getAttribute(`href`)).toBe(`#section`),s(r.hasAttribute(`role`)).toBe(!1)}}),d=l.story({parameters:{docs:{description:{story:"A disabled link drops its `href`: it leaves the tab order, can't navigate, and stays announced as a disabled link."}}},render:()=>a`<u-button-link href="#section" disabled>Go to the section</u-button-link>`,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-button-link`));await n.updateComplete;let r=n.shadowRoot.querySelector(`a`);s(r.hasAttribute(`href`)).toBe(!1),s(r.getAttribute(`role`)).toBe(`link`),s(r.getAttribute(`aria-disabled`)).toBe(`true`);let i=c();n.addEventListener(`click`,i),r.click(),s(i).not.toHaveBeenCalled()}}),f=[`Default`,`Disabled`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`<u-button-link href="#section">Go to the section</u-button-link>\`,
  play: async ({
    canvasElement
  }) => {
    const link = canvasElement.querySelector<ButtonLink>(css("u-button-link"))!;
    await link.updateComplete;
    const anchor = link.shadowRoot!.querySelector("a")!;
    expect(anchor.getAttribute("href")).toBe("#section");
    // A native link: no role override.
    expect(anchor.hasAttribute("role")).toBe(false);
  }
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A disabled link drops its \`href\`: it leaves the tab order, can't navigate, and stays announced as a disabled link."
      }
    }
  },
  render: () => html\`<u-button-link href="#section" disabled>Go to the section</u-button-link>\`,
  play: async ({
    canvasElement
  }) => {
    const link = canvasElement.querySelector<ButtonLink>(css("u-button-link"))!;
    await link.updateComplete;
    const anchor = link.shadowRoot!.querySelector("a")!;
    expect(anchor.hasAttribute("href")).toBe(false);
    expect(anchor.getAttribute("role")).toBe("link");
    expect(anchor.getAttribute("aria-disabled")).toBe("true");
    // A link without href still dispatches clicks: they must not reach the host.
    const onClick = fn();
    link.addEventListener("click", onClick);
    anchor.click();
    expect(onClick).not.toHaveBeenCalled();
  }
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{u as Default,d as Disabled,f as __namedExportsOrder,l as default};