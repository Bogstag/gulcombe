# Gûlcombë Agent Guide

This project is called `Gûlcombë` and that name should be used in all references that is displayed to users. If that name causes trouble or for internal use the name `Gulcombe` can be used.

## Integrations Agent Guide

Concise but detailed reference for contributors working across the `Gulcombe` repo. Improve code when you touch it; avoid one-off patterns.

### Tech Stack (by surface)

- **VitePress (`.vitepress/`)**: VitePress 2 (alpha), Vue 3, UnoCSS, TypeScript, Vite.
- **Obsidian (`.obsidian/`)**: Obsidian.md, Wikilinks, UnoCSS, mq
- **Tooling**: node, vite-press/npm, Vitest, vue, UnoCSS, TypeScript, markdown-it
- **Release/maintenance**: markdownlint-cli2, vite-plus, `.vite-hooks`, `vp staged`.
- **"Framework"**: Building upon the works of [Nólëbase](https://github.com/nolebase) and `@nolebase/integrations`.

### Structure & Responsibilities

- **Root/Build/CI/Lint**
  - `./.github/workflows`: CI pipelines.
  - `./.vite-hooks`: vp staged (pre-commit)
  - `./package.json`: The only source for scripts and package info.
  - `./vitest.config.ts`: Vite config and lint and formatting rules.
  - `./uno.config.ts`: shared UnoCSS shortcuts/rules.
- **VitePress / Docs**
  - `./`: VitePress Project Root and Source Directory
  - `./vitepress`: VitePress Config Directory
  - `./node_modules`: Modules Directory
  - `./public`: The Public Directory for static assets
  - `./index.md`: Entry for VitePress
- **Obsidian Vault**
  - `./.obsidian`: Vault settings / Configuration Directory. No Editing!
  - `./Bases`: Obsidian Base (~/.agents/skills/obsidian-bases/SKILL.md)
  - `./Catalog`: Unclear TBD
  - `./Gûlcombë`: Currently Meta folder for work and setting up everything.
  - `./Inbox`: Everything new should be in this folder, needs work before moving into vault.
  - `./Inbox/Clippings`: Inbox for Obsidian Web Clipper a browser extension, lets you save web content.
  - `./Notes`: Main Notes Directory
  - `./System`: Everything that is needed for Vault to work. Templates, code and a lot more.
  - `./Home.md`: Entry for user of the vault with Obsidian application. Dashboard
  - `./packages/unconfig-VitePress`: VitePress config helpers.

### Styling & Components

- Prefer Vue v-bind class arrays for readability when working with UnoCSS & tailwindcss, do: `:class="['px-2 py-1','flex items-center','bg-white/50 dark:bg-black/50']"`,
  don't do `class="px-2 py-1 flex items-center bg-white/50 dark:bg-black/50"`, don't do `px="2" py="1" flex="~ items-center" bg="white/50 dark:black/50"`;
  avoid long inline `class=""`.
  Refactor legacy when you touch it.
- Use/extend UnoCSS shortcuts/rules in `uno.config.ts`; add new shortcuts/rules/plugins there when standardizing styles. Prefer UnoCSS over Tailwind.
- Use Iconify icon sets; avoid bespoke SVGs.

### Testing Practices

- Vitest for tests. Keep runs targeted for speed.
- For any investigated bug or issue, try to reproduce it first with a test-only reproduction before changing production code. Prefer a unit test; if that is not possible, use the smallest higher-level automated test that can still reproduce the problem.
- Mock IPC/services with `vi.fn`/`vi.mock`; do not rely on real Electron runtime.
- For external providers/services, add both mock-based tests and integration-style tests (with env guards) when feasible. You can mock imports with Vitest.
- Grow component/e2e coverage progressively (Vitest browser env where possible). Use `expect` and assert mock calls/params.
- When writing tests, prefer line-by-line `expect` or assertion statements.
- Avoid writing tests for impossible runtime states, such as `expect` against constants that never change, or asserting object mutations that can only happen inside the same Vitest case setup.
- Avoid mocking `globalThis` or built-in modules by directly using `Object.defineProperty(...)`.
  If needed, use `node:worker_threads` to load another worker and simulate that situation, or build a mini CLI to reproduce and verify behavior.
  For DOM and Web Platform APIs, prefer Vitest browser mode instead of hard-mocking platform internals. If tests already use those patterns, progressively refactor them.

### TypeScript / IPC / Tools

- Keep JSON Schemas provider-compliant (explicit `type: object`, required fields; avoid unbounded records).
- Favor functional patterns + DI (`injeca`); avoid new class hierarchies unless extending browser APIs (classes are harder to mock/test).
- Centralize Eventa contracts; use `@moeru/eventa` for all events.
- When a user asks to use a specific tool or dependency, first check Context7 docs with the search tool, then inspect actual usage of the dependency in this repo.
- If multiple names are returned from Context7 without a clear distinction, ask the user to choose or confirm the desired one.
- If docs conflict with typecheck results, inspect the dependency source under `node_modules` to diagnose root cause and fix types/bugs.

### CSS/UNO

- Use/extend UnoCSS shortcuts in `uno.config.ts`.
- Prefer grouped class arrays for readability; refactor legacy inline strings when possible.

### Naming & Comments

- File names: kebab-case.
- Avoid classes unless extending runtime/browser APIs; FP + DI is easier to test/mock.
- Add clear, concise comments for utils, math, OS-interaction, algorithm, shared, and architectural functions that explain what the function does.
- When moving/refactoring/fixing/updating code, keep existing comments intact and move them with the code. If a comment is truly unnecessary, replace it with a comment stating it previously described X and why it was removed.
- Avoid stubby/hacky scaffolding; prefer small refactors that leave code cleaner.
- You can leave Notices or Todos there you see fit. If you see something that is not working when you are working on something else. Add markers:
- You can use any of these markers, they are in three groups.
  - "TODO": ["TODO", "TODOs", "LOOKUP", "CHANGE"] for things that can be done later and is not a emergency.
  - "FIXME": ["FIXME", "FIXIT", "FIX"] for non critical errors or problems or then a soultuions is clear.
  - "BUG": ["BUG", "ERROR", "PROBLEM"] for more serious errors or problems or when a solutions is not apparent.
  - You can set markers anywhere but if possible set them in a comment or someplace hidden from users. This are examples that works with the current configuration:
    - `<!-- Marker: Description -->`, HTML Comment, Markdown
    - `//- Marker: Description`, PUG Comment
    - `REM Marker: Description`, BAT Comment
    - `- Marker: Description`, Markdown list
    - `%% Marker: Description %%`, Obsidian special
    - `/* Marker: Description */`, JSON, XML, JavaDoc
    - `// Marker: Description`, JS, TS,
    - `# Marker: Description`, BASH, INI

### PR / Workflow Tips

- Maintain structured `README.md` documentation for each `packages/` and `apps/` entry, covering what it does, how to use it, when to use it, and when not to use it.
- Use Conventional Commits for commit messages (e.g., `feat: add runner reconnect backoff`).
- For new feature requirements or requirement-related tasks involving `node:*` built-in modules, DOM operations, Vue composables, Vite plugins, or GitHub Actions workflows, always do deep research for suitable existing libraries or open source modules first.
  Before choosing any library, always ask the user to choose and help judge which option is right.
- Never choose generalized utility libraries on your own (for example, `es-toolkit`, utilities from `GitHub.com/unjs`, or tiny tools from `GitHub.com/tinylib`) without explicit user confirmation. If the user is working spec-driven, list candidate choices in a clear and concise Markdown comparison table.
- Before planning or writing new utilities/functions, always search for existing internal implementations first. If the logic could become shared utilities, proactively propose that shared approach to users and developers.

### TypeScript Coding Regulations

These guidelines apply to all TypeScript code across the repo:

- Do not create commits during implementation for this spec.
- For implemented modules, use Vitest whenever possible to verify behavior and passing tests.

- Prefer type generics wherever possible. Do not use `any`. Only use `as unknown as <target expected type>` when avoiding it is nearly impossible and the type cannot be fixed safely.
- For every module export (internal or package-level), include clear `/** ... */` JSDoc that explains:
  - What the function does.
  - When to use it.
  - What to expect.
- Use the following JSDoc/TSDoc format for exported functions/classes/types:

  ```ts
  /**
   * One-line summary of behavior.
   *
   * Use when:
   * - Scenario A
   * - Scenario B
   *
   * Expects:
   * - Input assumptions and ordering guarantees
   *
   * Returns:
   * - Output shape and guarantees
   */
  ```

- For `describe`, `it`, and all `expect*` usage in tests, include examples by using `@example`.
- For all exported interfaces, especially configurable options, document:
  - What each interface/option does.
  - When to use it.
  - The use cases it is intended for.
  - `@default` for every option that has a default value.
- For all runner, CLI, and high-level orchestrator code (exported or not), `/** ... */` JSDoc is required and must include a clear ASCII call-stack diagram using `{@link ...}` references where applicable.
- Use this call-stack section format in orchestrator/runner/CLI JSDoc:

  ```ts
  /**
   * ...
   *
   * Call stack:
   *
   * collectEvalEntries (../runner)
   *   -> {@link createRunnerSchedule}
   *     -> {@link createMatrixCombinations}
   *       -> {@link VievalScheduledTask}[]
   */
  ```

- Wherever math, OS, exec, process, args, networking, files, or directories are involved, add comments explaining the purpose and why the code is needed.
- For all normalizers (exported or not) that normalize outputs, formats, filenames, or values (excluding config default normalization), add `/** ... */` with before/after examples.
- Use this normalizer documentation format:

  ```ts
  /**
   * Normalizes <target>.
   *
   * Before:
   * - "ExampleInput"
   *
   * After:
   * - "example-output"
   */
  ```

- Do not move everything into constants. One-time or two-time constants should remain near usage (typically near the top after imports) with clear `/** ... */` explaining why.
- For configurable options with defaults, prefer `@moeru/std` merge functions and define defaults as documented objects when possible, instead of broad standalone constants.
- For retry, backoff, and limit values, do not use one standalone constant to cover everything.
- Avoid hardcoded Unix/macOS/Windows path literals; prefer path-safe array arguments and cross-platform handling.
- For test cases, do not rely on smoke-only tests. Reproduce bugs/failures before patching, then keep comments explaining root cause and fix rationale.
- Use this root-cause block format in regression tests when relevant:

  ```ts
  // ROOT CAUSE:
  //
  // If XXXX, some XXX case happens.
  // This happens because where line ...
  //
  // <before-patch behavior/code>
  //
  // We fixed this by XXX, XXX, XXX.
  // <after-patch behavior/code>
  ```

- Do not split modules into sections using separators like `========`; split into modules instead, except for types/interfaces used nowhere else.
- Do not overuse table-driven style. In many cases, keep table arrays inline and map directly with `.map(...)`.
- Prefer early returns, keep functions simple, and limit nesting to one or two levels.
