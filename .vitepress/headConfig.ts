import type { HeadConfig } from "vitepress";

import metadata from "../.config/metadata";

export default [
  ["meta", { content: "##f9e5af", name: "theme-color" }],
  [
    "link",
    {
      href: "/apple-touch-icon.png",
      rel: "apple-touch-icon",
      sizes: "180x180",
    },
  ],
  ["link", { href: "/logo.svg", rel: "icon", type: "image/svg+xml" }],
  [
    "link",
    {
      href: "/favicon.ico",
      rel: "alternate icon",
      sizes: "16x16",
      type: "image/png",
    },
  ],
  ["meta", { content: "Bogstag", name: "author" }],
  [
    "meta",
    {
      content:
        "markdown, knowledge-base, vitepress, obsidian, notebook, notes",
      name: "keywords",
    },
  ],

  ["meta", { content: metadata.siteName, property: "og:title" }],
  // [
  //   "meta",
  //   {
  //     content: `${metadata.targetDomain}/og.png`,
  //     property: "og:image",
  //   },
  // ],
  [
    "meta",
    { content: metadata.siteDescription, property: "og:description" },
  ],
  ["meta", { content: metadata.siteName, property: "og:site_name" }],
  [
    "link",
    {
      color: "#f9e5af",
      href: "/safari-pinned-tab.svg",
      rel: "mask-icon",
    },
  ],
  ["link", { href: "/site.webmanifest", rel: "manifest" }],
  ["meta", { content: "##f9e5af", name: "msapplication-TileColor" }],
] satisfies HeadConfig[];
