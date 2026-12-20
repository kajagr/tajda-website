// @ts-check
import { defineConfig } from "astro/config";

// GitHub Pages: replace YOUR-USERNAME, and set `base` to your repository name.
// Using your own domain later? Set `site` to it (e.g. "https://tajdasvetek.com") and delete the `base` line.
export default defineConfig({
  site: "https://kajagr.github.io",
  base: "/tajda-website",
  trailingSlash: "ignore",
});
