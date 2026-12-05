#!/usr/bin/env node
// `unicorne-site`: the documentation site of the base (ADR 0041), with its
// components under the `u-` prefix. Needs the built packages: `npm run build`.
import { loadSocleDocs } from "@unicorne/catalog/socle";
import { runSite } from "./cli.ts";
import { createSite } from "./site.ts";

process.exitCode = await runSite(
  createSite({
    docs: loadSocleDocs,
    navigation: new URL(import.meta.resolve("@unicorne/components/navigation.yaml")),
    define: ["@unicorne/components/define"],
    styles: ["@unicorne/components/styles.css", "@unicorne/tokens/tokens.css"],
  }),
  process.argv.slice(2),
);
