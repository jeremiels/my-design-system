// Nova's tokens as CSS (ADR 0013 of the base): `tz build` writes src/theme.css,
// Nova's values on [data-brand="nova"], from tokens/ and the base's sets.
import { defineConfig } from "@terrazzo/cli";
import { brandResolver, tokensCss } from "@unicorne/tokens/terrazzo-plugin";

export default defineConfig({
  tokens: [brandResolver({ name: "nova", sources: "./tokens" })],
  outDir: "./src/",
  plugins: [tokensCss({ brand: "nova", layer: "u.tokens.brand", page: "theme.css" })],
});
