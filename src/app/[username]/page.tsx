import type { Metadata } from "next";
import {
  fetchUser,
  fetchRepos,
  fetchEvents,
  fetchOrgs,
  fetchReadme,
  fetchFollowersPreview,
  fetchFollowingPreview,
} from "@/lib/github/rest";
import { fetchContributions, fetchProfileStats, fetchPinned } from "@/lib/github/queries";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileReadme } from "@/components/profile/ProfileReadme";
import { StatsCards } from "@/components/profile/StatsCards";
import { ContributionHeatmap } from "@/components/profile/ContributionHeatmap";
import { ProductivePatterns } from "@/components/profile/ProductivePatterns";
import { EventsFeed } from "@/components/profile/EventsFeed";
import { PinnedRepos } from "@/components/profile/PinnedRepos";
import { OrgList } from "@/components/profile/OrgList";
import { SocialPreview } from "@/components/profile/SocialPreview";
import { RepositoriesList } from "@/components/profile/RepositoriesList";
import { LanguagesChart } from "@/components/charts/LanguagesChart";
import { TopicsChart } from "@/components/charts/TopicsChart";
import { StarredChart } from "@/components/charts/StarredChart";
import { GlassCard } from "@/components/ui/GlassCard";
import { BackToTop } from "@/components/buttons/BackToTop";

type Params = { username: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { username } = await params;
  return { title: `@${username}` };
}

export default async function ProfilePage({ params }: { params: Promise<Params> }) {
  const { username } = await params;
  const to = new Date();
  const from = new Date(to);
  from.setFullYear(to.getFullYear() - 1);

  const [user, repos, events, orgs, readme, pinned, stats, calendar, followers, following] =
    await Promise.all([
      fetchUser(username),
      fetchRepos(username),
      fetchEvents(username).catch(() => []),
      fetchOrgs(username).catch(() => []),
      fetchReadme(username).catch(() => null),
      fetchPinned(username).catch(() => []),
      fetchProfileStats(username).catch(() => null),
      fetchContributions(username, from.toISOString(), to.toISOString()).catch(() => ({
        totalContributions: 0,
        weeks: [],
      })),
      fetchFollowersPreview(username).catch(() => []),
      fetchFollowingPreview(username).catch(() => []),
    ]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <a
        href="#main-content"
        className="focus:bg-fg focus:text-bg sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:px-3 focus:py-2"
      >
        Skip to main content
      </a>
      <div id="main-content" className="space-y-6">
        <ProfileHeader user={user} />

        {readme && <ProfileReadme readme={readme} login={user.login} />}

        {stats && <StatsCards stats={stats} />}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContributionHeatmap calendar={calendar} />
          </div>
          <ProductivePatterns calendar={calendar} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="p-6">
            <h2 className="font-display mb-4 text-lg font-bold">Languages</h2>
            <LanguagesChart repos={repos} />
          </GlassCard>
          <GlassCard className="p-6">
            <h2 className="font-display mb-4 text-lg font-bold">Topics</h2>
            <TopicsChart repos={repos} />
          </GlassCard>
          <GlassCard className="p-6">
            <h2 className="font-display mb-4 text-lg font-bold">Stars per repository</h2>
            <StarredChart repos={repos} />
          </GlassCard>
        </div>

        <PinnedRepos pinned={pinned} />

        <div className="grid gap-6 lg:grid-cols-2">
          <EventsFeed events={events} />
          <div className="space-y-6">
            <OrgList orgs={orgs} />
            <SocialPreview
              login={user.login}
              followers={followers}
              following={following}
              totalFollowers={user.followers}
              totalFollowing={user.following}
            />
          </div>
        </div>

        <RepositoriesList repos={repos} />
      </div>
      <BackToTop />
    </div>
  );
}
