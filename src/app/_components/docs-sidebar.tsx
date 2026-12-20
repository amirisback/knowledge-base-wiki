"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronDownIcon,
  MenuIcon,
  SearchIcon,
  XIcon,
} from "@/app/_components/icons";
import type { DocArticle, DocCategory } from "@/lib/wiki-types";

interface DocsSidebarProps {
  categories: DocCategory[];
  articles: DocArticle[];
  currentCategory: string;
  currentSlug: string;
}

export function DocsSidebar({
  categories,
  articles,
  currentCategory,
  currentSlug,
}: DocsSidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterQuery, setFilterQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const grouped = useMemo(() => {
    const q = filterQuery.toLowerCase().trim();
    return categories
      .map((cat) => {
        const items = articles.filter((art) => {
          if (art.category !== cat.slug) return false;
          if (!q) return true;
          return (
            art.title.toLowerCase().includes(q) ||
            art.docCode.toLowerCase().includes(q)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0 || !q);
  }, [categories, articles, filterQuery]);

  function toggleCategory(slug: string) {
    setCollapsed((prev) => ({ ...prev, [slug]: !prev[slug] }));
  }

  const sidebarContent = (
    <div className="flex h-full flex-col gap-4">
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={filterQuery}
          onChange={(event) => setFilterQuery(event.target.value)}
          placeholder="Saring daftar SOP..."
          aria-label="Saring daftar dokumen"
          className="h-9 w-full rounded-lg border border-border bg-surface pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-ring focus:outline-none"
        />
      </div>

      <nav aria-label="Hirarki dokumentasi" className="space-y-4">
        {grouped.map(({ category, items }) => {
          const isCollapsed = collapsed[category.slug] && !filterQuery.trim();
          return (
            <div key={category.slug}>
              <button
                type="button"
                onClick={() => toggleCategory(category.slug)}
                aria-expanded={!isCollapsed}
                className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1 text-left text-xs font-bold tracking-wider text-foreground uppercase transition-colors hover:bg-muted"
              >
                <span>{category.title}</span>
                <ChevronDownIcon
                  className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${
                    isCollapsed ? "-rotate-90" : ""
                  }`}
                />
              </button>

              {!isCollapsed && (
                <ul className="mt-1.5 space-y-0.5 border-l border-border pl-2">
                  {items.map((art) => {
                    const isActive =
                      art.category === currentCategory &&
                      art.slug === currentSlug;
                    return (
                      <li key={art.id}>
                        <Link
                          href={`/panduan/${art.category}/${art.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          aria-current={isActive ? "page" : undefined}
                          className={`block rounded-lg px-2.5 py-2 text-sm leading-snug transition-colors ${
                            isActive
                              ? "bg-primary-soft font-semibold text-primary-soft-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <span className="block">{art.title}</span>
                          <span
                            className={`mt-0.5 block font-mono text-[10px] ${
                              isActive
                                ? "text-primary-soft-foreground/80"
                                : "text-muted-foreground/80"
                            }`}
                          >
                            {art.docCode}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}

        {grouped.length === 0 && (
          <p className="px-2 text-xs text-muted-foreground">
            Tidak ada dokumen yang cocok dengan &ldquo;{filterQuery}&rdquo;.
          </p>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar Trigger */}
      <div className="no-print mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3.5 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-muted"
        >
          <MenuIcon className="h-4 w-4 text-primary" />
          Daftar Panduan &amp; SOP
        </button>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi dokumen"
          className="no-print fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-border bg-background p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <p className="text-sm font-bold text-foreground">
                Navigasi Panduan
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup navigasi dokumen"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">{sidebarContent}</div>
          </div>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Sidebar dokumentasi"
        className="no-print hidden lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-6rem)] lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:pr-4 xl:w-72"
      >
        {sidebarContent}
      </aside>
    </>
  );
}
