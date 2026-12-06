import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{i(),r(),{expect:s,fn:c,userEvent:l}=__STORYBOOK_MODULE_TEST__,u=o.meta({title:`Components/Tree`,component:n(`tree`),subcomponents:{TreeItem:n(`tree-item`)},tags:[`autodocs`],parameters:{a11y:{disable:!1,options:{rules:{"label-content-name-mismatch":{enabled:!1}}}},docs:{description:{component:"The `u-tree` component shows items in levels, its `u-tree-item` children. The arrow keys move, open and close them; Enter or a click chooses one, and fires `change`."}}}}),d=u.story({parameters:{docs:{description:{story:`Folders and files. A click on a chevron opens or closes its folder.`}}},render:()=>a`
    <u-tree label="Files" value="report">
      <u-tree-item label="Documents" value="docs" expanded>
        <u-tree-item label="Report" value="report"></u-tree-item>
        <u-tree-item label="Archive" value="archive">
          <u-tree-item label="2025" value="2025"></u-tree-item>
        </u-tree-item>
      </u-tree-item>
      <u-tree-item label="Pictures" value="pictures"></u-tree-item>
      <u-tree-item label="Shared with me" value="shared" disabled></u-tree-item>
    </u-tree>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-tree`)),r=[...n.querySelectorAll(t(`u-tree-item`))];await Promise.all([n,...r].map(e=>e.updateComplete)),await n.updateComplete;let i=c();n.addEventListener(`change`,i);let a=r.find(e=>e.value===`pictures`);await l.click(a.shadowRoot.querySelector(`[part~="row"]`)),s(n.value).toBe(`pictures`),s(i).toHaveBeenCalledOnce()}}),f=[`Default`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Folders and files. A click on a chevron opens or closes its folder."
      }
    }
  },
  render: () => html\`
    <u-tree label="Files" value="report">
      <u-tree-item label="Documents" value="docs" expanded>
        <u-tree-item label="Report" value="report"></u-tree-item>
        <u-tree-item label="Archive" value="archive">
          <u-tree-item label="2025" value="2025"></u-tree-item>
        </u-tree-item>
      </u-tree-item>
      <u-tree-item label="Pictures" value="pictures"></u-tree-item>
      <u-tree-item label="Shared with me" value="shared" disabled></u-tree-item>
    </u-tree>
  \`,
  play: async ({
    canvasElement
  }) => {
    const tree = canvasElement.querySelector<Tree>(css("u-tree"))!;
    const items = [...tree.querySelectorAll<TreeItem>(css("u-tree-item"))];
    await Promise.all([tree, ...items].map(element => element.updateComplete));
    await tree.updateComplete;
    const onChange = fn();
    tree.addEventListener("change", onChange);
    const pictures = items.find(item => item.value === "pictures")!;
    await userEvent.click(pictures.shadowRoot!.querySelector('[part~="row"]')!);
    expect(tree.value).toBe("pictures");
    expect(onChange).toHaveBeenCalledOnce();
  }
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as Default,f as __namedExportsOrder};