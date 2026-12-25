import Link from "next/link";
import Image from "next/image";
import { Users } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const CURATED = [
  { login: "gaearon", label: "React core" },
  { login: "sindresorhus", label: "Open source maintainer" },
  { login: "torvalds", label: "Linux creator" },
  { login: "tj", label: "Express, Mocha, Koa" },
  { login: "yyx990803", label: "Vue.js creator" },
  { login: "kentcdodds", label: "Testing teacher" },
  { login: "addyosmani", label: "Performance, Google" },
  { login: "tannerlinsley", label: "TanStack creator" },
];

function avatarUrl(login: string) {
  return `https://avatars.githubusercontent.com/${login}`;
}

export function SuggestedProfiles() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-5 flex items-center gap-2">
        <Users size={16} className="text-fg-muted" aria-hidden="true" />
        <h2 className="text-lg font-semibold">Suggested profiles</h2>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CURATED.map((p) => (
          <li key={p.login}>
            <Link href={`/${p.login}`} className="block">
              <GlassCard hoverable className="flex items-center gap-3 p-3">
                <Image
                  src={avatarUrl(p.login)}
                  alt=""
                  width={36}
                  height={36}
                  className="border-border rounded-full border"
                  unoptimized
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{p.login}</p>
                  <p className="text-fg-muted truncate text-xs">{p.label}</p>
                </div>
              </GlassCard>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
