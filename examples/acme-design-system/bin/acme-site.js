#!/usr/bin/env node
// `acme-site`: the documentation site of ACME (ADR 0041 of the base), drawn
// by ACME's components, in ACME's colors: `acme-site --out site`.
import { fileURLToPath } from "node:url";
import { createSite, runSite } from "@unicorne/site";
import { loadAcmeDocs } from "../dist/docs.js";

const file = (path) => fileURLToPath(new URL(path, import.meta.url));

process.exitCode = await runSite(
  createSite({
    docs: loadAcmeDocs,
    navigation: new URL("../navigation.yaml", import.meta.url),
    define: [file("../dist/define.js")],
    styles: [file("../dist/styles.css")],
    blocks: [file("../dist/site-blocks.js")],
    brand: "acme",
  }),
  process.argv.slice(2),
);
