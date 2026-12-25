import { describe, it, expect } from "vitest";
import { calculateGrade } from "./grade";
import type { ProfileStats } from "./types";

const base: ProfileStats = {
  totalStars: 0,
  totalForks: 0,
  totalCommits: 0,
  totalPullRequests: 0,
  totalIssues: 0,
  totalReviews: 0,
  contributedTo: 0,
  followers: 0,
  ownedRepos: 0,
};

describe("calculateGrade", () => {
  it("returns lowest grade for an empty profile", () => {
    const { grade, percentile } = calculateGrade(base);
    expect(grade).toBe("C");
    expect(percentile).toBeGreaterThanOrEqual(90);
  });

  it("returns top grade for a star profile", () => {
    const stats: ProfileStats = {
      ...base,
      totalCommits: 5000,
      totalPullRequests: 800,
      totalIssues: 400,
      totalReviews: 300,
      totalStars: 100000,
      contributedTo: 200,
      followers: 50000,
    };
    const { grade, percentile } = calculateGrade(stats);
    expect(grade).toBe("S");
    expect(percentile).toBeLessThanOrEqual(1);
  });

  it("returns mid-tier grade for a moderate profile", () => {
    const stats: ProfileStats = {
      ...base,
      totalCommits: 200,
      totalPullRequests: 30,
      totalIssues: 10,
      totalReviews: 5,
      totalStars: 50,
      contributedTo: 20,
      followers: 30,
    };
    const { grade, percentile } = calculateGrade(stats);
    expect(["A+", "A", "A-", "B+", "B"]).toContain(grade);
    expect(percentile).toBeGreaterThan(5);
    expect(percentile).toBeLessThan(85);
  });
});
