import { describe, it, expect } from "vitest";
import {
  getAllCategories,
  getAllArticles,
  getArticleBySlug,
  getPrevNextArticles,
  getArticlesOrderedByCategory,
} from "@/lib/wiki-data";

describe("wiki-data", () => {
  it("contains 4 categories and at least 10 articles", () => {
    expect(getAllCategories().length).toBe(4);
    expect(getAllArticles().length).toBeGreaterThanOrEqual(10);
  });

  it("every article maps to a valid category", () => {
    const categorySlugs = new Set(getAllCategories().map((c) => c.slug));
    for (const article of getAllArticles()) {
      expect(categorySlugs.has(article.category)).toBe(true);
      expect(article.sections.length).toBeGreaterThan(0);
    }
  });

  it("returns correct prev/next navigation across ordered docs", () => {
    const ordered = getArticlesOrderedByCategory();
    const first = ordered[0];
    const last = ordered[ordered.length - 1];
    const middle = ordered[1];

    expect(getPrevNextArticles(first.category, first.slug).prev).toBeNull();
    expect(getPrevNextArticles(first.category, first.slug).next?.id).toBe(
      middle.id
    );

    expect(getPrevNextArticles(middle.category, middle.slug).prev?.id).toBe(
      first.id
    );
    expect(getPrevNextArticles(middle.category, middle.slug).next?.id).toBe(
      ordered[2].id
    );

    expect(getPrevNextArticles(last.category, last.slug).next).toBeNull();
  });

  it("returns undefined for non-existent slug", () => {
    expect(getArticleBySlug("operasional-harian", "tidak-ada")).toBeUndefined();
  });
});
