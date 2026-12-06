import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,h as n,m as r,n as i,p as a,r as o}from"./iframe-Dk-EjHG6.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),r(),{expect:s,userEvent:c,waitFor:l}=__STORYBOOK_MODULE_TEST__,u=o.meta({title:`Components/Tag`,component:n(`tag`),subcomponents:{TagGroup:n(`tag-group`)},tags:[`autodocs`],parameters:{docs:{description:{component:"The `u-tag` component is a keyword: a category, a filter applied, a value chosen. Several tags go in a `u-tag-group`, a named list. A `removable` tag fires `u-remove`; the application removes it, and the group moves the focus to a neighbor."}}}}),d=u.story({render:()=>a`
    <u-tag-group label="Topics">
      <u-tag>Housing</u-tag>
      <u-tag>Transport</u-tag>
      <u-tag>Health</u-tag>
    </u-tag-group>
  `,play:async({canvasElement:e})=>{let n=e.querySelector(t(`u-tag-group`));await n.updateComplete,s(n.getAttribute(`role`)).toBe(`list`),s(n.getAttribute(`aria-label`)).toBe(`Topics`);for(let e of n.querySelectorAll(t(`u-tag`)))s(e.getAttribute(`role`)).toBe(`listitem`)}}),f=u.story({parameters:{docs:{description:{story:"Filters applied: the application removes a tag on its `u-remove`. The name of each remove button holds the tag's text (`removeMessage`)."}}},render:()=>a`
    <u-tag-group
      label="Filters applied"
      @u-remove=${e=>e.target.remove()}
    >
      <u-tag removable>Paris</u-tag>
      <u-tag removable>Lyon</u-tag>
      <u-tag removable>Marseille</u-tag>
    </u-tag-group>
  `,play:async({canvasElement:e})=>{let n=[...e.querySelector(t(`u-tag-group`)).querySelectorAll(t(`u-tag`))];await Promise.all(n.map(e=>e.updateComplete));let r=e=>e.shadowRoot.querySelector(`[part~="remove-button"]`);await r(n[0]).updateComplete,await s(r(n[0]).shadowRoot.querySelector(`button`)).toHaveAccessibleName(n[0].removeMessage(`Paris`)),await c.click(r(n[0])),await l(()=>s(n[0].isConnected).toBe(!1)),await l(()=>s(document.activeElement).toBe(n[1])),await c.click(r(n[2])),await l(()=>s(document.activeElement).toBe(n[1]))}}),p=[`Default`,`Removable`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => html\`
    <u-tag-group label="Topics">
      <u-tag>Housing</u-tag>
      <u-tag>Transport</u-tag>
      <u-tag>Health</u-tag>
    </u-tag-group>
  \`,
  play: async ({
    canvasElement
  }) => {
    const group = canvasElement.querySelector<TagGroup>(css("u-tag-group"))!;
    await group.updateComplete;
    expect(group.getAttribute("role")).toBe("list");
    expect(group.getAttribute("aria-label")).toBe("Topics");
    for (const tag of group.querySelectorAll(css("u-tag"))) {
      expect(tag.getAttribute("role")).toBe("listitem");
    }
  }
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      description: {
        story: "Filters applied: the application removes a tag on its \`u-remove\`. The name of each remove button holds the tag's text (\`removeMessage\`)."
      }
    }
  },
  render: () => html\`
    <u-tag-group
      label="Filters applied"
      @u-remove=\${(event: Event) => (event.target as Element).remove()}
    >
      <u-tag removable>Paris</u-tag>
      <u-tag removable>Lyon</u-tag>
      <u-tag removable>Marseille</u-tag>
    </u-tag-group>
  \`,
  play: async ({
    canvasElement
  }) => {
    const group = canvasElement.querySelector<TagGroup>(css("u-tag-group"))!;
    const tags = [...group.querySelectorAll<Tag>(css("u-tag"))];
    await Promise.all(tags.map(tag => tag.updateComplete));
    const button = (tag: Tag) => tag.shadowRoot!.querySelector<Button>('[part~="remove-button"]')!;
    await button(tags[0]!).updateComplete;
    // The remove button is a \`u-button\`, named by \`label\` on its native control.
    await expect(button(tags[0]!).shadowRoot!.querySelector("button")!).toHaveAccessibleName(tags[0]!.removeMessage("Paris"));

    // The focus moves to the tag that takes its place.
    await userEvent.click(button(tags[0]!));
    await waitFor(() => expect(tags[0]!.isConnected).toBe(false));
    await waitFor(() => expect(document.activeElement).toBe(tags[1]));

    // The last tag: to the one before it.
    await userEvent.click(button(tags[2]!));
    await waitFor(() => expect(document.activeElement).toBe(tags[1]));
  }
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Default,f as Removable,p as __namedExportsOrder};