import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  redirect: (path: string) => {
    throw new Error(`NEXT_REDIRECT:${path}`);
  },
}));

const ORIGINAL_TOKEN = process.env.GITHUB_TOKEN;

describe("rest layer", () => {
  beforeEach(() => {
    process.env.GITHUB_TOKEN = "ghp_test_valid_token";
    vi.resetModules();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    process.env.GITHUB_TOKEN = ORIGINAL_TOKEN;
  });

  it("fetchUser returns parsed JSON on 200", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ login: "octocat", id: 1 }), { status: 200 }),
      ),
    );
    const { fetchUser } = await import("./rest");
    const user = await fetchUser("octocat");
    expect(user.login).toBe("octocat");
  });

  it("fetchUser triggers notFound on 404", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("Not Found", { status: 404 })),
    );
    const { fetchUser } = await import("./rest");
    await expect(fetchUser("missing")).rejects.toThrow(/NEXT_NOT_FOUND/);
  });

  it("fetchUser redirects to /forbidden on 403 with no rate limit remaining", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Forbidden", {
          status: 403,
          headers: { "x-ratelimit-remaining": "0" },
        }),
      ),
    );
    const { fetchUser } = await import("./rest");
    await expect(fetchUser("anyone")).rejects.toThrow(/NEXT_REDIRECT:\/forbidden/);
  });

  it("throws a clear error when GITHUB_TOKEN is missing", async () => {
    process.env.GITHUB_TOKEN = "";
    vi.stubGlobal("fetch", vi.fn());
    const { fetchUser } = await import("./rest");
    await expect(fetchUser("octocat")).rejects.toThrow(/GITHUB_TOKEN is not configured/);
  });
});
