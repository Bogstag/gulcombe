# The three formaters

[[How to]]

Currently there is three formaters that formats my notes.

- Obsidian Linter (Plugin)
- MarkdownLint-cli2 (VS Code Extension)
- The Oxidation Compiler

The two first is the active formaters and depending on where i am when writing my notes it get formated by these two tools.

This note is a reminder of how i can get them to do the same thing.

## Rules to follow

### MD001 - Heading levels should only increment by one level at a time

Heading levels should only increment by one level at a time.

- Obsidian
  - header-increment: true, start-at-h2: false
- MarkdownLint
  - MD001 on as default

### MD022 - Headings should be surrounded by blank lines

- Obsidian
  - "heading-blank-lines":
    - "bottom": true
    - "empty-line-after-yaml": true
- MarkdownLint
  - "include_front_matter": true,

### MD041 - First line in a file should be a top-level heading

- Obsidian
  - "file-name-heading": enabled
    - Also inserts heading if missing.
- MarkdownLint
  - "allow_preamble": true

## Settings sync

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
