import { createRecentUpdatesLoader } from "@nolebase/vitepress-plugin-index/vitepress";

export default createRecentUpdatesLoader({
  dir: "../../",
  // dir: "Notes",
  // rewrites: [{ from: /^Notes/u, to: "Notes" }],
});
