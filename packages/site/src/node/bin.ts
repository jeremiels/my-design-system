#!/usr/bin/env node
// `unicorne-site`: the documentation site that the `unicorne.config.ts` of
// the current folder declares (ADR 0041, ADR 0054), the base's at the root
// of its repository as a brand's in its own: `unicorne-site build`, `dev`,
// `versions`.
import { runSite } from "./cli.ts";
import { loadSite } from "./site.ts";

process.exitCode = await runSite(() => loadSite(), process.argv.slice(2));
