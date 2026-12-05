import { describe, expect, it } from "vitest";
import { analyzeTailoring } from "./tailoring";

describe("analyzeTailoring", () => {
  it("finds common role signals and identifies absent signals", () => {
    const result = analyzeTailoring(
      "Frontend engineer building accessible React and TypeScript customer experiences.",
      "Seeking a frontend engineer with React, TypeScript, accessibility, testing, and design systems experience.",
    );
    expect(result.score).toBeGreaterThan(0);
    expect(result.matched).toEqual(expect.arrayContaining(["react", "typescript"]));
    expect(result.missing).toContain("testing");
    expect(result.recommendations).toHaveLength(3);
  });

  it("returns a safe zero score for empty keyword inputs", () => {
    expect(analyzeTailoring("and the with", "and the with").score).toBe(0);
  });
});
