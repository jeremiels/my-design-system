import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,h as r,l as i,m as a,n as o,p as s,r as c}from"./iframe-Dk-EjHG6.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{o(),a(),i(),{expect:l,fn:u,userEvent:d}=__STORYBOOK_MODULE_TEST__,f=c.meta({title:`Components/Button`,component:r(`button`),tags:[`autodocs`],argTypes:{size:{control:{type:`select`},options:[`small`,`medium`,`large`],defaultValue:`medium`},variant:{control:{type:`select`},options:[`primary`,`secondary`,`neutral`,`success`,`danger`,`warning`,`information`]},appearance:{control:{type:`select`},options:[`filled`,`outlined`,`plain`]},disabled:{control:`boolean`},loading:{control:`boolean`},slot:{control:`text`}},args:{size:`medium`,variant:`primary`,appearance:`filled`,disabled:!1,loading:!1,slot:`Button`},parameters:{a11y:{disable:!1},docs:{description:{component:"A button that triggers an action or submits a form. Its `variant` sets its colors, its `appearance` how they paint it (`filled`, `outlined`, `plain`), its `size` its size. It is also the building block of the other components: the close button of a modal, the pages of a pagination, the trigger of a menu are `u-button` elements (ADR 0031)."}}}}),p=f.story({parameters:{docs:{description:{story:`The default button with customizable size, variant, and disabled state.`}}},render:e=>s`
    <u-button
      size="${t(e.size)}"
      variant="${t(e.variant)}"
      appearance="${t(e.appearance)}"
      ?disabled="${e.disabled}"
      ?loading="${e.loading}"
      >${e.slot}</u-button
    >
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-button`));await t.updateComplete;let r=t.shadowRoot.querySelector(`button`);t.focus(),l(t.shadowRoot.activeElement).toBe(r);let i=u();t.addEventListener(`click`,i),await d.click(r),l(i).toHaveBeenCalledOnce()}}),m=f.story({parameters:{docs:{description:{story:`Buttons in different sizes: small, medium, and large.`},canvas:{sourceState:`shown`}}},render:()=>s`
    <u-button size="small">Small</u-button>
    <u-button size="medium">Medium</u-button>
    <u-button size="large">Large</u-button>
  `}),h=f.story({parameters:{docs:{description:{story:`Buttons in different variants: primary, secondary, neutral, success, danger, warning, and information.`},canvas:{sourceState:`shown`}}},render:()=>s`
    <u-button variant="primary">Primary</u-button>
    <u-button variant="secondary">Secondary</u-button>
    <u-button variant="neutral">Neutral</u-button>
    <u-button variant="success">Success</u-button>
    <u-button variant="danger">Danger</u-button>
    <u-button variant="warning">Warning</u-button>
    <u-button variant="information">Information</u-button>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-button`))];await Promise.all(t.map(e=>e.updateComplete));let r=t.map(e=>{l(e.shadowRoot.adoptedStyleSheets.length).toBeGreaterThanOrEqual(4),l(e.shadowRoot.querySelector(`style`)).toBeNull();let t=e.shadowRoot.querySelector(`.button`);return l(getComputedStyle(t).display).toBe(`inline-grid`),getComputedStyle(t).backgroundColor});l(new Set(r).size).toBe(t.length)}}),g=[`primary`,`secondary`,`neutral`,`success`,`danger`,`warning`,`information`],_=f.story({parameters:{docs:{description:{story:"Each variant in each appearance: `filled`, `outlined` (a border in the variant's color, no fill) and `plain` (the variant's color on the text only). Every appearance keeps the same size."}}},render:()=>s`
    ${[`filled`,`outlined`,`plain`].map(e=>s`
        <p>
          ${g.map(t=>s`<u-button variant=${t} appearance=${e}>${t}</u-button> `)}
        </p>
      `)}
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-button`))];await Promise.all(t.map(e=>e.updateComplete));let r=e=>e.shadowRoot.querySelector(`.button`),i=t.filter(e=>e.appearance===`filled`),a=t.filter(e=>e.appearance===`outlined`),o=t.filter(e=>e.appearance===`plain`);for(let e of[...a,...o])l(getComputedStyle(r(e)).backgroundColor).toBe(`rgba(0, 0, 0, 0)`);for(let e of a)l(getComputedStyle(r(e)).borderTopColor).not.toBe(`rgba(0, 0, 0, 0)`);l(new Set(o.map(e=>getComputedStyle(r(e)).color)).size).toBe(g.length);let s=new Set(t.map(e=>e.getBoundingClientRect().height));l(s.size).toBe(1),l(i).toHaveLength(g.length)}}),v=f.story({parameters:{docs:{description:{story:"A button whose content is an icon gets its accessible name from `label`. It is square."},canvas:{sourceState:`shown`}}},render:()=>s`
    <u-button variant="neutral" appearance="plain" label="Close"
      ><u-icon name="close"></u-icon
    ></u-button>
    <u-button variant="danger" appearance="outlined" label="Delete"
      ><u-icon name="danger"></u-icon
    ></u-button>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-button`))];await Promise.all(t.map(e=>e.updateComplete));let r=t[0].shadowRoot.querySelector(`button`);await l(r).toHaveAccessibleName(`Close`);for(let e of t){let{width:t,height:n}=e.getBoundingClientRect();l(Math.round(t)).toBe(Math.round(n))}}}),y=f.story({parameters:{docs:{description:{story:"While its action runs, a `loading` button shows a spinner over its label and ignores clicks, but keeps the focus and its name. Announce the end of the action in a live region."}}},render:()=>s`<u-button loading>Save</u-button>`,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-button`));await t.updateComplete;let r=t.shadowRoot.querySelector(`button`);l(t.shadowRoot.querySelector(`[part~="spinner"]`)).not.toBeNull(),l(r.getAttribute(`aria-disabled`)).toBe(`true`),await l(r).toHaveAccessibleName(`Save`);let i=u();t.addEventListener(`click`,i),await d.click(r),l(i).not.toHaveBeenCalled(),t.focus(),l(t.shadowRoot.activeElement).toBe(r)}}),b=f.story({parameters:{docs:{description:{story:"The trigger of a popup: `popup` gives its kind (`aria-haspopup`), `expanded` says whether it is open (`aria-expanded`), and `current` marks the item of a set the button stands for (`aria-current`). `menu` and `popover` render their trigger this way."}}},render:()=>s`
    <u-button variant="neutral" appearance="outlined" popup="menu">Actions</u-button>
    <u-button variant="neutral" appearance="outlined" popup="dialog" expanded>Shipping</u-button>
    <u-button tabindex="-1" variant="neutral" appearance="plain">Pointer only</u-button>
  `,play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(n(`u-button`))];await Promise.all(t.map(e=>e.updateComplete));let[r,i,a]=t.map(e=>e.shadowRoot.querySelector(`button`));l(r.getAttribute(`aria-haspopup`)).toBe(`menu`),l(r.getAttribute(`aria-expanded`)).toBe(`false`),l(i.getAttribute(`aria-expanded`)).toBe(`true`),l(a.tabIndex).toBe(-1)}}),x=f.story({parameters:{docs:{description:{story:"A button that shows or hides a part of the page, the disclosure pattern: `expandable` gives it `aria-expanded`, from `expanded`. The application changes `expanded` and the part on `click`. A button that stays pressed is a `toggle-button`."}}},render:()=>s`
    <u-button
      variant="neutral"
      appearance="outlined"
      expandable
      @click=${e=>{let t=e.currentTarget;t.expanded=!t.expanded,t.nextElementSibling.hidden=!t.expanded}}
      >Filters</u-button
    >
    <p hidden>Status, date and amount.</p>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-button`));await t.updateComplete;let r=t.shadowRoot.querySelector(`button`),i=e.querySelector(`p`);l(r.getAttribute(`aria-expanded`)).toBe(`false`),l(r.hasAttribute(`aria-haspopup`)).toBe(!1),await d.click(r),await t.updateComplete,l(r.getAttribute(`aria-expanded`)).toBe(`true`),l(i.hidden).toBe(!1)}}),S=f.story({parameters:{docs:{description:{story:`Buttons in disabled state.`},canvas:{sourceState:`shown`}}},render:()=>s`
    <u-button disabled>Disabled</u-button>
    <u-button variant="secondary" disabled>Disabled Secondary</u-button>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-button`));await t.updateComplete;let r=u();t.addEventListener(`click`,r),t.shadowRoot.querySelector(`.button`).click(),l(r).not.toHaveBeenCalled(),l(t.getAttribute(`aria-disabled`)).toBe(`true`)}}),C=f.story({parameters:{docs:{description:{story:'With `type="submit"`, the button submits its ancestor form through ElementInternals — a button rendered in shadow DOM has no form owner otherwise.'}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <u-button type="submit">Submit</u-button>
    </form>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-button`));await t.updateComplete;let r=u();e.querySelector(`form`).addEventListener(`submit`,r),await d.click(t.shadowRoot.querySelector(`.button`)),l(r).toHaveBeenCalledOnce()}}),w=f.story({parameters:{docs:{description:{story:"Inside a `<fieldset disabled>`, the button is disabled like a native one: it neither clicks nor submits its form."}}},render:()=>s`
    <form @submit=${e=>e.preventDefault()}>
      <fieldset disabled>
        <legend>Disabled fieldset</legend>
        <u-button type="submit">Submit</u-button>
      </fieldset>
    </form>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(n(`u-button`));await t.updateComplete;let r=u();e.querySelector(`form`).addEventListener(`submit`,r),t.shadowRoot.querySelector(`button`).click(),l(r).not.toHaveBeenCalled(),l(t.matches(`:disabled`)).toBe(!0),l(t.shadowRoot.querySelector(`button`).disabled).toBe(!0)}}),T=[`Default`,`Sizes`,`Variants`,`Appearances`,`IconOnly`,`Loading`,`PopupTrigger`,`Disclosure`,`Disabled`,`SubmitsForm`,`InDisabledFieldset`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The default button with customizable size, variant, and disabled state."
      }
    }
  },
  render: args => html\`
    <u-button
      size="\${ifDefined(args.size)}"
      variant="\${ifDefined(args.variant)}"
      appearance="\${ifDefined(args.appearance)}"
      ?disabled="\${args.disabled}"
      ?loading="\${args.loading}"
      >\${args.slot}</u-button
    >
  \`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<Button>(css("u-button"))!;
    await button.updateComplete;
    const inner = button.shadowRoot!.querySelector("button")!;
    // Focus is delegated to the native <button>: focus() and autofocus work on the host.
    button.focus();
    expect(button.shadowRoot!.activeElement).toBe(inner);
    // Its native click is the button's event: it reaches the host.
    const onClick = fn();
    button.addEventListener("click", onClick);
    await userEvent.click(inner);
    expect(onClick).toHaveBeenCalledOnce();
  }
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Buttons in different sizes: small, medium, and large."
      },
      canvas: {
        sourceState: "shown"
      }
    }
  },
  render: () => html\`
    <u-button size="small">Small</u-button>
    <u-button size="medium">Medium</u-button>
    <u-button size="large">Large</u-button>
  \`
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Buttons in different variants: primary, secondary, neutral, success, danger, warning, and information."
      },
      canvas: {
        sourceState: "shown"
      }
    }
  },
  render: () => html\`
    <u-button variant="primary">Primary</u-button>
    <u-button variant="secondary">Secondary</u-button>
    <u-button variant="neutral">Neutral</u-button>
    <u-button variant="success">Success</u-button>
    <u-button variant="danger">Danger</u-button>
    <u-button variant="warning">Warning</u-button>
    <u-button variant="information">Information</u-button>
  \`,
  play: async ({
    canvasElement
  }) => {
    const buttons = [...canvasElement.querySelectorAll<Button>(css("u-button"))];
    await Promise.all(buttons.map(button => button.updateComplete));
    const backgrounds = buttons.map(button => {
      // Base, disabled-mixin, generated tokens and button sheets (CSS module
      // scripts), all adopted, and those a design system's button adds.
      expect(button.shadowRoot!.adoptedStyleSheets.length).toBeGreaterThanOrEqual(4);
      expect(button.shadowRoot!.querySelector("style")).toBeNull();
      const inner = button.shadowRoot!.querySelector(".button")!;
      expect(getComputedStyle(inner).display).toBe("inline-grid");
      return getComputedStyle(inner).backgroundColor;
    });
    // Each variant resolves to its own semantic token.
    expect(new Set(backgrounds).size).toBe(buttons.length);
  }
})`,...h.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Each variant in each appearance: \`filled\`, \`outlined\` (a border in the variant's color, no fill) and \`plain\` (the variant's color on the text only). Every appearance keeps the same size."
      }
    }
  },
  render: () => html\`
    \${["filled", "outlined", "plain"].map(appearance => html\`
        <p>
          \${VARIANTS.map(variant => html\`<u-button variant=\${variant} appearance=\${appearance}>\${variant}</u-button> \`)}
        </p>
      \`)}
  \`,
  play: async ({
    canvasElement
  }) => {
    const buttons = [...canvasElement.querySelectorAll<Button>(css("u-button"))];
    await Promise.all(buttons.map(button => button.updateComplete));
    const inner = (button: Button) => button.shadowRoot!.querySelector(".button")!;
    const filled = buttons.filter(button => button.appearance === "filled");
    const outlined = buttons.filter(button => button.appearance === "outlined");
    const plain = buttons.filter(button => button.appearance === "plain");
    // Outlined and plain have no fill; outlined draws its border in the variant's color.
    for (const button of [...outlined, ...plain]) {
      expect(getComputedStyle(inner(button)).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    }
    for (const button of outlined) {
      expect(getComputedStyle(inner(button)).borderTopColor).not.toBe("rgba(0, 0, 0, 0)");
    }
    // The variant still sets the color of an outlined or plain button.
    expect(new Set(plain.map(button => getComputedStyle(inner(button)).color)).size).toBe(VARIANTS.length);
    // One size for the three appearances.
    const heights = new Set(buttons.map(button => button.getBoundingClientRect().height));
    expect(heights.size).toBe(1);
    expect(filled).toHaveLength(VARIANTS.length);
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A button whose content is an icon gets its accessible name from \`label\`. It is square."
      },
      canvas: {
        sourceState: "shown"
      }
    }
  },
  render: () => html\`
    <u-button variant="neutral" appearance="plain" label="Close"
      ><u-icon name="close"></u-icon
    ></u-button>
    <u-button variant="danger" appearance="outlined" label="Delete"
      ><u-icon name="danger"></u-icon
    ></u-button>
  \`,
  play: async ({
    canvasElement
  }) => {
    const buttons = [...canvasElement.querySelectorAll<Button>(css("u-button"))];
    await Promise.all(buttons.map(button => button.updateComplete));
    const close = buttons[0]!.shadowRoot!.querySelector("button")!;
    await expect(close).toHaveAccessibleName("Close");
    for (const button of buttons) {
      const {
        width,
        height
      } = button.getBoundingClientRect();
      expect(Math.round(width)).toBe(Math.round(height));
    }
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "While its action runs, a \`loading\` button shows a spinner over its label and ignores clicks, but keeps the focus and its name. Announce the end of the action in a live region."
      }
    }
  },
  render: () => html\`<u-button loading>Save</u-button>\`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<Button>(css("u-button"))!;
    await button.updateComplete;
    const inner = button.shadowRoot!.querySelector("button")!;
    expect(button.shadowRoot!.querySelector('[part~="spinner"]')).not.toBeNull();
    expect(inner.getAttribute("aria-disabled")).toBe("true");
    await expect(inner).toHaveAccessibleName("Save");
    const onClick = fn();
    button.addEventListener("click", onClick);
    await userEvent.click(inner);
    expect(onClick).not.toHaveBeenCalled();
    button.focus();
    expect(button.shadowRoot!.activeElement).toBe(inner);
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The trigger of a popup: \`popup\` gives its kind (\`aria-haspopup\`), \`expanded\` says whether it is open (\`aria-expanded\`), and \`current\` marks the item of a set the button stands for (\`aria-current\`). \`menu\` and \`popover\` render their trigger this way."
      }
    }
  },
  render: () => html\`
    <u-button variant="neutral" appearance="outlined" popup="menu">Actions</u-button>
    <u-button variant="neutral" appearance="outlined" popup="dialog" expanded>Shipping</u-button>
    <u-button tabindex="-1" variant="neutral" appearance="plain">Pointer only</u-button>
  \`,
  play: async ({
    canvasElement
  }) => {
    const buttons = [...canvasElement.querySelectorAll<Button>(css("u-button"))];
    await Promise.all(buttons.map(button => button.updateComplete));
    const [menu, dialog, pointer] = buttons.map(button => button.shadowRoot!.querySelector("button")!);
    expect(menu!.getAttribute("aria-haspopup")).toBe("menu");
    expect(menu!.getAttribute("aria-expanded")).toBe("false");
    expect(dialog!.getAttribute("aria-expanded")).toBe("true");
    // A negative tabindex on the host reaches the native control.
    expect(pointer!.tabIndex).toBe(-1);
  }
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A button that shows or hides a part of the page, the disclosure pattern: \`expandable\` gives it \`aria-expanded\`, from \`expanded\`. The application changes \`expanded\` and the part on \`click\`. A button that stays pressed is a \`toggle-button\`."
      }
    }
  },
  render: () => html\`
    <u-button
      variant="neutral"
      appearance="outlined"
      expandable
      @click=\${(event: Event) => {
    const button = event.currentTarget as Button;
    button.expanded = !button.expanded;
    (button.nextElementSibling as HTMLElement).hidden = !button.expanded;
  }}
      >Filters</u-button
    >
    <p hidden>Status, date and amount.</p>
  \`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<Button>(css("u-button"))!;
    await button.updateComplete;
    const control = button.shadowRoot!.querySelector("button")!;
    const region = canvasElement.querySelector("p")!;
    expect(control.getAttribute("aria-expanded")).toBe("false");
    // No popup: aria-haspopup stays off.
    expect(control.hasAttribute("aria-haspopup")).toBe(false);
    await userEvent.click(control);
    await button.updateComplete;
    expect(control.getAttribute("aria-expanded")).toBe("true");
    expect(region.hidden).toBe(false);
  }
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Buttons in disabled state."
      },
      canvas: {
        sourceState: "shown"
      }
    }
  },
  render: () => html\`
    <u-button disabled>Disabled</u-button>
    <u-button variant="secondary" disabled>Disabled Secondary</u-button>
  \`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<Button>(css("u-button"))!;
    await button.updateComplete;
    const onClick = fn();
    button.addEventListener("click", onClick);
    // Programmatic click: \`pointer-events: none\` would make userEvent refuse.
    button.shadowRoot!.querySelector<HTMLButtonElement>(".button")!.click();
    expect(onClick).not.toHaveBeenCalled();
    expect(button.getAttribute("aria-disabled")).toBe("true");
  }
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'With \`type="submit"\`, the button submits its ancestor form through ElementInternals — a button rendered in shadow DOM has no form owner otherwise.'
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: SubmitEvent) => event.preventDefault()}>
      <u-button type="submit">Submit</u-button>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<Button>(css("u-button"))!;
    await button.updateComplete;
    const onSubmit = fn();
    canvasElement.querySelector("form")!.addEventListener("submit", onSubmit);
    await userEvent.click(button.shadowRoot!.querySelector(".button")!);
    expect(onSubmit).toHaveBeenCalledOnce();
  }
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Inside a \`<fieldset disabled>\`, the button is disabled like a native one: it neither clicks nor submits its form."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: SubmitEvent) => event.preventDefault()}>
      <fieldset disabled>
        <legend>Disabled fieldset</legend>
        <u-button type="submit">Submit</u-button>
      </fieldset>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const button = canvasElement.querySelector<Button>(css("u-button"))!;
    await button.updateComplete;
    const onSubmit = fn();
    canvasElement.querySelector("form")!.addEventListener("submit", onSubmit);
    // Programmatic click: \`pointer-events: none\` would make userEvent refuse.
    button.shadowRoot!.querySelector<HTMLButtonElement>("button")!.click();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(button.matches(":disabled")).toBe(true);
    expect(button.shadowRoot!.querySelector("button")!.disabled).toBe(true);
  }
})`,...w.input.parameters?.docs?.source}}}})))()}E();export{_ as Appearances,p as Default,S as Disabled,x as Disclosure,v as IconOnly,w as InDisabledFieldset,y as Loading,b as PopupTrigger,m as Sizes,C as SubmitsForm,h as Variants,T as __namedExportsOrder};