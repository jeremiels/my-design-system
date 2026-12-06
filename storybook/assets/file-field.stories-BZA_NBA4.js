import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";function s(e,t=1200){return new File([`%`.repeat(t)],e,{type:`application/pdf`})}function c(e,t){let n=new DataTransfer;for(let e of t)n.items.add(e);e.files=n.files,e.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0}))}async function l(e){let n=e.querySelector(t(`u-file-field`));return await n.updateComplete,{field:n,input:n.shadowRoot.querySelector(`[part~="input"]`),tags:()=>[...n.shadowRoot.querySelectorAll(`[part~="file"]`)]}}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),r(),{expect:u,fn:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=o.meta({title:`Components/File field`,component:n(`file-field`),tags:[`autodocs`],parameters:{docs:{description:{component:'The `u-file-field` component picks files for a form, with a native `<input type="file">`. Under it, the files chosen, each with a button that removes it. The form receives each file under `name`.'}}}}),h=m.story({render:()=>a`
    <div lang="en">
      <u-file-field
        label="Supporting documents"
        hint="PDF, 10 MB at most per file."
        name="documents"
        accept=".pdf"
        multiple
      ></u-file-field>
    </div>
  `,play:async({canvasElement:e})=>{let{field:t,input:n,tags:r}=await l(e),i=d();t.addEventListener(`change`,i),c(n,[s(`payslip.pdf`),s(`tax-notice.pdf`,24e5)]),await p(()=>u(r()).toHaveLength(2)),u(t.files.map(e=>e.name)).toEqual([`payslip.pdf`,`tax-notice.pdf`]),u(r()[1].textContent).toBe(`tax-notice.pdf (2.4 MB)`),u(i).toHaveBeenCalledOnce();let a=r()[0];await a.updateComplete,await f.click(a.shadowRoot.querySelector(`[part~="remove-button"]`)),await p(()=>u(r()).toHaveLength(1)),u(t.files.map(e=>e.name)).toEqual([`tax-notice.pdf`]),u(n.files?.length).toBe(1),u(i).toHaveBeenCalledTimes(2);let o=r()[0];await p(()=>u(t.shadowRoot.activeElement).toBe(o)),await f.click(o.shadowRoot.querySelector(`[part~="remove-button"]`)),await p(()=>u(t.shadowRoot.activeElement).toBe(n)),u(t.files).toEqual([])}}),g=m.story({parameters:{docs:{description:{story:"A required field: the form doesn't submit without a file. Then it receives each file under `name`."}}},render:()=>a`
      <form @submit=${e=>{e.preventDefault();let t=e.target,n=new FormData(t).getAll(`proof`);t.querySelector(`output`).value=n.map(e=>e.name).join(`, `)}}>
        <u-file-field label="Proof of address" name="proof" accept=".pdf" required></u-file-field>
        <p><u-button type="submit">Send</u-button></p>
        <output></output>
      </form>
    `,play:async({canvasElement:e})=>{let{field:t,input:n}=await l(e),r=e.querySelector(`form`);u(r.checkValidity()).toBe(!1),u(t.validity.valueMissing).toBe(!0),c(n,[s(`electricity-bill.pdf`)]),await p(()=>u(t.validity.valid).toBe(!0)),r.requestSubmit(),await p(()=>u(e.querySelector(`output`).value).toBe(`electricity-bill.pdf`))}}),_=[`Default`,`InForm`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <div lang="en">
      <u-file-field
        label="Supporting documents"
        hint="PDF, 10 MB at most per file."
        name="documents"
        accept=".pdf"
        multiple
      ></u-file-field>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input,
      tags
    } = await fieldIn(canvasElement);
    const onChange = fn();
    field.addEventListener("change", onChange);
    choose(input, [pdf("payslip.pdf"), pdf("tax-notice.pdf", 2_400_000)]);
    await waitFor(() => expect(tags()).toHaveLength(2));
    expect(field.files.map(file => file.name)).toEqual(["payslip.pdf", "tax-notice.pdf"]);
    expect(tags()[1]!.textContent).toBe("tax-notice.pdf (2.4 MB)");
    expect(onChange).toHaveBeenCalledOnce();

    // Remove the first file: the second stays, and the input holds it.
    const first = tags()[0]!;
    await first.updateComplete;
    await userEvent.click(first.shadowRoot!.querySelector('[part~="remove-button"]')!);
    await waitFor(() => expect(tags()).toHaveLength(1));
    expect(field.files.map(file => file.name)).toEqual(["tax-notice.pdf"]);
    expect(input.files?.length).toBe(1);
    expect(onChange).toHaveBeenCalledTimes(2);
    // The focus moves to the file left, then to the input.
    const last = tags()[0]!;
    await waitFor(() => expect(field.shadowRoot!.activeElement).toBe(last));
    await userEvent.click(last.shadowRoot!.querySelector('[part~="remove-button"]')!);
    await waitFor(() => expect(field.shadowRoot!.activeElement).toBe(input));
    expect(field.files).toEqual([]);
  }
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "A required field: the form doesn't submit without a file. Then it receives each file under \`name\`."
      }
    }
  },
  render: () => {
    const submit = (event: SubmitEvent) => {
      event.preventDefault();
      const form = event.target as HTMLFormElement;
      const files = new FormData(form).getAll("proof") as File[];
      form.querySelector("output")!.value = files.map(file => file.name).join(", ");
    };
    return html\`
      <form @submit=\${submit}>
        <u-file-field label="Proof of address" name="proof" accept=".pdf" required></u-file-field>
        <p><u-button type="submit">Send</u-button></p>
        <output></output>
      </form>
    \`;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      field,
      input
    } = await fieldIn(canvasElement);
    const form = canvasElement.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);
    expect(field.validity.valueMissing).toBe(true);
    choose(input, [pdf("electricity-bill.pdf")]);
    await waitFor(() => expect(field.validity.valid).toBe(true));
    form.requestSubmit();
    await waitFor(() => expect(canvasElement.querySelector("output")!.value).toBe("electricity-bill.pdf"));
  }
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{h as Default,g as InForm,_ as __namedExportsOrder};