"use client";

import { SearchIcon } from "@/app/_components/icons";
import { openGlobalSearch } from "@/app/_components/command-search-modal";

interface SearchTriggerButtonProps {
  label: string;
  variant?: "header" | "hero";
  initialQuery?: string;
  className?: string;
}

export function SearchTriggerButton({
  label,
  variant = "header",
  initialQuery,
  className = "",
}: SearchTriggerButtonProps) {
  if (variant === "hero") {
    return (
      <button
        type="button"
        onClick={() => openGlobalSearch(initialQuery)}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl border border-input bg-card px-4 py-3.5 text-left shadow-sm transition-all hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-5 sm:py-4 ${className}`}
      >
        <span className="flex min-w-0 items-center gap-3 text-sm text-muted-foreground sm:text-base">
          <SearchIcon className="h-5 w-5 shrink-0 text-primary" />
          <span className="truncate">{label}</span>
        </span>
        <kbd className="hidden shrink-0 items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs font-medium text-muted-foreground sm:inline-flex">
          Ctrl+K
        </kbd>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openGlobalSearch(initialQuery)}
      aria-label={label}
      className={`inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${className}`}
    >
      <SearchIcon className="h-4 w-4 shrink-0" />
      <span className="hidden lg:inline">{label}</span>
      <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground md:inline-flex">
        Ctrl+K
      </kbd>
    </button>
  );
}

export function QuickSearchChip({ query }: { query: string }) {
  return (
    <button
      type="button"
      onClick={() => openGlobalSearch(query)}
      className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary-soft/50 hover:text-primary"
    >
      {query}
    </button>
  );
}
