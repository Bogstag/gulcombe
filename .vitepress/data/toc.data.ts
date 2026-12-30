import { createRecentUpdatesLoader } from "@nolebase/vitepress-plugin-index/vitepress";

// The loader resolves paths from the project root and runs git log for each file.
const updates = createRecentUpdatesLoader({
  category: { byLevel: 0 },
  dir: "{Notes,Catalog,Gûlcombë,Inbox}",
  ignores: ["**/index.md"],
});

const loader = {
  async load(): ReturnType<typeof updates.load> {
    // Files without a commit or a lastUpdated date would display January 1970.
    return (await updates.load()).filter((entry) =>
      Boolean(entry.lastUpdated),
    );
  },
};

export default loader;
