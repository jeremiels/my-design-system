import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u;function d(){return(d=e((()=>{i(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=o.meta({title:`Components/Footer`,component:n(`footer`),tags:[`autodocs`],parameters:{layout:`fullscreen`,a11y:{disable:!1},docs:{description:{component:"The footer of a page, its `contentinfo` landmark: a few words on the service, and the links every page carries. A public service writes its accessibility status among them (ADR 0034)."}}}}),l=c.story({render:()=>a`
    <u-footer>
      The requests service of the city.
      <ul slot="links">
        <li><u-link href="#accessibility">Accessibility: partially compliant</u-link></li>
        <li><u-link href="#legal">Legal notice</u-link></li>
        <li><u-link href="#data">Personal data</u-link></li>
      </ul>
    </u-footer>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-footer`));await n.updateComplete,s(n.getAttribute(`role`)).toBe(`contentinfo`)}}),u=[`Default`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <u-footer>
      The requests service of the city.
      <ul slot="links">
        <li><u-link href="#accessibility">Accessibility: partially compliant</u-link></li>
        <li><u-link href="#legal">Legal notice</u-link></li>
        <li><u-link href="#data">Personal data</u-link></li>
      </ul>
    </u-footer>
  \`,
  play: async ({
    canvasElement
  }) => {
    const footer = canvasElement.querySelector<Footer>(css("u-footer"))!;
    await footer.updateComplete;
    expect(footer.getAttribute("role")).toBe("contentinfo");
  }
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as Default,u as __namedExportsOrder};