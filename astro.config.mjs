import { defineConfig } from "astro/config";

export default defineConfig({
  // Where the live site is served from. GitHub Pages serves a project repo
  // at https://<user>.github.io/<repo>/, so we set the matching base path.
  // If you ever switch to a custom domain or rename the repo, update both.
  site: "https://dreamkid5.github.io",
  base: "/quitmate-web/",

  // Generated output goes into ./dist — this is what you upload to any host.
  outDir: "./dist",

  // Cleaner URLs in production: /privacy instead of /privacy.html
  // (the build emits /privacy/index.html so static hosts serve it at /privacy).
  build: {
    format: "directory",
  },

  // Tightens up the HTML a bit — small file, but worth it.
  compressHTML: true,
});
