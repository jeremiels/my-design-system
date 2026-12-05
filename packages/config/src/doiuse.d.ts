// doiuse ships no types: what compat.ts uses of it, as a PostCSS plugin.
declare module "doiuse" {
  import type { Plugin } from "postcss";

  export default function doiuse(options: {
    ignore?: string[];
    onFeatureUsage?: (usage: { message: string }) => void;
  }): Plugin;
}
