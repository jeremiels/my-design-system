import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d;function f(){return(f=e((()=>{i(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=o.meta({title:`Components/Spinner`,component:n(`spinner`),tags:[`autodocs`],parameters:{docs:{description:{component:"The `u-spinner` component shows that something loads, for an unknown time. It is a `progressbar` without a value, named by `label`, or else by `loading-label`. With reduced motion, it turns slower."}}}}),l=c.story({render:()=>a`<u-spinner label="Sending the file"></u-spinner>`,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-spinner`));await n.updateComplete;let r=n.shadowRoot.querySelector(`[part~="spinner"]`);s(r.getAttribute(`role`)).toBe(`progressbar`),s(r.getAttribute(`aria-label`)).toBe(`Sending the file`),s(r.hasAttribute(`aria-valuenow`)).toBe(!1),s(getComputedStyle(r).animationName).toBe(`spin`)}}),u=c.story({parameters:{docs:{description:{story:"`small` inside a control, `medium` next to text, `large` for a whole region. Without `label`, its name is `loading-label`."}}},render:()=>a`
    <div style="display: flex; align-items: center; gap: 1rem">
      <u-spinner size="small"></u-spinner>
      <u-spinner></u-spinner>
      <u-spinner size="large"></u-spinner>
    </div>
  `,play:async({canvasElement:e})=>{let n=[...e.querySelectorAll(t(`u-spinner`))];await Promise.all(n.map(e=>e.updateComplete));let[r,i,a]=n.map(e=>e.getBoundingClientRect().width);s(r).toBeLessThan(i),s(i).toBeLessThan(a);let o=n[0].shadowRoot.querySelector(`[part~="spinner"]`);s(o.getAttribute(`aria-label`)).toBe(`Loading…`)}}),d=[`Default`,`Sizes`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`<u-spinner label="Sending the file"></u-spinner>\`,
  play: async ({
    canvasElement
  }) => {
    const spinner = canvasElement.querySelector<Spinner>(css("u-spinner"))!;
    await spinner.updateComplete;
    const ring = spinner.shadowRoot!.querySelector<HTMLElement>('[part~="spinner"]')!;
    expect(ring.getAttribute("role")).toBe("progressbar");
    expect(ring.getAttribute("aria-label")).toBe("Sending the file");
    expect(ring.hasAttribute("aria-valuenow")).toBe(false);
    expect(getComputedStyle(ring).animationName).toBe("spin");
  }
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`small\` inside a control, \`medium\` next to text, \`large\` for a whole region. Without \`label\`, its name is \`loading-label\`."
      }
    }
  },
  render: () => html\`
    <div style="display: flex; align-items: center; gap: 1rem">
      <u-spinner size="small"></u-spinner>
      <u-spinner></u-spinner>
      <u-spinner size="large"></u-spinner>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const spinners = [...canvasElement.querySelectorAll<Spinner>(css("u-spinner"))];
    await Promise.all(spinners.map(spinner => spinner.updateComplete));
    const [small, medium, large] = spinners.map(spinner => spinner.getBoundingClientRect().width);
    expect(small).toBeLessThan(medium!);
    expect(medium).toBeLessThan(large!);
    const ring = spinners[0]!.shadowRoot!.querySelector('[part~="spinner"]')!;
    expect(ring.getAttribute("aria-label")).toBe("Loading…");
  }
})`,...u.input.parameters?.docs?.source}}}})))()}f();export{l as Default,u as Sizes,d as __namedExportsOrder};