"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  RotateCcwIcon,
} from "@/app/_components/icons";
import { calculateOnboardingProgress } from "@/lib/wiki-progress";
import type { OnboardingPhase } from "@/lib/wiki-types";

const STORAGE_KEY = "kopikini-onboarding-progress:v1";
const CHANGE_EVENT = "kopikini:onboarding-change";

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerSnapshot(): string {
  return "[]";
}

function parseCompletedIds(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
    return [];
  } catch {
    return [];
  }
}

function saveCompletedIds(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

interface OnboardingTrackerProps {
  phases: OnboardingPhase[];
}

type StatusFilter = "all" | "pending" | "done";

export function OnboardingTracker({ phases }: OnboardingTrackerProps) {
  const rawIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const completedIds = useMemo(() => parseCompletedIds(rawIds), [rawIds]);
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [confirmReset, setConfirmReset] = useState(false);

  const summary = useMemo(
    () => calculateOnboardingProgress(phases, completedSet),
    [phases, completedSet]
  );

  function toggleTask(taskId: string) {
    const next = new Set(completedSet);
    if (next.has(taskId)) {
      next.delete(taskId);
    } else {
      next.add(taskId);
    }
    saveCompletedIds(Array.from(next));
    setConfirmReset(false);
  }

  function handleReset() {
    saveCompletedIds([]);
    setConfirmReset(false);
  }

  return (
    <div className="space-y-8">
      {/* Progress Summary Card */}
      <div className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-primary uppercase">
              Progres Kesiapan Gerai
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {summary.percent}%{" "}
              <span className="text-base font-medium text-muted-foreground">
                ({summary.completed} dari {summary.total} tugas selesai)
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={summary.completed === 0}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:border-destructive/50 hover:text-destructive disabled:cursor-not-allowed disabled:opacity-45"
              >
                <RotateCcwIcon className="h-3.5 w-3.5" />
                Reset Progres
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-1.5">
                <span className="text-xs font-medium text-foreground">
                  Hapus semua centang?
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded bg-destructive px-2 py-0.5 text-xs font-semibold text-destructive-foreground"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded px-2 py-0.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bar */}
        <div
          role="progressbar"
          aria-valuenow={summary.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Persentase progres onboarding"
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${summary.percent}%` }}
          />
        </div>

        {summary.isComplete && (
          <div className="mt-4 rounded-xl border border-callout-tip-border bg-callout-tip-bg px-4 py-3 text-sm font-medium text-callout-tip-fg">
            Seluruh checklist 4 fase telah selesai. Gerai Anda siap melaksanakan
            Grand Opening sesuai standar operasional KopiKini.
          </div>
        )}

        {/* Filter Controls */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          {(
            [
              { value: "all", label: "Semua Tugas" },
              { value: "pending", label: "Belum Selesai" },
              { value: "done", label: "Sudah Selesai" },
            ] as const
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setStatusFilter(item.value)}
              aria-pressed={statusFilter === item.value}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                statusFilter === item.value
                  ? "border-primary bg-primary-soft text-primary-soft-foreground"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Phases */}
      <div className="space-y-6">
        {phases.map((phase, phaseIndex) => {
          const phaseStat = summary.phases[phaseIndex];
          const visibleTasks = phase.tasks.filter((task) => {
            const done = completedSet.has(task.id);
            if (statusFilter === "pending") return !done;
            if (statusFilter === "done") return done;
            return true;
          });

          if (visibleTasks.length === 0) return null;

          return (
            <section
              key={phase.id}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="flex flex-col gap-3 border-b border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                    {phase.stepNumber}
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-foreground">
                      {phase.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {phase.subtitle}
                    </p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-xs font-semibold text-foreground">
                  <span className="text-primary">{phaseStat.completed}</span>/
                  {phaseStat.total} · {phaseStat.percent}%
                </span>
              </div>

              <ul className="divide-y divide-border">
                {visibleTasks.map((task) => {
                  const done = completedSet.has(task.id);
                  return (
                    <li
                      key={task.id}
                      className={`px-5 py-4 transition-colors ${
                        done ? "bg-primary-soft/20" : "hover:bg-surface/60"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={done}
                          aria-label={task.title}
                          onClick={() => toggleTask(task.id)}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                            done
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-input bg-background hover:border-primary"
                          }`}
                        >
                          {done && <CheckIcon className="h-3.5 w-3.5" />}
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => toggleTask(task.id)}
                              className={`text-left text-sm font-semibold transition-colors ${
                                done
                                  ? "text-muted-foreground line-through"
                                  : "text-foreground"
                              }`}
                            >
                              {task.title}
                            </button>
                            <span className="inline-flex items-center gap-1 rounded bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                              <ClockIcon className="h-3 w-3" />
                              {task.estimate}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {task.description}
                          </p>
                          {task.docHref && task.docLabel && (
                            <Link
                              href={task.docHref}
                              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                            >
                              {task.docLabel}
                              <ArrowRightIcon className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
