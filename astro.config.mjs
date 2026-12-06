import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://soldin.co",
  // Static by default: every page is prerendered and served from assets, which is also when
  // the compile image service optimises images. A route that needs the Worker opts out with
  // `export const prerender = false`.
  server: {
    port: 3000,
  },
  adapter: cloudflare({
    imageService: "compile",
    platformProxy: {
      enabled: true,
    },
  }),
  integrations: [sitemap()],
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Manrope",
      cssVariable: "--font-manrope",
      weights: ["300 400"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Instrument Serif",
      cssVariable: "--font-instrument-serif",
      weights: [400],
      styles: ["normal", "italic"],
      fallbacks: ["serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      weights: [400, 700],
      fallbacks: ["monospace"],
    },
    {
      // Sleeps' own handwriting, used only by the caterpillar
      provider: fontProviders.google(),
      name: "Patrick Hand",
      cssVariable: "--font-patrick-hand",
      weights: [400],
      fallbacks: ["cursive"],
    },
  ],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
      },
    },
    css: {
      postcss: "./postcss.config.mjs",
    },
  },
});
