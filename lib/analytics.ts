import type { ApplicationStatus } from "@/lib/types";

export type ApplicationMetric = { status: ApplicationStatus; source: string; appliedAt?: string | null };

export function conversionRate(items: ApplicationMetric[], from: ApplicationStatus, to: ApplicationStatus) {
  const stages: ApplicationStatus[] = ["saved", "applied", "screen", "interview", "offer"];
  const fromIndex = stages.indexOf(from);
  const toIndex = stages.indexOf(to);
  if (fromIndex < 0 || toIndex < 0 || toIndex <= fromIndex) return 0;
  const reachedFrom = items.filter((item) => stages.indexOf(item.status) >= fromIndex).length;
  const reachedTo = items.filter((item) => stages.indexOf(item.status) >= toIndex).length;
  return reachedFrom === 0 ? 0 : Math.round((reachedTo / reachedFrom) * 100);
}

export function statusCount(items: ApplicationMetric[], status: ApplicationStatus) {
  return items.filter((item) => item.status === status).length;
}
