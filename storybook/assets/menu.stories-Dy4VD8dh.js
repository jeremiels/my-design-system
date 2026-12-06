import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){let t=e.querySelector(n(`u-menu`)),r=[...t.querySelectorAll(n(`u-menu-item`))];await Promise.all([t,...r].map(e=>e.updateComplete));let i=t.shadowRoot.querySelector(`[part~="trigger"]`);return await i.updateComplete,{menu:t,items:r,trigger:i,control:i.shadowRoot.querySelector(`button`),popup:t.shadowRoot.querySelector(`[part~="menu"]`)}}async function u(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{o(),a(),i(),{expect:d,fn:f,userEvent:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=c.meta({title:`Components/Menu`,component:r(`menu`),subcomponents:{MenuItem:r(`menu-item`)},tags:[`autodocs`],argTypes:{disabled:{control:`boolean`}},args:{label:`Actions`,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-menu` component is a button that opens a list of actions, its `u-menu-item` children. The arrow keys move between the items; Enter, Space or a click fires the item's `click` and closes the menu. Each opening and closing fires `u-toggle`, with its `reason`."}}}}),g=h.story({parameters:{docs:{description:{story:"A menu of three actions. A click on an item fires its `click` and closes the menu."}}},render:e=>s`
    <u-menu label=${t(e.label)} ?disabled=${e.disabled}>
      <u-menu-item value="rename">Rename</u-menu-item>
      <u-menu-item value="duplicate">Duplicate</u-menu-item>
      <u-menu-item value="delete">Delete</u-menu-item>
    </u-menu>
  `,play:async({canvasElement:e})=>{let{menu:t,items:n,trigger:r,control:i,popup:a}=await l(e);await d(i).toHaveAccessibleName(`Actions`);let o=f();n[1].addEventListener(`click`,o),await p.click(r),await m(()=>d(a.matches(`:popover-open`)).toBe(!0)),await p.click(n[1]),d(o).toHaveBeenCalledOnce(),await m(()=>d(t.open).toBe(!1)),await u(a)}}),_=h.story({parameters:{docs:{description:{story:`The menu open, its first item focused. A disabled item is skipped by the keys.`}}},render:()=>s`
    <u-menu label="Order 42">
      <u-menu-item value="track">Track the parcel</u-menu-item>
      <u-menu-item value="invoice" disabled>Download the invoice</u-menu-item>
      <u-menu-item value="cancel">Cancel the order</u-menu-item>
    </u-menu>
  `,play:async({canvasElement:e})=>{let{items:t,trigger:n,control:r,popup:i}=await l(e);n.focus(),await p.keyboard(`{ArrowDown}`),await m(()=>d(i.matches(`:popover-open`)).toBe(!0)),await m(()=>d(r.getAttribute(`aria-expanded`)).toBe(`true`)),d(t[1].getAttribute(`aria-disabled`)).toBe(`true`),await u(i)}}),v=h.story({parameters:{docs:{description:{story:'Items of `type="checkbox"` toggle, items of `type="radio"` and the same `name` form a group: `menuitemcheckbox`, `menuitemradio` and `aria-checked`. Space checks an item and keeps the menu open; a click or Enter checks it and closes the menu. Each change fires `change` from the item.'}}},render:()=>s`
    <u-menu label="View">
      <u-menu-item type="checkbox" value="grid" checked>Show the grid</u-menu-item>
      <u-menu-item type="checkbox" value="rulers">Show the rulers</u-menu-item>
      <u-menu-item type="radio" name="size" value="small">Small icons</u-menu-item>
      <u-menu-item type="radio" name="size" value="large" checked>Large icons</u-menu-item>
      <u-menu-item value="reset">Reset the view</u-menu-item>
    </u-menu>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-menu`));await t.updateComplete;let r=[...t.querySelectorAll(n(`u-menu-item`))];await Promise.all(r.map(e=>e.updateComplete)),d(r.map(e=>e.getAttribute(`role`))).toEqual([`menuitemcheckbox`,`menuitemcheckbox`,`menuitemradio`,`menuitemradio`,`menuitem`]);let i=f();t.addEventListener(`change`,i);let a=t.shadowRoot.querySelector(`[part~="trigger"]`);await p.click(a.shadowRoot.querySelector(`button`)),await m(()=>d(t.open).toBe(!0)),await p.click(r[1]),d(r[1].checked).toBe(!0),d(i).toHaveBeenCalledOnce(),await m(()=>d(t.open).toBe(!1))}}),y=[`Default`,`Open`,`Choices`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A menu of three actions. A click on an item fires its \`click\` and closes the menu."
      }
    }
  },
  render: args => html\`
    <u-menu label=\${ifDefined(args.label)} ?disabled=\${args.disabled}>
      <u-menu-item value="rename">Rename</u-menu-item>
      <u-menu-item value="duplicate">Duplicate</u-menu-item>
      <u-menu-item value="delete">Delete</u-menu-item>
    </u-menu>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      menu,
      items,
      trigger,
      control,
      popup
    } = await menuIn(canvasElement);
    await expect(control).toHaveAccessibleName("Actions");
    const onClick = fn();
    items[1]!.addEventListener("click", onClick);
    await userEvent.click(trigger);
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await userEvent.click(items[1]!);
    expect(onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(menu.open).toBe(false));
    await popupSettled(popup);
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The menu open, its first item focused. A disabled item is skipped by the keys."
      }
    }
  },
  render: () => html\`
    <u-menu label="Order 42">
      <u-menu-item value="track">Track the parcel</u-menu-item>
      <u-menu-item value="invoice" disabled>Download the invoice</u-menu-item>
      <u-menu-item value="cancel">Cancel the order</u-menu-item>
    </u-menu>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      items,
      trigger,
      control,
      popup
    } = await menuIn(canvasElement);
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await waitFor(() => expect(control.getAttribute("aria-expanded")).toBe("true"));
    expect(items[1]!.getAttribute("aria-disabled")).toBe("true");
    await popupSettled(popup);
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'Items of \`type="checkbox"\` toggle, items of \`type="radio"\` and the same \`name\` form a group: \`menuitemcheckbox\`, \`menuitemradio\` and \`aria-checked\`. Space checks an item and keeps the menu open; a click or Enter checks it and closes the menu. Each change fires \`change\` from the item.'
      }
    }
  },
  render: () => html\`
    <u-menu label="View">
      <u-menu-item type="checkbox" value="grid" checked>Show the grid</u-menu-item>
      <u-menu-item type="checkbox" value="rulers">Show the rulers</u-menu-item>
      <u-menu-item type="radio" name="size" value="small">Small icons</u-menu-item>
      <u-menu-item type="radio" name="size" value="large" checked>Large icons</u-menu-item>
      <u-menu-item value="reset">Reset the view</u-menu-item>
    </u-menu>
  \`,
  play: async ({
    canvasElement
  }) => {
    const menu = canvasElement.querySelector<Menu>(css("u-menu"))!;
    await menu.updateComplete;
    const items = [...menu.querySelectorAll<MenuItem>(css("u-menu-item"))];
    await Promise.all(items.map(item => item.updateComplete));
    expect(items.map(item => item.getAttribute("role"))).toEqual(["menuitemcheckbox", "menuitemcheckbox", "menuitemradio", "menuitemradio", "menuitem"]);
    const onChange = fn();
    menu.addEventListener("change", onChange);
    const trigger = menu.shadowRoot!.querySelector<Button>('[part~="trigger"]')!;
    await userEvent.click(trigger.shadowRoot!.querySelector("button")!);
    await waitFor(() => expect(menu.open).toBe(true));
    await userEvent.click(items[1]!);
    expect(items[1]!.checked).toBe(true);
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(menu.open).toBe(false));
  }
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{v as Choices,g as Default,_ as Open,y as __namedExportsOrder};