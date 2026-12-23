import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["scripts/secrets.mjs", "vendor/"] },
  js.configs.recommended,
  { files: ["*.js"], languageOptions: { sourceType: "script", globals: globals.browser } },
  { files: ["test/*.js"], languageOptions: { sourceType: "commonjs", globals: globals.node } },
  { files: ["tools/*.mjs"], languageOptions: { globals: globals.node } },
];
