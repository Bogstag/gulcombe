import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
} from "unocss";

export default defineConfig({
  presets: [
    presetUno({ dark: "class" }),
    presetAttributify(),
    presetIcons({
      extraProperties: {
        display: "inline-block",
        "min-width": "1.2rem",
        "vertical-align": "middle",
      },
      prefix: "i-",
      scale: 1.2, // size: 1.2 rem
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
