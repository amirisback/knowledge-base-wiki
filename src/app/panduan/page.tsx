import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  formatIndonesianDate,
  getAllCategories,
  getArticleHref,
  getArticlesByCategory,
} from "@/lib/wiki-data";
import {
  ArrowRightIcon,
  CategoryIcon,
  ClockIcon,
  FileTextIcon,
} from "@/app/_components/icons";
import { SearchTriggerButton } from "@/app/_components/search-trigger-button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.wiki.docsIndexTitle,
    description: dict.wiki.docsIndexDesc,
    locale,
    pathname: "/panduan",
  });
}

export default async function PanduanIndexPage() {
  const { dict } = await getCurrentDictionary();
  const categories = getAllCategories();

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-6 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            Indeks Dokumentasi
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {dict.wiki.docsIndexTitle}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.wiki.docsIndexDesc}
          </p>
        </div>
        <div className="w-full md:w-80">
          <SearchTriggerButton
            label={dict.wiki.searchTrigger}
            variant="hero"
            className="py-2.5 sm:py-2.5"
          />
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {categories.map((category) => {
          const articles = getArticlesByCategory(category.slug);
          return (
            <section key={category.id} id={category.slug}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
                  <CategoryIcon icon={category.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    {category.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <Link
                    key={article.id}
                    href={getArticleHref(article)}
                    className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                        <FileTextIcon className="h-3.5 w-3.5" />
                        {article.docCode}
                      </span>
                      <span className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                        {article.version}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-foreground group-hover:text-primary">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {article.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <ClockIcon className="h-3.5 w-3.5" />
                        {article.readMinutes} {dict.wiki.readTime} ·{" "}
                        {formatIndonesianDate(article.updatedAt)}
                      </span>
                      <ArrowRightIcon className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
