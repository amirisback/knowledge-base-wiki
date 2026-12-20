import Image from "next/image";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import {
  formatIndonesianDate,
  getAllArticles,
  getAllCategories,
  getArticleHref,
  getArticlesByCategory,
  getChangelog,
  getPopularArticles,
} from "@/lib/wiki-data";
import {
  ArrowRightIcon,
  CategoryIcon,
  CheckSquareIcon,
  ClockIcon,
  FileTextIcon,
  HistoryIcon,
  LifeBuoyIcon,
} from "@/app/_components/icons";
import {
  QuickSearchChip,
  SearchTriggerButton,
} from "@/app/_components/search-trigger-button";

const popularChips = [
  "Kopi susu gula aren",
  "Kalibrasi espresso",
  "Backflush",
  "Selisih kas",
  "Jadwal PO",
];

const changeBadgeMap: Record<string, { label: string; className: string }> = {
  pembaruan: {
    label: "Pembaruan",
    className:
      "border-callout-info-border bg-callout-info-bg text-callout-info-fg",
  },
  revisi: {
    label: "Revisi Takaran",
    className:
      "border-callout-warn-border bg-callout-warn-bg text-callout-warn-fg",
  },
  "dokumen-baru": {
    label: "Dokumen Baru",
    className:
      "border-callout-tip-border bg-callout-tip-bg text-callout-tip-fg",
  },
};

export default async function HomePage() {
  const { locale, dict } = await getCurrentDictionary();
  const categories = getAllCategories();
  const allArticles = getAllArticles();
  const popularArticles = getPopularArticles();
  const changelog = getChangelog();
  const websiteJsonLd = generateWebsiteJsonLd(locale);

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* Search-First Hero */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-3.5 py-1 text-xs font-semibold text-primary-soft-foreground">
            <span>{dict.wiki.heroEyebrow}</span>
            <span className="font-mono text-[11px] opacity-80">
              {allArticles.length} Dokumen
            </span>
          </div>

          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {dict.wiki.heroTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.wiki.heroSubtitle}
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <SearchTriggerButton
              label={dict.wiki.searchPlaceholder}
              variant="hero"
            />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                {dict.wiki.popularQueriesLabel}
              </span>
              {popularChips.map((chip) => (
                <QuickSearchChip key={chip} query={chip} />
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/onboarding"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <CheckSquareIcon className="h-4 w-4" />
              {dict.home.deployNow}
            </Link>
            <Link
              href="/panduan"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              {dict.home.documentation}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Primary Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {dict.wiki.categoriesHeading}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {dict.wiki.categoriesSub}
            </p>
          </div>
          <Link
            href="/panduan"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Semua kategori
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const items = getArticlesByCategory(category.slug);
            const firstHref = items[0] ? getArticleHref(items[0]) : "/panduan";
            return (
              <Link
                key={category.id}
                href={firstHref}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/60 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
                    <CategoryIcon icon={category.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                    {items.length} SOP
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground group-hover:text-primary">
                  {category.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Buka panduan
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Articles */}
      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {dict.wiki.popularHeading}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {dict.wiki.popularSub}
              </p>
            </div>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              {dict.wiki.openFaq}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {popularArticles.map((article) => (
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
                <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {article.summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {article.readMinutes} {dict.wiki.readTime}
                  </span>
                  <span>{formatIndonesianDate(article.updatedAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual SOP Workflow Schematic */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {dict.wiki.workflowHeading}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {dict.wiki.workflowSub}
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card p-3 sm:p-4">
          <Image
            src="/images/sop-workflow.svg"
            alt="Diagram lima tahap standar operasional gerai KopiKini dari persiapan hingga penutupan"
            width={960}
            height={240}
            unoptimized
            className="h-auto w-full rounded-xl"
          />
        </div>
      </section>

      {/* Onboarding CTA + SOP Changelog */}
      <section className="border-t border-border bg-surface/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Onboarding Shortcut */}
          <div className="flex flex-col justify-between rounded-2xl border border-primary/30 bg-primary p-7 text-primary-foreground lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                <CheckSquareIcon className="h-3.5 w-3.5" />4 Fase Interaktif ·
                Local Storage
              </span>
              <h2 className="mt-5 text-2xl font-bold tracking-tight">
                {dict.wiki.onboardingCtaTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed opacity-90">
                {dict.wiki.onboardingCtaDesc}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-white/20 font-mono text-xs font-bold">
                    1
                  </span>
                  Legalitas, Lokasi &amp; Desain Bar
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-white/20 font-mono text-xs font-bold">
                    2
                  </span>
                  Peralatan &amp; Stok Perdana
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-white/20 font-mono text-xs font-bold">
                    3
                  </span>
                  Pelatihan Barista &amp; Kalibrasi
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-white/20 font-mono text-xs font-bold">
                    4
                  </span>
                  Soft Opening &amp; Grand Opening
                </li>
              </ul>
            </div>

            <Link
              href="/onboarding"
              className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-background px-5 text-sm font-bold text-primary transition-opacity hover:opacity-95"
            >
              {dict.wiki.onboardingCtaBtn}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* Right: Changelog */}
          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                  <HistoryIcon className="h-5 w-5 text-primary" />
                  {dict.wiki.changelogHeading}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {dict.wiki.changelogSub}
                </p>
              </div>
            </div>

            <ol className="mt-5 divide-y divide-border">
              {changelog.map((entry) => {
                const badge = changeBadgeMap[entry.changeType];
                return (
                  <li key={entry.id} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 text-[10px] font-semibold uppercase ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                      <span className="font-mono text-xs font-semibold text-foreground">
                        {entry.docCode} {entry.version}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        · {formatIndonesianDate(entry.date)}
                      </span>
                    </div>
                    <Link
                      href={entry.href}
                      className="mt-1.5 block text-sm font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {entry.title}
                    </Link>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Final Escalation Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-primary">
              <LifeBuoyIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {dict.wiki.stillNeedHelp}
              </h2>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                {dict.wiki.stillNeedHelpDesc}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/faq"
              className="inline-flex h-10 items-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
            >
              {dict.wiki.openFaq}
            </Link>
            <Link
              href="/bantuan"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {dict.wiki.contactSupport}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
