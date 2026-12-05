import preview from "#.storybook/preview";
import { css, html, tag } from "@unicorne/config/storybook/stories";
import { ifDefined } from "lit/directives/if-defined.js";
import { expect, fn, userEvent, waitFor } from "storybook/test";
import type { Button } from "../button/button";
import type { MenuItem } from "../menu-item/menu-item";
import type { Menu } from "./menu";

/** The menu of the story and its items, once rendered. */
async function menuIn(canvasElement: HTMLElement) {
  const menu = canvasElement.querySelector<Menu>(css("u-menu"))!;
  const items = [...menu.querySelectorAll<MenuItem>(css("u-menu-item"))];
  await Promise.all([menu, ...items].map((element) => element.updateComplete));
  // The trigger is a `u-button`; its native control carries the name and the ARIA.
  const trigger = menu.shadowRoot!.querySelector<Button>('[part~="trigger"]')!;
  await trigger.updateComplete;
  return {
    menu,
    items,
    trigger,
    control: trigger.shadowRoot!.querySelector("button")!,
    popup: menu.shadowRoot!.querySelector<HTMLElement>('[part~="menu"]')!,
  };
}

/** Waits for the popup's transitions: axe sees its final state. */
async function popupSettled(popup: HTMLElement) {
  for (;;) {
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    const running = popup.getAnimations({ subtree: true });
    if (running.length === 0) {
      return;
    }
    await Promise.allSettled(running.map((animation) => animation.finished));
  }
}

const meta = preview.meta({
  title: "Components/Menu",
  component: tag("menu"),
  subcomponents: { MenuItem: tag("menu-item") },
  tags: ["autodocs"],
  argTypes: {
    disabled: { control: "boolean" },
  },
  args: {
    label: "Actions",
    disabled: false,
  },
  parameters: {
    a11y: { disable: false },
    docs: {
      description: {
        component:
          "The `u-menu` component is a button that opens a list of actions, its `u-menu-item` children. The arrow keys move between the items; Enter, Space or a click fires the item's `click` and closes the menu. Each opening and closing fires `u-toggle`, with its `reason`.",
      },
    },
  },
});

export const Default = meta.story({
  parameters: {
    docs: {
      description: {
        story: "A menu of three actions. A click on an item fires its `click` and closes the menu.",
      },
    },
  },
  render: (args) => html`
    <u-menu label=${ifDefined(args.label)} ?disabled=${args.disabled}>
      <u-menu-item value="rename">Rename</u-menu-item>
      <u-menu-item value="duplicate">Duplicate</u-menu-item>
      <u-menu-item value="delete">Delete</u-menu-item>
    </u-menu>
  `,
  play: async ({ canvasElement }) => {
    const { menu, items, trigger, control, popup } = await menuIn(canvasElement);
    await expect(control).toHaveAccessibleName("Actions");
    const onClick = fn();
    items[1]!.addEventListener("click", onClick);
    await userEvent.click(trigger);
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await userEvent.click(items[1]!);
    expect(onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(menu.open).toBe(false));
    await popupSettled(popup);
  },
});

export const Open = meta.story({
  parameters: {
    docs: {
      description: {
        story: "The menu open, its first item focused. A disabled item is skipped by the keys.",
      },
    },
  },
  render: () => html`
    <u-menu label="Order 42">
      <u-menu-item value="track">Track the parcel</u-menu-item>
      <u-menu-item value="invoice" disabled>Download the invoice</u-menu-item>
      <u-menu-item value="cancel">Cancel the order</u-menu-item>
    </u-menu>
  `,
  play: async ({ canvasElement }) => {
    const { items, trigger, control, popup } = await menuIn(canvasElement);
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(popup.matches(":popover-open")).toBe(true));
    await waitFor(() => expect(control.getAttribute("aria-expanded")).toBe("true"));
    expect(items[1]!.getAttribute("aria-disabled")).toBe("true");
    await popupSettled(popup);
  },
});

export const Choices = meta.story({
  parameters: {
    docs: {
      description: {
        story:
          'Items of `type="checkbox"` toggle, items of `type="radio"` and the same `name` form a group: `menuitemcheckbox`, `menuitemradio` and `aria-checked`. Space checks an item and keeps the menu open; a click or Enter checks it and closes the menu. Each change fires `change` from the item.',
      },
    },
  },
  render: () => html`
    <u-menu label="View">
      <u-menu-item type="checkbox" value="grid" checked>Show the grid</u-menu-item>
      <u-menu-item type="checkbox" value="rulers">Show the rulers</u-menu-item>
      <u-menu-item type="radio" name="size" value="small">Small icons</u-menu-item>
      <u-menu-item type="radio" name="size" value="large" checked>Large icons</u-menu-item>
      <u-menu-item value="reset">Reset the view</u-menu-item>
    </u-menu>
  `,
  play: async ({ canvasElement }) => {
    const menu = canvasElement.querySelector<Menu>(css("u-menu"))!;
    await menu.updateComplete;
    const items = [...menu.querySelectorAll<MenuItem>(css("u-menu-item"))];
    await Promise.all(items.map((item) => item.updateComplete));
    expect(items.map((item) => item.getAttribute("role"))).toEqual([
      "menuitemcheckbox",
      "menuitemcheckbox",
      "menuitemradio",
      "menuitemradio",
      "menuitem",
    ]);
    const onChange = fn();
    menu.addEventListener("change", onChange);
    const trigger = menu.shadowRoot!.querySelector<Button>('[part~="trigger"]')!;
    await userEvent.click(trigger.shadowRoot!.querySelector("button")!);
    await waitFor(() => expect(menu.open).toBe(true));
    await userEvent.click(items[1]!);
    expect(items[1]!.checked).toBe(true);
    expect(onChange).toHaveBeenCalledOnce();
    await waitFor(() => expect(menu.open).toBe(false));
  },
});
