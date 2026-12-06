import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";function s(e,t=`Open modal`){return a`<u-button commandfor=${e} command="--show-modal">${t}</u-button>`}function c(e){return e.shadowRoot.querySelector(`button`)}function l(e){return c(e.shadowRoot.querySelector(`[part~="close-button"]`))}async function u(e){let n=[...e.querySelectorAll(t(`u-modal`))].flatMap(e=>e.shadowRoot?.querySelector(`dialog`)?.getAnimations({subtree:!0})??[]);await Promise.allSettled(n.map(e=>e.finished))}var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{i(),r(),{expect:d,fn:f,userEvent:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=o.meta({title:`Components/Modal`,component:n(`modal`),tags:[`autodocs`],argTypes:{open:{control:`boolean`},label:{control:`text`},closedBy:{control:`select`,options:[`closerequest`,`any`,`none`]},slot:{control:`text`}},args:{open:!1,label:`Example dialog`,closedBy:`closerequest`,slot:`Modal content`},parameters:{docs:{description:{component:"The `u-modal` component displays content in a modal dialog. A button opens it without script: `commandfor` names the modal, `command` gives `--show-modal`. Script opens it with `showModal()`. `label` gives the dialog its accessible name."},story:{inline:!1,iframeHeight:`400px`}}}}),g=h.story({parameters:{docs:{description:{story:'A closed modal, opened by a `u-button` with `commandfor="modal"` and `command="--show-modal"`.'}}},render:e=>a`
    <u-button commandfor="modal" command="--show-modal">Open modal</u-button>
    <u-modal id="modal" ?open=${e.open} label=${e.label} closedby=${e.closedBy}>
      ${e.slot}
    </u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));d(n).toBeTruthy(),d(n?.getAttribute(`open`)).toBeNull()}}),_=h.story({parameters:{docs:{description:{story:"The `open` attribute opens the modal from the HTML, without a button or script. `label` is its title, a heading that names the dialog. The close button gets the focus."}}},render:e=>a`
    ${s(`modal`)}
    <u-modal id="modal" open label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete,d(n.getAttribute(`open`)).toBe(``);let r=n.shadowRoot.querySelector(`dialog`);d(r.open).toBe(!0);let i=n.shadowRoot.querySelector(`[part~="heading"]`);d(i.textContent).toBe(`Example dialog`),d(i.checkVisibility()).toBe(!0),await d(r).toHaveAccessibleName(`Example dialog`);let a=n.shadowRoot.querySelector(`[part~="close-button"]`);await m(()=>d(a.matches(`:focus-within`)).toBe(!0)),await u(e)}}),v=h.story({parameters:{docs:{description:{story:"The close button shows the `close` icon. `close-label` gives it its accessible name: translate it with the page, here in French."}}},render:()=>a`
    ${s(`fermer`,`Ouvrir`)}
    <u-modal id="fermer" open label="Exemple" close-label="Fermer">Contenu de la modale</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let r=n.shadowRoot.querySelector(`[part~="close-icon"]`);await r.updateComplete,await n.shadowRoot.querySelector(`[part~="close-button"]`).updateComplete,d(r.shadowRoot.querySelector(`svg`)).toBeTruthy(),await d(l(n)).toHaveAccessibleName(`Fermer`),await u(e);let i=l(n).getBoundingClientRect();d(i.width).toBeCloseTo(i.height,1)}}),y=h.story({parameters:{docs:{description:{story:"`label-hidden` hides the title on screen, for a content that shows its own: `label` still names the dialog."}}},render:()=>a`
    ${s(`confirm`,`Supprimer`)}
    <u-modal id="confirm" open label="Supprimer le fichier ?" label-hidden>
      <p>Le fichier est supprimé définitivement.</p>
    </u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let r=n.shadowRoot.querySelector(`dialog`),i=n.shadowRoot.querySelector(`[part~="heading"]`);await d(r).toHaveAccessibleName(`Supprimer le fichier ?`),d(i.getBoundingClientRect().width).toBeLessThanOrEqual(1)}}),b=h.story({parameters:{docs:{description:{story:"Clicking a `u-button` with `--show-modal` opens the modal and moves the focus to its close button, its first focusable element."}}},render:e=>a`
    <u-button commandfor="modal" command="--show-modal">Open modal</u-button>
    <u-modal id="modal" label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`)),r=e.querySelector(t(`u-button`));await r.updateComplete,d(n.open).toBe(!1),await p.click(c(r)),await m(()=>d(n.open).toBe(!0)),d(n.shadowRoot.querySelector(`dialog`).open).toBe(!0);let i=n.shadowRoot.querySelector(`[part~="close-button"]`);await m(()=>d(i.matches(`:focus-within`)).toBe(!0)),await u(e)}}),x=h.story({parameters:{docs:{description:{story:'A native `<button commandfor="modal" command="--show-modal">` opens the modal too: the HTML attributes need no component.'}}},render:e=>a`
    <button type="button" commandfor="modal" command="--show-modal">Open modal</button>
    <u-modal id="modal" label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete,await p.click(e.querySelector(`button`)),await m(()=>d(n.open).toBe(!0)),d(n.shadowRoot.querySelector(`dialog`).open).toBe(!0),await u(e)}}),S=h.story({parameters:{docs:{description:{story:'`showModal()` opens the modal at once. `close("saved")` closes it after its exit transition: `returnValue` and the `value` of `u-close` are `"saved"`.'}}},render:e=>a`
    ${s(`modal`)}
    <u-modal id="modal" label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let r=n.shadowRoot.querySelector(`dialog`),i=f();n.addEventListener(`u-close`,e=>i(e.value)),n.showModal(),d(r.open).toBe(!0),d(n.open).toBe(!0),n.close(`saved`),d(n.open).toBe(!1),await m(()=>d(i).toHaveBeenCalledOnce()),d(i).toHaveBeenCalledWith(`saved`),d(r.open).toBe(!1),d(n.returnValue).toBe(`saved`),n.showModal(),d(n.returnValue).toBe(``),await u(e)}}),C=h.story({parameters:{docs:{description:{story:"The close button and Escape fire `u-cancel`, with their `reason`, then close the modal and fire `u-close`. Canceling `u-cancel` keeps it open. `open = false` closes it without `u-cancel`."}}},render:e=>a`
    ${s(`modal`)}
    <u-modal id="modal" open label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let r=n.shadowRoot.querySelector(`dialog`),i=f(),a=f();n.addEventListener(`u-cancel`,e=>i(e.reason)),n.addEventListener(`u-close`,a),await p.click(l(n)),d(i).toHaveBeenCalledOnce(),d(i).toHaveBeenCalledWith(`close-press`),await m(()=>d(a).toHaveBeenCalledOnce()),d(n.open).toBe(!1),n.showModal();let o=e=>e.preventDefault();n.addEventListener(`u-cancel`,o),await p.click(l(n)),d(i).toHaveBeenCalledTimes(2),d(n.open).toBe(!0),d(r.open).toBe(!0),n.removeEventListener(`u-cancel`,o),r.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,bubbles:!0})),r.dispatchEvent(new Event(`cancel`,{cancelable:!0})),d(i).toHaveBeenCalledTimes(3),d(i).toHaveBeenLastCalledWith(`escape-key`),await m(()=>d(a).toHaveBeenCalledTimes(2)),d(n.open).toBe(!1),n.showModal(),r.dispatchEvent(new Event(`cancel`,{cancelable:!0})),d(i).toHaveBeenLastCalledWith(`back`),await m(()=>d(a).toHaveBeenCalledTimes(3)),n.open=!0,await n.updateComplete,n.open=!1,await m(()=>d(a).toHaveBeenCalledTimes(4)),d(i).toHaveBeenCalledTimes(4),await u(e)}}),w=h.story({parameters:{docs:{description:{story:"Buttons in the content close the modal with a command. `--close` closes it; `--request-close` fires `u-cancel` first. The button's `value` becomes the `returnValue`."}}},render:()=>a`
    ${s(`confirm`,`Delete the file`)}
    <u-modal id="confirm" open label="Delete the file?">
      <p>The file is deleted for good.</p>
      <u-button commandfor="confirm" command="--request-close" value="cancel" variant="secondary">
        Cancel
      </u-button>
      <u-button commandfor="confirm" command="--close" value="delete" variant="danger">
        Delete
      </u-button>
    </u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let[r,i]=e.querySelectorAll(t(`u-modal > u-button`));await i.updateComplete;let a=f(),o=f();n.addEventListener(`u-cancel`,e=>a(e.reason)),n.addEventListener(`u-close`,e=>o(e.value)),await p.click(c(i)),await m(()=>d(o).toHaveBeenCalledOnce()),d(o).toHaveBeenCalledWith(`delete`),d(a).not.toHaveBeenCalled(),d(n.returnValue).toBe(`delete`),n.showModal(),await p.click(c(r)),d(a).toHaveBeenCalledOnce(),d(a).toHaveBeenCalledWith(`imperative`),await m(()=>d(o).toHaveBeenLastCalledWith(`cancel`)),await u(e)}}),T=h.story({parameters:{docs:{description:{story:'`closedby="any"` adds a click outside to Escape, in every browser: the modal handles it, to give `u-cancel` its `reason`. `closedby="none"` leaves only the close button, the commands and the methods.'}}},render:()=>a`
    ${s(`any`,`Open closedby=any`)} ${s(`none`,`Open closedby=none`)}
    <u-modal id="any" open closedby="any" label="Closed by any">Any</u-modal>
    <u-modal id="none" closedby="none" label="Closed by none">None</u-modal>
  `,play:async({canvasElement:e})=>{let t=e.querySelector(`#any`),n=e.querySelector(`#none`);await t.updateComplete,await n.updateComplete;let r=t.shadowRoot.querySelector(`dialog`);d(r.getAttribute(`closedby`)).toBe(`closerequest`);let i=f();t.addEventListener(`u-cancel`,e=>i(e.reason));let a={bubbles:!0,composed:!0,clientX:1,clientY:1};r.dispatchEvent(new PointerEvent(`pointerdown`,a)),r.dispatchEvent(new PointerEvent(`pointerup`,a)),d(i).toHaveBeenCalledOnce(),d(i).toHaveBeenCalledWith(`outside-press`),await m(()=>d(r.open).toBe(!1)),d(t.open).toBe(!1),n.showModal();let o=n.shadowRoot.querySelector(`dialog`),s=f();n.addEventListener(`u-cancel`,s),o.dispatchEvent(new Event(`cancel`,{cancelable:!0})),d(s).not.toHaveBeenCalled(),d(o.open).toBe(!0),await p.click(l(n)),await m(()=>d(o.open).toBe(!1)),await u(e)}}),E=h.story({parameters:{docs:{description:{story:"An `autofocus` element of the content gets the focus on opening, before the close button."}}},render:()=>a`
    ${s(`rename`)}
    <u-modal id="rename" label="Rename">
      <label>Name <input name="name" autofocus /></label>
    </u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete,n.showModal(),await m(()=>d(document.activeElement).toBe(e.querySelector(`input`))),await u(e)}}),D=h.story({parameters:{docs:{description:{story:"The modal fades out before it closes, then fires `u-close`. Reopened during its exit, it stays open and fires nothing."}}},render:e=>a`
    ${s(`modal`)}
    <u-modal id="modal" open label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let r=n.shadowRoot.querySelector(`dialog`),i=f();n.addEventListener(`u-close`,i),n.close(),n.showModal(),await new Promise(e=>setTimeout(e,500)),d(i).not.toHaveBeenCalled(),d(r.open).toBe(!0),d(r.hasAttribute(`data-closing`)).toBe(!1),d(getComputedStyle(r).opacity).toBe(`1`),n.close(),await m(()=>d(i).toHaveBeenCalledOnce()),d(r.open).toBe(!1),d(r.hasAttribute(`data-closing`)).toBe(!1),await u(e)}}),O=h.story({tags:[`!dev`,`!autodocs`],parameters:{docs:{description:{story:"Moved in the DOM while open (a portal, a reordered list…), the modal stays modal: backdrop, inert page, Escape. It neither closes nor fires `u-close`."}}},render:e=>a`
    ${s(`modal`)}
    <u-modal id="modal" open label=${e.label}>${e.slot}</u-modal>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-modal`));await n.updateComplete;let r=n.shadowRoot.querySelector(`dialog`),i=f();n.addEventListener(`u-close`,i);let a=new Promise(e=>r.addEventListener(`close`,e,{once:!0})),o=document.createElement(`div`);e.append(o),o.append(n),d(r.matches(`:modal`)).toBe(!0),await a,d(i).not.toHaveBeenCalled(),d(n.open).toBe(!0),d(r.open).toBe(!0),n.open=!1,await m(()=>d(i).toHaveBeenCalledOnce()),d(r.open).toBe(!1),await u(e)}}),k=[`Default`,`Opened`,`CloseButton`,`HiddenTitle`,`OpeningModal`,`NativeInvoker`,`ProgrammaticApi`,`ClosingModal`,`CloseCommands`,`ClosedBy`,`Autofocus`,`ExitTransition`,`MovedWhileOpen`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'A closed modal, opened by a \`u-button\` with \`commandfor="modal"\` and \`command="--show-modal"\`.'
      }
    }
  },
  render: args => html\`
    <u-button commandfor="modal" command="--show-modal">Open modal</u-button>
    <u-modal id="modal" ?open=\${args.open} label=\${args.label} closedby=\${args.closedBy}>
      \${args.slot}
    </u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector(css("u-modal"));
    expect(modal).toBeTruthy();
    expect(modal?.getAttribute("open")).toBeNull();
  }
})`,...g.input.parameters?.docs?.source},description:{story:`Default modal in closed state`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The \`open\` attribute opens the modal from the HTML, without a button or script. \`label\` is its title, a heading that names the dialog. The close button gets the focus."
      }
    }
  },
  render: args => html\`
    \${opener("modal")}
    <u-modal id="modal" open label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    expect(modal.getAttribute("open")).toBe("");
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    expect(dialog.open).toBe(true);
    // The title shows at the top, and names the dialog.
    const heading = modal.shadowRoot!.querySelector<HTMLElement>('[part~="heading"]')!;
    expect(heading.textContent).toBe("Example dialog");
    expect(heading.checkVisibility()).toBe(true);
    await expect(dialog).toHaveAccessibleName("Example dialog");
    // Opened on its first render, before its close button rendered.
    const close = modal.shadowRoot!.querySelector('[part~="close-button"]')!;
    await waitFor(() => expect(close.matches(":focus-within")).toBe(true));
    await transitionsEnd(canvasElement);
  }
})`,..._.input.parameters?.docs?.source},description:{story:`Modal in open state`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The close button shows the \`close\` icon. \`close-label\` gives it its accessible name: translate it with the page, here in French."
      }
    }
  },
  render: () => html\`
    \${opener("fermer", "Ouvrir")}
    <u-modal id="fermer" open label="Exemple" close-label="Fermer">Contenu de la modale</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const icon = modal.shadowRoot!.querySelector<Icon>('[part~="close-icon"]')!;
    await icon.updateComplete;
    await modal.shadowRoot!.querySelector<Button>('[part~="close-button"]')!.updateComplete;
    expect(icon.shadowRoot!.querySelector("svg")).toBeTruthy();
    // The close button is a \`u-button\`: \`close-label\` is its \`label\`, the name of its native control.
    await expect(closeButton(modal)).toHaveAccessibleName("Fermer");
    await transitionsEnd(canvasElement);
    // A square button around the icon.
    const box = closeButton(modal).getBoundingClientRect();
    expect(box.width).toBeCloseTo(box.height, 1);
  }
})`,...v.input.parameters?.docs?.source},description:{story:`The close button: an icon, with an accessible name`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`label-hidden\` hides the title on screen, for a content that shows its own: \`label\` still names the dialog."
      }
    }
  },
  render: () => html\`
    \${opener("confirm", "Supprimer")}
    <u-modal id="confirm" open label="Supprimer le fichier ?" label-hidden>
      <p>Le fichier est supprimé définitivement.</p>
    </u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    const heading = modal.shadowRoot!.querySelector<HTMLElement>('[part~="heading"]')!;
    await expect(dialog).toHaveAccessibleName("Supprimer le fichier ?");
    expect(heading.getBoundingClientRect().width).toBeLessThanOrEqual(1);
  }
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Clicking a \`u-button\` with \`--show-modal\` opens the modal and moves the focus to its close button, its first focusable element."
      }
    }
  },
  render: args => html\`
    <u-button commandfor="modal" command="--show-modal">Open modal</u-button>
    <u-modal id="modal" label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    const trigger = canvasElement.querySelector<Button>(css("u-button"))!;
    await trigger.updateComplete;
    expect(modal.open).toBe(false);
    await userEvent.click(control(trigger));
    await waitFor(() => expect(modal.open).toBe(true));
    expect(modal.shadowRoot!.querySelector("dialog")!.open).toBe(true);
    const close = modal.shadowRoot!.querySelector('[part~="close-button"]')!;
    await waitFor(() => expect(close.matches(":focus-within")).toBe(true));
    await transitionsEnd(canvasElement);
  }
})`,...b.input.parameters?.docs?.source},description:{story:`Interaction test: opening the modal with a command`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: 'A native \`<button commandfor="modal" command="--show-modal">\` opens the modal too: the HTML attributes need no component.'
      }
    }
  },
  render: args => html\`
    <button type="button" commandfor="modal" command="--show-modal">Open modal</button>
    <u-modal id="modal" label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    await userEvent.click(canvasElement.querySelector("button")!);
    await waitFor(() => expect(modal.open).toBe(true));
    expect(modal.shadowRoot!.querySelector("dialog")!.open).toBe(true);
    await transitionsEnd(canvasElement);
  }
})`,...x.input.parameters?.docs?.source},description:{story:`Interaction test: a native invoker button`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`showModal()\` opens the modal at once. \`close("saved")\` closes it after its exit transition: \`returnValue\` and the \`value\` of \`u-close\` are \`"saved"\`.'
      }
    }
  },
  render: args => html\`
    \${opener("modal")}
    <u-modal id="modal" label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    const onClose = fn();
    modal.addEventListener("u-close", event => onClose(event.value));
    modal.showModal();
    expect(dialog.open).toBe(true);
    expect(modal.open).toBe(true);
    modal.close("saved");
    expect(modal.open).toBe(false);
    await waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(onClose).toHaveBeenCalledWith("saved");
    expect(dialog.open).toBe(false);
    expect(modal.returnValue).toBe("saved");

    // Each opening starts without a value.
    modal.showModal();
    expect(modal.returnValue).toBe("");
    await transitionsEnd(canvasElement);
  }
})`,...S.input.parameters?.docs?.source},description:{story:`Interaction test: opening and closing from script`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The close button and Escape fire \`u-cancel\`, with their \`reason\`, then close the modal and fire \`u-close\`. Canceling \`u-cancel\` keeps it open. \`open = false\` closes it without \`u-cancel\`."
      }
    }
  },
  render: args => html\`
    \${opener("modal")}
    <u-modal id="modal" open label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    const onCancel = fn();
    const onClose = fn();
    modal.addEventListener("u-cancel", event => onCancel(event.reason));
    modal.addEventListener("u-close", onClose);
    await userEvent.click(closeButton(modal));
    expect(onCancel).toHaveBeenCalledOnce();
    expect(onCancel).toHaveBeenCalledWith("close-press");
    await waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(modal.open).toBe(false);

    // Canceled: unsaved changes, for instance.
    modal.showModal();
    const keepOpen = (event: Event) => event.preventDefault();
    modal.addEventListener("u-cancel", keepOpen);
    await userEvent.click(closeButton(modal));
    expect(onCancel).toHaveBeenCalledTimes(2);
    expect(modal.open).toBe(true);
    expect(dialog.open).toBe(true);
    modal.removeEventListener("u-cancel", keepOpen);

    // Escape fires \`cancel\` on the native <dialog>, but userEvent's synthetic
    // keys can't trigger it: fire both, as Escape would.
    dialog.dispatchEvent(new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true
    }));
    dialog.dispatchEvent(new Event("cancel", {
      cancelable: true
    }));
    expect(onCancel).toHaveBeenCalledTimes(3);
    expect(onCancel).toHaveBeenLastCalledWith("escape-key");
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(2));
    expect(modal.open).toBe(false);

    // \`cancel\` without Escape just before: another close request of the
    // system. On Android, the back button or gesture sends one.
    modal.showModal();
    dialog.dispatchEvent(new Event("cancel", {
      cancelable: true
    }));
    expect(onCancel).toHaveBeenLastCalledWith("back");
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(3));
    modal.open = true;
    await modal.updateComplete;
    modal.open = false;
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(4));
    expect(onCancel).toHaveBeenCalledTimes(4);
    await transitionsEnd(canvasElement);
  }
})`,...C.input.parameters?.docs?.source},description:{story:`Interaction test: closing the modal`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Buttons in the content close the modal with a command. \`--close\` closes it; \`--request-close\` fires \`u-cancel\` first. The button's \`value\` becomes the \`returnValue\`."
      }
    }
  },
  render: () => html\`
    \${opener("confirm", "Delete the file")}
    <u-modal id="confirm" open label="Delete the file?">
      <p>The file is deleted for good.</p>
      <u-button commandfor="confirm" command="--request-close" value="cancel" variant="secondary">
        Cancel
      </u-button>
      <u-button commandfor="confirm" command="--close" value="delete" variant="danger">
        Delete
      </u-button>
    </u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const [cancel, remove] = canvasElement.querySelectorAll<Button>(css("u-modal > u-button"));
    await remove.updateComplete;
    const onCancel = fn();
    const onClose = fn();
    modal.addEventListener("u-cancel", event => onCancel(event.reason));
    modal.addEventListener("u-close", event => onClose(event.value));
    await userEvent.click(control(remove));
    await waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(onClose).toHaveBeenCalledWith("delete");
    expect(onCancel).not.toHaveBeenCalled();
    expect(modal.returnValue).toBe("delete");
    modal.showModal();
    await userEvent.click(control(cancel));
    expect(onCancel).toHaveBeenCalledOnce();
    expect(onCancel).toHaveBeenCalledWith("imperative");
    await waitFor(() => expect(onClose).toHaveBeenLastCalledWith("cancel"));
    await transitionsEnd(canvasElement);
  }
})`,...w.input.parameters?.docs?.source},description:{story:`Interaction test: buttons that close with a value`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: '\`closedby="any"\` adds a click outside to Escape, in every browser: the modal handles it, to give \`u-cancel\` its \`reason\`. \`closedby="none"\` leaves only the close button, the commands and the methods.'
      }
    }
  },
  render: () => html\`
    \${opener("any", "Open closedby=any")} \${opener("none", "Open closedby=none")}
    <u-modal id="any" open closedby="any" label="Closed by any">Any</u-modal>
    <u-modal id="none" closedby="none" label="Closed by none">None</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const any = canvasElement.querySelector<Modal>("#any")!;
    const none = canvasElement.querySelector<Modal>("#none")!;
    await any.updateComplete;
    await none.updateComplete;
    const anyDialog = any.shadowRoot!.querySelector("dialog")!;
    // The browser keeps Escape and the back gesture; the modal, the press outside.
    expect(anyDialog.getAttribute("closedby")).toBe("closerequest");
    const onAnyCancel = fn();
    any.addEventListener("u-cancel", event => onAnyCancel(event.reason));

    // A press and a release on the backdrop, outside the box.
    const outside = {
      bubbles: true,
      composed: true,
      clientX: 1,
      clientY: 1
    };
    anyDialog.dispatchEvent(new PointerEvent("pointerdown", outside));
    anyDialog.dispatchEvent(new PointerEvent("pointerup", outside));
    expect(onAnyCancel).toHaveBeenCalledOnce();
    expect(onAnyCancel).toHaveBeenCalledWith("outside-press");
    await waitFor(() => expect(anyDialog.open).toBe(false));
    expect(any.open).toBe(false);
    none.showModal();
    const noneDialog = none.shadowRoot!.querySelector("dialog")!;
    const onCancel = fn();
    none.addEventListener("u-cancel", onCancel);
    // Safari ignores closedby="none" and fires \`cancel\` on Escape.
    noneDialog.dispatchEvent(new Event("cancel", {
      cancelable: true
    }));
    expect(onCancel).not.toHaveBeenCalled();
    expect(noneDialog.open).toBe(true);
    await userEvent.click(closeButton(none));
    await waitFor(() => expect(noneDialog.open).toBe(false));
    await transitionsEnd(canvasElement);
  }
})`,...T.input.parameters?.docs?.source},description:{story:`Interaction test: what closes the modal`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "An \`autofocus\` element of the content gets the focus on opening, before the close button."
      }
    }
  },
  render: () => html\`
    \${opener("rename")}
    <u-modal id="rename" label="Rename">
      <label>Name <input name="name" autofocus /></label>
    </u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    modal.showModal();
    await waitFor(() => expect(document.activeElement).toBe(canvasElement.querySelector("input")));
    await transitionsEnd(canvasElement);
  }
})`,...E.input.parameters?.docs?.source},description:{story:`Interaction test: initial focus`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "The modal fades out before it closes, then fires \`u-close\`. Reopened during its exit, it stays open and fires nothing."
      }
    }
  },
  render: args => html\`
    \${opener("modal")}
    <u-modal id="modal" open label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    const onClose = fn();
    modal.addEventListener("u-close", onClose);
    modal.close();
    modal.showModal();
    // Longer than the transition.
    await new Promise(resolve => setTimeout(resolve, 500));
    expect(onClose).not.toHaveBeenCalled();
    expect(dialog.open).toBe(true);
    expect(dialog.hasAttribute("data-closing")).toBe(false);
    expect(getComputedStyle(dialog).opacity).toBe("1");
    modal.close();
    await waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(dialog.open).toBe(false);
    expect(dialog.hasAttribute("data-closing")).toBe(false);
    await transitionsEnd(canvasElement);
  }
})`,...D.input.parameters?.docs?.source},description:{story:`Interaction test: the exit transition`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  // A regression test, not an example: out of the sidebar and the docs page,
  // still run by Vitest. A portal (Vue's Teleport) moves an open modal.
  tags: ["!dev", "!autodocs"],
  parameters: {
    docs: {
      description: {
        story: "Moved in the DOM while open (a portal, a reordered list…), the modal stays modal: backdrop, inert page, Escape. It neither closes nor fires \`u-close\`."
      }
    }
  },
  render: args => html\`
    \${opener("modal")}
    <u-modal id="modal" open label=\${args.label}>\${args.slot}</u-modal>
  \`,
  play: async ({
    canvasElement
  }) => {
    const modal = canvasElement.querySelector<Modal>(css("u-modal"))!;
    await modal.updateComplete;
    const dialog = modal.shadowRoot!.querySelector("dialog")!;
    const onClose = fn();
    modal.addEventListener("u-close", onClose);
    const reopened = new Promise(resolve => dialog.addEventListener("close", resolve, {
      once: true
    }));
    const container = document.createElement("div");
    canvasElement.append(container);
    container.append(modal);
    expect(dialog.matches(":modal")).toBe(true);

    // The close() that reopens it isn't a closing…
    await reopened;
    expect(onClose).not.toHaveBeenCalled();
    expect(modal.open).toBe(true);
    expect(dialog.open).toBe(true);

    // …and the next closing still is one.
    modal.open = false;
    await waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(dialog.open).toBe(false);
    await transitionsEnd(canvasElement);
  }
})`,...O.input.parameters?.docs?.source},description:{story:`Interaction test: moving an open modal in the DOM`,...O.input.parameters?.docs?.description}}}})))()}A();export{E as Autofocus,v as CloseButton,w as CloseCommands,T as ClosedBy,C as ClosingModal,g as Default,D as ExitTransition,y as HiddenTitle,O as MovedWhileOpen,x as NativeInvoker,_ as Opened,b as OpeningModal,S as ProgrammaticApi,k as __namedExportsOrder,h as default};