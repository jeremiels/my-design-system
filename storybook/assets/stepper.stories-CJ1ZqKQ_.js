import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";async function s(e){let n=e.querySelector(t(`u-stepper`)),r=[...n.querySelectorAll(t(`u-step`))];return await n.updateComplete,await Promise.all(r.map(e=>e.updateComplete)),{stepper:n,steps:r}}var c,l,u,d,f;function p(){return(p=e((()=>{i(),r(),{expect:c}=__STORYBOOK_MODULE_TEST__,l=o.meta({title:`Components/Stepper`,component:n(`stepper`),subcomponents:{Step:n(`step`)},tags:[`autodocs`],parameters:{docs:{description:{component:"The `u-stepper` component shows the steps of a task, its `u-step` children, and the current one, `value`. The steps before it are complete. It doesn't navigate: the page's buttons do."}}}}),u=l.story({render:()=>a`
    <u-stepper label="Your request" value="address">
      <u-step value="identity">Identity</u-step>
      <u-step value="address">Address</u-step>
      <u-step value="documents">Documents</u-step>
      <u-step value="review">Review</u-step>
    </u-stepper>
  `,play:async({canvasElement:e})=>{let{stepper:t,steps:n}=await s(e);c(t.getAttribute(`role`)).toBe(`list`),c(n.map(e=>e.status)).toEqual([`complete`,`current`,`upcoming`,`upcoming`]),c(n[1].getAttribute(`aria-current`)).toBe(`step`),c(n[0].hasAttribute(`aria-current`)).toBe(!1),c(n[0].shadowRoot.textContent).toContain(n[0].completedLabel),t.value=`review`,await t.updateComplete,await Promise.all(n.map(e=>e.updateComplete)),c(n[3].getAttribute(`aria-current`)).toBe(`step`),c(n[2].status).toBe(`complete`)}}),d=l.story({parameters:{docs:{description:{story:'`orientation="vertical"`, for a narrow column: the bars along the labels.'}}},render:()=>a`
    <u-stepper
      label="Your request"
      value="documents"
      orientation="vertical"
      style="max-inline-size: 16rem"
    >
      <u-step value="identity">Identity</u-step>
      <u-step value="address">Address</u-step>
      <u-step value="documents">Supporting documents</u-step>
    </u-stepper>
  `,play:async({canvasElement:e})=>{let{steps:t}=await s(e),[n,r]=t.map(e=>e.getBoundingClientRect());c(r.top).toBeGreaterThanOrEqual(n.bottom),c(t.every(e=>e.orientation===`vertical`)).toBe(!0)}}),f=[`Default`,`Vertical`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <u-stepper label="Your request" value="address">
      <u-step value="identity">Identity</u-step>
      <u-step value="address">Address</u-step>
      <u-step value="documents">Documents</u-step>
      <u-step value="review">Review</u-step>
    </u-stepper>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      stepper,
      steps
    } = await stepsIn(canvasElement);
    expect(stepper.getAttribute("role")).toBe("list");
    expect(steps.map(step => step.status)).toEqual(["complete", "current", "upcoming", "upcoming"]);
    expect(steps[1]!.getAttribute("aria-current")).toBe("step");
    expect(steps[0]!.hasAttribute("aria-current")).toBe(false);
    // A complete step says it in words, not by its color alone.
    expect(steps[0]!.shadowRoot!.textContent).toContain(steps[0]!.completedLabel);
    stepper.value = "review";
    await stepper.updateComplete;
    await Promise.all(steps.map(step => step.updateComplete));
    expect(steps[3]!.getAttribute("aria-current")).toBe("step");
    expect(steps[2]!.status).toBe("complete");
  }
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`orientation="vertical"\`, for a narrow column: the bars along the labels.'
      }
    }
  },
  render: () => html\`
    <u-stepper
      label="Your request"
      value="documents"
      orientation="vertical"
      style="max-inline-size: 16rem"
    >
      <u-step value="identity">Identity</u-step>
      <u-step value="address">Address</u-step>
      <u-step value="documents">Supporting documents</u-step>
    </u-stepper>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      steps
    } = await stepsIn(canvasElement);
    const [first, second] = steps.map(step => step.getBoundingClientRect());
    expect(second!.top).toBeGreaterThanOrEqual(first!.bottom);
    expect(steps.every(step => step.orientation === "vertical")).toBe(true);
  }
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{u as Default,d as Vertical,f as __namedExportsOrder};