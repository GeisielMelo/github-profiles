export type GitHubUser = {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  hireable: boolean | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
};

export type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  owner: { login: string; avatar_url: string };
  homepage: string | null;
  description: string | null;
  language: string | null;
  topics: string[];
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  archived: boolean;
  fork: boolean;
  pushed_at: string;
  created_at: string;
  updated_at: string;
};

export type GitHubOrg = {
  login: string;
  id: number;
  avatar_url: string;
  description: string | null;
};

export type GitHubFollower = {
  login: string;
  avatar_url: string;
  html_url: string;
};

export type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { id: number; name: string; url: string };
  payload: Record<string, unknown>;
};

export type SearchUserResult = {
  total_count: number;
  items: { login: string; id: number; avatar_url: string; html_url: string }[];
};

export type SearchRepoResult = {
  total_count: number;
  items: GitHubRepo[];
};

export type SearchedUser = {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  bio?: string | null;
  followers?: number;
  public_repos?: number;
};

export type ContributionDay = {
  date: string;
  contributionCount: number;
  weekday: number;
  color: string;
};

export type ContributionWeek = {
  contributionDays: ContributionDay[];
};

export type ContributionCalendar = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

export type ProfileStats = {
  totalStars: number;
  totalForks: number;
  totalCommits: number;
  totalPullRequests: number;
  totalIssues: number;
  totalReviews: number;
  contributedTo: number;
  followers: number;
  ownedRepos: number;
};

export type PinnedRepo = {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: { name: string; color: string | null } | null;
};

export type GitHubApiError = {
  status: number;
  message: string;
};
