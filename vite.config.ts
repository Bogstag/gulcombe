// oxlint-disable-next-line import/no-nodejs-modules
import { join } from "node:path";

import metadata from "@config/metadata";
import { presetVite } from "@nolebase/integrations/vitepress/vite";
import {
  GitChangelog,
  GitChangelogMarkdownSection,
} from "@nolebase/vitepress-plugin-git-changelog/vite";
import UnoCSS from "unocss/vite";
import Components from "unplugin-vue-components/vite";
import Inspect from "vite-plugin-inspect";
import vueDevTools from "vite-plugin-vue-devtools";
import { defineConfig } from "vite-plus";

// const gulcombe = presetVite({
//   gitChangelog: {
//     options: {
//       markdownSection: {
//         excludes: [join("toc.md"), join("index.md")],
//       },
//     },
//   },
//   pageProperties: {
//     options: {
//       markdownSection: {
//         excludes: [join("toc.md"), join("index.md")],
//       },
//     },
//   },
// });

export default defineConfig({
  assetsInclude: ["*.ttf"],
  build: { target: "esnext" },
  check: {},
  create: {},
  defaultPackage: "./.vitepress",
  devtools: {
    apply: "serve",
    builtinDevTools: true,
    dockPreferences: {
      defaultMode: "float",
      defaultPosition: "right",
    },
    embeddedVisibility: "normal",
  },
  fmt: {
    ignorePatterns: [
      ".devtools-oxc/",
      ".vite-hooks/",
      ".vitepress/cache/",
      ".vitepress/dist/",
      "node_modules/",
      "test/snapshots/**",
    ],
    objectWrap: "collapse",
    overrides: [
      {
        files: ["[jsonc]", "**/*.jsonc"],
        options: { trailingComma: "none" },
      },
      { files: ["renovate.jsonc"], options: { useTabs: true } },
    ],
    printWidth: 70,
    proseWrap: "never",
    sortImports: {
      groups: [
        "type",
        { newlinesBetween: true },
        "builtin",
        "external",
        { newlinesBetween: true },
        ["internal", "subpath"],
        ["parent", "sibling", "index"],
        { newlinesBetween: true },
        "style",
        "unknown",
      ],
    },
    sortPackageJson: { sortScripts: true },
    sortTailwindcss: true,
    trailingComma: "all",
  },
  lint: {
    categories: {
      correctness: "error",
      pedantic: "warn",
      perf: "warn",
      restriction: "warn",
      style: "warn",
      suspicious: "warn",
    },
    env: {
      browser: true,
      builtin: true,
      esnext: true,
      node: true,
      vitest: true,
      vue: true,
    },
    ignorePatterns: [
      ".devtools-oxc/",
      ".vite-hooks/",
      ".vitepress/cache/",
      ".vitepress/dist/",
      "node_modules/",
      "test/snapshots/**",
    ],
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
    ],
    options: {
      reportUnusedDisableDirectives: "error",
      typeAware: true,
      typeCheck: true,
    },
    overrides: [],
    plugins: [
      "import",
      "jsdoc",
      "node",
      "oxc",
      "typescript",
      "vitest",
      "vue",
    ],
    rules: {
      "capitalized-comments": ["off"],
      "func-style": ["error", "declaration"],
      "import/no-cycle": ["error", { maxDepth: 3 }],
      "import/no-relative-parent-imports": "allow",
      "import/no-unassigned-import": [
        "error",
        { allow: ["**/*.css"] },
      ],
      "new-cap": [
        "error",
        {
          capIsNewExceptions: [
            "Inspect",
            "Components",
            "UnoCSS",
            "BiDirectionalLinks",
          ],
        },
      ],
      "no-async-await": "allow",
      "no-console": ["warn", { allow: ["info", "error"] }],
      "no-continue": "warn",
      "no-cycle": ["error", { maxDepth: 3 }],
      "no-default-export": "off",
      "no-duplicate-imports": [
        "error",
        { allowSeparateTypeImports: true },
      ],
      "no-magic-numbers": [
        "error",
        {
          ignoreArrayIndexes: true,
          ignoreClassFieldInitialValues: true,
          ignoreDefaultValues: true,
          ignoreEnums: true,
        },
      ],
      "no-named-export": "off",
      "no-nodejs-modules": ["error", { allow: [] }],
      "no-optional-chaining": "off",
      "no-sync": "allow",
      "no-top-level-await": "allow",
      "no-warning-comments": [
        "allow",
        {
          decoration: ["//", "#", "<!--"],
          location: "start",
          terms: ["todo:", "TODO:", "fixme:"],
        },
      ],
      "one-var": "allow",
      "prefer-default-export": "off",
      "prefer-readonly-parameter-types": "allow",
      "sort-imports": [
        "warn",
        { allowSeparatedGroups: true, ignoreDeclarationSort: true },
      ],
      "sort-keys": [
        "error",
        "asc",
        { allowLineSeparatedGroups: true, natural: true },
      ],
      "sort-vars": "error",

      // Imported rules
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
  },
  optimizeDeps: {
    // vitepress is aliased with replacement `join(DIST_CLIENT_PATH, '/index')`, This needs to be excluded from optimization
    exclude: ["vitepress"],
  },
  pack: {},
  plugins: [
    Inspect(),
    Components({
      dirs: ".vitepress/theme/components",
      dts: ".vitepress/components.d.ts",
      include: [/\.vue$/u, /\.md$/u],
    }),
    UnoCSS(),
    // gulcombe,
    // ...gulcombe.plugins(),
    vueDevTools(),
    // oxlint-disable-next-line new-cap
    GitChangelog({
      maxGitLogCount: 200,
      repoURL: metadata.githubRepoLink,
    }),
    // oxlint-disable-next-line new-cap
    GitChangelogMarkdownSection({
      sections: { disableContributors: true },
    }),
  ],
  preview: {},
  resolve: { tsconfigPaths: true },
  run: {
    tasks: {
      "build:site": {
        cache: {
          input: [
            { auto: true },
            "!.vitepress/.temp/**",
            "!.vitepress/dist/**",
            "!node_modules",
            "!node_modules/.vite-temp/**",
          ],
          output: [".vitepress/dist/**"],
        },
        command: "vitepress build",
      },
    },
  },
  server: {},
  // This dependency ships raw Vue components that Node cannot load directly.
  ssr: { noExternal: ["@unlazy/vue"] },
  staged: { "*": "vp check --fix" },
  test: {},
});
