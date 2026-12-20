import type { OnboardingPhase } from "@/lib/wiki-types";

export interface PhaseProgress {
  phaseId: string;
  completed: number;
  total: number;
  percent: number;
}

export interface OnboardingProgressSummary {
  completed: number;
  total: number;
  percent: number;
  isComplete: boolean;
  phases: PhaseProgress[];
}

export function calculateOnboardingProgress(
  phases: OnboardingPhase[],
  completedIds: ReadonlySet<string> | string[]
): OnboardingProgressSummary {
  const doneSet =
    completedIds instanceof Set ? completedIds : new Set(completedIds);

  let total = 0;
  let completed = 0;

  const phaseSummaries: PhaseProgress[] = phases.map((phase) => {
    const phaseTotal = phase.tasks.length;
    const phaseDone = phase.tasks.reduce(
      (acc, task) => (doneSet.has(task.id) ? acc + 1 : acc),
      0
    );
    total += phaseTotal;
    completed += phaseDone;

    return {
      phaseId: phase.id,
      completed: phaseDone,
      total: phaseTotal,
      percent:
        phaseTotal === 0 ? 0 : Math.round((phaseDone / phaseTotal) * 100),
    };
  });

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    completed,
    total,
    percent,
    isComplete: total > 0 && completed === total,
    phases: phaseSummaries,
  };
}

export function generateTicketNumber(seed?: number): string {
  const raw = typeof seed === "number" ? seed : Date.now();
  const suffix = Math.abs(Math.floor(raw % 900000) + 100000);
  return `KK-${suffix}`;
}
