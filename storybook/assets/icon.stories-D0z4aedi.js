import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";async function l(e){let t=[...e.querySelectorAll(n(`u-icon`))];return await Promise.all(t.map(e=>e.updateComplete)),t}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{o(),a(),i(),{expect:u}=__STORYBOOK_MODULE_TEST__,d=Object.keys(customElements.get(r(`icon`)).icons),f=c.meta({title:`Components/Icon`,component:r(`icon`),tags:[`autodocs`],argTypes:{name:{control:{type:`select`},options:d},label:{control:`text`}},args:{name:`information`},parameters:{docs:{description:{component:"The `u-icon` component displays an icon of `@unicorne/icons` by name. Each icon loads the first time it renders: a page downloads only the icons it shows. It takes the color of the text. Without `label`, it's decorative."}}}}),p=f.story({parameters:{docs:{description:{story:`A decorative icon: assistive technologies ignore it.`}}},render:e=>s`<u-icon name=${t(e.name)} label=${t(e.label)}></u-icon>`,play:async({canvasElement:e,args:t})=>{let[n]=await l(e),r=n.shadowRoot.querySelector(`[part~="icon"]`);u(r.querySelector(`svg`)).not.toBeNull(),t.label||(u(r.getAttribute(`aria-hidden`)).toBe(`true`),u(r.getAttribute(`role`)).toBeNull())}}),m=f.story({parameters:{docs:{description:{story:"An icon that carries meaning on its own: `label` gives it a role and a name."}}},args:{name:`success`,label:`Saved`},render:e=>s`<u-icon name=${t(e.name)} label=${t(e.label)}></u-icon>`,play:async({canvasElement:e})=>{let[t]=await l(e),n=t.shadowRoot.querySelector(`[part~="icon"]`);u(n.getAttribute(`role`)).toBe(`img`),u(n.getAttribute(`aria-label`)).toBe(`Saved`),u(n.hasAttribute(`aria-hidden`)).toBe(!1)}}),h=f.story({parameters:{docs:{description:{story:`Every icon of the set, with its name.`}}},render:()=>s`
    <ul
      style="display: grid; grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); gap: 1rem; padding: 0; list-style: none"
    >
      ${d.map(e=>s`
          <li style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem">
            <u-icon name=${e}></u-icon>
            <code>${e}</code>
          </li>
        `)}
    </ul>
  `,play:async({canvasElement:e})=>{let t=await l(e);u(t.map(e=>e.name)).toEqual(d);for(let e of t)u(e.shadowRoot.querySelector(`svg`),e.name).not.toBeNull()}}),g=f.story({parameters:{docs:{description:{story:"The application sets the size with the `--u-icon-size` token, and the color with `color`, as for text."}}},render:()=>s`
    <p style="color: var(--u-color-danger-text)">
      <u-icon name="danger" style="--u-icon-size: 2rem"></u-icon>
      Text in the same color
    </p>
  `,play:async({canvasElement:e})=>{let[t]=await l(e),n=t.shadowRoot.querySelector(`svg`);u(getComputedStyle(t).inlineSize).toBe(`32px`),u(getComputedStyle(n).inlineSize).toBe(`32px`),u(getComputedStyle(n).color).toBe(getComputedStyle(e.querySelector(`p`)).color)}}),_=[`Default`,`WithLabel`,`Gallery`,`SizeAndColor`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A decorative icon: assistive technologies ignore it."
      }
    }
  },
  render: args => html\`<u-icon name=\${ifDefined(args.name)} label=\${ifDefined(args.label)}></u-icon>\`,
  play: async ({
    canvasElement,
    args
  }) => {
    const [icon] = await rendered(canvasElement);
    const box = icon.shadowRoot!.querySelector('[part~="icon"]')!;
    expect(box.querySelector("svg")).not.toBeNull();
    if (!args.label) {
      expect(box.getAttribute("aria-hidden")).toBe("true");
      expect(box.getAttribute("role")).toBeNull();
    }
  }
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "An icon that carries meaning on its own: \`label\` gives it a role and a name."
      }
    }
  },
  args: {
    name: "success",
    label: "Saved"
  },
  render: args => html\`<u-icon name=\${ifDefined(args.name)} label=\${ifDefined(args.label)}></u-icon>\`,
  play: async ({
    canvasElement
  }) => {
    const [icon] = await rendered(canvasElement);
    const box = icon.shadowRoot!.querySelector('[part~="icon"]')!;
    expect(box.getAttribute("role")).toBe("img");
    expect(box.getAttribute("aria-label")).toBe("Saved");
    expect(box.hasAttribute("aria-hidden")).toBe(false);
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Every icon of the set, with its name."
      }
    }
  },
  render: () => html\`
    <ul
      style="display: grid; grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); gap: 1rem; padding: 0; list-style: none"
    >
      \${names.map(name => html\`
          <li style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem">
            <u-icon name=\${name}></u-icon>
            <code>\${name}</code>
          </li>
        \`)}
    </ul>
  \`,
  play: async ({
    canvasElement
  }) => {
    const icons = await rendered(canvasElement);
    expect(icons.map(icon => icon.name)).toEqual(names);
    for (const icon of icons) {
      expect(icon.shadowRoot!.querySelector("svg"), icon.name).not.toBeNull();
    }
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The application sets the size with the \`--u-icon-size\` token, and the color with \`color\`, as for text."
      }
    }
  },
  render: () => html\`
    <p style="color: var(--u-color-danger-text)">
      <u-icon name="danger" style="--u-icon-size: 2rem"></u-icon>
      Text in the same color
    </p>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [icon] = await rendered(canvasElement);
    const svg = icon.shadowRoot!.querySelector("svg")!;
    expect(getComputedStyle(icon).inlineSize).toBe("32px");
    expect(getComputedStyle(svg).inlineSize).toBe("32px");
    expect(getComputedStyle(svg).color).toBe(getComputedStyle(canvasElement.querySelector("p")!).color);
  }
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{p as Default,h as Gallery,g as SizeAndColor,m as WithLabel,_ as __namedExportsOrder,f as default};