import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,a as n,f as r,h as i,k as a,m as o,n as s,o as c,p as l,r as u,s as d}from"./iframe-Dk-EjHG6.js";function f(e,t=``){return l`
    <u-table-row value=${e.id}>
      <u-table-header-cell scope="row">${e.id}</u-table-header-cell>
      <u-table-cell>${e.applicant}</u-table-cell>
      <u-table-cell>${e.subject}</u-table-cell>
      <u-table-cell>${x.format(e.date)}</u-table-cell>
      <u-table-cell align="end">${S.format(e.amount)}</u-table-cell>
      <u-table-cell
        ><u-badge variant=${b[e.status]}>${e.status}</u-badge
        >${t}</u-table-cell
      >
    </u-table-row>
  `}async function p(e){let t=e.querySelector(r(`u-table`)),n=()=>[...t.querySelectorAll(r(`u-table-row:not([slot])`))];return await t.updateComplete,await Promise.all(n().map(e=>e.updateComplete)),await t.updateComplete,{table:t,rows:n,header:e=>[...t.querySelectorAll(r(`u-table-header-cell`))].find(t=>t.textContent.includes(e)),ids:()=>n().map(e=>e.querySelector(`[scope="row"]`).textContent.trim())}}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{s(),o(),a(),c(),{expect:m,fn:h,userEvent:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=u.meta({title:`Components/Table`,component:i(`table`),subcomponents:{TableRow:i(`table-row`),TableCell:i(`table-cell`),TableHeaderCell:i(`table-header-cell`)},tags:[`autodocs`],parameters:{docs:{description:{component:'The `u-table` component is written as an HTML table: `u-table-row` children, whose cells are `u-table-cell` and `u-table-header-cell`. The rows with `slot="head"` form its header. Any row fits: a row of details across the columns (`colspan`), a group heading. A header cell with `sort-key` fires `u-sort`, and the application sorts its rows. With `selectable`, a `u-checkbox` starts each row.'}}}}),y=[{id:`R-104`,subject:`Housing aid`,applicant:`Dupont`,date:new Date(2026,9,3),amount:310,status:`Received`},{id:`R-087`,subject:`School transport`,applicant:`Martin`,date:new Date(2026,8,14),amount:1250.5,status:`Accepted`},{id:`R-112`,subject:`Childcare`,applicant:`Bernard`,date:new Date(2026,9,21),amount:95,status:`Refused`},{id:`R-099`,subject:`Energy voucher`,applicant:`Petit`,date:new Date(2026,8,30),amount:200,status:`Accepted`}],b={Received:`information`,Accepted:`success`,Refused:`danger`},x=new Intl.DateTimeFormat(`en`,{dateStyle:`medium`}),S=new Intl.NumberFormat(`en`,{minimumFractionDigits:2}),C=l`
  <u-table-row slot="head">
    <u-table-header-cell sort-key="id">Request</u-table-header-cell>
    <u-table-header-cell sort-key="applicant">Applicant</u-table-header-cell>
    <u-table-header-cell>Subject</u-table-header-cell>
    <u-table-header-cell sort-key="date">Received on</u-table-header-cell>
    <u-table-header-cell sort-key="amount" align="end">Amount (€)</u-table-header-cell>
    <u-table-header-cell>Status</u-table-header-cell>
  </u-table-row>
`,w=v.story({parameters:{docs:{description:{story:"Requests. On `u-sort`, the application sorts them with `sortRows()` and renders the rows again. The status cell holds a `u-badge`."}}},render:()=>{let e=document.createElement(`div`),r=n=>t(l`<u-table label="Requests" @u-sort=${i}>
          ${C}
          ${d(n,e=>e.id,e=>f(e))}
        </u-table>`,e),i=e=>r(n(y,e,`en`));return r(y),e},play:async({canvasElement:e})=>{let{table:t,header:n,ids:i}=await p(e);m(t.shadowRoot.querySelector(`[part~="caption"]`).textContent.trim()).toBe(`Requests`),m(i()).toEqual([`R-104`,`R-087`,`R-112`,`R-099`]);let a=h();t.addEventListener(`u-sort`,a);let o=n(`Amount`),s=()=>o.shadowRoot.querySelector(`[part~="sort-button"]`),c=()=>o.shadowRoot.querySelector(`[part~="header-cell"]`);await g.click(s()),await _(()=>m(c().getAttribute(`aria-sort`)).toBe(`ascending`)),m(a).toHaveBeenCalledOnce(),m(i()).toEqual([`R-112`,`R-099`,`R-104`,`R-087`]),await g.click(s()),await _(()=>m(c().getAttribute(`aria-sort`)).toBe(`descending`)),m(i()).toEqual([`R-087`,`R-104`,`R-099`,`R-112`]);let l=[...t.querySelectorAll(r(`u-table-header-cell`))].filter(e=>e.shadowRoot.querySelector(`[aria-sort]`));m(l).toHaveLength(1)}}),T=v.story({parameters:{docs:{description:{story:"Rows of any shape: a group heading across the columns, and a row of details under a request, shown by a button of the application. `colspan` spans a cell over the columns."}}},render:()=>{let e=document.createElement(`div`),n=new Set,r=e=>{n.delete(e)||n.add(e),a()},i=(e,t)=>l`
      <u-table-row>
        <u-table-header-cell scope="row" colspan="6">${e}</u-table-header-cell>
      </u-table-row>
      ${t.map(e=>l`
          ${f(e,l` <u-button
              size="small"
              variant="secondary"
              aria-expanded=${String(n.has(e.id))}
              aria-controls="details-${e.id}"
              @click=${()=>r(e.id)}
              >Details</u-button
            >`)}
          <u-table-row id="details-${e.id}" ?hidden=${!n.has(e.id)}>
            <u-table-cell colspan="6">
              ${e.applicant} asked for ${e.subject.toLowerCase()} on
              ${x.format(e.date)}. The file holds 3 supporting documents.
            </u-table-cell>
          </u-table-row>
        `)}
    `,a=()=>t(l`<u-table label="Requests by month">
          ${C} ${i(`October 2026`,[y[0],y[2]])}
          ${i(`September 2026`,[y[1],y[3]])}
        </u-table>`,e);return a(),e},play:async({canvasElement:e})=>{let{table:t}=await p(e),n=t.querySelector(`#details-R-104`);m(n.hidden).toBe(!0);let i=[...t.querySelectorAll(r(`u-button`))][0];await g.click(i),await _(()=>m(n.hidden).toBe(!1)),m(i.getAttribute(`aria-expanded`)).toBe(`true`);let a=n.querySelector(r(`u-table-cell`)).shadowRoot.querySelector(`td`),o=t.shadowRoot.querySelector(`[part~="table"]`).getBoundingClientRect().width;m(a.getBoundingClientRect().width).toBeGreaterThan(o*.95),m(a.getAttribute(`aria-colspan`)).toBe(`6`)}}),E=v.story({parameters:{docs:{description:{story:"`selectable`: a `u-checkbox` starts each row, named by `selectMessage` and its row header, and one in the head selects every row. `values` holds the `value` of the rows selected; each choice fires `change`."}}},render:()=>l`
    <u-table label="Requests" selectable>
      ${C} ${y.map(e=>f(e))}
    </u-table>
  `,play:async({canvasElement:e})=>{let{table:t,rows:n}=await p(e),i=h();t.addEventListener(`change`,i);let a=e=>e.shadowRoot.querySelector(`[part~="select"]`),o=a(t.querySelector(r(`u-table-row[slot="head"]`))),s=a(n()[1]);await s.updateComplete,m(s.label).toBe(t.selectMessage(`R-087`)),m(s.labelHidden).toBe(!0),m(o.label).toBe(t.selectAllLabel),await g.click(s.shadowRoot.querySelector(`input`)),await _(()=>m(t.values).toEqual([`R-087`])),await _(()=>m(n()[1].getAttribute(`aria-selected`)).toBe(`true`)),await _(()=>m(o.indeterminate).toBe(!0)),await g.click(o.shadowRoot.querySelector(`input`)),await _(()=>m(t.values).toEqual([`R-104`,`R-087`,`R-112`,`R-099`])),await _(()=>m(o.checked).toBe(!0)),await g.click(o.shadowRoot.querySelector(`input`)),await _(()=>m(t.values).toEqual([])),m(i).toHaveBeenCalledTimes(3)}}),D=v.story({parameters:{docs:{description:{story:"Without rows in its body: the `empty` slot, under the header."}}},render:()=>l`
    <u-table label="Requests">
      ${C}
      <p slot="empty">No request yet.</p>
    </u-table>
  `,play:async({canvasElement:e})=>{let{table:t}=await p(e);m(t.shadowRoot.querySelector(`[part~="empty"]`).hidden).toBe(!1)}}),O=v.story({parameters:{docs:{description:{story:"`loading` while the application loads new rows from its server: the rows stay, dimmed, the table is `aria-busy`, and a spinner named by `loading-label` shows over them. Without rows, it takes the place of the empty message."}}},render:()=>l`
    <div style="display: grid; gap: 1rem">
      <u-table label="Requests" loading>${C} ${y.map(e=>f(e))}</u-table>
      <u-table label="Archive" loading loading-label="Chargement…">
        ${C}
        <p slot="empty">No request yet.</p>
      </u-table>
    </div>
  `,play:async({canvasElement:e})=>{let[t,n]=[...e.querySelectorAll(r(`u-table`))];await t.updateComplete,await n.updateComplete;let i=(e,t)=>e.shadowRoot.querySelector(`[part~="${t}"]`);m(i(t,`table`).getAttribute(`aria-busy`)).toBe(`true`),await m(i(t,`spinner`).shadowRoot.querySelector(`[role=progressbar]`)).toHaveAccessibleName(t.loadingLabel),m(i(n,`empty`).hidden).toBe(!0),m(i(n,`loading`).hidden).toBe(!1),t.loading=!1,await t.updateComplete,m(i(t,`table`).hasAttribute(`aria-busy`)).toBe(!1),m(i(t,`loading`).hidden).toBe(!0)}}),k=v.story({parameters:{docs:{description:{story:"Past `--u-table-max-block-size`, the rows scroll under the header row. The table then takes the focus, for the keyboard, as a region named by its caption."}}},render:()=>{let e=Array.from({length:30},(e,t)=>({...y[t%y.length],id:`R-${String(200+t)}`}));return l`
      <u-table label="Requests" style="--u-table-max-block-size: 16rem">
        ${C} ${e.map(e=>f(e))}
      </u-table>
    `},play:async({canvasElement:e})=>{let{table:t}=await p(e),n=t.shadowRoot.querySelector(`[part~="scroller"]`);await _(()=>m(n.getAttribute(`tabindex`)).toBe(`0`)),m(n.getAttribute(`role`)).toBe(`region`),n.scrollTop=200;let i=t.querySelector(r(`u-table-header-cell`)).shadowRoot.querySelector(`th`).getBoundingClientRect();m(Math.abs(i.top-n.getBoundingClientRect().top)).toBeLessThan(2)}}),A=[`Default`,`CustomRows`,`Selectable`,`Empty`,`Loading`,`Scrolling`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Requests. On \`u-sort\`, the application sorts them with \`sortRows()\` and renders the rows again. The status cell holds a \`u-badge\`."
      }
    }
  },
  render: () => {
    const host = document.createElement("div");
    const draw = (rows: readonly Request[]) => render(html\`<u-table label="Requests" @u-sort=\${sort}>
          \${head}
          \${repeat(rows, request => request.id, request => row(request))}
        </u-table>\`, host);
    const sort = (event: TableSortEvent) => draw(sortRows(requests, event, "en"));
    draw(requests);
    return host;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      table,
      header,
      ids
    } = await tableIn(canvasElement);
    expect(table.shadowRoot!.querySelector('[part~="caption"]')!.textContent!.trim()).toBe("Requests");
    expect(ids()).toEqual(["R-104", "R-087", "R-112", "R-099"]);
    const onSort = fn();
    table.addEventListener("u-sort", onSort);
    const cell = header("Amount");
    const button = () => cell.shadowRoot!.querySelector<HTMLButtonElement>('[part~="sort-button"]')!;
    const th = () => cell.shadowRoot!.querySelector('[part~="header-cell"]')!;
    await userEvent.click(button());
    await waitFor(() => expect(th().getAttribute("aria-sort")).toBe("ascending"));
    expect(onSort).toHaveBeenCalledOnce();
    expect(ids()).toEqual(["R-112", "R-099", "R-104", "R-087"]);
    await userEvent.click(button());
    await waitFor(() => expect(th().getAttribute("aria-sort")).toBe("descending"));
    expect(ids()).toEqual(["R-087", "R-104", "R-099", "R-112"]);
    // A single column has aria-sort.
    const sorted = [...table.querySelectorAll(css("u-table-header-cell"))].filter(element => element.shadowRoot!.querySelector("[aria-sort]"));
    expect(sorted).toHaveLength(1);
  }
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Rows of any shape: a group heading across the columns, and a row of details under a request, shown by a button of the application. \`colspan\` spans a cell over the columns."
      }
    }
  },
  render: () => {
    const host = document.createElement("div");
    const open = new Set<string>();
    const toggle = (id: string) => {
      if (!open.delete(id)) {
        open.add(id);
      }
      draw();
    };
    const group = (label: string, rows: Request[]) => html\`
      <u-table-row>
        <u-table-header-cell scope="row" colspan="6">\${label}</u-table-header-cell>
      </u-table-row>
      \${rows.map(request => html\`
          \${row(request, html\` <u-button
              size="small"
              variant="secondary"
              aria-expanded=\${String(open.has(request.id))}
              aria-controls="details-\${request.id}"
              @click=\${() => toggle(request.id)}
              >Details</u-button
            >\`)}
          <u-table-row id="details-\${request.id}" ?hidden=\${!open.has(request.id)}>
            <u-table-cell colspan="6">
              \${request.applicant} asked for \${request.subject.toLowerCase()} on
              \${date.format(request.date)}. The file holds 3 supporting documents.
            </u-table-cell>
          </u-table-row>
        \`)}
    \`;
    const draw = () => render(html\`<u-table label="Requests by month">
          \${head} \${group("October 2026", [requests[0]!, requests[2]!])}
          \${group("September 2026", [requests[1]!, requests[3]!])}
        </u-table>\`, host);
    draw();
    return host;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      table
    } = await tableIn(canvasElement);
    const details = table.querySelector<TableRow>("#details-R-104")!;
    expect(details.hidden).toBe(true);
    const button = [...table.querySelectorAll(css("u-button"))][0]!;
    await userEvent.click(button);
    await waitFor(() => expect(details.hidden).toBe(false));
    expect(button.getAttribute("aria-expanded")).toBe("true");
    // The details span the width of the table.
    const cell = details.querySelector(css("u-table-cell"))!.shadowRoot!.querySelector("td")!;
    const width = table.shadowRoot!.querySelector('[part~="table"]')!.getBoundingClientRect().width;
    expect(cell.getBoundingClientRect().width).toBeGreaterThan(width * 0.95);
    expect(cell.getAttribute("aria-colspan")).toBe("6");
  }
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`selectable\`: a \`u-checkbox\` starts each row, named by \`selectMessage\` and its row header, and one in the head selects every row. \`values\` holds the \`value\` of the rows selected; each choice fires \`change\`."
      }
    }
  },
  render: () => html\`
    <u-table label="Requests" selectable>
      \${head} \${requests.map(request => row(request))}
    </u-table>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      table,
      rows
    } = await tableIn(canvasElement);
    const onChange = fn();
    table.addEventListener("change", onChange);
    const boxOf = (element: TableRow) => element.shadowRoot!.querySelector<Checkbox>('[part~="select"]')!;
    const all = boxOf(table.querySelector<TableRow>(css('u-table-row[slot="head"]'))!);
    const second = boxOf(rows()[1]!);
    await second.updateComplete;
    // In the language of the design system: \`selectMessage\`, \`selectAllLabel\`.
    expect(second.label).toBe(table.selectMessage("R-087"));
    expect(second.labelHidden).toBe(true);
    expect(all.label).toBe(table.selectAllLabel);
    await userEvent.click(second.shadowRoot!.querySelector("input")!);
    await waitFor(() => expect(table.values).toEqual(["R-087"]));
    await waitFor(() => expect(rows()[1]!.getAttribute("aria-selected")).toBe("true"));
    await waitFor(() => expect(all.indeterminate).toBe(true));
    await userEvent.click(all.shadowRoot!.querySelector("input")!);
    await waitFor(() => expect(table.values).toEqual(["R-104", "R-087", "R-112", "R-099"]));
    await waitFor(() => expect(all.checked).toBe(true));
    await userEvent.click(all.shadowRoot!.querySelector("input")!);
    await waitFor(() => expect(table.values).toEqual([]));
    expect(onChange).toHaveBeenCalledTimes(3);
  }
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Without rows in its body: the \`empty\` slot, under the header."
      }
    }
  },
  render: () => html\`
    <u-table label="Requests">
      \${head}
      <p slot="empty">No request yet.</p>
    </u-table>
  \`,
  play: async ({
    canvasElement
  }) => {
    const {
      table
    } = await tableIn(canvasElement);
    expect(table.shadowRoot!.querySelector<HTMLElement>('[part~="empty"]')!.hidden).toBe(false);
  }
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "\`loading\` while the application loads new rows from its server: the rows stay, dimmed, the table is \`aria-busy\`, and a spinner named by \`loading-label\` shows over them. Without rows, it takes the place of the empty message."
      }
    }
  },
  render: () => html\`
    <div style="display: grid; gap: 1rem">
      <u-table label="Requests" loading>\${head} \${requests.map(request => row(request))}</u-table>
      <u-table label="Archive" loading loading-label="Chargement…">
        \${head}
        <p slot="empty">No request yet.</p>
      </u-table>
    </div>
  \`,
  play: async ({
    canvasElement
  }) => {
    const [withRows, empty] = [...canvasElement.querySelectorAll<Table>(css("u-table"))];
    await withRows!.updateComplete;
    await empty!.updateComplete;
    const part = (table: Table, name: string) => table.shadowRoot!.querySelector<HTMLElement>(\`[part~="\${name}"]\`)!;
    expect(part(withRows!, "table").getAttribute("aria-busy")).toBe("true");
    await expect(part(withRows!, "spinner").shadowRoot!.querySelector("[role=progressbar]")).toHaveAccessibleName(withRows!.loadingLabel);
    // Without rows: the spinner in place of the empty message.
    expect(part(empty!, "empty").hidden).toBe(true);
    expect(part(empty!, "loading").hidden).toBe(false);
    // Loaded: the table is no longer busy.
    withRows!.loading = false;
    await withRows!.updateComplete;
    expect(part(withRows!, "table").hasAttribute("aria-busy")).toBe(false);
    expect(part(withRows!, "loading").hidden).toBe(true);
  }
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Past \`--u-table-max-block-size\`, the rows scroll under the header row. The table then takes the focus, for the keyboard, as a region named by its caption."
      }
    }
  },
  render: () => {
    const many = Array.from({
      length: 30
    }, (_, index) => ({
      ...requests[index % requests.length]!,
      id: \`R-\${String(200 + index)}\`
    }));
    return html\`
      <u-table label="Requests" style="--u-table-max-block-size: 16rem">
        \${head} \${many.map(request => row(request))}
      </u-table>
    \`;
  },
  play: async ({
    canvasElement
  }) => {
    const {
      table
    } = await tableIn(canvasElement);
    const scroller = table.shadowRoot!.querySelector<HTMLElement>('[part~="scroller"]')!;
    await waitFor(() => expect(scroller.getAttribute("tabindex")).toBe("0"));
    expect(scroller.getAttribute("role")).toBe("region");
    scroller.scrollTop = 200;
    const th = table.querySelector(css("u-table-header-cell"))!.shadowRoot!.querySelector("th")!.getBoundingClientRect();
    expect(Math.abs(th.top - scroller.getBoundingClientRect().top)).toBeLessThan(2);
  }
})`,...k.input.parameters?.docs?.source}}}})))()}j();export{T as CustomRows,w as Default,D as Empty,O as Loading,k as Scrolling,E as Selectable,A as __namedExportsOrder};