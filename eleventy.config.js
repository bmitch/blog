import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin);
  cfg.addPassthroughCopy("style.css");
  cfg.addPassthroughCopy("CNAME");
  cfg.addCollection("posts", (c) => c.getFilteredByGlob("posts/*.md").reverse());
  cfg.addFilter("date", (d) => new Date(d).toISOString().slice(0, 10));
}

// Served under /blog/ until a custom domain is set; then delete PATH_PREFIX from deploy.yml.
export const config = { pathPrefix: process.env.PATH_PREFIX || "/" };
