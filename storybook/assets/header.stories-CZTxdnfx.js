import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u;function d(){return(d=e((()=>{i(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=o.meta({title:`Components/Header`,component:n(`header`),tags:[`autodocs`],parameters:{layout:`fullscreen`,a11y:{disable:!1},docs:{description:{component:"The header of a page, its `banner` landmark: the logo, the service name linked to its home page, its tagline, the quick accesses, and the main navigation under them (ADR 0034)."}}}}),l=c.story({render:()=>a`
    <u-header service-name="Requests" tagline="The requests of the city" href="#">
      <u-link slot="actions" href="#help">Help</u-link>
      <u-button slot="actions" variant="neutral" appearance="outlined">Sign in</u-button>
      <nav slot="navigation" aria-label="Main">
        <u-link href="#requests" current>Requests</u-link>
        <u-link href="#reports">Reports</u-link>
      </nav>
    </u-header>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-header`));await n.updateComplete,s(n.getAttribute(`role`)).toBe(`banner`);let r=n.shadowRoot.querySelector(`[part~="service-name"]`);await s(r).toHaveAccessibleName(`Requests`),s(r.getAttribute(`href`)).toBe(`#`)}}),u=[`Default`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <u-header service-name="Requests" tagline="The requests of the city" href="#">
      <u-link slot="actions" href="#help">Help</u-link>
      <u-button slot="actions" variant="neutral" appearance="outlined">Sign in</u-button>
      <nav slot="navigation" aria-label="Main">
        <u-link href="#requests" current>Requests</u-link>
        <u-link href="#reports">Reports</u-link>
      </nav>
    </u-header>
  \`,
  play: async ({
    canvasElement
  }) => {
    const header = canvasElement.querySelector<Header>(css("u-header"))!;
    await header.updateComplete;
    expect(header.getAttribute("role")).toBe("banner");
    const name = header.shadowRoot!.querySelector<HTMLAnchorElement>('[part~="service-name"]')!;
    await expect(name).toHaveAccessibleName("Requests");
    expect(name.getAttribute("href")).toBe("#");
  }
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as Default,u as __namedExportsOrder};