const GRAPHQL_URL = "https://api.github.com/graphql";

function requireToken(): string {
  const token = process.env.GITHUB_TOKEN;
  if (!token || token.trim().length === 0 || token.startsWith("ghp_replace")) {
    throw new Error(
      "GITHUB_TOKEN is not configured. Copy .env.example to .env.local and set a real Personal Access Token.",
    );
  }
  return token;
}

type GqlOptions = {
  revalidate?: number;
  tags?: string[];
};

export async function gql<T>(
  query: string,
  variables: Record<string, unknown>,
  opts: GqlOptions = {},
): Promise<T> {
  const token = requireToken();
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "github-profiles-app",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: opts.revalidate ?? 600, tags: opts.tags },
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL HTTP ${response.status}: ${response.statusText}`);
  }
  const json = (await response.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors && json.errors.length > 0) {
    throw new Error(`GitHub GraphQL errors: ${json.errors.map((e) => e.message).join(", ")}`);
  }
  if (!json.data) {
    throw new Error("GitHub GraphQL returned no data");
  }
  return json.data;
}
