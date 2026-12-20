import { describe, it, expect } from "vitest";
import { getAllCategories, getAllArticles, getAllFaqs } from "@/lib/wiki-data";
import { searchWiki, splitHighlightSegments } from "@/lib/wiki-search";

const corpus = {
  categories: getAllCategories(),
  articles: getAllArticles(),
  faqs: getAllFaqs(),
};

describe("wiki-search", () => {
  it("returns empty array for blank query", () => {
    expect(searchWiki(corpus, "   ")).toEqual([]);
  });

  it("ranks exact docCode match at the top", () => {
    const results = searchWiki(corpus, "SOP-RSP-001", "all");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.docCode).toBe("SOP-RSP-001");
    expect(results[0]?.kind).toBe("article");
  });

  it("finds relevant articles and FAQs across combined corpus", () => {
    const results = searchWiki(corpus, "backflush", "all");
    const kinds = new Set(results.map((item) => item.kind));
    expect(kinds.has("article")).toBe(true);
    expect(kinds.has("faq")).toBe(true);
  });

  it("respects filter parameter for FAQ only", () => {
    const results = searchWiki(corpus, "royalti", "faq");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((item) => item.kind === "faq")).toBe(true);
  });

  it("splits text into highlighted segments safely including regex chars", () => {
    const segments = splitHighlightSegments(
      "Standar resep Kopi Susu (12 oz) dengan gula aren",
      "gula (12"
    );
    expect(
      segments.some((s) => s.matched && s.text.toLowerCase() === "gula")
    ).toBe(true);
    expect(segments.some((s) => s.matched && s.text === "(12")).toBe(true);
    expect(segments.map((s) => s.text).join("")).toBe(
      "Standar resep Kopi Susu (12 oz) dengan gula aren"
    );
  });
});
