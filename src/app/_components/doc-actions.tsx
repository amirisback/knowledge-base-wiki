"use client";

import { useState } from "react";
import { CheckIcon, LinkIcon, PrinterIcon } from "@/app/_components/icons";

interface DocActionsProps {
  printLabel: string;
  copyLabel: string;
  copiedLabel: string;
}

export function DocActions({
  printLabel,
  copyLabel,
  copiedLabel,
}: DocActionsProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyPageUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopyPageUrl}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
      >
        {copied ? (
          <CheckIcon className="h-3.5 w-3.5 text-primary" />
        ) : (
          <LinkIcon className="h-3.5 w-3.5" />
        )}
        {copied ? copiedLabel : copyLabel}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
      >
        <PrinterIcon className="h-3.5 w-3.5" />
        {printLabel}
      </button>
    </div>
  );
}

export function HeadingAnchor({ id, title }: { id: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopyAnchor() {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopyAnchor}
      aria-label={`Salin tautan bagian ${title}`}
      title="Salin tautan bagian"
      className="no-print ml-2 inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground opacity-60 transition-all hover:bg-muted hover:text-primary hover:opacity-100 focus-visible:opacity-100"
    >
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 text-primary" />
      ) : (
        <LinkIcon className="h-3.5 w-3.5" />
      )}
    </button>
  );
}
