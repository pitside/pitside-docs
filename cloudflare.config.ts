import { defineConfig } from "cf/config"

// https://developers.cloudflare.com/cf/projects/cloudflare-config/
export default defineConfig({
  worker: {
    name: "pitside-docs",
    compatibilityDate: "2026-04-08",
    // An assets-only Worker: it serves the static site that `pnpm docs:build`
    // writes to build/, deployed with `cf deploy build`.
    assets: {
      // Docusaurus builds with trailingSlash: false, so serve /welcome rather
      // than /welcome/.
      htmlHandling: "drop-trailing-slash",
      // Serve Docusaurus's build/404.html for unknown paths.
      notFoundHandling: "404-page",
    },
    // Don't serve the Worker on its *.workers.dev URL. Preview and version URLs
    // follow this setting unless previewUrls is set.
    workersDev: false,
  },
})
