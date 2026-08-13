import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://eliasschr.github.io";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
});
