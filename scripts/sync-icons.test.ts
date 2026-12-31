// Vitest globals are disabled; the shared lint preset enables both opposing import rules.
// oxlint-disable-next-line vitest/no-importing-vitest-globals
import { describe, expect, it } from "vite-plus/test";

import { createIconStyles } from "./sync-icons.ts";

const file = { color: "#f9e5af", icon: "MyFile", type: "svg" };
const folder = { color: "#f9e5af", icon: "MyFolder", type: "svg" };
const plugin = { color: "", icon: "MyObsidian", type: "svg" };
const logo = "<svg><linearGradient id='obsidian'/></svg>";
const library = {
  svg: [
    { content: "<svg id='file'/>", id: file.icon },
    { content: "<svg id='folder'/>", id: folder.icon },
    { content: logo, id: plugin.icon },
  ],
};

// Use a minimal vault instead of reading or changing the user's plugin settings.
function withFiles(files: Record<string, typeof plugin>): string {
  return createIconStyles({
    customIconLib: library,
    fileExplorer: { fileDefault: file, files, folderDefault: folder },
  });
}

/** @example A vault with two defaults and one file-specific override. */
describe("custom icons export", () => {
  // ROOT CAUSE:
  // The exporter only copied the defaults. An explicit file choice never reached
  // the encoded sidebar URL or the title, even when both were present in Obsidian.
  /** @example A note with accents and spaces in its path. */
  it(
    "targets the sidebar and page heading with the selected SVG",
    { timeout: 1000 },
    () => {
      expect.hasAssertions();

      const css = withFiles({
        "Gûlcombë/Obsidian Plugins.md": plugin,
      });
      const path = "/G%C3%BBlcomb%C3%AB/Obsidian%20Plugins";

      expect(css).toContain(`href="${path}.html"`);
      expect(css).toContain(
        '[class~="_G%C3%BBlcomb%C3%AB_Obsidian%20Plugins"]',
      );
      expect(css).toContain(encodeURIComponent(logo));
      expect(css).not.toContain("Plugin%20List");
    },
  );

  /** @example Clearing the override restores the defaults without copying any colors. */
  it(
    "keeps the defaults independent of Obsidian colors",
    { timeout: 1000 },
    () => {
      expect.hasAssertions();

      const css = withFiles({});

      expect(css).toContain(encodeURIComponent("<svg id='file'/>"));
      expect(css).toContain(encodeURIComponent("<svg id='folder'/>"));
      expect(css).not.toContain(encodeURIComponent(logo));
      expect(css).not.toContain("#f9e5af");
    },
  );
});

/** @example Shared SVG definitions. */
describe("gradient icons", () => {
  /** @example Two notes that use the same gradient logo share a mask. */
  it(
    "keeps the shading and embeds a shared SVG just once",
    { timeout: 1000 },
    () => {
      expect.hasAssertions();

      const css = withFiles({
        "First.md": plugin,
        "Second.md": plugin,
      });

      expect(css).toContain('href="/First.html"');
      expect(css).toContain('href="/Second.html"');
      expect(css).toContain("--vault-icon-shading: var(");
      expect(css.indexOf(encodeURIComponent(logo))).toBe(
        css.lastIndexOf(encodeURIComponent(logo)),
      );
    },
  );
});
