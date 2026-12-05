// ACME's own component, in ACME's Storybook, next to the base's stories it
// replays (ADR 0054 of the base).
import preview from "#.storybook/preview";
import { html } from "lit";
import { expect } from "storybook/test";
import type { AcmeCard } from "./acme-card.ts";

const meta = preview.meta({
  title: "Components/Card",
  component: "acme-card",
  args: { heading: "Demande n° 42", actionLabel: "Ouvrir" },
  render: ({ heading, actionLabel }) =>
    html`<acme-card heading=${heading} action-label=${actionLabel}>
      <p>Envoyée le 12 novembre, en attente de validation.</p>
    </acme-card>`,
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector<AcmeCard>("acme-card")!;
    await card.updateComplete;
    const heading = card.shadowRoot!.querySelector("h2")!;
    await expect(heading).toHaveTextContent("Demande n° 42");
    // Its action is ACME's button, the override of the base's.
    await expect(card.shadowRoot!.querySelector("acme-button")).toHaveTextContent("Ouvrir");
  },
});

export const WithoutAction = meta.story({
  args: { actionLabel: "" },
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector<AcmeCard>("acme-card")!;
    await card.updateComplete;
    await expect(card.shadowRoot!.querySelector("acme-button")).toBeNull();
  },
});
