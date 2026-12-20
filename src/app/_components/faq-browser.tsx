"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  SearchIcon,
  XIcon,
} from "@/app/_components/icons";
import { HighlightText } from "@/app/_components/highlight-text";
import type { FaqItem } from "@/lib/wiki-types";

interface FaqBrowserProps {
  faqs: FaqItem[];
}

const topics = [
  { id: "all", label: "Semua Topik" },
  { id: "operasional", label: "Operasional" },
  { id: "stok-logistik", label: "Stok & Logistik" },
  { id: "peralatan", label: "Peralatan" },
  { id: "kemitraan-biaya", label: "Kemitraan & Biaya" },
] as const;

export function FaqBrowser({ faqs }: FaqBrowserProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(faqs[0] ? [faqs[0].id] : [])
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return faqs.filter((item) => {
      if (selectedTopic !== "all" && item.topic !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [faqs, selectedTopic, query]);

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {/* Search + Topic Filters */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari pertanyaan FAQ (contoh: royalti, backflush, PO, SLA)..."
            aria-label="Cari pertanyaan FAQ"
            className="h-11 w-full rounded-xl border border-input bg-background pr-10 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Bersihkan pencarian"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {topics.map((topic) => {
            const count =
              topic.id === "all"
                ? faqs.length
                : faqs.filter((item) => item.topic === topic.id).length;
            const active = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopic(topic.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span>{topic.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? "bg-white/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>
          Menampilkan{" "}
          <span className="font-semibold text-foreground">
            {filtered.length}
          </span>{" "}
          dari {faqs.length} pertanyaan
        </p>
        {filtered.length > 0 && (
          <button
            type="button"
            onClick={() => {
              const allOpen = filtered.every((item) => openIds.has(item.id));
              setOpenIds(
                allOpen ? new Set() : new Set(filtered.map((item) => item.id))
              );
            }}
            className="font-medium text-primary hover:underline"
          >
            {filtered.every((item) => openIds.has(item.id))
              ? "Tutup semua"
              : "Buka semua"}
          </button>
        )}
      </div>

      {/* Accordion List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center">
          <p className="text-sm font-semibold text-foreground">
            Tidak ada pertanyaan yang cocok dengan &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Coba gunakan kata kunci yang lebih singkat atau eskalasikan ke tim
            Dukungan Mitra.
          </p>
          <Link
            href="/bantuan"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ajukan Pertanyaan ke CS
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const isOpen = openIds.has(item.id) || query.trim().length > 0;
            return (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded bg-muted px-2 py-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                      {item.topicLabel}
                    </span>
                    <h2 className="mt-1.5 text-sm font-semibold text-foreground sm:text-base">
                      <HighlightText text={item.question} query={query} />
                    </h2>
                  </div>
                  <ChevronDownIcon
                    className={`mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-border bg-surface/60 px-5 py-4"
                  >
                    <p className="text-sm leading-relaxed text-foreground/90">
                      <HighlightText text={item.answer} query={query} />
                    </p>
                    {item.relatedCategory && item.relatedSlug && (
                      <Link
                        href={`/panduan/${item.relatedCategory}/${item.relatedSlug}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        Baca dokumen SOP lengkap
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
