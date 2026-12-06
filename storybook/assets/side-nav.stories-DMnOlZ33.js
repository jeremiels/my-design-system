import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),r(),{expect:s,fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u=o.meta({title:`Components/Side nav`,component:n(`side-nav`),subcomponents:{SideNavItem:n(`side-nav-item`)},tags:[`autodocs`],parameters:{a11y:{disable:!1},docs:{description:{component:"The pages of a section, beside the content: links in a list, and groups that open and close with a button (`aria-expanded`), as in the DSFR (ADR 0034). The item of the current page has `current`; the groups around it open."}}}}),d=()=>[...document.querySelectorAll(t(`u-side-nav-item`))],f=u.story({render:()=>a`
    <u-side-nav label="Requests" style="max-inline-size: 16rem">
      <u-side-nav-item label="Dashboard" href="#dashboard"></u-side-nav-item>
      <u-side-nav-item label="Requests">
        <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
        <u-side-nav-item label="Under review" href="#review"></u-side-nav-item>
        <u-side-nav-item label="Closed" href="#closed"></u-side-nav-item>
      </u-side-nav-item>
      <u-side-nav-item label="Reports">
        <u-side-nav-item label="Monthly" href="#monthly"></u-side-nav-item>
        <u-side-nav-item label="Yearly" href="#yearly"></u-side-nav-item>
      </u-side-nav-item>
      <u-side-nav-item label="Settings" href="#settings"></u-side-nav-item>
    </u-side-nav>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-side-nav`));await n.updateComplete,await Promise.all(d().map(e=>e.updateComplete));let[,r,i,,,a]=d();await s(n.shadowRoot.querySelector(`nav`)).toHaveAccessibleName(`Requests`),s(i.shadowRoot.querySelector(`a`).getAttribute(`aria-current`)).toBe(`page`);let o=e=>e.shadowRoot.querySelector(`button`);s(r.expanded).toBe(!0),s(o(r).getAttribute(`aria-current`)).toBe(`true`),s(o(r).getAttribute(`aria-expanded`)).toBe(`true`),s(a.expanded).toBe(!1);let u=c();a.addEventListener(`toggle`,u),o(a).focus(),await l.keyboard(`{Enter}`),await a.updateComplete,s(o(a).getAttribute(`aria-expanded`)).toBe(`true`),s(a.shadowRoot.querySelector(`[part~="group"]`).hidden).toBe(!1),s(u).toHaveBeenCalledOnce()}}),p=[`Default`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <u-side-nav label="Requests" style="max-inline-size: 16rem">
      <u-side-nav-item label="Dashboard" href="#dashboard"></u-side-nav-item>
      <u-side-nav-item label="Requests">
        <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
        <u-side-nav-item label="Under review" href="#review"></u-side-nav-item>
        <u-side-nav-item label="Closed" href="#closed"></u-side-nav-item>
      </u-side-nav-item>
      <u-side-nav-item label="Reports">
        <u-side-nav-item label="Monthly" href="#monthly"></u-side-nav-item>
        <u-side-nav-item label="Yearly" href="#yearly"></u-side-nav-item>
      </u-side-nav-item>
      <u-side-nav-item label="Settings" href="#settings"></u-side-nav-item>
    </u-side-nav>
  \`,
  play: async ({
    canvasElement
  }) => {
    const nav = canvasElement.querySelector<SideNav>(css("u-side-nav"))!;
    await nav.updateComplete;
    await Promise.all(items().map(item => item.updateComplete));
    const [, requests, received,,, reports] = items();
    // The landmark, named by \`label\`.
    await expect(nav.shadowRoot!.querySelector("nav")!).toHaveAccessibleName("Requests");
    // The current page: its link, and its group open around it.
    expect(received!.shadowRoot!.querySelector("a")!.getAttribute("aria-current")).toBe("page");
    const toggle = (item: SideNavItem) => item.shadowRoot!.querySelector("button")!;
    expect(requests!.expanded).toBe(true);
    expect(toggle(requests!).getAttribute("aria-current")).toBe("true");
    expect(toggle(requests!).getAttribute("aria-expanded")).toBe("true");
    // Another group opens with its button.
    expect(reports!.expanded).toBe(false);
    const onToggle = fn();
    reports!.addEventListener("toggle", onToggle);
    toggle(reports!).focus();
    await userEvent.keyboard("{Enter}");
    await reports!.updateComplete;
    expect(toggle(reports!).getAttribute("aria-expanded")).toBe("true");
    expect(reports!.shadowRoot!.querySelector<HTMLElement>('[part~="group"]')!.hidden).toBe(false);
    expect(onToggle).toHaveBeenCalledOnce();
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as Default,p as __namedExportsOrder};