# How to

Test [[Obsidian Plugins]]

## TOC

[[toc]]

## Elven letters

<div class="tengBold goldGradient">Gûlcombë</div>

## Icon

Prefix: `i-`

- Normal: <span class="i-fluent-color:book-16" />
- xl:text-xl: <span class="i-fluent-color:book-16 xl:text-xl" />
- ext-3xl: <span class="i-fluent-color:book-16 text-3xl" />

## AppContainer

Dont work in Obsidian.

<AppContainer :icon-src="Gûlcombë" href="https://GitHub.com/Bogstag/gulcombe">
  <template #image>
    <img src="/logo.svg" p-4 />
  </template>
  <template #name>
    Gûlcombë
  </template>
  <template #by>
    Bogstag
  </template>
</AppContainer>

## Disable

### MarkdownLint

- All rules:
    - <!-- markdownlint-disable -->
  - <!-- markdownlint-enable -->
- All rules for the current line:
    - <!-- markdownlint-disable-line -->
- All rules for the next line:
  - <!-- markdownlint-disable-next-line -->
- 1+ rules by name:
  - <!-- markdownlint-disable MD005 -->
  - <!-- markdownlint-enable MD001 -->
- 1+ rules by name for the current line:
  - <!-- markdownlint-disable-line MD001 MD005  -->
  - <!-- markdownlint-disable-next-line MD001 MD005  -->
- Capture, Restore the current rule configuration:
  - <!-- markdownlint-capture -->
  - <!-- markdownlint-restore -->
