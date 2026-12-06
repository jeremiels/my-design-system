import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";async function s(e,n=t(`u-autocomplete`)){let r=e.querySelector(n);await r.updateComplete;let i=r.shadowRoot;return{field:r,input:i.querySelector(`[part~="input"]`),popup:i.querySelector(`[part~="popup"]`),listbox:i.querySelector(`[part~="listbox"]`),shown:()=>Array.from(i.querySelectorAll(`[part~="option"]`),e=>e.textContent.trim())}}async function c(e){await p.tripleClick(e),await p.keyboard(`{Backspace}`)}function l(e){return e.hasAttribute(`data-open`)&&e.matches(`:popover-open`)}async function u(e){for(;;){await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame);let t=e.getAnimations({subtree:!0});if(t.length===0)return;await Promise.allSettled(t.map(e=>e.finished))}}var d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{i(),r(),{expect:d,fn:f,userEvent:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=[`Paris`,`Marseille`,`Lyon`,`Toulouse`,`Nice`,`Nantes`,`Montpellier`,`Strasbourg`,`Bordeaux`,`Lille`,`Rennes`,`Saint-Étienne`,`Le Havre`,`Toulon`,`Grenoble`,`Dijon`,`Angers`,`Nîmes`,`Évry-Courcouronnes`].map(e=>({value:e})),g=o.meta({title:`Components/Autocomplete`,component:n(`autocomplete`),tags:[`autodocs`],argTypes:{filter:{control:{type:`select`},options:[`contains`,`starts-with`,`none`]},required:{control:`boolean`},disabled:{control:`boolean`}},args:{label:`City`,hint:``,filter:`contains`,required:!1,disabled:!1},parameters:{a11y:{disable:!1},docs:{description:{component:"The `u-autocomplete` component is a text field with suggestions. The list below the input shows the suggestions that match the text; the user picks one with the arrow keys and Enter, or with a click, or keeps typing: the value is the text. The suggestions are the `options` property, or `<option>` children. The field takes part in its form like `u-text-field`."},story:{inline:!1,iframeHeight:`360px`}}}}),_=g.story({parameters:{docs:{description:{story:"Suggestions from the `options` property. Typing filters them, without case nor accents; ArrowDown enters the list, Enter picks the active suggestion. `u-select` comes first, then `input` and `change`, as for a typed value."}}},render:e=>a`
    <u-autocomplete
      label=${e.label}
      hint=${e.hint}
      filter=${e.filter}
      ?required=${e.required}
      ?disabled=${e.disabled}
      .options=${h}
    ></u-autocomplete>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,listbox:i,shown:a}=await s(e);d(n.getAttribute(`role`)).toBe(`combobox`),d(n.getAttribute(`aria-autocomplete`)).toBe(`list`),d(n.getAttribute(`aria-controls`)).toBe(i.id),d(n.getAttribute(`aria-expanded`)).toBe(`false`),d(n.getAttribute(`autocomplete`)).toBe(`off`),d(i.getAttribute(`aria-labelledby`)).toBe(`label`),d(l(r)).toBe(!1);let o=f(),g=f(),_=f();t.addEventListener(`u-select`,o),t.addEventListener(`input`,g),t.addEventListener(`change`,_),await p.type(n,`evr`),await m(()=>d(l(r)).toBe(!0)),d(n.getAttribute(`aria-expanded`)).toBe(`true`),d(t.open).toBe(!0),d(a()).toEqual([`Évry-Courcouronnes`]),d(n.hasAttribute(`aria-activedescendant`)).toBe(!1);let v=n.getBoundingClientRect(),y=r.getBoundingClientRect();d(y.top).toBeGreaterThanOrEqual(v.bottom),d(y.left).toBeCloseTo(v.left,0),d(y.width).toBeGreaterThanOrEqual(v.width-1),await c(n),await p.type(n,`lille`),await m(()=>d(a()).toEqual([`Lille`])),await p.keyboard(`{ArrowDown}`),await t.updateComplete;let b=t.shadowRoot.querySelector(`[aria-selected="true"]`);d(n.getAttribute(`aria-activedescendant`)).toBe(b.id),d(b.textContent.trim()).toBe(`Lille`),g.mockClear(),await p.keyboard(`{Enter}`),await t.updateComplete,d(o).toHaveBeenCalledOnce(),d(o.mock.calls[0][0].option).toBe(h.find(({value:e})=>e===`Lille`)),d(t.value).toBe(`Lille`),d(n.value).toBe(`Lille`),d(_).toHaveBeenCalledOnce(),await m(()=>d(l(r)).toBe(!1)),d(n.getAttribute(`aria-expanded`)).toBe(`false`),d(n.hasAttribute(`aria-activedescendant`)).toBe(!1),d(t.shadowRoot.activeElement).toBe(n),await c(n),await m(()=>d(l(r)).toBe(!1)),await p.keyboard(`{ArrowUp}`),await m(()=>d(l(r)).toBe(!0)),d(a()).toHaveLength(h.length),d(n.getAttribute(`aria-activedescendant`)).toBe(`option-${h.length-1}`),await p.keyboard(`{ArrowDown}`),await t.updateComplete,d(n.getAttribute(`aria-activedescendant`)).toBe(`option-0`),d(i.scrollTop).toBe(0),await p.keyboard(`{Escape}`),await m(()=>d(l(r)).toBe(!1)),d(t.open).toBe(!1),await p.keyboard(`{ArrowDown}`),await m(()=>d(l(r)).toBe(!0)),await u(r)}}),v=g.story({parameters:{docs:{description:{story:"Suggestions from `<option>` children, as in a `<datalist>`: their `value`, their `label` or text, and `disabled`. The field reads them, and follows their changes, without changing them: a framework keeps rendering them. Its list shows copies of them. A click on a suggestion picks it, and the focus stays in the input."}}},render:()=>a`
    <u-autocomplete label="Fruit">
      <option value="Apple"></option>
      <option value="Apricot"></option>
      <option value="Banana">Banana (ripe)</option>
      <option value="Blueberry" disabled></option>
    </u-autocomplete>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,shown:i}=await s(e);await p.type(n,`b`),await m(()=>d(l(r)).toBe(!0)),d(i()).toEqual([`Banana (ripe)`,`Blueberry`]);let a=t.shadowRoot.querySelector(`[part~="option"]:last-child`);d(a.getAttribute(`aria-disabled`)).toBe(`true`),await p.keyboard(`{ArrowDown}{ArrowDown}`),await t.updateComplete,d(n.getAttribute(`aria-activedescendant`)).toBe(`option-0`);let o=document.createElement(`option`);o.value=`Blackberry`,t.append(o),await m(()=>d(i()).toEqual([`Banana (ripe)`,`Blueberry`,`Blackberry`])),await p.click(a),d(t.value).toBe(`b`);let c=t.shadowRoot.querySelector(`[part~="option"]:last-child`);await p.click(c),await t.updateComplete,d(t.value).toBe(`Blackberry`),d(t.shadowRoot.activeElement).toBe(n),await m(()=>d(l(r)).toBe(!1)),d(t.querySelectorAll(`option`)).toHaveLength(5),await u(r)}}),y=g.story({parameters:{docs:{description:{story:'With `filter="starts-with"`, only the suggestions that start with the text show: "to" finds Toulouse and Toulon, not Montpellier.'}}},render:()=>a`
    <u-autocomplete label="City" filter="starts-with" .options=${h}></u-autocomplete>
  `,play:async({canvasElement:e})=>{let{input:t,popup:n,shown:r}=await s(e);await p.type(t,`to`),await m(()=>d(l(n)).toBe(!0)),d(r()).toEqual([`Toulouse`,`Toulon`]),await p.type(t,`x`),await m(()=>d(l(n)).toBe(!1)),await u(n)}}),b=g.story({parameters:{docs:{description:{story:'With `filter="none"`, the application filters the suggestions itself: it listens to `input` and sets `options`. The list opens when they arrive, if the user is still typing. Here, a timer stands for the server. For a server, `loadOptions` also waits for the user to stop typing, and aborts the older requests (see the combobox).'}}},render:()=>a`<u-autocomplete label="City" filter="none" @input=${e=>{let t=e.currentTarget,n=t.value.toLowerCase();setTimeout(()=>{t.options=h.filter(({value:e})=>e.toLowerCase().includes(n))},100)}}></u-autocomplete>`,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r,shown:i}=await s(e);await p.type(n,`ille`),d(t.open).toBe(!1),await m(()=>d(i()).toEqual([`Marseille`,`Lille`])),d(l(r)).toBe(!0),t.addEventListener(`u-select`,e=>e.preventDefault(),{once:!0}),await p.keyboard(`{ArrowDown}{Enter}`),await m(()=>d(l(r)).toBe(!1)),d(t.value).toBe(`ille`),await u(r)}}),x=g.story({parameters:{docs:{description:{story:"The form submits the text under `name`, picked or typed. Enter picks the active suggestion without submitting the form. The reset closes the list and restores the `value` attribute."}}},render:()=>a`
    <form @submit=${e=>e.preventDefault()}>
      <u-autocomplete label="City" name="city" value="Paris" required .options=${h}>
      </u-autocomplete>
      <u-button type="submit">Submit</u-button>
      <u-button type="reset" variant="secondary">Reset</u-button>
    </form>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r}=await s(e),i=e.querySelector(`form`),a=f();i.addEventListener(`submit`,a),d(t.form).toBe(i),d(new FormData(i).get(`city`)).toBe(`Paris`),await c(n),d(t.validity.valueMissing).toBe(!0),await p.type(n,`nan`),await m(()=>d(l(r)).toBe(!0)),await p.keyboard(`{ArrowDown}{Enter}`),await t.updateComplete,d(a).not.toHaveBeenCalled(),d(new FormData(i).get(`city`)).toBe(`Nantes`),d(n.value).toBe(`Nantes`),d(t.validity.valid).toBe(!0),await c(n),await p.type(n,`Nantes-Est`),await p.keyboard(`{Escape}`),await t.updateComplete,d(new FormData(i).get(`city`)).toBe(`Nantes-Est`),await c(n),await p.type(n,`pa`),await m(()=>d(l(r)).toBe(!0)),i.reset(),await t.updateComplete,await m(()=>d(l(r)).toBe(!1)),d(t.value).toBe(`Paris`),d(n.value).toBe(`Paris`),await u(r)}}),S=g.story({parameters:{docs:{description:{story:`In a modal, the list shows above the dialog, in the top layer. Escape closes the list, not the modal; pressed again, it closes the modal.`}}},render:()=>a`
    <u-button commandfor="modal" command="--show-modal">Open modal</u-button>
    <u-modal id="modal" label="Delivery" open>
      <u-autocomplete label="City" .options=${h}></u-autocomplete>
    </u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let{field:r,input:i,popup:a}=await s(e),o=n.shadowRoot.querySelector(`dialog`);await m(()=>d(o.open).toBe(!0)),await p.type(i,`r`),await m(()=>d(l(a)).toBe(!0)),await u(a);let c=a.getBoundingClientRect(),h=r.shadowRoot.elementFromPoint(c.left+c.width/2,c.top+8);d(a.contains(h)).toBe(!0);let g=f();document.addEventListener(`keydown`,g);let _=[];i.addEventListener(`keydown`,e=>_.push(e)),await p.keyboard(`{Escape}`),document.removeEventListener(`keydown`,g),await m(()=>d(l(a)).toBe(!1)),d(_.at(-1).defaultPrevented).toBe(!0),d(g).not.toHaveBeenCalled(),d(n.open).toBe(!0),d(o.open).toBe(!0),await u(a)}}),C=g.story({parameters:{docs:{description:{story:`A disabled field: the arrow keys don't open its list, and its form skips it.`}}},render:()=>a`
    <u-autocomplete label="City" value="Lyon" disabled .options=${h}></u-autocomplete>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,popup:r}=await s(e);d(n.disabled).toBe(!0),d(t.getAttribute(`aria-disabled`)).toBe(`true`),t.open=!0,await t.updateComplete,d(t.open).toBe(!1),d(l(r)).toBe(!1)}}),w=[`Default`,`OptionChildren`,`StartsWith`,`ServerFilter`,`InForm`,`InModal`,`Disabled`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Suggestions from the \`options\` property. Typing filters them, without case nor accents; ArrowDown enters the list, Enter picks the active suggestion. \`u-select\` comes first, then \`input\` and \`change\`, as for a typed value."
      }
    }
  },
  render: args => html\`
    <u-autocomplete
      label=\${args.label}
      hint=\${args.hint}
      filter=\${args.filter}
      ?required=\${args.required}
      ?disabled=\${args.disabled}
      .options=\${cities}
    ></u-autocomplete>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup,
      listbox,
      shown
    } = await fieldIn(canvasElement);
    // The ARIA of the combobox pattern, all in the shadow root of the input.
    expect(input.getAttribute("role")).toBe("combobox");
    expect(input.getAttribute("aria-autocomplete")).toBe("list");
    expect(input.getAttribute("aria-controls")).toBe(listbox.id);
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.getAttribute("autocomplete")).toBe("off");
    expect(listbox.getAttribute("aria-labelledby")).toBe("label");
    expect(isOpen(popup)).toBe(false);
    const onSelect = fn();
    const onInput = fn();
    const onChange = fn();
    field.addEventListener("u-select", onSelect);
    field.addEventListener("input", onInput);
    field.addEventListener("change", onChange);
    await userEvent.type(input, "evr");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    expect(input.getAttribute("aria-expanded")).toBe("true");
    expect(field.open).toBe(true);
    expect(shown()).toEqual(["Évry-Courcouronnes"]);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);

    // Below the input, at least as wide.
    const inputBox = input.getBoundingClientRect();
    const popupBox = popup.getBoundingClientRect();
    expect(popupBox.top).toBeGreaterThanOrEqual(inputBox.bottom);
    expect(popupBox.left).toBeCloseTo(inputBox.left, 0);
    expect(popupBox.width).toBeGreaterThanOrEqual(inputBox.width - 1);
    await clear(input);
    await userEvent.type(input, "lille");
    await waitFor(() => expect(shown()).toEqual(["Lille"]));
    await userEvent.keyboard("{ArrowDown}");
    await field.updateComplete;
    const active = field.shadowRoot!.querySelector('[aria-selected="true"]')!;
    expect(input.getAttribute("aria-activedescendant")).toBe(active.id);
    expect(active.textContent!.trim()).toBe("Lille");
    onInput.mockClear();
    await userEvent.keyboard("{Enter}");
    await field.updateComplete;
    expect(onSelect).toHaveBeenCalledOnce();
    expect((onSelect.mock.calls[0][0] as ListboxSelectEvent).option).toBe(cities.find(({
      value
    }) => value === "Lille"));
    expect(field.value).toBe("Lille");
    expect(input.value).toBe("Lille");
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(field.shadowRoot!.activeElement).toBe(input);

    // ArrowUp opens the list on the last suggestion, then loops to the first.
    await clear(input);
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    expect(shown()).toHaveLength(cities.length);
    expect(input.getAttribute("aria-activedescendant")).toBe(\`option-\${cities.length - 1}\`);
    await userEvent.keyboard("{ArrowDown}");
    await field.updateComplete;
    expect(input.getAttribute("aria-activedescendant")).toBe("option-0");
    // The list scrolled back to the top to show it.
    expect(listbox.scrollTop).toBe(0);

    // Escape closes the list and keeps the text.
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    expect(field.open).toBe(false);

    // Left open, for axe: the list and its options.
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    await transitionsEnd(popup);
  }
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Suggestions from \`<option>\` children, as in a \`<datalist>\`: their \`value\`, their \`label\` or text, and \`disabled\`. The field reads them, and follows their changes, without changing them: a framework keeps rendering them. Its list shows copies of them. A click on a suggestion picks it, and the focus stays in the input."
      }
    }
  },
  render: () => html\`
    <u-autocomplete label="Fruit">
      <option value="Apple"></option>
      <option value="Apricot"></option>
      <option value="Banana">Banana (ripe)</option>
      <option value="Blueberry" disabled></option>
    </u-autocomplete>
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
    await userEvent.type(input, "b");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    expect(shown()).toEqual(["Banana (ripe)", "Blueberry"]);
    const disabled = field.shadowRoot!.querySelector('[part~="option"]:last-child')!;
    expect(disabled.getAttribute("aria-disabled")).toBe("true");

    // The keyboard skips the disabled suggestion: ArrowDown loops back.
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await field.updateComplete;
    expect(input.getAttribute("aria-activedescendant")).toBe("option-0");

    // A new child shows at once.
    const cherry = document.createElement("option");
    cherry.value = "Blackberry";
    field.append(cherry);
    await waitFor(() => expect(shown()).toEqual(["Banana (ripe)", "Blueberry", "Blackberry"]));

    // A click on a disabled suggestion does nothing; on another, picks it.
    await userEvent.click(disabled);
    expect(field.value).toBe("b");
    const blackberry = field.shadowRoot!.querySelector('[part~="option"]:last-child')!;
    await userEvent.click(blackberry);
    await field.updateComplete;
    expect(field.value).toBe("Blackberry");
    expect(field.shadowRoot!.activeElement).toBe(input);
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    // The children stay as the application wrote them.
    expect(field.querySelectorAll("option")).toHaveLength(5);
    await transitionsEnd(popup);
  }
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'With \`filter="starts-with"\`, only the suggestions that start with the text show: "to" finds Toulouse and Toulon, not Montpellier.'
      }
    }
  },
  render: () => html\`
    <u-autocomplete label="City" filter="starts-with" .options=\${cities}></u-autocomplete>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      input,
      popup,
      shown
    } = await fieldIn(canvasElement);
    await userEvent.type(input, "to");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    expect(shown()).toEqual(["Toulouse", "Toulon"]);
    // No suggestion matches: the list closes.
    await userEvent.type(input, "x");
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    await transitionsEnd(popup);
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'With \`filter="none"\`, the application filters the suggestions itself: it listens to \`input\` and sets \`options\`. The list opens when they arrive, if the user is still typing. Here, a timer stands for the server. For a server, \`loadOptions\` also waits for the user to stop typing, and aborts the older requests (see the combobox).'
      }
    }
  },
  render: () => {
    const search = (event: Event) => {
      const field = event.currentTarget as Autocomplete;
      const query = field.value.toLowerCase();
      setTimeout(() => {
        field.options = cities.filter(({
          value
        }) => value.toLowerCase().includes(query));
      }, 100);
    };
    return html\`<u-autocomplete label="City" filter="none" @input=\${search}></u-autocomplete>\`;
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
    await userEvent.type(input, "ille");
    // Nothing yet: the list waits for the answers, one per keystroke.
    expect(field.open).toBe(false);
    await waitFor(() => expect(shown()).toEqual(["Marseille", "Lille"]));
    expect(isOpen(popup)).toBe(true);

    // \`preventDefault()\` on \`u-select\` keeps the text.
    field.addEventListener("u-select", event => event.preventDefault(), {
      once: true
    });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    expect(field.value).toBe("ille");
    await transitionsEnd(popup);
  }
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The form submits the text under \`name\`, picked or typed. Enter picks the active suggestion without submitting the form. The reset closes the list and restores the \`value\` attribute."
      }
    }
  },
  render: () => html\`
    <form @submit=\${(event: SubmitEvent) => event.preventDefault()}>
      <u-autocomplete label="City" name="city" value="Paris" required .options=\${cities}>
      </u-autocomplete>
      <u-button type="submit">Submit</u-button>
      <u-button type="reset" variant="secondary">Reset</u-button>
    </form>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup
    } = await fieldIn(canvasElement);
    const form = canvasElement.querySelector("form")!;
    const onSubmit = fn();
    form.addEventListener("submit", onSubmit);
    expect(field.form).toBe(form);
    expect(new FormData(form).get("city")).toBe("Paris");
    await clear(input);
    expect(field.validity.valueMissing).toBe(true);
    await userEvent.type(input, "nan");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await field.updateComplete;
    expect(onSubmit).not.toHaveBeenCalled();
    expect(new FormData(form).get("city")).toBe("Nantes");
    expect(input.value).toBe("Nantes");
    expect(field.validity.valid).toBe(true);

    // A typed value: free text, as in a text field. Emptied first: userEvent
    // doesn't see a value the component sets in a shadow root, and would
    // type after the previous text.
    await clear(input);
    await userEvent.type(input, "Nantes-Est");
    await userEvent.keyboard("{Escape}");
    await field.updateComplete;
    expect(new FormData(form).get("city")).toBe("Nantes-Est");
    await clear(input);
    await userEvent.type(input, "pa");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    form.reset();
    await field.updateComplete;
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    expect(field.value).toBe("Paris");
    expect(input.value).toBe("Paris");
    await transitionsEnd(popup);
  }
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "In a modal, the list shows above the dialog, in the top layer. Escape closes the list, not the modal; pressed again, it closes the modal."
      }
    }
  },
  render: () => html\`
    <u-button commandfor="modal" command="--show-modal">Open modal</u-button>
    <u-modal id="modal" label="Delivery" open>
      <u-autocomplete label="City" .options=\${cities}></u-autocomplete>
    </u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const {
      field,
      input,
      popup
    } = await fieldIn(canvasElement);
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    await waitFor(() => expect(dialog.open).toBe(true));
    await userEvent.type(input, "r");
    await waitFor(() => expect(isOpen(popup)).toBe(true));
    await transitionsEnd(popup);
    // Above the dialog: the point at the center of the list hits the list.
    const box = popup.getBoundingClientRect();
    const hit = field.shadowRoot!.elementFromPoint(box.left + box.width / 2, box.top + 8);
    expect(popup.contains(hit)).toBe(true);

    // Escape closes the list. Its keydown is canceled, which keeps the
    // browser from closing the dialog, and stops there. userEvent's synthetic
    // keys can't close a dialog: src/components/autocomplete/autocomplete.test.ts
    // presses the real key.
    const onPageKey = fn();
    document.addEventListener("keydown", onPageKey);
    const keydowns: KeyboardEvent[] = [];
    input.addEventListener("keydown", event => keydowns.push(event));
    await userEvent.keyboard("{Escape}");
    document.removeEventListener("keydown", onPageKey);
    await waitFor(() => expect(isOpen(popup)).toBe(false));
    expect(keydowns.at(-1)!.defaultPrevented).toBe(true);
    expect(onPageKey).not.toHaveBeenCalled();
    expect(modal.open).toBe(true);
    expect(dialog.open).toBe(true);
    await transitionsEnd(popup);
  }
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A disabled field: the arrow keys don't open its list, and its form skips it."
      }
    }
  },
  render: () => html\`
    <u-autocomplete label="City" value="Lyon" disabled .options=\${cities}></u-autocomplete>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      popup
    } = await fieldIn(canvasElement);
    expect(input.disabled).toBe(true);
    expect(field.getAttribute("aria-disabled")).toBe("true");
    field.open = true;
    await field.updateComplete;
    expect(field.open).toBe(false);
    expect(isOpen(popup)).toBe(false);
  }
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{_ as Default,C as Disabled,x as InForm,S as InModal,v as OptionChildren,b as ServerFilter,y as StartsWith,w as __namedExportsOrder,g as default};