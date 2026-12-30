import { presetMarkdownIt } from "@nolebase/integrations/vitepress/markdown-it";
// import { BiDirectionalLinks } from "@nolebase/markdown-it-bi-directional-links";
import { transformHeadMeta } from "@nolebase/vitepress-plugin-meta";
import { calculateSidebar } from "@nolebase/vitepress-plugin-sidebar";
import { defineConfig } from "vitepress";

import metadata from "../.config/metadata";
import headConfig from "./headConfig";

const gulcombe = presetMarkdownIt({
  bidirectionalLinks: {
    options: {
      excludesPatterns: ["_*", ".*", "node_modules/"],
      // "*.acc", "*.apng", *.avif", "*.bmp", "*.flac", "*.gif", "*.jfif", "*.mkv", "*.mov", "*.mp3", "*.mp4", "*.ogg", "*.opus", "*.pjp", "*.pjpeg", "*.tiff", "*.wav", "*.xbm"
      includesPatterns: [
        "*.base",
        "*.ico",
        "*.jpeg",
        "*.jpg",
        "*.md",
        "*.png",
        "*.svg",
        "*.webm",
        "*.webp",
      ],
      noNoMatchedFileWarning: true,
    },
  },
  unlazyImages: { options: { imgElementTag: "NolebaseUnlazyImg" } },
});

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

export default defineConfig({
  description: metadata.siteDescription,
  head: headConfig,
  ignoreDeadLinks: true,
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
    nav: [
      { link: "/", text: "Home" },
      { link: "/Notes", text: "Notes" },
      { link: "/Catalog", text: "Catalog" },
      { link: "/Gûlcombë", text: "Meta" },
      { link: "/toc", text: "Updates" },
    ],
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
    sidebar: calculateSidebar([
      { folderName: "Notes", separate: true },
      { folderName: "Catalog", separate: true },
      { folderName: "Gûlcombë", separate: true },
    ]),
    socialLinks: [{ icon: "github", link: metadata.githubRepoLink }],
  },
  title: metadata.siteName,
  async transformHead(context) {
    let head = [...context.head];

    const returnedHead = await transformHeadMeta()(head, context);
    if (typeof returnedHead !== "undefined") {
      head = returnedHead;
    }

    return head;
  },
  vue: {
    template: {
      transformAssetUrls: {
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
