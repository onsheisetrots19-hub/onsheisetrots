import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/bieren", "/bieren/eigenwheis", "/bieren/hoefijzer-tripel", "/over-ons", "/verkooppunten", "/evenementen", "/contact"];
  return routes.map((route) => ({
    url: siteConfig.siteUrl + route,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
