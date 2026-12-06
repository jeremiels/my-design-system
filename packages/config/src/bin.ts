#!/usr/bin/env node
// `unicorne-config`: the commands of the base's tools that no tool of their
// own runs (ADR 0054), in the folder of a design system. Its settings are in
// its `unicorne.config.ts`.
//
//   unicorne-config dsds             validate and check the format of the DSDS documents
//   unicorne-config compat           the CSS sheets against the browserslist
import { spawnSync } from "node:child_process";
import { compatFindings } from "./compat.ts";
import { dsdsFiles } from "./dsds.ts";
import { loadSettings } from "./settings.ts";

const root = process.cwd();
const print = (text: string) => process.stdout.write(`${text}\n`);
const fail = (text: string) => process.stderr.write(`${text}\n`);
const [command] = process.argv.slice(2);
const settings = await loadSettings(root);

/** Runs a tool of the design system's node_modules/.bin, and returns its exit code. */
function run(tool: string, toolArgs: string[]): number {
  return spawnSync(tool, toolArgs, { cwd: root, stdio: "inherit", shell: false }).status ?? 1;
}

switch (command) {
  case "dsds": {
    const files = await dsdsFiles(root, settings.dsds?.documents ?? ["./design-system.dsds.yaml"]);
    process.exitCode =
      run("dsds-validate", ["--strict", ...files]) || run("dsds-format", ["--check", ...files]);
    break;
  }
  case "compat": {
    const findings = await compatFindings(root, settings.compat);
    if (findings.length > 0) {
      fail(findings.join("\n"));
      fail(
        `\n${findings.length} CSS feature(s) not supported by the browserslist matrix. ` +
          "Fix them, or add a reviewed entry to `compat.ignored` in unicorne.config.ts.",
      );
      process.exitCode = 1;
    } else {
      print("CSS compat: no unsupported feature for the browserslist matrix.");
    }
    break;
  }
  default:
    fail("Usage: unicorne-config dsds | compat");
    process.exitCode = 1;
}
