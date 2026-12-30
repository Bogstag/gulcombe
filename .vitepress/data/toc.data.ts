import { createRecentUpdatesLoader } from "@nolebase/vitepress-plugin-index/vitepress";

export default createRecentUpdatesLoader({
  dir: "Notes",
  rewrites: [{ from: /^Notes/u, to: "Notes" }],
});
