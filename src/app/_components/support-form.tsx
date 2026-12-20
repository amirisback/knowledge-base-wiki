"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  FileTextIcon,
  HelpCircleIcon,
  LightbulbIcon,
} from "@/app/_components/icons";
import { HighlightText } from "@/app/_components/highlight-text";
import { searchWiki } from "@/lib/wiki-search";
import { generateTicketNumber } from "@/lib/wiki-progress";
import type { DocArticle, DocCategory, FaqItem } from "@/lib/wiki-types";

interface SupportFormProps {
  categories: DocCategory[];
  articles: DocArticle[];
  faqs: FaqItem[];
}

interface SubmittedTicket {
  ticketId: string;
  outletCode: string;
  name: string;
  topic: string;
  subject: string;
  urgency: string;
}

const supportTopics = [
  "Operasional & Layanan Gerai",
  "Resep & Standar Mutu",
  "Kerusakan Mesin / Peralatan",
  "Stok, PO & Logistik",
  "POS, Pembayaran & Royalti",
];

export function SupportForm({ categories, articles, faqs }: SupportFormProps) {
  const [name, setName] = useState("");
  const [outletCode, setOutletCode] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(supportTopics[0]);
  const [urgency, setUrgency] = useState<"normal" | "tinggi">("normal");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedTicket | null>(null);

  const corpus = useMemo(
    () => ({ categories, articles, faqs }),
    [categories, articles, faqs]
  );

  const suggested = useMemo(() => {
    const query = subject.trim();
    if (query.length < 3) return [];
    return searchWiki(corpus, query, "all", 3);
  }, [corpus, subject]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !name.trim() ||
      !outletCode.trim() ||
      !email.trim() ||
      !subject.trim()
    ) {
      setError("Lengkapi nama, kode gerai, email, dan subjek kendala.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Format alamat email tidak valid.");
      return;
    }
    if (description.trim().length < 20) {
      setError(
        "Jelaskan detail kendala minimal 20 karakter agar tim CS dapat membantu cepat."
      );
      return;
    }

    setError(null);
    setSubmitted({
      ticketId: generateTicketNumber(),
      outletCode: outletCode.trim().toUpperCase(),
      name: name.trim(),
      topic,
      subject: subject.trim(),
      urgency,
    });
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-callout-tip-border bg-callout-tip-bg p-6 text-callout-tip-fg sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-foreground">
          Tiket Bantuan Berhasil Dibuat
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85">
          Terima kasih, <span className="font-semibold">{submitted.name}</span>.
          Laporan dari gerai{" "}
          <span className="font-mono font-semibold">
            {submitted.outletCode}
          </span>{" "}
          telah diteruskan ke tim Dukungan Mitra KopiKini.
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border bg-background p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Nomor Tiket</dt>
            <dd className="mt-0.5 font-mono text-base font-bold text-primary">
              {submitted.ticketId}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Estimasi Respons SLA
            </dt>
            <dd className="mt-0.5 font-semibold text-foreground">
              {submitted.urgency === "tinggi"
                ? "Maks. 2 jam (Prioritas)"
                : "Maks. 1 hari kerja"}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Subjek &amp; Kategori
            </dt>
            <dd className="mt-0.5 font-medium text-foreground">
              {submitted.subject} — {submitted.topic}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setSubject("");
              setDescription("");
            }}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Kirim Tiket Lain
          </button>
          <Link
            href="/"
            className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-7"
    >
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="support-name"
            className="block text-sm font-semibold text-foreground"
          >
            Nama Lengkap <span className="text-destructive">*</span>
          </label>
          <input
            id="support-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Contoh: Budi Santoso"
            className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="support-outlet"
            className="block text-sm font-semibold text-foreground"
          >
            Kode Gerai <span className="text-destructive">*</span>
          </label>
          <input
            id="support-outlet"
            type="text"
            value={outletCode}
            onChange={(event) => setOutletCode(event.target.value)}
            placeholder="Contoh: KK-JKT-042"
            className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 font-mono text-sm text-foreground placeholder:font-sans placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="support-email"
            className="block text-sm font-semibold text-foreground"
          >
            Email Aktif Mitra <span className="text-destructive">*</span>
          </label>
          <input
            id="support-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="mitra@contoh.co.id"
            className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="support-topic"
            className="block text-sm font-semibold text-foreground"
          >
            Kategori Kendala
          </label>
          <select
            id="support-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
          >
            {supportTopics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Subject with Live Deflection Suggestions */}
      <div>
        <label
          htmlFor="support-subject"
          className="block text-sm font-semibold text-foreground"
        >
          Ringkasan Kendala / Subjek <span className="text-destructive">*</span>
        </label>
        <input
          id="support-subject"
          type="text"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="Contoh: tekanan espresso naik, selisih kas, jadwal PO, backflush..."
          className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
        />

        {suggested.length > 0 && (
          <div className="mt-3 rounded-xl border border-callout-tip-border bg-callout-tip-bg/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-callout-tip-fg">
              <LightbulbIcon className="h-4 w-4" />
              Mungkin panduan berikut langsung menjawab kendala Anda:
            </p>
            <ul className="mt-2.5 space-y-2">
              {suggested.map((item) => (
                <li key={`${item.kind}-${item.id}`}>
                  <Link
                    href={item.href}
                    className="group flex items-start gap-2.5 rounded-lg border border-border bg-background px-3 py-2.5 transition-colors hover:border-primary/50"
                  >
                    <span className="mt-0.5 text-primary">
                      {item.kind === "article" ? (
                        <FileTextIcon className="h-4 w-4" />
                      ) : (
                        <HelpCircleIcon className="h-4 w-4" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-foreground group-hover:text-primary">
                        <HighlightText text={item.title} query={subject} />
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                        {item.snippet}
                      </p>
                    </div>
                    <ArrowRightIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <span className="block text-sm font-semibold text-foreground">
          Tingkat Urgensi
        </span>
        <div className="mt-2 flex flex-wrap gap-3">
          {(
            [
              {
                value: "normal",
                label: "Normal",
                hint: "Pertanyaan umum / operasional tidak terhenti",
              },
              {
                value: "tinggi",
                label: "Tinggi (Prioritas)",
                hint: "Mesin mati atau transaksi gerai terhambat",
              },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setUrgency(opt.value)}
              aria-pressed={urgency === opt.value}
              className={`flex-1 rounded-xl border px-4 py-2.5 text-left transition-colors ${
                urgency === opt.value
                  ? "border-primary bg-primary-soft/60"
                  : "border-border bg-surface hover:border-primary/40"
              }`}
            >
              <span className="block text-xs font-bold text-foreground">
                {opt.label}
              </span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">
                {opt.hint}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="support-description"
          className="block text-sm font-semibold text-foreground"
        >
          Detail Kronologi Kendala <span className="text-destructive">*</span>
        </label>
        <textarea
          id="support-description"
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Sebutkan waktu kejadian, langkah yang sudah dicoba dari panduan SOP, dan dampak pada operasional gerai..."
          className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Simulasi demo client-side: tiket tidak dikirim ke server eksternal.
        </p>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Kirim Tiket Bantuan
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
