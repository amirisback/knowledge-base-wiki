import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import { getAllArticles, getArticleHref } from "@/lib/wiki-data";

const staticRoutes = ["", "/panduan", "/faq", "/onboarding", "/bantuan"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap = getAllArticles().map(
    (article) => ({
      url: `${seoConfig.siteUrl}${getArticleHref(article)}`,
      lastModified: new Date(`${article.updatedAt}T00:00:00Z`),
      changeFrequency: "weekly",
      priority: article.popular ? 0.9 : 0.7,
    })
  );

  return [...staticEntries, ...articleEntries];
}
