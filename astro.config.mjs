import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isGitHubPages = process.env.GITHUB_ACTIONS === "true" && Boolean(repository);

const productionSite = "https://www.increo.co.in";

// Vercel production builds must use the real domain, never the per-deployment *.vercel.app URL.
const defaultSite = process.env.VERCEL_ENV === "production"
  ? productionSite
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : isGitHubPages
      ? `https://${process.env.GITHUB_REPOSITORY_OWNER || "affanyousuf26"}.github.io`
      : productionSite;

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL || defaultSite,
  base: isGitHubPages ? `/${repository}` : "/",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
