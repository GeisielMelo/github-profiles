import Image from "next/image";
import { Star, GitFork, Flame } from "lucide-react";
import { trendingRepos } from "@/lib/github/rest";
import { GlassCard } from "@/components/ui/GlassCard";

function fmtNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export async function TrendingRepos() {
  let items: Awaited<ReturnType<typeof trendingRepos>>["items"] = [];
  try {
    const result = await trendingRepos();
    items = result.items.slice(0, 6);
  } catch {
    items = [];
  }

  if (items.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-5 flex items-center gap-2">
        <Flame size={16} className="text-fg-muted" aria-hidden="true" />
        <h2 className="text-lg font-semibold">Trending repositories this week</h2>
      </div>
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.map((repo) => (
          <li key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="block h-full">
              <GlassCard hoverable className="flex h-full flex-col gap-3 p-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={repo.owner.avatar_url}
                    alt=""
                    width={18}
                    height={18}
                    className="rounded-sm"
                    unoptimized
                  />
                  <span className="text-fg-muted truncate text-sm">{repo.full_name}</span>
                </div>
                {repo.description && (
                  <p className="text-fg-muted line-clamp-3 text-sm">{repo.description}</p>
                )}
                <div className="text-fg-subtle mt-auto flex items-center gap-4 text-xs">
                  {repo.language && (
                    <span className="text-fg-muted flex items-center gap-1.5">
                      <span className="bg-accent h-2.5 w-2.5 rounded-full" />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star size={12} aria-hidden="true" /> {fmtNumber(repo.stargazers_count)}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} aria-hidden="true" /> {fmtNumber(repo.forks_count)}
                  </span>
                </div>
              </GlassCard>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
