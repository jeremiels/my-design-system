import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),r(),{expect:s,fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u=o.meta({title:`Components/Pagination`,component:n(`pagination`),tags:[`autodocs`],args:{page:6,pages:12},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-pagination` component moves through the pages of a list. It shows the first and last pages, the current one and its neighbours. A click sets `page` and fires `change`; a live region announces the new page."}}}}),d=u.story({parameters:{docs:{description:{story:`Page 6 of 12. The gaps stand for the pages left out.`}}},render:e=>a`<u-pagination page=${e.page} pages=${e.pages}></u-pagination>`,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-pagination`));await n.updateComplete;let r=c();n.addEventListener(`change`,r);let i=n.shadowRoot.querySelector(`.button--next`);await i.updateComplete,await s(i.shadowRoot.querySelector(`button`)).toHaveAccessibleName(n.nextPageLabel),await l.click(i),s(n.page).toBe(7),s(r).toHaveBeenCalledOnce()}}),f=u.story({parameters:{docs:{description:{story:"On the first page, the previous button is disabled; with few pages, they all show. Several paginations on a page each have their own `label`."}}},render:()=>a`
    <div style="display: grid; gap: 1rem">
      <u-pagination page="1" pages="20" label="Pages of the results"></u-pagination>
      <u-pagination page="3" pages="4" label="Pages of the orders"></u-pagination>
      <u-pagination page="2" pages="5" dir="rtl" lang="ar" label="ترقيم الصفحات"></u-pagination>
    </div>
  `,play:async({canvasElement:e})=>{let[n]=[...e.querySelectorAll(t(`u-pagination`))];await n.updateComplete,s(n.shadowRoot.querySelector(`.button--previous`).disabled).toBe(!0)}}),p=[`Default`,`Ends`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Page 6 of 12. The gaps stand for the pages left out."
      }
    }
  },
  render: args => html\`<u-pagination page=\${args.page} pages=\${args.pages}></u-pagination>\`,
  play: async ({
    canvasElement
  }) => {
    const pagination = canvasElement.querySelector<Pagination>(css("u-pagination"))!;
    await pagination.updateComplete;
    const onChange = fn();
    pagination.addEventListener("change", onChange);
    // Its buttons are \`u-button\` elements; the native control carries the name.
    const next = pagination.shadowRoot!.querySelector<Button>(".button--next")!;
    await next.updateComplete;
    await expect(next.shadowRoot!.querySelector("button")!).toHaveAccessibleName(pagination.nextPageLabel);
    await userEvent.click(next);
    expect(pagination.page).toBe(7);
    expect(onChange).toHaveBeenCalledOnce();
  }
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "On the first page, the previous button is disabled; with few pages, they all show. Several paginations on a page each have their own \`label\`."
      }
    }
  },
  render: () => html\`
    <div style="display: grid; gap: 1rem">
      <u-pagination page="1" pages="20" label="Pages of the results"></u-pagination>
      <u-pagination page="3" pages="4" label="Pages of the orders"></u-pagination>
      <u-pagination page="2" pages="5" dir="rtl" lang="ar" label="ترقيم الصفحات"></u-pagination>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [first] = [...canvasElement.querySelectorAll<Pagination>(css("u-pagination"))];
    await first!.updateComplete;
    expect(first!.shadowRoot!.querySelector<HTMLButtonElement>(".button--previous")!.disabled).toBe(true);
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Default,f as Ends,p as __namedExportsOrder};