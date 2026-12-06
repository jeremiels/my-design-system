import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u;function d(){return(d=e((()=>{i(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=o.meta({title:`Components/Badge`,component:n(`badge`),tags:[`autodocs`],parameters:{docs:{description:{component:"The `u-badge` component is a short status next to what it qualifies. Its text says the status; `variant` colors it. Several badges form a list."}}}}),l=c.story({render:()=>a`
    <ul style="display: flex; gap: 0.5rem; padding: 0; margin: 0; list-style: none">
      <li><u-badge>Received</u-badge></li>
      <li><u-badge variant="success">Accepted</u-badge></li>
      <li><u-badge variant="warning">Incomplete</u-badge></li>
      <li><u-badge variant="danger">Refused</u-badge></li>
    </ul>
  `,play:async({canvasElement:e})=>{let n=[...e.querySelectorAll(t(`u-badge`))];await Promise.all(n.map(e=>e.updateComplete));let r=n.map(e=>getComputedStyle(e.shadowRoot.querySelector(`[part~="badge"]`)).backgroundColor);s(new Set(r).size).toBe(4),s(n[0].shadowRoot.querySelector(`[role]`)).toBeNull()}}),u=[`Variants`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <ul style="display: flex; gap: 0.5rem; padding: 0; margin: 0; list-style: none">
      <li><u-badge>Received</u-badge></li>
      <li><u-badge variant="success">Accepted</u-badge></li>
      <li><u-badge variant="warning">Incomplete</u-badge></li>
      <li><u-badge variant="danger">Refused</u-badge></li>
    </ul>
  \`,
  play: async ({
    canvasElement
  }) => {
    const badges = [...canvasElement.querySelectorAll<Badge>(css("u-badge"))];
    await Promise.all(badges.map(badge => badge.updateComplete));
    const backgrounds = badges.map(badge => getComputedStyle(badge.shadowRoot!.querySelector('[part~="badge"]')!).backgroundColor);
    expect(new Set(backgrounds).size).toBe(4);
    // Text, without a role: not a live region.
    expect(badges[0]!.shadowRoot!.querySelector("[role]")).toBeNull();
  }
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as Variants,u as __namedExportsOrder};