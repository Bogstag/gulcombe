import type { Theme } from "vitepress";
import type { VNode } from "vue";

import AppContainer from "@components/AppContainer.vue";
import DocFooter from "@components/DocFooter.vue";
import HomePage from "@components/HomePage.vue";
import Share from "@components/Share.vue";
import { presetClient } from "@nolebase/integrations/vitepress/client";
import { LayoutMode } from "@nolebase/vitepress-plugin-enhanced-readabilities";
import DefaultTheme from "vitepress/theme";
import { h } from "vue";

import "virtual:uno.css";
import "@nolebase/vitepress-plugin-page-properties/client/style.css";
import "../styles/main.css";
import "../styles/vars.css";

const gulcombe = presetClient<{ tags: string[]; progress: number }>({
  enhancedReadabilities: {
    options: {
      layoutSwitch: {
        defaultMode: LayoutMode.SidebarWidthAdjustableOnly,
      },
      spotlight: {
        defaultToggle: true,
        hoverBlockColor: "rgb(240 197 52 / 7%)",
      },
    },
  },
});

const ExtendedTheme: Theme = {
  Layout: () => {
    const slots = gulcombe.enhanceLayout?.() ?? {};
    function renderSlots(name: string): VNode[] {
      return (slots[name] ?? []).map((slot) => slot());
    }

    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      "doc-footer-before": () => [h(DocFooter)],
      "doc-top": () => renderSlots("doc-top"),
      "nav-bar-content-after": () => [
        h(Share),
        ...renderSlots("nav-bar-content-after"),
      ],
      "nav-screen-content-after": () =>
        renderSlots("nav-screen-content-after"),
    });
  },
  async enhanceApp(ctx) {
    const { app } = ctx;

    /**
     * Have to manually import and register the essential components that needed during build globally.
     *
     * Learn more at: Warn `Hydration completed but contains mismatches.` and Custom components are not rendered · Issue #1918 · vuejs/vitepress
     * https://github.com/vuejs/vitepress/issues/1918
     */

    await gulcombe?.enhanceApp?.(ctx);

    app.component("HomePage", HomePage);
    app.component("DocFooter", DocFooter);
    app.component("Share", Share);
    app.component("AppContainer", AppContainer);
  },
  extends: DefaultTheme,
};

export default ExtendedTheme;
