import { defineConfig } from "knip/config";

export default defineConfig({
  // VitePress imports these loaders from Markdown pages at build time.
  entry: [".vitepress/**/*.data.ts"],
  markdownlint: { config: [".markdownlint-cli2.jsonc"] },
});
