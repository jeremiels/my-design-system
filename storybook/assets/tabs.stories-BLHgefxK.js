import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){let t=e.querySelector(n(`u-tabs`)),r=[...t.querySelectorAll(n(`u-tab`))],i=[...t.querySelectorAll(n(`u-tab-panel`))];return await Promise.all([t,...r,...i].map(e=>e.updateComplete)),await t.updateComplete,{tabs:t,tabList:r,panels:i}}var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),a(),i(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=c.meta({title:`Components/Tabs`,component:r(`tabs`),subcomponents:{Tab:r(`tab`),TabPanel:r(`tab-panel`)},tags:[`autodocs`],argTypes:{orientation:{control:{type:`select`},options:[`horizontal`,`vertical`]}},args:{value:`profile`,orientation:`horizontal`,label:`Account`},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-tabs` component shows one panel at a time, under a list of tabs. Its `u-tab` and `u-tab-panel` children share a `value`. The arrow keys move through the tabs and show their panels."}}}}),h=m.story({parameters:{docs:{description:{story:"Three tabs. A click or the arrow keys show another panel, and fire `change`."}}},render:e=>s`
    <u-tabs
      value=${t(e.value)}
      orientation=${t(e.orientation)}
      label=${t(e.label)}
    >
      <u-tab value="profile">Profile</u-tab>
      <u-tab value="security">Security</u-tab>
      <u-tab value="billing">Billing</u-tab>
      <u-tab-panel value="profile">Your name, your photo and your language.</u-tab-panel>
      <u-tab-panel value="security">Your password and your devices.</u-tab-panel>
      <u-tab-panel value="billing">Your plan and your invoices.</u-tab-panel>
    </u-tabs>
  `,play:async({canvasElement:e})=>{let{tabs:t,tabList:n,panels:r}=await l(e);u(t.shadowRoot.querySelector(`[part~="tablist"]`)).toHaveAccessibleName(`Account`);let i=d();t.addEventListener(`change`,i),await f.click(n[1]),u(t.value).toBe(`security`),u(i).toHaveBeenCalledOnce(),await p(()=>u(r.map(e=>e.hidden)).toEqual([!0,!1,!0]))}}),g=m.story({parameters:{docs:{description:{story:'`orientation="vertical"`: the tabs one below the other, ArrowUp and ArrowDown. A disabled tab is skipped.'}}},render:()=>s`
    <u-tabs value="general" orientation="vertical" label="Settings">
      <u-tab value="general">General</u-tab>
      <u-tab value="beta" disabled>Beta</u-tab>
      <u-tab value="privacy">Privacy</u-tab>
      <u-tab-panel value="general">The settings that apply everywhere.</u-tab-panel>
      <u-tab-panel value="beta">Features to try.</u-tab-panel>
      <u-tab-panel value="privacy">Who sees what.</u-tab-panel>
    </u-tabs>
  `,play:async({canvasElement:e})=>{let{tabList:t}=await l(e);u(t[1].getAttribute(`aria-disabled`)).toBe(`true`),u(t.map(e=>e.tabIndex)).toEqual([0,-1,-1])}}),_=m.story({parameters:{docs:{description:{story:`More tabs than the width holds: the list scrolls, and buttons at its edges scroll it for the pointer. Every tab stays in the list: the arrow keys bring it into view.`}}},render:()=>s`
    <div style="max-inline-size: 22rem">
      <u-tabs value="january" label="Months">
        ${[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`].map(e=>s`<u-tab value=${e.toLowerCase()}>${e}</u-tab>`)}
        ${[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`].map(e=>s`<u-tab-panel value=${e.toLowerCase()}>The report of ${e}.</u-tab-panel>`)}
      </u-tabs>
    </div>
  `,play:async({canvasElement:e})=>{let{tabs:t,tabList:n}=await l(e),r=t.shadowRoot;await p(()=>u(r.querySelector(`.scroll--end`)).not.toBeNull()),u(r.querySelector(`.scroll--start`)).toBeNull(),u(n).toHaveLength(8),await f.click(r.querySelector(`.scroll--end`)),await p(()=>u(r.querySelector(`.scroll--start`)).not.toBeNull())}}),v=[`Default`,`VerticalWithDisabled`,`Overflow`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Three tabs. A click or the arrow keys show another panel, and fire \`change\`."
      }
    }
  },
  render: args => html\`
    <u-tabs
      value=\${ifDefined(args.value)}
      orientation=\${ifDefined(args.orientation)}
      label=\${ifDefined(args.label)}
    >
      <u-tab value="profile">Profile</u-tab>
      <u-tab value="security">Security</u-tab>
      <u-tab value="billing">Billing</u-tab>
      <u-tab-panel value="profile">Your name, your photo and your language.</u-tab-panel>
      <u-tab-panel value="security">Your password and your devices.</u-tab-panel>
      <u-tab-panel value="billing">Your plan and your invoices.</u-tab-panel>
    </u-tabs>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      tabs,
      tabList,
      panels
    } = await tabsIn(canvasElement);
    expect(tabs.shadowRoot!.querySelector('[part~="tablist"]')).toHaveAccessibleName("Account");
    const onChange = fn();
    tabs.addEventListener("change", onChange);
    await userEvent.click(tabList[1]!);
    expect(tabs.value).toBe("security");
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(panels.map(panel => panel.hidden)).toEqual([true, false, true]));
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`orientation="vertical"\`: the tabs one below the other, ArrowUp and ArrowDown. A disabled tab is skipped.'
      }
    }
  },
  render: () => html\`
    <u-tabs value="general" orientation="vertical" label="Settings">
      <u-tab value="general">General</u-tab>
      <u-tab value="beta" disabled>Beta</u-tab>
      <u-tab value="privacy">Privacy</u-tab>
      <u-tab-panel value="general">The settings that apply everywhere.</u-tab-panel>
      <u-tab-panel value="beta">Features to try.</u-tab-panel>
      <u-tab-panel value="privacy">Who sees what.</u-tab-panel>
    </u-tabs>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      tabList
    } = await tabsIn(canvasElement);
    expect(tabList[1]!.getAttribute("aria-disabled")).toBe("true");
    expect(tabList.map(tab => tab.tabIndex)).toEqual([0, -1, -1]);
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "More tabs than the width holds: the list scrolls, and buttons at its edges scroll it for the pointer. Every tab stays in the list: the arrow keys bring it into view."
      }
    }
  },
  render: () => html\`
    <div style="max-inline-size: 22rem">
      <u-tabs value="january" label="Months">
        \${["January", "February", "March", "April", "May", "June", "July", "August"].map(month => html\`<u-tab value=\${month.toLowerCase()}>\${month}</u-tab>\`)}
        \${["January", "February", "March", "April", "May", "June", "July", "August"].map(month => html\`<u-tab-panel value=\${month.toLowerCase()}>The report of \${month}.</u-tab-panel>\`)}
      </u-tabs>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      tabs,
      tabList
    } = await tabsIn(canvasElement);
    const root = tabs.shadowRoot!;
    await waitFor(() => expect(root.querySelector(".scroll--end")).not.toBeNull());
    expect(root.querySelector(".scroll--start")).toBeNull();
    expect(tabList).toHaveLength(8);
    await userEvent.click(root.querySelector<HTMLElement>(".scroll--end")!);
    await waitFor(() => expect(root.querySelector(".scroll--start")).not.toBeNull());
  }
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{h as Default,_ as Overflow,g as VerticalWithDisabled,v as __namedExportsOrder};