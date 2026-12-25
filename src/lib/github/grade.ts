import type { ProfileStats } from "./types";

export type Grade = "S" | "A+" | "A" | "A-" | "B+" | "B" | "C";

const COMMITS_OFFSET = 1.65;
const CONTRIBS_OFFSET = 1.65;

const COMMITS_MEDIAN = 250;
const CONTRIBS_MEDIAN = 32;
const PRS_MEDIAN = 50;
const ISSUES_MEDIAN = 25;
const REVIEWS_MEDIAN = 2;
const STARS_MEDIAN = 50;
const FOLLOWERS_MEDIAN = 10;

const COMMITS_WEIGHT = 2;
const CONTRIBS_WEIGHT = 1;
const PRS_WEIGHT = 3;
const ISSUES_WEIGHT = 1;
const REVIEWS_WEIGHT = 1;
const STARS_WEIGHT = 4;
const FOLLOWERS_WEIGHT = 1;

const TOTAL_WEIGHT =
  COMMITS_WEIGHT +
  CONTRIBS_WEIGHT +
  PRS_WEIGHT +
  ISSUES_WEIGHT +
  REVIEWS_WEIGHT +
  STARS_WEIGHT +
  FOLLOWERS_WEIGHT;

const THRESHOLDS: { grade: Grade; min: number }[] = [
  { grade: "S", min: 1 },
  { grade: "A+", min: 25 },
  { grade: "A", min: 45 },
  { grade: "A-", min: 60 },
  { grade: "B+", min: 70 },
  { grade: "B", min: 80 },
  { grade: "C", min: 90 },
];

function expCdf(x: number, mean: number) {
  return 1 - Math.exp(-x / mean);
}

function logCdf(x: number, m: number) {
  return Math.log(x + 1) / Math.log(m + 1);
}

export function calculateGrade(stats: ProfileStats): { grade: Grade; percentile: number } {
  const commitsPct = expCdf(stats.totalCommits * COMMITS_OFFSET, COMMITS_MEDIAN);
  const contribsPct = expCdf(stats.contributedTo * CONTRIBS_OFFSET, CONTRIBS_MEDIAN);
  const prsPct = expCdf(stats.totalPullRequests, PRS_MEDIAN);
  const issuesPct = expCdf(stats.totalIssues, ISSUES_MEDIAN);
  const reviewsPct = expCdf(stats.totalReviews, REVIEWS_MEDIAN);
  const starsPct = logCdf(stats.totalStars, STARS_MEDIAN);
  const followersPct = logCdf(stats.followers, FOLLOWERS_MEDIAN);

  const rank =
    1 -
    (COMMITS_WEIGHT * commitsPct +
      CONTRIBS_WEIGHT * contribsPct +
      PRS_WEIGHT * prsPct +
      ISSUES_WEIGHT * issuesPct +
      REVIEWS_WEIGHT * reviewsPct +
      STARS_WEIGHT * starsPct +
      FOLLOWERS_WEIGHT * followersPct) /
      TOTAL_WEIGHT;

  const percentile = Math.round(rank * 100);
  const grade = THRESHOLDS.find((t) => percentile <= t.min)?.grade ?? "C";
  return { grade, percentile };
}
