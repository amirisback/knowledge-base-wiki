import type {
  DocArticle,
  DocCategory,
  FaqItem,
  HighlightSegment,
  SearchResultItem,
} from "@/lib/wiki-types";

export interface SearchCorpus {
  categories: DocCategory[];
  articles: DocArticle[];
  faqs: FaqItem[];
}

export type SearchFilter = "all" | "article" | "faq";

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tokenizeQuery(query: string): string[] {
  const normalized = normalizeText(query);
  if (!normalized) return [];
  return Array.from(
    new Set(normalized.split(" ").filter((token) => token.length > 0))
  );
}

function buildSnippet(text: string, query: string, maxLength = 135): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;

  const lower = clean.toLowerCase();
  const tokens = tokenizeQuery(query);
  let matchIndex = -1;
  for (const token of tokens) {
    const idx = lower.indexOf(token);
    if (idx !== -1 && (matchIndex === -1 || idx < matchIndex)) {
      matchIndex = idx;
    }
  }

  if (matchIndex === -1) {
    return `${clean.slice(0, maxLength - 3).trim()}...`;
  }

  const start = Math.max(0, matchIndex - 38);
  const end = Math.min(clean.length, start + maxLength);
  const prefix = start > 0 ? "..." : "";
  const suffix = end < clean.length ? "..." : "";
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

function extractArticleBodyText(article: DocArticle): string {
  const parts: string[] = [];
  for (const section of article.sections) {
    parts.push(section.heading);
    parts.push(...section.paragraphs);
    if (section.callout) {
      parts.push(section.callout.title, section.callout.body);
    }
    if (section.steps) {
      for (const step of section.steps) {
        parts.push(step.title, step.detail);
      }
    }
    if (section.bullets) {
      parts.push(...section.bullets);
    }
    if (section.table) {
      parts.push(section.table.caption);
      for (const row of section.table.rows) {
        parts.push(...row);
      }
    }
  }
  return parts.join(" ");
}

function scoreField(
  text: string,
  query: string,
  tokens: string[],
  weight: number
): number {
  const lower = normalizeText(text);
  if (!lower) return 0;
  let score = 0;
  if (lower.includes(query)) {
    score += weight * 2.2;
  }
  for (const token of tokens) {
    if (lower.includes(token)) {
      score += weight;
    }
  }
  return score;
}

export function searchWiki(
  corpus: SearchCorpus,
  rawQuery: string,
  filter: SearchFilter = "all",
  limit = 16
): SearchResultItem[] {
  const query = normalizeText(rawQuery);
  const tokens = tokenizeQuery(query);
  if (!query || tokens.length === 0) {
    return [];
  }

  const categoryMap = new Map<string, string>(
    corpus.categories.map((cat) => [cat.slug, cat.shortTitle])
  );

  const results: SearchResultItem[] = [];

  if (filter === "all" || filter === "article") {
    for (const article of corpus.articles) {
      const bodyText = extractArticleBodyText(article);
      const keywordsText = article.keywords.join(" ");

      const score =
        scoreField(article.docCode, query, tokens, 18) +
        scoreField(article.title, query, tokens, 14) +
        scoreField(keywordsText, query, tokens, 10) +
        scoreField(article.summary, query, tokens, 7) +
        scoreField(bodyText, query, tokens, 3);

      const allTokensPresent = tokens.every((token) =>
        normalizeText(
          `${article.docCode} ${article.title} ${keywordsText} ${article.summary} ${bodyText}`
        ).includes(token)
      );

      if (score > 0 && allTokensPresent) {
        const snippetSource = normalizeText(article.summary).includes(tokens[0])
          ? article.summary
          : bodyText;

        results.push({
          id: article.id,
          kind: "article",
          title: article.title,
          snippet: buildSnippet(snippetSource, query),
          href: `/panduan/${article.category}/${article.slug}`,
          categoryLabel: categoryMap.get(article.category) ?? article.category,
          docCode: article.docCode,
          score: article.popular ? score + 2 : score,
        });
      }
    }
  }

  if (filter === "all" || filter === "faq") {
    for (const faq of corpus.faqs) {
      const keywordsText = faq.keywords.join(" ");
      const score =
        scoreField(faq.question, query, tokens, 13) +
        scoreField(keywordsText, query, tokens, 9) +
        scoreField(faq.answer, query, tokens, 4);

      const allTokensPresent = tokens.every((token) =>
        normalizeText(`${faq.question} ${keywordsText} ${faq.answer}`).includes(
          token
        )
      );

      if (score > 0 && allTokensPresent) {
        results.push({
          id: faq.id,
          kind: "faq",
          title: faq.question,
          snippet: buildSnippet(faq.answer, query),
          href: `/faq#${faq.id}`,
          categoryLabel: faq.topicLabel,
          score,
        });
      }
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "id"))
    .slice(0, limit);
}

export function splitHighlightSegments(
  text: string,
  rawQuery: string
): HighlightSegment[] {
  const tokens = tokenizeQuery(rawQuery);
  if (tokens.length === 0 || !text) {
    return [{ text, matched: false }];
  }

  const sortedTokens = [...tokens].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(
    `(${sortedTokens.map(escapeRegExp).join("|")})`,
    "gi"
  );
  const segments = text.split(pattern);

  return segments
    .filter((segment) => segment.length > 0)
    .map((segment) => ({
      text: segment,
      matched: tokens.some((token) => segment.toLowerCase() === token),
    }));
}
