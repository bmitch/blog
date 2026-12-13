export default function (cfg) {
  cfg.addPassthroughCopy("style.css");
  cfg.addPassthroughCopy("CNAME");
  cfg.addCollection("posts", (c) => c.getFilteredByGlob("posts/*.md").reverse());
  cfg.addFilter("date", (d) => new Date(d).toISOString().slice(0, 10));
}
