import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";async function s(e){let n=e.querySelector(t(`u-combobox`));await n.updateComplete;let r=n.shadowRoot;return{field:n,input:r.querySelector(`[part~="input"]`),popup:r.querySelector(`[part~="popup"]`),shown:()=>Array.from(r.querySelectorAll(`[part~="option"]`),e=>e.textContent.trim())}}function c(e){return e.hasAttribute(`data-open`)&&e.matches(`:popover-open`)}async function l(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),r(),{expect:u,userEvent:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=[[`75056`,`Paris`],[`13055`,`Marseille`],[`69123`,`Lyon`],[`31555`,`Toulouse`],[`06088`,`Nice`],[`44109`,`Nantes`],[`34172`,`Montpellier`],[`67482`,`Strasbourg`],[`33063`,`Bordeaux`],[`59350`,`Lille`],[`35238`,`Rennes`],[`42218`,`Saint-Étienne`],[`64445`,`Pau`],[`93066`,`Saint-Denis`]].map(([e,t])=>({value:e,label:t})),m=o.meta({title:`Components/Combobox`,component:n(`combobox`),tags:[`autodocs`],argTypes:{filter:{control:{type:`select`},options:[`contains`,`starts-with`,`none`]},required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`Town`,hint:``,filter:`contains`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-combobox` component is a text field whose value is one of its options. Typing filters the options; the user picks one with the arrow keys and Enter, or with a click. The input shows the label of the option, the form receives its value. Leaving the field ends the typing: the input shows the label of the value again, unless the text is the label of a single option. For a free text, use `u-autocomplete`."},story:{inline:!1,iframeHeight:`360px`}}}}),h=m.story({parameters:{docs:{description:{story:"Towns from the `options` property, and their INSEE codes as values. Typing filters them, without case nor accents; `value` changes only on a pick."}}},render:e=>a`
    <u-combobox
      label=${e.label}
      hint=${e.hint}
      filter=${e.filter}
      ?required=${e.required}
      ?disabled=${e.disabled}
      .options=${p}
    ></u-combobox>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,shown:i}=await s(e);await d.type(n,`par`),await f(()=>u(i()).toEqual([`Paris`])),u(t.value).toBe(``),await d.keyboard(`{ArrowDown}{Enter}`),await f(()=>u(c(r)).toBe(!1)),u(t.value).toBe(`75056`),u(n.value).toBe(`Paris`),await l(r)}}),g=m.story({parameters:{docs:{description:{story:"With `multiple`, the user chooses several towns: a pick adds the town, or leaves it out, empties the text and keeps the list open. The chosen towns show under the input as tags, named by `values-label`; `values` holds their codes, and the form receives one entry per code."}}},render:()=>a`
    <u-combobox
      label="Towns of the survey"
      multiple
      values-label="Chosen towns"
      .options=${p}
      .values=${[`75056`]}
    ></u-combobox>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,shown:i}=await s(e);await d.type(n,`ly`),await f(()=>u(i()).toEqual([`Lyon`])),await d.keyboard(`{ArrowDown}{Enter}`),await f(()=>u(t.values).toEqual([`75056`,`69123`])),u(n.value).toBe(``),u(c(r)).toBe(!0),await d.keyboard(`{Escape}`),await f(()=>u(c(r)).toBe(!1));let a=t.shadowRoot.querySelector(`[part~="values"]`);u(a.getAttribute(`role`)).toBe(`list`),await l(r)}}),_=m.story({parameters:{docs:{description:{story:`The value is Lyon. The user types “pa”, then leaves the field without a pick: the input shows “Lyon” again. Typing “nice” and leaving picks Nice: its label is the text.`}}},render:()=>a`<u-combobox label="Town" value="69123" .options=${p}></u-combobox>`,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r}=await s(e);u(n.value).toBe(`Lyon`),await d.type(n,`pa`,{initialSelectionStart:0,initialSelectionEnd:n.value.length}),u(t.inputValue).toBe(`pa`),await d.tab(),await f(()=>u(n.value).toBe(`Lyon`)),u(t.value).toBe(`69123`),await d.type(n,`nice`,{initialSelectionStart:0,initialSelectionEnd:n.value.length}),await d.tab(),await f(()=>u(t.value).toBe(`06088`)),u(n.value).toBe(`Nice`),await l(r)}}),v=m.story({parameters:{docs:{description:{story:"A thousand options: the list shows the first 100 (`max-options`), and its status line says how many match. The user types more to narrow it."}}},render:()=>{let e=Array.from({length:1e3},(e,t)=>({value:String(t+1).padStart(4,`0`),label:`Office ${t+1}`}));return a`<u-combobox label="Office" .options=${e}></u-combobox>`},play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,shown:i}=await s(e),a=t.shadowRoot;n.focus(),await d.keyboard(`{ArrowDown}`),await f(()=>u(c(r)).toBe(!0)),u(i()).toHaveLength(100);let o=a.querySelector(`[part~="status"]`);u(o.textContent.trim()).toBe(t.resultsMessage(1e3,100));let p=a.querySelector(`[part~="listbox"]`);u(p.scrollTop).toBe(0);let m=p.getBoundingClientRect().bottom-p.clientTop;u(Math.abs(o.getBoundingClientRect().bottom-m)).toBeLessThan(1),await d.type(n,`99`),await f(()=>u(i()).toHaveLength(19)),u(a.querySelector(`[part~="status"]`)).toBeNull(),await d.keyboard(`{Escape}`),await l(r)}}),y=m.story({parameters:{docs:{description:{story:"`loadOptions` receives the text 300 milliseconds after the user's last change, with a signal that aborts when a newer text replaces it. A request that lasts more than half a second shows `loading-label`. Here, a timer of 800 milliseconds stands for the server."}}},render:()=>a`<u-combobox label="Town" .loadOptions=${({text:e,signal:t})=>new Promise((n,r)=>{let i=setTimeout(()=>{let t=e.toLowerCase();n(p.filter(({label:e})=>e.toLowerCase().includes(t)))},800);t.addEventListener(`abort`,()=>{clearTimeout(i),r(t.reason)})})}></u-combobox>`,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,shown:i}=await s(e),a=t.shadowRoot;await d.type(n,`saint`),await f(()=>u(t.loading).toBe(!0)),await f(()=>u(a.querySelector(`[part~="status"]`)?.textContent?.trim()).toBe(t.loadingLabel)),u(c(r)).toBe(!0),await f(()=>u(i()).toEqual([`Saint-Étienne`,`Saint-Denis`])),await d.keyboard(`{ArrowDown}{ArrowDown}{Enter}`),await f(()=>u(t.value).toBe(`93066`)),u(n.value).toBe(`Saint-Denis`),await l(r)}}),b=m.story({parameters:{docs:{description:{story:"A required combobox: the form doesn't submit while `value` is empty, whatever the text. It submits the code of the town under `name`."}}},render:()=>a`
      <form @submit=${e=>{e.preventDefault();let t=e.currentTarget;t.querySelector(`output`).value=String(new FormData(t).get(`town`))}}>
        <u-combobox label="Town" name="town" required .options=${p}></u-combobox>
        <button type="submit">Send</button>
        <p>Submitted: <output></output></p>
      </form>
    `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r}=await s(e),i=e.querySelector(`output`);await d.type(n,`Pa`),u(t.checkValidity()).toBe(!1),await d.keyboard(`{ArrowDown}{ArrowDown}{Enter}`),await f(()=>u(t.value).toBe(`64445`)),await t.updateComplete,await d.click(e.querySelector(`[type="submit"]`)),await f(()=>u(i.value).toBe(`64445`)),await l(r)}}),x=[`Default`,`Multiple`,`Revert`,`LongList`,`FromServer`,`InForm`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Towns from the \`options\` property, and their INSEE codes as values. Typing filters them, without case nor accents; \`value\` changes only on a pick."
      }
    }
  },
  render: args => html\`
    <u-combobox
      label=\${args.label}
      hint=\${args.hint}
      filter=\${args.filter}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
      .options=\${towns}
    ></u-combobox>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup,
      shown
    } = await fieldIn(canvasElement);
    await userEvent.type(input, "par");
    await waitFor(() => expect(shown()).toEqual(["Paris"]));
    expect(field.value).toBe("");
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    expect(field.value).toBe("75056");
    expect(input.value).toBe("Paris");
    await transitionsEnd(popup);
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "With \`multiple\`, the user chooses several towns: a pick adds the town, or leaves it out, empties the text and keeps the list open. The chosen towns show under the input as tags, named by \`values-label\`; \`values\` holds their codes, and the form receives one entry per code."
      }
    }
  },
  render: () => html\`
    <u-combobox
      label="Towns of the survey"
      multiple
      values-label="Chosen towns"
      .options=\${towns}
      .values=\${["75056"]}
    ></u-combobox>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup,
      shown
    } = await fieldIn(canvasElement);
    await userEvent.type(input, "ly");
    await waitFor(() => expect(shown()).toEqual(["Lyon"]));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(field.values).toEqual(["75056", "69123"]));
    expect(input.value).toBe("");
    expect(isOpen(popup)).toBe(true);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    const group = field.shadowRoot!.querySelector<HTMLElement>('[part~="values"]')!;
    expect(group.getAttribute("role")).toBe("list");
    await transitionsEnd(popup);
  }
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The value is Lyon. The user types “pa”, then leaves the field without a pick: the input shows “Lyon” again. Typing “nice” and leaving picks Nice: its label is the text."
      }
    }
  },
  render: () => html\`<u-combobox label="Town" value="69123" .options=\${towns}></u-combobox>\`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup
    } = await fieldIn(canvasElement);
    expect(input.value).toBe("Lyon");
    // The typing replaces the label: the input is never empty.
    await userEvent.type(input, "pa", {
      initialSelectionStart: 0,
      initialSelectionEnd: input.value.length
    });
    expect(field.inputValue).toBe("pa");
    await userEvent.tab();
    await waitFor(() => expect(input.value).toBe("Lyon"));
    expect(field.value).toBe("69123");

    // The typing replaces the label: the input is never empty.
    await userEvent.type(input, "nice", {
      initialSelectionStart: 0,
      initialSelectionEnd: input.value.length
    });
    await userEvent.tab();
    await waitFor(() => expect(field.value).toBe("06088"));
    expect(input.value).toBe("Nice");
    await transitionsEnd(popup);
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A thousand options: the list shows the first 100 (\`max-options\`), and its status line says how many match. The user types more to narrow it."
      }
    }
  },
  render: () => {
    const offices = Array.from({
      length: 1000
    }, (_, index) => ({
      value: String(index + 1).padStart(4, "0"),
      label: \`Office \${index + 1}\`
    }));
    return html\`<u-combobox label="Office" .options=\${offices}></u-combobox>\`;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup,
      shown
    } = await fieldIn(canvasElement);
    const shadow = field.shadowRoot!;
    input.focus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    expect(shown()).toHaveLength(100);
    const line = shadow.querySelector<HTMLElement>('[part~="status"]')!;
    // In the language of the design system: \`resultsMessage\`.
    expect(line.textContent!.trim()).toBe(field.resultsMessage(1000, 100));
    // In view at the bottom of the list, which hasn't scrolled.
    const list = shadow.querySelector<HTMLElement>('[part~="listbox"]')!;
    expect(list.scrollTop).toBe(0);
    const inner = list.getBoundingClientRect().bottom - list.clientTop;
    expect(Math.abs(line.getBoundingClientRect().bottom - inner)).toBeLessThan(1);
    await userEvent.type(input, "99");
    await waitFor(() => expect(shown()).toHaveLength(19));
    expect(shadow.querySelector('[part~="status"]')).toBeNull();
    await userEvent.keyboard("{Escape}");
    await transitionsEnd(popup);
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`loadOptions\` receives the text 300 milliseconds after the user's last change, with a signal that aborts when a newer text replaces it. A request that lasts more than half a second shows \`loading-label\`. Here, a timer of 800 milliseconds stands for the server."
      }
    }
  },
  render: () => {
    const loadOptions = ({
      text,
      signal
    }: OptionsRequest) => new Promise<readonly ListboxOption[]>((resolve, reject) => {
      const timer = setTimeout(() => {
        const query = text.toLowerCase();
        resolve(towns.filter(({
          label
        }) => label.toLowerCase().includes(query)));
      }, 800);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        reject(signal.reason);
      });
    });
    return html\`<u-combobox label="Town" .loadOptions=\${loadOptions}></u-combobox>\`;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup,
      shown
    } = await fieldIn(canvasElement);
    const shadow = field.shadowRoot!;
    await userEvent.type(input, "saint");
    await waitFor(() => expect(field.loading).toBe(true));
    await waitFor(() => expect(shadow.querySelector('[part~="status"]')?.textContent?.trim()).toBe(field.loadingLabel));
    expect(isOpen(popup)).toBe(true);
    await waitFor(() => expect(shown()).toEqual(["Saint-Étienne", "Saint-Denis"]));
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await waitFor(() => expect(field.value).toBe("93066"));
    expect(input.value).toBe("Saint-Denis");
    await transitionsEnd(popup);
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required combobox: the form doesn't submit while \`value\` is empty, whatever the text. It submits the code of the town under \`name\`."
      }
    }
  },
  render: () => {
    const submit = (event: SubmitEvent) => {
      event.preventDefault();
      const form = event.currentTarget as HTMLFormElement;
      form.querySelector("output")!.value = String(new FormData(form).get("town"));
    };
    return html\`
      <form @submit=\${submit}>
        <u-combobox label="Town" name="town" required .options=\${towns}></u-combobox>
        <button type="submit">Send</button>
        <p>Submitted: <output></output></p>
      </form>
    \`;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup
    } = await fieldIn(canvasElement);
    const output = canvasElement.querySelector("output")!;
    await userEvent.type(input, "Pa");
    expect(field.checkValidity()).toBe(false);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await waitFor(() => expect(field.value).toBe("64445"));
    await field.updateComplete;
    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('[type="submit"]')!);
    await waitFor(() => expect(output.value).toBe("64445"));
    await transitionsEnd(popup);
  }
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{h as Default,y as FromServer,b as InForm,v as LongList,g as Multiple,_ as Revert,x as __namedExportsOrder,m as default};