import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://eliasschr.de";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "always",
});
