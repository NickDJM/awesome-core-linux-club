import js from "@eslint/js";
import prettier from "eslint-config-prettier";

const files = ["*.js", "*.cjs"];
const ignores = [
  "docs/.vitepress/cache/",
  "docs/.vitepress/dist/",
  "!.*.js",
  "!.*.mjs",
  "!.*.cjs",
];

const config = {};

export default [
  js.configs.recommended,
  prettier,
  config,
  {
    files,
  },
  {
    ignores,
  },
];
