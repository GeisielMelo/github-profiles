"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "recent-profiles";

type RecentProfile = { login: string; avatar_url: string };

export function RecentSearches() {
  const [items, setItems] = useState<RecentProfile[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  function remove(login: string) {
    const next = items.filter((p) => p.login !== login);
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  if (!mounted || items.length === 0) return null;

  return (
    <div className="mt-6 flex w-full max-w-xl flex-wrap items-center justify-center gap-2">
      <span className="text-fg-subtle text-xs uppercase tracking-wide">Recently viewed</span>
      {items.map((p) => (
        <div
          key={p.login}
          className="border-border bg-surface-solid group flex items-center gap-2 rounded-full border py-1 pr-2 pl-1 text-sm"
        >
          <Link
            href={`/${encodeURIComponent(p.login)}`}
            className="hover:text-accent-soft flex items-center gap-2 transition-colors"
          >
            <Image
              src={p.avatar_url}
              alt=""
              width={20}
              height={20}
              className="rounded-full"
              unoptimized
            />
            <span>{p.login}</span>
          </Link>
          <button
            type="button"
            aria-label={`Remove ${p.login} from recent`}
            onClick={() => remove(p.login)}
            className="text-fg-subtle hover:text-fg ml-1 opacity-0 transition-opacity group-hover:opacity-100"
          >
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  );
}
