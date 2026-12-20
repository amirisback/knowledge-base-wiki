import { describe, it, expect } from "vitest";
import { getOnboardingPhases } from "@/lib/wiki-data";
import {
  calculateOnboardingProgress,
  generateTicketNumber,
} from "@/lib/wiki-progress";

describe("wiki-progress", () => {
  it("calculates 0% when nothing is completed", () => {
    const phases = getOnboardingPhases();
    const summary = calculateOnboardingProgress(phases, []);
    expect(summary.completed).toBe(0);
    expect(summary.total).toBeGreaterThan(0);
    expect(summary.percent).toBe(0);
    expect(summary.isComplete).toBe(false);
  });

  it("calculates partial phase and overall percentage accurately", () => {
    const phases = getOnboardingPhases();
    const firstPhaseIds = phases[0].tasks.map((task) => task.id);
    const summary = calculateOnboardingProgress(phases, firstPhaseIds);

    expect(summary.phases[0].percent).toBe(100);
    expect(summary.phases[1].percent).toBe(0);
    expect(summary.completed).toBe(firstPhaseIds.length);
    expect(summary.percent).toBe(
      Math.round((firstPhaseIds.length / summary.total) * 100)
    );
  });

  it("ignores unknown task ids and handles complete state", () => {
    const phases = getOnboardingPhases();
    const allIds = phases.flatMap((phase) => phase.tasks.map((t) => t.id));
    const summary = calculateOnboardingProgress(phases, [
      ...allIds,
      "non-existent-id",
    ]);
    expect(summary.completed).toBe(summary.total);
    expect(summary.percent).toBe(100);
    expect(summary.isComplete).toBe(true);
  });

  it("generates ticket number with KK- prefix", () => {
    const ticket = generateTicketNumber(123456);
    expect(ticket.startsWith("KK-")).toBe(true);
    expect(ticket.length).toBeGreaterThanOrEqual(8);
  });
});
