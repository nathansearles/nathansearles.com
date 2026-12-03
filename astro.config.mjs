// @ts-check
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://nathansearles.com",
  base: "/",
  trailingSlash: "never",
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Allo",
      cssVariable: "--font-allo",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["public/fonts/AlloVariableCustom.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Zodiak",
      cssVariable: "--font-zodiak",
      fallbacks: ["serif"],
      options: {
        variants: [
          {
            src: ["public/fonts/Zodiak-Variable.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
  ],
});
