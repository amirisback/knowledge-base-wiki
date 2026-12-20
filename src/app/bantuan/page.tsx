import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getAllArticles, getAllCategories, getAllFaqs } from "@/lib/wiki-data";
import {
  ClockIcon,
  HelpCircleIcon,
  LifeBuoyIcon,
} from "@/app/_components/icons";
import { SupportForm } from "@/app/_components/support-form";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.wiki.supportTitle,
    description: dict.wiki.supportDesc,
    locale,
    pathname: "/bantuan",
  });
}

export default async function BantuanPage() {
  const { dict } = await getCurrentDictionary();
  const categories = getAllCategories();
  const articles = getAllArticles();
  const faqs = getAllFaqs();

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <header className="border-b border-border pb-6">
        <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
          Opsi Terakhir · Tiket Bantuan
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.wiki.supportTitle}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {dict.wiki.supportDesc}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SupportForm
            categories={categories}
            articles={articles}
            faqs={faqs}
          />
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <ClockIcon className="h-4 w-4 text-primary" />
              Jam Layanan &amp; SLA Respons
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-foreground">
              <li className="flex justify-between gap-2 border-b border-border pb-2">
                <span>Prioritas Tinggi (Mesin/POS)</span>
                <span className="font-semibold text-foreground">≤ 2 jam</span>
              </li>
              <li className="flex justify-between gap-2 border-b border-border pb-2">
                <span>Operasional Umum</span>
                <span className="font-semibold text-foreground">
                  1 hari kerja
                </span>
              </li>
              <li className="flex justify-between gap-2">
                <span>Jam Operasional CS</span>
                <span className="font-semibold text-foreground">
                  08:00–20:00 WIB
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <HelpCircleIcon className="h-4 w-4 text-primary" />
              Cek Mandiri Sebelum Eskalasi
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/faq"
                  className="font-medium text-primary hover:underline"
                >
                  Pusat FAQ Terstruktur
                </Link>
              </li>
              <li>
                <Link
                  href="/panduan/peralatan-dan-perawatan/troubleshooting-mesin-dan-grinder"
                  className="font-medium text-primary hover:underline"
                >
                  Troubleshooting Mesin &amp; Grinder
                </Link>
              </li>
              <li>
                <Link
                  href="/panduan/kasir-stok-dan-mitra/pemesanan-bahan-baku-dan-opname"
                  className="font-medium text-primary hover:underline"
                >
                  Jadwal PO &amp; Klaim Bahan Baku
                </Link>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-callout-info-border bg-callout-info-bg p-5 text-callout-info-fg">
            <h2 className="flex items-center gap-2 text-xs font-bold uppercase">
              <LifeBuoyIcon className="h-4 w-4" />
              Tips Respons Cepat
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed">
              Sertakan kode gerai (KK-XXX), jam kejadian, serta foto angka
              manometer atau layar POS bila kendala menyangkut peralatan.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
