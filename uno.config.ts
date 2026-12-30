import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWind4,
} from "unocss";

export default defineConfig({
  // Skip false attribute pairs in compiled Vue, preserving icon classes and bare icon attributes.
  blocklist: [/^\[[^=]+~="i-/u, /^\[i-[^=]+~=/u],
  presets: [
    presetWind4({ dark: "class" }),
    presetAttributify(),
    presetIcons({
      extraProperties: {
        display: "inline-block",
        "min-width": "1.2rem",
        "vertical-align": "middle",
      },
      prefix: "i-",
      // size: 1.2 rem
      scale: 1.2,
      warn: true,
    }),
  ],
  shortcuts: [
    [
      "btn",
      "px-4 py-1 rounded inline-flex justify-center gap-2 text-white leading-30px children:mya !no-underline cursor-pointer disabled:cursor-default disabled:bg-gray-600 disabled:opacity-50",
    ],
  ],
});
