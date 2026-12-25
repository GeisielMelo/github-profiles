"use client";

import { useMemo, useState } from "react";
import { Star, GitFork, ExternalLink, Archive } from "lucide-react";
import type { GitHubRepo } from "@/lib/github/types";
import { GlassCard } from "@/components/ui/GlassCard";

type SortKey = "stars" | "forks" | "updated" | "created";
type TypeFilter = "all" | "source" | "fork" | "archived";

export function RepositoriesList({ repos }: { repos: GitHubRepo[] }) {
  const [language, setLanguage] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [sort, setSort] = useState<SortKey>("stars");

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const r of repos) if (r.language) set.add(r.language);
    return ["all", ...[...set].sort()];
  }, [repos]);

  const filtered = useMemo(() => {
    let list = [...repos];
    if (language !== "all") list = list.filter((r) => r.language === language);
    if (typeFilter === "source") list = list.filter((r) => !r.fork && !r.archived);
    else if (typeFilter === "fork") list = list.filter((r) => r.fork);
    else if (typeFilter === "archived") list = list.filter((r) => r.archived);
    list.sort((a, b) => {
      if (sort === "stars") return b.stargazers_count - a.stargazers_count;
      if (sort === "forks") return b.forks_count - a.forks_count;
      if (sort === "updated") return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return list;
  }, [repos, language, typeFilter, sort]);

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-xl font-bold">
          Repositories <span className="text-fg-subtle text-sm font-normal">({filtered.length})</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Language"
            value={language}
            onChange={setLanguage}
            options={languages.map((l) => ({ value: l, label: l === "all" ? "All languages" : l }))}
          />
          <FilterSelect
            label="Type"
            value={typeFilter}
            onChange={(v) => setTypeFilter(v as TypeFilter)}
            options={[
              { value: "all", label: "All" },
              { value: "source", label: "Source only" },
              { value: "fork", label: "Forks" },
              { value: "archived", label: "Archived" },
            ]}
          />
          <FilterSelect
            label="Sort"
            value={sort}
            onChange={(v) => setSort(v as SortKey)}
            options={[
              { value: "stars", label: "Most stars" },
              { value: "forks", label: "Most forks" },
              { value: "updated", label: "Recently pushed" },
              { value: "created", label: "Recently created" },
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <GlassCard className="p-8 text-center">
          <p className="text-fg-muted text-sm">No repositories match the current filters.</p>
        </GlassCard>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                <GlassCard hoverable className="flex h-full flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-fg font-display font-bold">{repo.name}</h3>
                    <span className="text-fg-subtle group-hover:text-fg flex shrink-0 items-center gap-1 text-xs">
                      {repo.archived && (
                        <span className="border-border-strong inline-flex items-center gap-1 rounded border px-1.5 py-0.5">
                          <Archive size={10} aria-hidden="true" /> Archived
                        </span>
                      )}
                      <ExternalLink size={14} aria-hidden="true" />
                    </span>
                  </div>
                  {repo.description && (
                    <p className="text-fg-muted line-clamp-2 text-sm">{repo.description}</p>
                  )}
                  {repo.topics.length > 0 && (
                    <ul className="flex flex-wrap gap-1">
                      {repo.topics.slice(0, 4).map((t) => (
                        <li
                          key={t}
                          className="bg-accent/10 text-accent-soft rounded-full px-2 py-0.5 text-xs"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="text-fg-subtle mt-auto flex items-center gap-4 text-xs">
                    {repo.language && (
                      <span className="text-fg-muted flex items-center gap-1">
                        <span className="bg-accent h-2 w-2 rounded-full" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={12} aria-hidden="true" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} aria-hidden="true" /> {repo.forks_count}
                    </span>
                  </div>
                </GlassCard>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="text-fg-subtle border-border bg-surface-solid flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs">
      <span>{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-fg bg-transparent text-xs outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-surface-solid">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
