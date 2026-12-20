"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRightIcon,
  FileTextIcon,
  HelpCircleIcon,
  SearchIcon,
  XIcon,
} from "@/app/_components/icons";
import { HighlightText } from "@/app/_components/highlight-text";
import { searchWiki, type SearchFilter } from "@/lib/wiki-search";
import type { DocArticle, DocCategory, FaqItem } from "@/lib/wiki-types";

export const OPEN_SEARCH_EVENT = "kopikini:open-search";

export interface OpenSearchDetail {
  query?: string;
}

export function openGlobalSearch(initialQuery?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<OpenSearchDetail>(OPEN_SEARCH_EVENT, {
      detail: initialQuery ? { query: initialQuery } : undefined,
    })
  );
}

interface CommandSearchModalProps {
  categories: DocCategory[];
  articles: DocArticle[];
  faqs: FaqItem[];
}

const quickSuggestions = [
  "SOP pembukaan gerai",
  "Kopi susu gula aren",
  "Backflush",
  "Kalibrasi espresso",
  "Selisih kas",
];

export function CommandSearchModal({
  categories,
  articles,
  faqs,
}: CommandSearchModalProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const corpus = useMemo(
    () => ({ categories, articles, faqs }),
    [categories, articles, faqs]
  );

  const results = useMemo(
    () => searchWiki(corpus, query, filter, 12),
    [corpus, query, filter]
  );

  const defaultPopular = useMemo(
    () =>
      articles
        .filter((item) => item.popular)
        .slice(0, 5)
        .map((item) => ({
          id: item.id,
          kind: "article" as const,
          title: item.title,
          snippet: item.summary,
          href: `/panduan/${item.category}/${item.slug}`,
          categoryLabel:
            categories.find((cat) => cat.slug === item.category)?.shortTitle ??
            item.category,
          docCode: item.docCode,
          score: 0,
        })),
    [articles, categories]
  );

  const displayItems = query.trim().length > 0 ? results : defaultPopular;
  const clampedActiveIndex =
    displayItems.length === 0
      ? 0
      : Math.min(activeIndex, displayItems.length - 1);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleCustomOpen = (event: Event) => {
      const customEvent = event as CustomEvent<OpenSearchDetail | undefined>;
      if (customEvent.detail?.query) {
        setQuery(customEvent.detail.query);
      }
      setOpen(true);
      setActiveIndex(0);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(OPEN_SEARCH_EVENT, handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(OPEN_SEARCH_EVENT, handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(frame);
    };
  }, [open]);

  function navigateTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (displayItems.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % displayItems.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (displayItems.length === 0) return;
      setActiveIndex(
        (prev) => (prev - 1 + displayItems.length) % displayItems.length
      );
    } else if (event.key === "Enter" && displayItems[clampedActiveIndex]) {
      event.preventDefault();
      navigateTo(displayItems[clampedActiveIndex].href);
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian panduan dan FAQ"
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/55 px-4 pt-16 pb-8 backdrop-blur-xs sm:pt-24"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          setOpen(false);
        }
      }}
    >
      <div className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <SearchIcon className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Cari judul panduan, kode SOP, resep, atau pertanyaan FAQ..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Hapus kata kunci"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="hidden rounded border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            Esc
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-between gap-2 border-b border-border bg-surface px-4 py-2">
          <div className="flex items-center gap-1.5">
            {(
              [
                { value: "all", label: "Semua" },
                { value: "article", label: "Panduan & SOP" },
                { value: "faq", label: "FAQ" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setFilter(tab.value);
                  setActiveIndex(0);
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  filter === tab.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            {query.trim() ? `${results.length} hasil` : "Panduan populer"}
          </span>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-2">
          {displayItems.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-foreground">
                Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Coba kata kunci lain seperti{" "}
                <span className="font-medium">gula aren</span>,{" "}
                <span className="font-medium">backflush</span>, atau ajukan
                tiket bantuan.
              </p>
              <button
                type="button"
                onClick={() => navigateTo("/bantuan")}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Tanya Tim CS
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <ul
              role="listbox"
              aria-label="Hasil pencarian"
              className="space-y-1"
            >
              {displayItems.map((item, idx) => {
                const isActive = idx === clampedActiveIndex;
                return (
                  <li
                    key={`${item.kind}-${item.id}`}
                    role="option"
                    aria-selected={isActive}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(item.href)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-primary-soft/70 text-foreground"
                          : "hover:bg-muted/70"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isActive
                            ? "border-primary/30 bg-background text-primary"
                            : "border-border bg-surface text-muted-foreground"
                        }`}
                      >
                        {item.kind === "article" ? (
                          <FileTextIcon className="h-4 w-4" />
                        ) : (
                          <HelpCircleIcon className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-foreground">
                            <HighlightText text={item.title} query={query} />
                          </span>
                          {item.docCode && (
                            <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                              <HighlightText
                                text={item.docCode}
                                query={query}
                              />
                            </span>
                          )}
                          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {item.categoryLabel}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          <HighlightText text={item.snippet} query={query} />
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {!query.trim() && (
            <div className="mt-3 border-t border-border px-2 pt-3 pb-1">
              <p className="px-1 text-[11px] font-medium text-muted-foreground">
                Kata kunci cepat
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 px-1">
                {quickSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setQuery(suggestion);
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="hidden items-center justify-between border-t border-border bg-surface px-4 py-2 text-[11px] text-muted-foreground sm:flex">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                ↑
              </kbd>{" "}
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                ↓
              </kbd>{" "}
              Navigasi
            </span>
            <span>
              <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                Enter
              </kbd>{" "}
              Buka
            </span>
          </div>
          <span>Pencarian global instan · KopiKini Docs</span>
        </div>
      </div>
    </div>
  );
}
