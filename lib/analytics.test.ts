import { describe, expect, it } from "vitest";
import { conversionRate, statusCount } from "./analytics";

const applications = [
  { status: "applied" as const, source: "Direct" },
  { status: "screen" as const, source: "Direct" },
  { status: "interview" as const, source: "Referral" },
  { status: "offer" as const, source: "Referral" },
];

describe("funnel analytics", () => {
  it("calculates a stage-to-stage conversion rate", () => {
    expect(conversionRate(applications, "applied", "interview")).toBe(50);
  });

  it("counts status buckets", () => {
    expect(statusCount(applications, "screen")).toBe(1);
  });
});
