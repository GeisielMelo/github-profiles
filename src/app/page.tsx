import { Suspense } from "react";
import { Hero } from "@/components/home/Hero";
import { TrendingDevs } from "@/components/home/TrendingDevs";
import { TrendingRepos } from "@/components/home/TrendingRepos";
import { SuggestedProfiles } from "@/components/home/SuggestedProfiles";
import { GlassCard } from "@/components/ui/GlassCard";

function TrendingFallback({ label }: { label: string }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12">
      <h2 className="font-display mb-6 text-2xl font-bold">{label}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <GlassCard key={i} className="h-16 animate-pulse" />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<TrendingFallback label="Trending developers" />}>
        <TrendingDevs />
      </Suspense>
      <Suspense fallback={<TrendingFallback label="Trending repositories this week" />}>
        <TrendingRepos />
      </Suspense>
      <SuggestedProfiles />
    </>
  );
}
