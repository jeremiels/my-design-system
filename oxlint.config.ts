// The lint rules of the base (ADR 0054), as every design system extends them.
import { defineConfig } from "oxlint";
import unicorne from "@unicorne/config/oxlint";

export default defineConfig({ extends: [unicorne] });
