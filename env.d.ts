/// <reference types="vite/client" />
/// <reference types="@nolebase/vitepress-plugin-git-changelog/types/virtual.d.ts" />
/// <reference types="@nolebase/vitepress-plugin-page-properties/client/virtual.d.ts" />

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<object, object, unknown>;
  export default component;
}

declare module "*.css" {
  const content: CSSStyleSheet;
  export default content;
}

declare module "*.md" {
  const content: string;
  export default content;
}

declare module "*.svg" {
  const src: string;
  export default src;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.yaml" {
  const value: Record<string, unknown> | Record<string, unknown>[];
  export default value;
}
