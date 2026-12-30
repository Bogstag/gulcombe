---
Result: In progress, Most situations i coverd and all in sync.
Testing: Markdown Formatters
---
# The three formatters

Currently there is three formatters that formats my notes.

- Obsidian Linter (Plugin)
- MarkdownLint-cli2 (VS Code Extension)
- The Oxidation Compiler

The two first is the active formatters and depending on where i am when writing my notes it get formatted by these two tools.

This note is a reminder of how i can get them to do the same thing.

## Rules to follow

I have synced the following settings.

| Id    | markdownlint-cli2           | Obsidian linter                        | Sync |
|-------|-----------------------------|----------------------------------------|------|
| MD001 | heading-increment           | header-increment                       | true |
| MD003 | heading-style               |                                        |      |
| MD004 | ul-style                    | unordered-list-style                   | true |
| MD005 | list-indent                 |                                        |      |
| MD007 | ul-indent                   |                                        |      |
| MD009 | no-trailing-space           |                                        |      |
| MD010 | no-hard-tab                 | convert-spaces-to-tabs                 | true |
| MD011 | no-reversed-link            |                                        |      |
| MD012 | no-multiple-blank-lines     | consecutive-blank-lines                | true |
| MD013 |                             |                                        |      |
| MD018 |                             |                                        |      |
| MD022 |                             | heading-blank-lines                    | true |
| MD025 | single-title/single-h       |                                        |      |
| MD026 | no-trailing-punctuation     | remove-trailing-punctuation-in-heading | true |
| MD027 | no-multiple-space-blockquot | blockquote-style                       | true |
| MD029 | ol-prefix                   | ordered-list-style                     | true |
| MD030 | list-marker-spac            |                                        |      |
| MD031 |                             | empty-line-around-code-fences          | true |
| MD032 | blanks-around-list          | ?                                      |      |
| MD033 |                             |                                        |      |
| MD035 | hr-style                    | ?                                      |      |
| MD036 | no-emphasis-as-heading      |                                        |      |
| MD041 | first-line-heading          | yaml-title-alias                       | true |
| MD043 |                             |                                        |      |
| MD046 |                             |                                        |      |
| MD048 |                             |                                        |      |
| MD049 | emphasis-style              |                                        |      |
| MD050 | strong-style                |                                        |      |
| MD058 | empty-line-around-tables    |                                        |      |
| MD060 |                             |                                        |      |
