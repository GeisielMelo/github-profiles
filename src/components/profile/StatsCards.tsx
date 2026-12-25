import { Star, GitFork, GitPullRequest, AlertCircle, GitCommit, Users } from "lucide-react";
import type { ProfileStats } from "@/lib/github/types";
import { calculateGrade } from "@/lib/github/grade";
import { GlassCard } from "@/components/ui/GlassCard";

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toLocaleString();
}

const GRADE_COLOR: Record<string, string> = {
  S: "var(--success)",
  "A+": "var(--success)",
  A: "var(--accent)",
  "A-": "var(--accent)",
  "B+": "var(--warning)",
  B: "var(--warning)",
  C: "var(--danger)",
};

export function StatsCards({ stats }: { stats: ProfileStats }) {
  const { grade, percentile } = calculateGrade(stats);

  const items = [
    { label: "Total stars", value: fmt(stats.totalStars), icon: Star },
    { label: "Total forks", value: fmt(stats.totalForks), icon: GitFork },
    { label: "Commits (this year)", value: fmt(stats.totalCommits), icon: GitCommit },
    { label: "Pull requests", value: fmt(stats.totalPullRequests), icon: GitPullRequest },
    { label: "Issues", value: fmt(stats.totalIssues), icon: AlertCircle },
    { label: "Contributed to", value: fmt(stats.contributedTo), icon: Users },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <GlassCard className="row-span-2 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-fg-muted font-mono text-xs uppercase tracking-wide">Grade</div>
        <div
          className="mt-2 font-mono text-7xl font-bold tabular-nums"
          style={{ color: GRADE_COLOR[grade] }}
        >
          {grade}
        </div>
        <p className="text-fg-muted mt-2 text-sm">Top {percentile}%</p>
        <p className="text-fg-subtle mt-4 text-xs leading-relaxed">
          Score inspired by{" "}
          <a
            href="https://github.com/anuraghazra/github-readme-stats"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            github-readme-stats
          </a>
        </p>
      </GlassCard>
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <GlassCard key={it.label} className="flex items-center gap-4 p-4">
            <span className="bg-surface-2 text-fg-muted flex h-9 w-9 shrink-0 items-center justify-center rounded-md">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="text-fg font-mono text-2xl font-semibold tabular-nums">
                {it.value}
              </div>
              <div className="text-fg-muted truncate text-xs">{it.label}</div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
