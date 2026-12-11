// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://christinareilly.com",
  // Generates /sitemap-index.xml (+ sitemap-0.xml) from every built page at
  // build time, using `site` for absolute URLs. robots.txt points to it.
  integrations: [sitemap()],
  vite: {
    server: {
      port: 4321,
      strictPort: true,
    },
  },
});
