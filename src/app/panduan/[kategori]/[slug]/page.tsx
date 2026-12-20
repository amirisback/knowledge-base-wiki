import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  formatIndonesianDate,
  getAllArticles,
  getAllCategories,
  getArticleBySlug,
  getArticleHref,
  getCategoryBySlug,
  getPrevNextArticles,
} from "@/lib/wiki-data";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
} from "@/app/_components/icons";
import { CalloutBox } from "@/app/_components/callout-box";
import { DocActions, HeadingAnchor } from "@/app/_components/doc-actions";
import { DocsSidebar } from "@/app/_components/docs-sidebar";
import { HelpfulFeedback } from "@/app/_components/helpful-feedback";
import { TocAside } from "@/app/_components/toc-aside";

interface DocPageProps {
  params: Promise<{ kategori: string; slug: string }>;
}

export function generateStaticParams(): Array<{
  kategori: string;
  slug: string;
}> {
  return getAllArticles().map((article) => ({
    kategori: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const { kategori, slug } = await params;
  const { locale } = await getCurrentDictionary();
  const article = getArticleBySlug(kategori, slug);

  if (!article) {
    return generatePageSeo({
      title: "Panduan tidak ditemukan",
      description: "Dokumen SOP yang diminta tidak tersedia.",
      locale,
      pathname: `/panduan/${kategori}/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: `${article.docCode} ${article.title}`,
    description: article.summary,
    locale,
    pathname: getArticleHref(article),
  });
}

export default async function DocArticlePage({ params }: DocPageProps) {
  const { kategori, slug } = await params;
  const { dict } = await getCurrentDictionary();

  const article = getArticleBySlug(kategori, slug);
  const category = getCategoryBySlug(kategori);

  if (!article || !category) {
    notFound();
  }

  const allCategories = getAllCategories();
  const allArticles = getAllArticles();
  const { prev, next } = getPrevNextArticles(kategori, slug);

  const tocItems = article.sections.map((section) => ({
    id: section.id,
    heading: section.heading,
  }));

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        {/* Left Sidebar Navigation (Drawer on mobile) */}
        <DocsSidebar
          categories={allCategories}
          articles={allArticles}
          currentCategory={kategori}
          currentSlug={slug}
        />

        {/* Center Main Document Content */}
        <article className="print-article min-w-0 flex-1">
          {/* Print Header */}
          <div className="print-only mb-4 hidden border-b border-slate-300 pb-2 text-xs text-slate-600">
            <strong>Panduan Mitra KopiKini</strong> — {article.docCode} (
            {article.version}) · Diperbarui{" "}
            {formatIndonesianDate(article.updatedAt)}
          </div>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="no-print flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              {dict.nav.home}
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <Link
              href="/panduan"
              className="transition-colors hover:text-primary"
            >
              {dict.wiki.navDocs}
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <Link
              href={`/panduan#${category.slug}`}
              className="transition-colors hover:text-primary"
            >
              {category.title}
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5" />
            <span className="font-mono font-medium text-foreground">
              {article.docCode}
            </span>
          </nav>

          {/* Article Header */}
          <header className="mt-4 border-b border-border pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-primary-soft px-2.5 py-1 font-mono text-xs font-bold text-primary-soft-foreground">
                  {article.docCode}
                </span>
                <span className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs font-medium text-muted-foreground">
                  {article.version}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {article.readMinutes} {dict.wiki.readTime}
                </span>
              </div>

              <DocActions
                printLabel={dict.wiki.printSop}
                copyLabel={dict.wiki.copyLink}
                copiedLabel={dict.wiki.copied}
              />
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {article.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
              <span>
                {dict.wiki.lastUpdated}:{" "}
                <strong className="font-medium text-foreground">
                  {formatIndonesianDate(article.updatedAt)}
                </strong>
              </span>
              <span>
                Penanggung jawab:{" "}
                <strong className="font-medium text-foreground">
                  {article.owner}
                </strong>
              </span>
            </div>
          </header>

          {/* Inline Mobile TOC */}
          <details className="no-print mt-6 rounded-xl border border-border bg-surface p-4 xl:hidden">
            <summary className="cursor-pointer text-xs font-bold tracking-wider text-foreground uppercase">
              {dict.wiki.onThisPage}
            </summary>
            <ul className="mt-3 space-y-1.5 border-l border-border pl-3 text-sm">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.heading}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          {/* Article Sections */}
          <div className="mt-8 space-y-10">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24"
              >
                <h2 className="flex items-center text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  <span>{section.heading}</span>
                  <HeadingAnchor id={section.id} title={section.heading} />
                </h2>

                <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {section.image && (
                  <figure className="my-6 overflow-hidden rounded-xl border border-border bg-surface p-3">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={section.image.width}
                      height={section.image.height}
                      unoptimized
                      className="h-auto w-full rounded-lg"
                    />
                    <figcaption className="mt-2.5 text-center text-xs text-muted-foreground">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}

                {section.steps && (
                  <ol className="mt-5 space-y-3">
                    {section.steps.map((step, sIdx) => (
                      <li
                        key={step.title}
                        className="flex gap-3.5 rounded-xl border border-border bg-card p-4"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-primary-foreground">
                          {sIdx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-sm font-bold text-foreground">
                              {step.title}
                            </h3>
                            {step.duration && (
                              <span className="rounded bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                                {step.duration}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {section.bullets && (
                  <ul className="mt-4 space-y-2 rounded-xl border border-border bg-surface p-4 text-sm text-foreground/90">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-6 overflow-x-auto rounded-xl border border-border">
                    <table className="w-full border-collapse text-left text-sm">
                      <caption className="border-b border-border bg-surface px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr className="border-b border-border bg-surface/60">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-4 py-2.5 text-xs font-bold tracking-wider text-foreground uppercase"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border bg-card">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-surface/50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 text-sm ${
                                  cIdx === 0
                                    ? "font-semibold text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <CalloutBox
                    tone={section.callout.tone}
                    title={section.callout.title}
                    body={section.callout.body}
                  />
                )}
              </section>
            ))}
          </div>

          {/* Helpful Feedback Widget */}
          <HelpfulFeedback
            articleSlug={`${article.category}/${article.slug}`}
            question={dict.wiki.helpfulQuestion}
            yesLabel={dict.wiki.helpfulYes}
            noLabel={dict.wiki.helpfulNo}
            thanksYes={dict.wiki.helpfulThanksYes}
            thanksNo={dict.wiki.helpfulThanksNo}
          />

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Navigasi panduan berurutan"
            className="no-print mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={getArticleHref(prev)}
                className="group flex flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <ChevronLeftIcon className="h-3.5 w-3.5" />
                  {dict.wiki.previousDoc}
                </span>
                <span className="mt-1.5 text-sm font-bold text-foreground group-hover:text-primary">
                  {prev.title}
                </span>
                <span className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {prev.docCode}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={getArticleHref(next)}
                className="group flex flex-col items-end rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-primary/60"
              >
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  {dict.wiki.nextDoc}
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1.5 text-sm font-bold text-foreground group-hover:text-primary">
                  {next.title}
                </span>
                <span className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {next.docCode}
                </span>
              </Link>
            )}
          </nav>
        </article>

        {/* Right Sticky Table of Contents */}
        <TocAside items={tocItems} label={dict.wiki.onThisPage} />
      </div>
    </main>
  );
}
