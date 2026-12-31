import type { Contributor } from "@nolebase/vitepress-plugin-git-changelog/client";
import type { Author } from "@nolebase/vitepress-plugin-git-changelog/vite";

interface SocialEntry {
  icon: string;
  link: string;
  type: "github" | "twitter" | "email";
}

interface Creator {
  avatar: string;
  desc?: string;
  emailAliases?: string[];
  links?: SocialEntry[];
  name: string;
  nameAliases?: string[];
  org?: string;
  title?: string;
  username?: string;
}

interface Metadata {
  author: Author[];
  copyright: string;
  creator: Creator[];
  githubRepoLink: string;
  message: string;
  plainTargetDomain: string;
  siteDescription: string;
  siteName: string;
  targetDomain: string;
}

const creator = {
  avatar:
    "https://avatars.githubusercontent.com/u/8104765?v=4&size=64",
  desc: "Developer specializing in Business Intelligence (BI), data analysis, and DevOps. I enjoy unwinding with my homelab and exploring the fun aspects of development.",
  emailAliases: ["8104765+Bogstag@users.noreply.github.com"],
  links: [
    {
      icon: "github",
      link: "https://github.com/Bogstag/",
      type: "github",
    },
  ],
  name: "Bogstag",
  nameAliases: ["Bogge"],
  org: "Gûlcombê's disciples",
  title: "Creator of Gûlcombë",
  username: "Bogstag",
} as Creator;

const contributor = [
  {
    avatar: creator.avatar,
    links: creator.links,
    mapByEmailAliases: ["creator.emailAliases"],
    name: creator.name,
    username: creator.username,
  } as Contributor,
];

const metadata = {
  author: contributor,
  copyright:
    '<a class="footer-cc-link" target="_blank" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> © 2026-PRESENT Creator of Gûlcombë',
  creator: [creator],
  githubRepoLink: "https://github.com/Bogstag/gulcombe",
  message:
    'Written with <span style="color: #e25555;">&#9829;</span> and insanity',
  plainTargetDomain: "gulcombe.bogstag.se",
  siteDescription:
    "A place to preserve memories and knowledge, and to document my madness.",
  siteName: "Gûlcombë",
  targetDomain: "https://gulcombe.bogstag.se",
} satisfies Metadata;

export default metadata;
