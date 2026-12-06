import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),r(),{expect:s,userEvent:c,waitFor:l}=__STORYBOOK_MODULE_TEST__,u=o.meta({title:`Components/Page`,component:n(`page`),subcomponents:{Header:n(`header`),Footer:n(`footer`),Notice:n(`notice`)},tags:[`autodocs`],parameters:{layout:`fullscreen`,a11y:{disable:!1,config:{rules:[{id:`region`,enabled:!0}]}},docs:{description:{component:`The layout of a page: a notice, its header, its navigation beside its content, and its footer, with their landmarks (ADR 0034). A skip link comes first: hidden until it has the focus, it moves the focus to the content. Narrower than the navigation plus the content's minimum, the navigation goes above the content.`}}}}),d=u.story({render:()=>a`
    <u-page>
      <u-notice slot="banner" variant="warning"
        >Warning: the requests of November close on the 30th.</u-notice
      >
      <u-header slot="header" service-name="Requests" tagline="The requests of the city" href="#">
        <u-link slot="actions" href="#help">Help</u-link>
        <u-button slot="actions" variant="neutral" appearance="outlined">Sign in</u-button>
      </u-header>
      <u-side-nav slot="navigation" label="Requests">
        <u-side-nav-item label="Dashboard" href="#dashboard"></u-side-nav-item>
        <u-side-nav-item label="Requests">
          <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
          <u-side-nav-item label="Closed" href="#closed"></u-side-nav-item>
        </u-side-nav-item>
      </u-side-nav>
      <h1>Received requests</h1>
      <p>Twelve requests wait for an answer.</p>
      <u-button>Review the first one</u-button>
      <u-footer slot="footer">
        The requests service of the city.
        <ul slot="links">
          <li><u-link href="#accessibility">Accessibility: partially compliant</u-link></li>
          <li><u-link href="#legal">Legal notice</u-link></li>
          <li><u-link href="#data">Personal data</u-link></li>
        </ul>
      </u-footer>
    </u-page>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-page`));await n.updateComplete,s(e.querySelector(t(`u-header`)).getAttribute(`role`)).toBe(`banner`),s(e.querySelector(t(`u-footer`)).getAttribute(`role`)).toBe(`contentinfo`);let r=n.shadowRoot.querySelector(`[part~="banner"]`);await l(()=>s(r.getAttribute(`role`)).toBe(`region`)),s(r.getAttribute(`aria-label`)).toBe(n.bannerLabel);let i=n.shadowRoot.querySelector(`main`),a=n.shadowRoot.querySelector(`[part~="skip-link"]`);s(n.shadowRoot.firstElementChild.contains(a)).toBe(!0),s(a.getBoundingClientRect().width).toBeLessThanOrEqual(1),a.focus(),s(a.getBoundingClientRect().width).toBeGreaterThan(1),await c.keyboard(`{Enter}`),await l(()=>s(n.shadowRoot.activeElement).toBe(i))}}),f=u.story({parameters:{docs:{description:{story:`On a narrow page, the navigation goes above the content: the layout wraps, without a media query.`}}},render:()=>a`
    <div style="inline-size: 22rem; border: 1px dashed">
      <u-page>
        <u-header slot="header" service-name="Requests" href="#"></u-header>
        <u-side-nav slot="navigation" label="Requests">
          <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
          <u-side-nav-item label="Closed" href="#closed"></u-side-nav-item>
        </u-side-nav>
        <h1>Received requests</h1>
      </u-page>
    </div>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-page`));await n.updateComplete;let r=e.querySelector(t(`u-side-nav`)).getBoundingClientRect(),i=n.shadowRoot.querySelector(`main`).getBoundingClientRect();s(i.top).toBeGreaterThanOrEqual(r.bottom),s(i.top-r.bottom).toBeLessThan(64)}}),p=[`Default`,`Narrow`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <u-page>
      <u-notice slot="banner" variant="warning"
        >Warning: the requests of November close on the 30th.</u-notice
      >
      <u-header slot="header" service-name="Requests" tagline="The requests of the city" href="#">
        <u-link slot="actions" href="#help">Help</u-link>
        <u-button slot="actions" variant="neutral" appearance="outlined">Sign in</u-button>
      </u-header>
      <u-side-nav slot="navigation" label="Requests">
        <u-side-nav-item label="Dashboard" href="#dashboard"></u-side-nav-item>
        <u-side-nav-item label="Requests">
          <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
          <u-side-nav-item label="Closed" href="#closed"></u-side-nav-item>
        </u-side-nav-item>
      </u-side-nav>
      <h1>Received requests</h1>
      <p>Twelve requests wait for an answer.</p>
      <u-button>Review the first one</u-button>
      <u-footer slot="footer">
        The requests service of the city.
        <ul slot="links">
          <li><u-link href="#accessibility">Accessibility: partially compliant</u-link></li>
          <li><u-link href="#legal">Legal notice</u-link></li>
          <li><u-link href="#data">Personal data</u-link></li>
        </ul>
      </u-footer>
    </u-page>
  \`,
  play: async ({
    canvasElement
  }) => {
    const page = canvasElement.querySelector<Page>(css("u-page"))!;
    await page.updateComplete;
    // The landmarks: banner, navigation, main, contentinfo.
    expect(canvasElement.querySelector(css("u-header"))!.getAttribute("role")).toBe("banner");
    expect(canvasElement.querySelector(css("u-footer"))!.getAttribute("role")).toBe("contentinfo");
    const banner = page.shadowRoot!.querySelector('[part~="banner"]')!;
    await waitFor(() => expect(banner.getAttribute("role")).toBe("region"));
    // Its name in the design system's language: a brand translates it.
    expect(banner.getAttribute("aria-label")).toBe(page.bannerLabel);
    const main = page.shadowRoot!.querySelector("main")!;
    // The skip link comes first, hidden until it has the focus.
    const skip = page.shadowRoot!.querySelector<HTMLAnchorElement>('[part~="skip-link"]')!;
    expect(page.shadowRoot!.firstElementChild!.contains(skip)).toBe(true);
    expect(skip.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    skip.focus();
    expect(skip.getBoundingClientRect().width).toBeGreaterThan(1);
    // It moves the focus to the content; page.test.ts presses Tab after it.
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(page.shadowRoot!.activeElement).toBe(main));
  }
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "On a narrow page, the navigation goes above the content: the layout wraps, without a media query."
      }
    }
  },
  render: () => html\`
    <div style="inline-size: 22rem; border: 1px dashed">
      <u-page>
        <u-header slot="header" service-name="Requests" href="#"></u-header>
        <u-side-nav slot="navigation" label="Requests">
          <u-side-nav-item label="Received" href="#received" current></u-side-nav-item>
          <u-side-nav-item label="Closed" href="#closed"></u-side-nav-item>
        </u-side-nav>
        <h1>Received requests</h1>
      </u-page>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const page = canvasElement.querySelector<Page>(css("u-page"))!;
    await page.updateComplete;
    const nav = canvasElement.querySelector(css("u-side-nav"))!.getBoundingClientRect();
    const main = page.shadowRoot!.querySelector("main")!.getBoundingClientRect();
    expect(main.top).toBeGreaterThanOrEqual(nav.bottom);
    // Right under it: the gap of the page, not the rest of its height.
    expect(main.top - nav.bottom).toBeLessThan(64);
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Default,f as Narrow,p as __namedExportsOrder};