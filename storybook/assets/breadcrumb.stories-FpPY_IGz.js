import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u;function d(){return(d=e((()=>{i(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=o.meta({title:`Components/Breadcrumb`,component:n(`breadcrumb`),subcomponents:{BreadcrumbItem:n(`breadcrumb-item`)},tags:[`autodocs`],parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-breadcrumb` component lists the links to the pages above the current one, in a navigation landmark. Its last `u-breadcrumb-item` is the current page."}}}}),l=c.story({parameters:{docs:{description:{story:`Three levels: the last one is the current page, without a link.`}}},render:()=>a`
    <u-breadcrumb>
      <u-breadcrumb-item href="#home">Home</u-breadcrumb-item>
      <u-breadcrumb-item href="#orders">Orders</u-breadcrumb-item>
      <u-breadcrumb-item>Order 42</u-breadcrumb-item>
    </u-breadcrumb>
    <u-breadcrumb dir="rtl" lang="ar" label="مسار التنقل" style="margin-block-start: 1rem">
      <u-breadcrumb-item href="#home">الرئيسية</u-breadcrumb-item>
      <u-breadcrumb-item>الطلبات</u-breadcrumb-item>
    </u-breadcrumb>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-breadcrumb`));await n.updateComplete;let r=n.querySelector(t(`u-breadcrumb-item:last-child`));await r.updateComplete,s(r.shadowRoot.querySelector(`[part~="link"]`).getAttribute(`aria-current`)).toBe(`page`)}}),u=[`Default`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Three levels: the last one is the current page, without a link."
      }
    }
  },
  render: () => html\`
    <u-breadcrumb>
      <u-breadcrumb-item href="#home">Home</u-breadcrumb-item>
      <u-breadcrumb-item href="#orders">Orders</u-breadcrumb-item>
      <u-breadcrumb-item>Order 42</u-breadcrumb-item>
    </u-breadcrumb>
    <u-breadcrumb dir="rtl" lang="ar" label="مسار التنقل" style="margin-block-start: 1rem">
      <u-breadcrumb-item href="#home">الرئيسية</u-breadcrumb-item>
      <u-breadcrumb-item>الطلبات</u-breadcrumb-item>
    </u-breadcrumb>
  \`,
  play: async ({
    canvasElement
  }) => {
    const breadcrumb = canvasElement.querySelector<Breadcrumb>(css("u-breadcrumb"))!;
    await breadcrumb.updateComplete;
    const last = breadcrumb.querySelector(css("u-breadcrumb-item:last-child"))!;
    await (last as Breadcrumb).updateComplete;
    expect(last.shadowRoot!.querySelector('[part~="link"]')!.getAttribute("aria-current")).toBe("page");
  }
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as Default,u as __namedExportsOrder};