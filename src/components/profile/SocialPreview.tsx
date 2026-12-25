import Image from "next/image";
import Link from "next/link";
import { Users } from "lucide-react";
import type { GitHubFollower } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

type SocialPreviewProps = {
  login: string;
  followers: GitHubFollower[];
  following: GitHubFollower[];
  totalFollowers: number;
  totalFollowing: number;
};

function PeopleList({
  title,
  people,
  total,
  href,
}: {
  title: string;
  people: GitHubFollower[];
  total: number;
  href: string;
}) {
  return (
    <div>
      <div className="text-fg-muted mb-2 flex items-center justify-between text-sm">
        <span>
          <strong className="text-fg">{total.toLocaleString()}</strong> {title}
        </span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fg-subtle hover:text-accent-soft text-xs transition-colors"
        >
          View all
        </a>
      </div>
      {people.length === 0 ? (
        <p className="text-fg-subtle text-xs">No {title.toLowerCase()} to show.</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {people.slice(0, 8).map((p) => (
            <li key={p.login}>
              <Link href={`/${encodeURIComponent(p.login)}`} title={p.login}>
                <Image
                  src={p.avatar_url}
                  alt={p.login}
                  width={32}
                  height={32}
                  className="border-border hover:border-accent rounded-full border transition-colors"
                  unoptimized
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function SocialPreview({
  login,
  followers,
  following,
  totalFollowers,
  totalFollowing,
}: SocialPreviewProps) {
  return (
    <GlassCard className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <Users size={16} className="text-accent" aria-hidden="true" />
        <h2 className="font-display text-lg font-bold">Network</h2>
      </div>
      <div className="space-y-5">
        <PeopleList
          title="followers"
          people={followers}
          total={totalFollowers}
          href={`https://github.com/${login}?tab=followers`}
        />
        <PeopleList
          title="following"
          people={following}
          total={totalFollowing}
          href={`https://github.com/${login}?tab=following`}
        />
      </div>
    </GlassCard>
  );
}
