import { Star, GitFork, Pin } from "lucide-react";
import type { PinnedRepo } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

export function PinnedRepos({ pinned }: { pinned: PinnedRepo[] }) {
  if (pinned.length === 0) return null;
  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <Pin size={18} className="text-accent" aria-hidden="true" />
        <h2 className="font-display text-xl font-bold">Pinned repositories</h2>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pinned.map((repo) => (
          <li key={repo.name}>
            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="block h-full">
              <GlassCard hoverable className="flex h-full flex-col gap-3 p-5">
                <h3 className="text-fg font-display font-bold">{repo.name}</h3>
                {repo.description && (
                  <p className="text-fg-muted line-clamp-3 text-sm">{repo.description}</p>
                )}
                <div className="text-fg-subtle mt-auto flex items-center gap-4 text-xs">
                  {repo.primaryLanguage && (
                    <span className="text-fg-muted flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: repo.primaryLanguage.color ?? "rgb(139 92 246)",
                        }}
                      />
                      {repo.primaryLanguage.name}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star size={12} aria-hidden="true" /> {repo.stargazerCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} aria-hidden="true" /> {repo.forkCount}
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
