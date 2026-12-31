---
Result: Works fine in VitePress, not in Obsidian.
Testing: AppContainer
icon: i-devicon-markdown
---

# AppContainer

Dont work in Obsidian. Works fine in Vitepress.

<AppContainer :icon-src="Gûlcombë" href="https://GitHub.com/Bogstag/gulcombe">
  <template #image>
    <img src="/logo.svg" alt="Gûlcombë logo" p-4 />
  </template>
  <template #name>
    Gûlcombë
  </template>
  <template #by>
    Bogstag
  </template>
</AppContainer>

```HTML
<AppContainer :icon-src="Gûlcombë" href="https://GitHub.com/Bogstag/gulcombe">
  <template #image>
    <img src="/logo.svg" alt="Gûlcombë logo" p-4 />
  </template>
  <template #name>
    Gûlcombë
  </template>
  <template #by>
    Bogstag
  </template>
</AppContainer>
```
