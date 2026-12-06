#!/usr/bin/env node
// `unicorne-site` (ADR 0041): the command itself is `@unicorne/site/bin`. A
// file of the repository, so that `npm ci` links it before any build: in the
// base, the `@unicorne/source` condition runs it from its sources; in a
// design system, from the archive's `dist/`.
import "@unicorne/site/bin";
