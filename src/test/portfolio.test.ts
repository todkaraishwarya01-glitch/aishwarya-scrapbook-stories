import { describe, expect, it } from "vitest";
import { SKILLS } from "@/data/portfolio";

describe("SKILLS data", () => {
  it("does not contain items with empty names", () => {
    for (const skill of SKILLS) {
      expect(skill.name.trim().length).toBeGreaterThan(0);
    }
  });

  it("does not contain the headless card item", () => {
    const headless = SKILLS.find(
      (s) => s.detail === "Stepping up, taking ownership, and backing the team.",
    );
    expect(headless).toBeUndefined();
  });

  it("has exactly 8 skills (2 featured, 6 regular)", () => {
    expect(SKILLS.length).toBe(8);
    expect(SKILLS.filter((s) => s.featured).length).toBe(2);
    expect(SKILLS.filter((s) => !s.featured).length).toBe(6);
  });
});
