import Image from "next/image";
import { Building2 } from "lucide-react";
import type { GitHubOrg } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

export function OrgList({ orgs }: { orgs: GitHubOrg[] }) {
  return (
    <GlassCard className="p-6">
      <div className="mb-4 flex items-center gap-2">
        <Building2 size={16} className="text-accent" aria-hidden="true" />
        <h2 className="font-display text-lg font-bold">Organizations</h2>
      </div>
      {orgs.length === 0 ? (
        <p className="text-fg-muted text-sm">Not a member of any public organization.</p>
      ) : (
        <ul className="flex flex-wrap gap-3">
          {orgs.map((org) => (
            <li key={org.id}>
              <a
                href={`https://github.com/${org.login}`}
                target="_blank"
                rel="noopener noreferrer"
                title={org.login}
                className="hover:border-border-strong border-border block rounded-lg border p-1 transition-colors"
              >
                <Image
                  src={org.avatar_url}
                  alt={org.login}
                  width={40}
                  height={40}
                  className="rounded-md"
                  unoptimized
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </GlassCard>
  );
}
