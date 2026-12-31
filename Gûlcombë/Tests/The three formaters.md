---
Result: In progress. Shared formatting rules tested in CI.
Testing: Markdown Formatters
---

# The three formatters

Three tools format my notes or check their formatting.

- Obsidian Linter (Plugin)
- markdownlint-cli2 (VSCode and CI)
- Oxfmt (via `vp fmt`)

Obsidian Linter formats notes in the vault.
In the repository, `npm run ci` checks formatting with `vp check` and runs markdownlint-cli2 before building the site.

## Rules checked for CI

- **MD060 and table-format** keep columns and the delimiter row aligned.
  Obsidian uses `align-table-columns`.
  Oxfmt preserves the alignment when `proseWrap` is set to `"preserve"` in `vite.config.ts`.
- **MD013 and SEMBR003** work together on long paragraphs.
  MD013 warns above 300 characters outside tables.
  Oxfmt keeps manual line breaks between sentences so the semantic breaks survive formatting.
- **MD001 and MD025** use `front_matter_title: ""` so that a YAML title does not count as a heading.
  **MD022** uses `include_front_matter: false` when checking blank lines around headings.
- **SEMBR001** flags punctuation at the start of a line.
  The two Obsidian image embeds in this section's index use a line-specific exception for the leading `!`.
- **MD045** requires alternative text for images, including the HTML image in the AppContainer example.

## Obsidian Linter and markdownlint-cli2

| Id    | markdownlint-cli2            | Obsidian linter                        | Sync  |
| ----- | ---------------------------- | -------------------------------------- | ----- |
| MD001 | heading-increment            | header-increment                       | true  |
| MD003 | heading-style                |                                        |       |
| MD004 | ul-style                     | unordered-list-style                   | true  |
| MD005 | list-indent                  |                                        |       |
| MD007 | ul-indent                    |                                        |       |
| MD009 | no-trailing-spaces           | trailing-spaces                        | true  |
| MD010 | no-hard-tabs                 | convert-spaces-to-tabs (off)           | false |
| MD011 | no-reversed-link             |                                        |       |
| MD012 | no-multiple-blank-lines      | consecutive-blank-lines                | true  |
| MD013 | line-length                  |                                        |       |
| MD018 | no-missing-space-atx         |                                        |       |
| MD022 | blanks-around-headings       | heading-blank-lines                    | true  |
| MD025 | single-title                 |                                        |       |
| MD026 | no-trailing-punctuation      | remove-trailing-punctuation-in-heading | true  |
| MD027 | no-multiple-space-blockquote | blockquote-style                       | true  |
| MD029 | ol-prefix                    | ordered-list-style                     | true  |
| MD030 | list-marker-space            |                                        |       |
| MD031 | blanks-around-fences         | empty-line-around-code-fences          | true  |
| MD032 | blanks-around-lists          |                                        |       |
| MD033 | no-inline-html (off)         |                                        |       |
| MD035 | hr-style                     |                                        |       |
| MD036 | no-emphasis-as-heading       |                                        |       |
| MD041 | first-line-heading           | yaml-title-alias (off)                 | false |
| MD043 | required-headings            |                                        |       |
| MD045 | no-alt-text                  |                                        |       |
| MD046 | code-block-style             |                                        |       |
| MD048 | code-fence-style             |                                        |       |
| MD049 | emphasis-style               | emphasis-style                         | true  |
| MD050 | strong-style                 | strong-style                           | true  |
| MD058 | blanks-around-tables         | empty-line-around-tables               | true  |
| MD060 | table-column-style           | align-table-columns                    | true  |
