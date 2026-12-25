import Image from "next/image";
import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { trendingDevs } from "@/lib/github/rest";
import { GlassCard } from "@/components/ui/GlassCard";

export async function TrendingDevs() {
  let items: { login: string; avatar_url: string; html_url: string }[] = [];
  try {
    const result = await trendingDevs();
    items = result.items.slice(0, 12);
  } catch {
    items = [];
  }

  if (items.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-5 flex items-center gap-2">
        <TrendingUp size={16} className="text-fg-muted" aria-hidden="true" />
        <h2 className="text-lg font-semibold">Most followed developers</h2>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((u) => (
          <li key={u.login}>
            <Link href={`/${encodeURIComponent(u.login)}`} className="block">
              <GlassCard hoverable className="flex items-center gap-3 p-3">
                <Image
                  src={u.avatar_url}
                  alt=""
                  width={36}
                  height={36}
                  className="border-border rounded-full border"
                  unoptimized
                />
                <span className="truncate font-medium">{u.login}</span>
              </GlassCard>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
