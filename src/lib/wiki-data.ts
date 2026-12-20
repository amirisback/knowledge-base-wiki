import categoriesJson from "@/data/categories.json";
import articlesJson from "@/data/articles.json";
import faqsJson from "@/data/faqs.json";
import onboardingJson from "@/data/onboarding.json";
import changelogJson from "@/data/changelog.json";
import type {
  ChangelogEntry,
  DocArticle,
  DocCategory,
  FaqItem,
  OnboardingPhase,
} from "@/lib/wiki-types";

const categories: DocCategory[] = [...(categoriesJson as DocCategory[])].sort(
  (a, b) => a.order - b.order
);
const articles: DocArticle[] = articlesJson as DocArticle[];
const faqs: FaqItem[] = faqsJson as FaqItem[];
const onboardingPhases: OnboardingPhase[] = onboardingJson as OnboardingPhase[];
const changelog: ChangelogEntry[] = changelogJson as ChangelogEntry[];

export function getAllCategories(): DocCategory[] {
  return categories;
}

export function getCategoryBySlug(slug: string): DocCategory | undefined {
  return categories.find((cat) => cat.slug === slug);
}

export function getAllArticles(): DocArticle[] {
  return articles;
}

export function getArticlesOrderedByCategory(): DocArticle[] {
  return categories.flatMap((cat) =>
    articles.filter((article) => article.category === cat.slug)
  );
}

export function getArticlesByCategory(categorySlug: string): DocArticle[] {
  return articles.filter((article) => article.category === categorySlug);
}

export function getArticleBySlug(
  categorySlug: string,
  articleSlug: string
): DocArticle | undefined {
  return articles.find(
    (article) =>
      article.category === categorySlug && article.slug === articleSlug
  );
}

export function getPopularArticles(): DocArticle[] {
  return articles.filter((article) => article.popular);
}

export function getPrevNextArticles(
  categorySlug: string,
  articleSlug: string
): { prev: DocArticle | null; next: DocArticle | null } {
  const ordered = getArticlesOrderedByCategory();
  const idx = ordered.findIndex(
    (item) => item.category === categorySlug && item.slug === articleSlug
  );
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}

export function getAllFaqs(): FaqItem[] {
  return faqs;
}

export function getOnboardingPhases(): OnboardingPhase[] {
  return onboardingPhases;
}

export function getChangelog(): ChangelogEntry[] {
  return changelog;
}

export function getArticleHref(
  article: Pick<DocArticle, "category" | "slug">
): string {
  return `/panduan/${article.category}/${article.slug}`;
}

export function formatIndonesianDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
