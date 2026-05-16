import Image from "next/image";
import Link from "next/link";
import { MapPin, Briefcase, LinkIcon, Users, BookOpen, Calendar } from "lucide-react";
import type { GitHubUser } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";
import { TwitterIcon } from "@/components/ui/icons/TwitterIcon";
import { TimeFormatter } from "@/utils/TimeFormatter";
import { UrlFormatter } from "@/utils/UrlFormatter";

export function ProfileHeader({ user }: { user: GitHubUser }) {
  return (
    <GlassCard className="overflow-hidden">
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:p-8">
        <Image
          src={user.avatar_url}
          alt={`${user.login} avatar`}
          width={120}
          height={120}
          className="border-border h-28 w-28 shrink-0 rounded-full border-2 sm:h-32 sm:w-32"
          unoptimized
          priority
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              {user.name ?? user.login}
            </h1>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg-subtle hover:text-accent-soft text-lg transition-colors"
            >
              @{user.login}
            </a>
          </div>
          {user.bio && <p className="text-fg-muted mt-3">{user.bio}</p>}

          <ul className="text-fg-muted mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {user.company && (
              <li className="flex items-center gap-1.5">
                <Briefcase size={14} aria-hidden="true" /> {user.company}
              </li>
            )}
            {user.location && (
              <li className="flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" /> {user.location}
              </li>
            )}
            {user.blog && (
              <li className="flex items-center gap-1.5">
                <LinkIcon size={14} aria-hidden="true" />
                <a
                  href={UrlFormatter(user.blog)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-soft truncate transition-colors"
                >
                  {user.blog}
                </a>
              </li>
            )}
            {user.twitter_username && (
              <li className="flex items-center gap-1.5">
                <TwitterIcon size={14} aria-hidden="true" />
                <a
                  href={`https://twitter.com/${user.twitter_username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-soft transition-colors"
                >
                  {user.twitter_username}
                </a>
              </li>
            )}
            <li className="flex items-center gap-1.5">
              <Calendar size={14} aria-hidden="true" /> Joined {TimeFormatter(user.created_at)}
            </li>
          </ul>

          <ul className="text-fg-muted mt-5 flex flex-wrap gap-5 text-sm">
            <li className="flex items-center gap-1.5">
              <Users size={14} aria-hidden="true" />
              <strong className="text-fg">{user.followers.toLocaleString()}</strong> followers
            </li>
            <li className="flex items-center gap-1.5">
              <Users size={14} aria-hidden="true" />
              <strong className="text-fg">{user.following.toLocaleString()}</strong> following
            </li>
            <li className="flex items-center gap-1.5">
              <BookOpen size={14} aria-hidden="true" />
              <strong className="text-fg">{user.public_repos.toLocaleString()}</strong> repositories
            </li>
          </ul>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:items-end">
          <Link
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent hover:bg-accent-2 rounded-full px-5 py-2 text-sm font-medium text-white transition-colors"
          >
            View on GitHub
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}
