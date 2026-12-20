import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getAllFaqs } from "@/lib/wiki-data";
import { ArrowRightIcon, LifeBuoyIcon } from "@/app/_components/icons";
import { FaqBrowser } from "@/app/_components/faq-browser";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.wiki.faqTitle,
    description: dict.wiki.faqDesc,
    locale,
    pathname: "/faq",
  });
}

export default async function FaqPage() {
  const { dict } = await getCurrentDictionary();
  const faqs = getAllFaqs();

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:py-12">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
          Pertanyaan Umum
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.wiki.faqTitle}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {dict.wiki.faqDesc}
        </p>
      </header>

      <div className="mt-8">
        <FaqBrowser faqs={faqs} />
      </div>

      <section className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <LifeBuoyIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="text-sm font-bold text-foreground">
              Pertanyaan Anda belum terjawab?
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Kirim tiket ke tim Dukungan Mitra KopiKini dan lampirkan kode
              gerai Anda.
            </p>
          </div>
        </div>
        <Link
          href="/bantuan"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {dict.wiki.contactSupport}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}
