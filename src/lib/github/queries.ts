import { gql } from "./graphql";
import type { ContributionCalendar, ProfileStats, PinnedRepo } from "./types";

const CONTRIBUTIONS_QUERY = `
  query Contributions($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              weekday
              color
            }
          }
        }
      }
    }
  }
`;

const STATS_QUERY = `
  query ProfileStats($login: String!) {
    user(login: $login) {
      followers { totalCount }
      pullRequests(states: [OPEN, CLOSED, MERGED]) { totalCount }
      issues(states: [OPEN, CLOSED]) { totalCount }
      repositoriesContributedTo(
        first: 1
        contributionTypes: [COMMIT, PULL_REQUEST, ISSUE, PULL_REQUEST_REVIEW]
      ) { totalCount }
      contributionsCollection {
        totalCommitContributions
        totalPullRequestReviewContributions
      }
      repositories(ownerAffiliations: OWNER, first: 100, isFork: false) {
        totalCount
        nodes { stargazerCount forkCount }
      }
    }
  }
`;

const PINNED_QUERY = `
  query Pinned($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            stargazerCount
            forkCount
            primaryLanguage { name color }
          }
        }
      }
    }
  }
`;

export async function fetchContributions(
  login: string,
  fromIso: string,
  toIso: string,
): Promise<ContributionCalendar> {
  const data = await gql<{
    user: { contributionsCollection: { contributionCalendar: ContributionCalendar } } | null;
  }>(
    CONTRIBUTIONS_QUERY,
    { login, from: fromIso, to: toIso },
    { revalidate: 1800, tags: [`contrib:${login}`] },
  );
  if (!data.user) {
    return { totalContributions: 0, weeks: [] };
  }
  return data.user.contributionsCollection.contributionCalendar;
}

type RawStats = {
  user: {
    followers: { totalCount: number };
    pullRequests: { totalCount: number };
    issues: { totalCount: number };
    repositoriesContributedTo: { totalCount: number };
    contributionsCollection: {
      totalCommitContributions: number;
      totalPullRequestReviewContributions: number;
    };
    repositories: {
      totalCount: number;
      nodes: { stargazerCount: number; forkCount: number }[];
    };
  } | null;
};

export async function fetchProfileStats(login: string): Promise<ProfileStats> {
  const data = await gql<RawStats>(STATS_QUERY, { login }, {
    revalidate: 1800,
    tags: [`stats:${login}`],
  });
  if (!data.user) {
    return {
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
  }
  const u = data.user;
  const totalStars = u.repositories.nodes.reduce((acc, r) => acc + r.stargazerCount, 0);
  const totalForks = u.repositories.nodes.reduce((acc, r) => acc + r.forkCount, 0);
  return {
    totalStars,
    totalForks,
    totalCommits: u.contributionsCollection.totalCommitContributions,
    totalPullRequests: u.pullRequests.totalCount,
    totalIssues: u.issues.totalCount,
    totalReviews: u.contributionsCollection.totalPullRequestReviewContributions,
    contributedTo: u.repositoriesContributedTo.totalCount,
    followers: u.followers.totalCount,
    ownedRepos: u.repositories.totalCount,
  };
}

export async function fetchPinned(login: string): Promise<PinnedRepo[]> {
  const data = await gql<{ user: { pinnedItems: { nodes: PinnedRepo[] } } | null }>(
    PINNED_QUERY,
    { login },
    { revalidate: 1800, tags: [`pinned:${login}`] },
  );
  if (!data.user) return [];
  return data.user.pinnedItems.nodes;
}
