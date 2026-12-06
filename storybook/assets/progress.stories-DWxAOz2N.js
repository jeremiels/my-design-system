import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";async function s(e){let n=e.querySelector(t(`u-progress`));return await n.updateComplete,{progress:n,track:n.shadowRoot.querySelector(`[part~="track"]`),indicator:n.shadowRoot.querySelector(`[part~="indicator"]`),value:n.shadowRoot.querySelector(`[part~="value"]`)}}var c,l,u,d,f,p;function m(){return(m=e((()=>{i(),r(),{expect:c}=__STORYBOOK_MODULE_TEST__,l=o.meta({title:`Components/Progress`,component:n(`progress`),tags:[`autodocs`],parameters:{docs:{description:{component:"The `u-progress` component shows how much of a task is done. Without `value`, as on a native `<progress>`, the task's length is unknown and the bar moves."}}}}),u=l.story({render:()=>a`<div lang="en"><u-progress label="Sending the file" value="40"></u-progress></div>`,play:async({canvasElement:e})=>{let{progress:t,track:n,indicator:r,value:i}=await s(e);c(n.getAttribute(`role`)).toBe(`progressbar`),c(n.getAttribute(`aria-valuenow`)).toBe(`40`),c(n.getAttribute(`aria-valuemax`)).toBe(`100`),c(n.getAttribute(`aria-valuetext`)).toBe(`40%`),c(i.textContent).toBe(`40%`);let a=r.getBoundingClientRect().width/n.clientWidth;c(a).toBeCloseTo(.4,1);let o=t.shadowRoot.getElementById(n.getAttribute(`aria-labelledby`));c(o.textContent).toBe(`Sending the file`)}}),d=l.story({parameters:{docs:{description:{story:"Without `value`: no share, no value, the bar moves."}}},render:()=>a`<u-progress label="Preparing the export"></u-progress>`,play:async({canvasElement:e})=>{let{track:t,indicator:n,value:r}=await s(e);c(t.hasAttribute(`aria-valuenow`)).toBe(!1),c(t.hasAttribute(`aria-valuetext`)).toBe(!1),c(r.textContent).toBe(``),c(getComputedStyle(n).animationName).toBe(`pass`)}}),f=l.story({parameters:{docs:{description:{story:"`valueMessage` writes the value, read and shown: here, files out of `max`, in the page's language."}}},render:()=>a`
    <u-progress
      label="Sending your documents"
      value="3"
      max="10"
      .valueMessage=${(e,t)=>`${e} files of ${t}`}
    ></u-progress>
  `,play:async({canvasElement:e})=>{let{track:t,value:n}=await s(e);c(t.getAttribute(`aria-valuetext`)).toBe(`3 files of 10`),c(n.textContent).toBe(`3 files of 10`)}}),p=[`Default`,`Indeterminate`,`ValueMessage`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`<div lang="en"><u-progress label="Sending the file" value="40"></u-progress></div>\`,
  play: async ({
    canvasElement
  }) => {
    const {
      progress,
      track,
      indicator,
      value
    } = await trackOf(canvasElement);
    expect(track.getAttribute("role")).toBe("progressbar");
    expect(track.getAttribute("aria-valuenow")).toBe("40");
    expect(track.getAttribute("aria-valuemax")).toBe("100");
    expect(track.getAttribute("aria-valuetext")).toBe("40%");
    expect(value.textContent).toBe("40%");
    const ratio = indicator.getBoundingClientRect().width / track.clientWidth;
    expect(ratio).toBeCloseTo(0.4, 1);
    // The bar is named by its visible label.
    const label = progress.shadowRoot!.getElementById(track.getAttribute("aria-labelledby")!)!;
    expect(label.textContent).toBe("Sending the file");
  }
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Without \`value\`: no share, no value, the bar moves."
      }
    }
  },
  render: () => html\`<u-progress label="Preparing the export"></u-progress>\`,
  play: async ({
    canvasElement
  }) => {
    const {
      track,
      indicator,
      value
    } = await trackOf(canvasElement);
    expect(track.hasAttribute("aria-valuenow")).toBe(false);
    expect(track.hasAttribute("aria-valuetext")).toBe(false);
    expect(value.textContent).toBe("");
    expect(getComputedStyle(indicator).animationName).toBe("pass");
  }
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`valueMessage\` writes the value, read and shown: here, files out of \`max\`, in the page's language."
      }
    }
  },
  render: () => html\`
    <u-progress
      label="Sending your documents"
      value="3"
      max="10"
      .valueMessage=\${(value: number, max: number) => \`\${value} files of \${max}\`}
    ></u-progress>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      track,
      value
    } = await trackOf(canvasElement);
    expect(track.getAttribute("aria-valuetext")).toBe("3 files of 10");
    expect(value.textContent).toBe("3 files of 10");
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{u as Default,d as Indeterminate,f as ValueMessage,p as __namedExportsOrder};