// The build renderer needs local font and logo bytes before the site is published.
// oxlint-disable-next-line import/no-nodejs-modules
import { promises as fs, readFileSync } from "node:fs";

import { presetMarkdownIt } from "@nolebase/integrations/vitepress/markdown-it";
import { transformHeadMeta } from "@nolebase/vitepress-plugin-meta";
import { buildEndGenerateOpenGraphImages } from "@nolebase/vitepress-plugin-og-image/vitepress";
import { calculateSidebar } from "@nolebase/vitepress-plugin-sidebar";
import sharp from "sharp";
import { defineConfig } from "vitepress";

import metadata from "../.config/metadata";
import headConfig from "./headConfig";

const gulcombe = presetMarkdownIt();

function searchTagText(tags: unknown): string {
  if (!Array.isArray(tags)) {
    return "";
  }

  const searchTags = tags.filter(
    (tag): tag is string => typeof tag === "string" && tag !== "",
  );
  const emptyTagCount = 0;
  if (searchTags.length === emptyTagCount) {
    return "";
  }
  return `Tags: #${searchTags.join(", #")}`;
}

function searchContent(
  content: string,
  title: unknown,
  tags: unknown,
): string {
  const headingMatch = /^# .*/mu.exec(content);
  const tagsText = searchTagText(tags);

  if (headingMatch) {
    const contentStart = 0;
    const headingEnd = headingMatch.index + headingMatch[0].length;
    return [
      content.slice(contentStart, headingEnd),
      tagsText,
      content.slice(headingEnd),
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  let heading = "";
  if (typeof title === "string" && title !== "") {
    heading = `# ${title}`;
  }
  return [heading, tagsText, content].filter(Boolean).join("\n\n");
}

const nav = [
  { link: "/", text: "Home" },
  { link: "/Notes/", text: "Notes" },
  { link: "/Catalog/", text: "Catalog" },
  { link: "/Gûlcombë/", text: "Meta" },
  { link: "/toc", text: "Updates" },
];
const sidebar = calculateSidebar([
  { folderName: "Notes", separate: true },
  { folderName: "Catalog", separate: true },
  { folderName: "Gûlcombë", separate: true },
]);

const generateImages = buildEndGenerateOpenGraphImages({
  baseUrl: metadata.targetDomain,
  category: {
    byCustomGetter: ({ normalizedSourceFilePath }) =>
      nav.find(
        ({ link }) =>
          link !== "/" && normalizedSourceFilePath.startsWith(link),
      )?.text ?? "Knowledge base",
  },
  svgFontBuffers: [
    readFileSync(
      new URL(
        "../public/tengwar-annatar-glaemscrafu-bold.woff2",
        import.meta.url,
      ),
    ),
  ],
  // Resvg requires raster data for external images. Render the homepage logo locally.
  async svgImageUrlResolver(url) {
    if (url !== "https://assets.invalid/logo.svg") {
      throw new Error(`Unknown Open Graph asset: ${url}`);
    }
    const logoWidth = 840;
    const logo = await fs.readFile(
      new URL("../public/logo.svg", import.meta.url),
    );
    return sharp(logo).resize(logoWidth).png().toBuffer();
  },
  templateSvgPath: ".vitepress/og-template.svg",
});

export default defineConfig({
  async buildEnd(config) {
    // The generator only visits sidebar links. Include navigation pages in its
    // input without adding them to the visible sidebar.
    const { themeConfig } = config.site;
    const originalSidebar = themeConfig.sidebar;
    try {
      if (Array.isArray(sidebar)) {
        themeConfig.sidebar = [...nav, ...sidebar];
      } else {
        themeConfig.sidebar = [
          ...nav,
          ...Object.values(sidebar).flat(),
        ];
      }
      await generateImages(config);
    } finally {
      themeConfig.sidebar = originalSidebar;
    }
  },
  description: metadata.siteDescription,
  head: headConfig,
  ignoreDeadLinks: true,
  // The Nólëbase preset selects its page properties by exact language code.
  lang: "en",
  markdown: {
    languages: [
      "bat",
      "bsl",
      "codeowners",
      "css",
      "csv",
      "desktop",
      "diff",
      "docker",
      "dotenv",
      "git-commit",
      "git-rebase",
      "hjson",
      "html",
      "http",
      "ini",
      "javascript",
      "jinja",
      "jq",
      "json",
      "jsonc",
      "markdown",
      "mermaid",
      "pkl",
      "powershell",
      "regexp",
      "shellscript",
      "toml",
      "typescript",
      "vue-html",
      "vue",
      "yaml",
    ],
    math: true,
    preConfig: async (md) => {
      await gulcombe.install(md);
      // Obsidian renders Base views locally. Nólëbase would append .md to the target.
      md.inline.ruler.before(
        "bi_directional_link_replace",
        "obsidian_base",
        (state) => {
          const source = state.src.slice(state.pos, state.posMax);
          const base =
            /^!?\[\[[^\]\n#|]+\.base(?:[#|][^\]\n]*)?\]\]/iu.exec(
              source,
            );
          if (!base) {
            return false;
          }
          state.pos += base[0].length;
          return true;
        },
      );
    },
    theme: { dark: "one-dark-pro", light: "github-light" },
  },
  themeConfig: {
    darkModeSwitchLabel: "Switch theme",
    editLink: {
      pattern: `${metadata.githubRepoLink}/tree/main/:path`,
      text: "Edit this page",
    },
    footer: {
      copyright: metadata.copyright,
      message: metadata.message,
    },
    nav,
    outline: { label: "Page Outline", level: "deep" },
    search: {
      options: {
        _render(src, env, md) {
          // The first render populates the search environment.
          const html = md.render(src, env);
          const { frontmatter } = env;

          if (!frontmatter) {
            return html;
          }

          if (frontmatter.search === false) {
            return "";
          }

          const content = searchContent(
            env.content ?? src,
            frontmatter.title,
            frontmatter.tags,
          );
          return md.render(content, env);
        },
      },
      provider: "local",
    },
    sidebar,
    socialLinks: [{ icon: "github", link: metadata.githubRepoLink }],
  },
  title: metadata.siteName,
  async transformHead(context) {
    let head = [...context.head];

    // Nólëbase derives og:title from the page heading when one exists.
    if (!context.pageData.title) {
      head.push([
        "meta",
        { content: metadata.siteName, property: "og:title" },
      ]);
    }

    const returnedHead = await transformHeadMeta()(head, context);
    if (typeof returnedHead !== "undefined") {
      head = returnedHead;
    }

    return head;
  },
  transformPageData({ relativePath, frontmatter }) {
    // Folder Notes uses index.md for the folder itself.
    if (relativePath.endsWith("/index.md")) {
      frontmatter.pageClass = [frontmatter.pageClass, "vault-folder"];
    }
  },
  vite: {
    resolve: {
      // Nólëbase looks up enUS dynamically, which otherwise bundles every date-fns locale.
      alias: [
        {
          find: /^date-fns\/locale$/u,
          replacement: "date-fns/locale/en-US",
        },
      ],
    },
  },
  vue: {
    template: {
      transformAssetUrls: {
        // NolebaseEnhancedImg: ["src"],
        NolebaseUnlazyImg: ["src"],
        image: ["xlink:href", "href"],
        img: ["src"],
        source: ["src"],
        use: ["xlink:href", "href"],
        video: ["src", "poster"],
      },
    },
  },
});
