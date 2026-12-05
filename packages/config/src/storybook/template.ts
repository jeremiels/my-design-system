// The page of every component (`docs.page`, in `unicornePreview()`):
// autodocs, plus the usage guidelines of its DSDS document (guidelines.ts).
// React elements without JSX: the package compiles with tsc alone.
import {
  Controls,
  Description,
  Markdown,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";
import { createElement, Fragment } from "react";
import { guidelinesMarkdown } from "./guidelines.ts";

/** The guidelines of the page's component, from its DSDS document. */
function Guidelines() {
  const resolved = useOf("meta");
  const markdown =
    resolved.type === "meta" ? guidelinesMarkdown(resolved.preparedMeta.component) : "";
  return markdown ? createElement(Markdown, null, markdown) : null;
}

export function DocumentationPage() {
  return createElement(
    Fragment,
    null,
    createElement(Title),
    createElement(Subtitle),
    createElement(Description),
    createElement(Primary),
    createElement(Controls),
    createElement(Guidelines),
    // Every story but the primary one, shown above.
    createElement(Stories, { includePrimary: false }),
  );
}
