"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ThumbsDownIcon, ThumbsUpIcon } from "@/app/_components/icons";

type FeedbackChoice = "yes" | "no";

interface StoredFeedback {
  choice: FeedbackChoice;
  note?: string;
  submittedAt: string;
}

interface HelpfulFeedbackProps {
  articleSlug: string;
  question: string;
  yesLabel: string;
  noLabel: string;
  thanksYes: string;
  thanksNo: string;
}

const FEEDBACK_EVENT = "kopikini:feedback-change";

function getStorageKey(slug: string): string {
  return `kopikini-feedback:${slug}`;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(FEEDBACK_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(FEEDBACK_EVENT, callback);
  };
}

function getServerSnapshot(): string {
  return "";
}

function parseFeedback(raw: string): StoredFeedback | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredFeedback;
    if (parsed.choice === "yes" || parsed.choice === "no") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function HelpfulFeedback({
  articleSlug,
  question,
  yesLabel,
  noLabel,
  thanksYes,
  thanksNo,
}: HelpfulFeedbackProps) {
  const storageKey = getStorageKey(articleSlug);
  const rawStored = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(storageKey) ?? "";
      } catch {
        return "";
      }
    },
    getServerSnapshot
  );
  const saved = useMemo(() => parseFeedback(rawStored), [rawStored]);

  const [showNoteForm, setShowNoteForm] = useState(false);
  const [note, setNote] = useState("");

  function persist(choice: FeedbackChoice, noteText?: string) {
    const payload: StoredFeedback = {
      choice,
      note: noteText?.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };
    setShowNoteForm(false);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
      window.dispatchEvent(new Event(FEEDBACK_EVENT));
    } catch {
      // ignore storage errors
    }
  }

  function handleReset() {
    setShowNoteForm(false);
    setNote("");
    try {
      window.localStorage.removeItem(storageKey);
      window.dispatchEvent(new Event(FEEDBACK_EVENT));
    } catch {
      // ignore storage errors
    }
  }

  return (
    <section
      aria-label={question}
      className="no-print mt-10 rounded-xl border border-border bg-surface p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">{question}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Respons Anda tersimpan di perangkat ini untuk membantu evaluasi SOP.
          </p>
        </div>

        {!saved && !showNoteForm && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => persist("yes")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary-soft hover:text-primary-soft-foreground"
            >
              <ThumbsUpIcon className="h-3.5 w-3.5" />
              {yesLabel}
            </button>
            <button
              type="button"
              onClick={() => setShowNoteForm(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-amber-500 hover:bg-callout-warn-bg hover:text-callout-warn-fg"
            >
              <ThumbsDownIcon className="h-3.5 w-3.5" />
              {noLabel}
            </button>
          </div>
        )}
      </div>

      {showNoteForm && !saved && (
        <div className="mt-4 space-y-3 border-t border-border pt-4">
          <label
            htmlFor={`feedback-note-${articleSlug}`}
            className="block text-xs font-medium text-foreground"
          >
            Bagian mana yang masih kurang jelas? (opsional)
          </label>
          <textarea
            id={`feedback-note-${articleSlug}`}
            rows={2}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Contoh: takaran untuk menu dingin kurang lengkap atau langkah ke-3 perlu gambar..."
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-ring focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => persist("no", note)}
              className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Kirim Masukan
            </button>
            <button
              type="button"
              onClick={() => setShowNoteForm(false)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {saved && (
        <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs leading-relaxed text-foreground">
            <p className="font-medium text-primary">
              {saved.choice === "yes" ? thanksYes : thanksNo}
            </p>
            {saved.note && (
              <p className="mt-1 text-muted-foreground">
                Catatan Anda: &ldquo;{saved.note}&rdquo;
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            {saved.choice === "no" && (
              <Link
                href="/bantuan"
                className="text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-80"
              >
                Tanya Tim CS
              </Link>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Ubah jawaban
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
