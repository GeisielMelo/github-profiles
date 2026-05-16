import { notFound, redirect } from "next/navigation";
import type {
  GitHubUser,
  GitHubRepo,
  GitHubOrg,
  GitHubFollower,
  GitHubEvent,
  SearchUserResult,
  SearchRepoResult,
} from "./types";

const BASE = "https://api.github.com";

function requireToken(): string {
  const token = process.env.GITHUB_TOKEN;
  if (!token || token.trim().length === 0 || token.startsWith("ghp_replace")) {
    throw new Error(
      "GITHUB_TOKEN is not configured. Copy .env.example to .env.local and set a real Personal Access Token.",
    );
  }
  return token;
}

type FetchOptions = {
  revalidate?: number | false;
  tags?: string[];
  acceptRaw?: boolean;
};

async function ghFetch<T>(url: string, opts: FetchOptions = {}): Promise<T> {
  const token = requireToken();
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: opts.acceptRaw ? "application/vnd.github.raw" : "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "github-profiles-app",
    },
    next:
      opts.revalidate === false
        ? { revalidate: 0 }
        : { revalidate: opts.revalidate ?? 600, tags: opts.tags },
  });

  if (response.status === 404) notFound();
  if (response.status === 403) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    if (remaining === "0") redirect("/forbidden");
    throw new Error(`GitHub API forbidden: ${response.statusText}`);
  }
  if (response.status === 401) {
    throw new Error("GitHub token is invalid or expired. Update GITHUB_TOKEN and restart.");
  }
  if (!response.ok) {
    throw new Error(`GitHub API error ${response.status}: ${response.statusText}`);
  }

  if (opts.acceptRaw) {
    return (await response.text()) as unknown as T;
  }
  return (await response.json()) as T;
}

async function ghFetchOrNull<T>(url: string, opts: FetchOptions = {}): Promise<T | null> {
  try {
    return await ghFetch<T>(url, opts);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes("NEXT_NOT_FOUND") || msg.includes("not found")) return null;
    return null;
  }
}

const enc = (s: string) => encodeURIComponent(s);

export function fetchUser(username: string) {
  return ghFetch<GitHubUser>(`${BASE}/users/${enc(username)}`, {
    revalidate: 600,
    tags: [`user:${username}`],
  });
}

export function fetchRepos(username: string, perPage = 100) {
  return ghFetch<GitHubRepo[]>(
    `${BASE}/users/${enc(username)}/repos?per_page=${perPage}&sort=updated`,
    { revalidate: 600, tags: [`repos:${username}`] },
  );
}

export function fetchEvents(username: string) {
  return ghFetch<GitHubEvent[]>(`${BASE}/users/${enc(username)}/events/public?per_page=30`, {
    revalidate: 300,
    tags: [`events:${username}`],
  });
}

export function fetchOrgs(username: string) {
  return ghFetch<GitHubOrg[]>(`${BASE}/users/${enc(username)}/orgs`, { revalidate: 3600 });
}

export function fetchFollowersPreview(username: string) {
  return ghFetch<GitHubFollower[]>(`${BASE}/users/${enc(username)}/followers?per_page=8`, {
    revalidate: 1800,
  });
}

export function fetchFollowingPreview(username: string) {
  return ghFetch<GitHubFollower[]>(`${BASE}/users/${enc(username)}/following?per_page=8`, {
    revalidate: 1800,
  });
}

export async function fetchReadme(username: string): Promise<string | null> {
  return ghFetchOrNull<string>(`${BASE}/repos/${enc(username)}/${enc(username)}/readme`, {
    revalidate: 1800,
    acceptRaw: true,
  });
}

export function searchUsers(query: string, limit = 8) {
  const q = `${query} in:login`;
  return ghFetch<SearchUserResult>(
    `${BASE}/search/users?q=${enc(q)}&per_page=${limit}`,
    { revalidate: false },
  );
}

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export function trendingRepos(language?: string) {
  const langClause = language ? ` language:${language}` : "";
  const q = `stars:>500 pushed:>${isoDaysAgo(7)}${langClause}`;
  return ghFetch<SearchRepoResult>(
    `${BASE}/search/repositories?q=${enc(q)}&sort=stars&order=desc&per_page=12`,
    { revalidate: 3600, tags: ["trending:repos"] },
  );
}

export function trendingDevs(language?: string) {
  const langClause = language ? ` language:${language}` : "";
  const q = `followers:>2000 repos:>10${langClause}`;
  return ghFetch<SearchUserResult>(
    `${BASE}/search/users?q=${enc(q)}&sort=followers&order=desc&per_page=12`,
    { revalidate: 3600, tags: ["trending:devs"] },
  );
}
