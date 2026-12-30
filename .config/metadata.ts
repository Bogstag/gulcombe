interface SocialEntry {
  type: "github" | "twitter" | "email";
  icon: string;
  link: string;
}

interface Creator {
  avatar: string;
  name: string;
  username?: string;
  title?: string;
  org?: string;
  desc?: string;
  links?: SocialEntry[];
  nameAliases?: string[];
  emailAliases?: string[];
}

interface Metadata {
  copyright: string;
  creator: Creator[];
  githubRepoLink: string;
  message: string;
  plainTargetDomain: string;
  siteDescription: string;
  siteName: string;
  targetDomain: string;
}

const metadata = {
  copyright:
    '<a class="footer-cc-link" target="_blank" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> © 2026-PRESENT Creator of Gûlcombë',
  creator: [
    {
      avatar:
        "https://avatars.githubusercontent.com/u/8104765?v=4&size=64",
      desc: "Developer specializing in infrastructure maintenance, data analysis, backend development, and DevOps.",
      emailAliases: ["8104765+Bogstag@users.noreply.github.com"],
      links: [
        {
          icon: "github",
          link: "https://github.com/Bogstag/",
          type: "github",
        },
      ],
      name: "Bogstag",
      title: "Creator of Gûlcombë",
      username: "Bogstag",
    } satisfies Creator,
  ],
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
export type { Metadata };
