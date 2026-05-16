const BASE = "https://api.github.com";

export const githubApi = {
  user: (username: string) => `${BASE}/users/${encodeURIComponent(username)}`,
  repos: (username: string) => `${BASE}/users/${encodeURIComponent(username)}/repos`,
  reposByPushed: (username: string) =>
    `${BASE}/users/${encodeURIComponent(username)}/repos?sort=pushed`,
  rateLimit: () => `${BASE}/rate_limit`,
};
