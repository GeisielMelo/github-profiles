import {
  GitCommit,
  GitPullRequest,
  Star,
  AlertCircle,
  GitFork,
  UserPlus,
  Tag,
  BookOpen,
  Activity,
} from "lucide-react";
import type { GitHubEvent } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

type EventDescriptor = {
  icon: typeof GitCommit;
  label: string;
};

function describe(event: GitHubEvent): EventDescriptor {
  switch (event.type) {
    case "PushEvent": {
      const commits = (event.payload as { commits?: unknown[] }).commits ?? [];
      return { icon: GitCommit, label: `Pushed ${commits.length} commit${commits.length === 1 ? "" : "s"} to` };
    }
    case "PullRequestEvent": {
      const action = (event.payload as { action?: string }).action ?? "";
      return { icon: GitPullRequest, label: `${capitalize(action)} a pull request in` };
    }
    case "IssuesEvent": {
      const action = (event.payload as { action?: string }).action ?? "";
      return { icon: AlertCircle, label: `${capitalize(action)} an issue in` };
    }
    case "WatchEvent":
      return { icon: Star, label: "Starred" };
    case "ForkEvent":
      return { icon: GitFork, label: "Forked" };
    case "FollowEvent":
      return { icon: UserPlus, label: "Followed someone via" };
    case "CreateEvent": {
      const ref = (event.payload as { ref_type?: string }).ref_type ?? "branch";
      return { icon: Tag, label: `Created ${ref} in` };
    }
    case "ReleaseEvent":
      return { icon: Tag, label: "Released a new version in" };
    case "PublicEvent":
      return { icon: BookOpen, label: "Made public" };
    default:
      return { icon: Activity, label: event.type.replace(/Event$/, "") + " in" };
  }
}

function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  const mo = Math.floor(d / 30);
  return `${mo}mo ago`;
}

export function EventsFeed({ events }: { events: GitHubEvent[] }) {
  const filtered = events.slice(0, 12);
  return (
    <GlassCard className="p-6">
      <h2 className="font-display text-lg font-bold">Recent activity</h2>
      {filtered.length === 0 ? (
        <p className="text-fg-muted mt-3 text-sm">No recent public activity.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {filtered.map((event) => {
            const { icon: Icon, label } = describe(event);
            return (
              <li key={event.id} className="flex items-start gap-3 text-sm">
                <span className="text-fg-subtle mt-0.5 shrink-0">
                  <Icon size={14} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-fg-muted">
                    <span>{label}</span>{" "}
                    <a
                      href={`https://github.com/${event.repo.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-fg hover:text-accent-soft truncate font-medium transition-colors"
                    >
                      {event.repo.name}
                    </a>
                  </p>
                  <p className="text-fg-subtle text-xs">{timeAgo(event.created_at)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </GlassCard>
  );
}
