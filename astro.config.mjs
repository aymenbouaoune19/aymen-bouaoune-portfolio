import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://aymen.wander-dz.com",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
  vite: { build: { chunkSizeWarningLimit: 700 } },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", fr: "fr" } },
      changefreq: "monthly",
      priority: 1,
      lastmod: new Date(),
    }),
  ],
});
