"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, Loader2 } from "lucide-react";
import { searchUsersAction, type SearchSuggestion } from "@/app/actions";

const STORAGE_KEY = "recent-profiles";

function saveRecent(login: string, avatar_url: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const list: { login: string; avatar_url: string }[] = raw ? JSON.parse(raw) : [];
    const next = [{ login, avatar_url }, ...list.filter((p) => p.login !== login)].slice(0, 6);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function HeaderSearch() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = value.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(() => {
      startTransition(async () => {
        const results = await searchUsersAction(trimmed);
        setSuggestions(results);
        setActiveIndex(-1);
      });
    }, 250);
    return () => clearTimeout(t);
  }, [value]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  function go(login: string, avatar_url?: string) {
    if (!login) return;
    if (avatar_url) saveRecent(login, avatar_url);
    router.push(`/${encodeURIComponent(login)}`);
    setValue("");
    setSuggestions([]);
    setOpen(false);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const target =
      activeIndex >= 0 && suggestions[activeIndex] ? suggestions[activeIndex] : null;
    if (target) {
      go(target.login, target.avatar_url);
      return;
    }
    const trimmed = value.trim();
    if (trimmed) go(trimmed);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative hidden w-full max-w-xs md:block">
      <form onSubmit={onSubmit} role="search">
        <label htmlFor="header-search" className="sr-only">
          Search GitHub username
        </label>
        <div className="border-border bg-surface focus-within:border-accent flex h-8 items-center rounded-md border px-2.5 transition-colors">
          <Search size={14} className="text-fg-muted mr-2 shrink-0" aria-hidden="true" />
          <input
            id="header-search"
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder="Search a username"
            autoComplete="off"
            spellCheck={false}
            aria-autocomplete="list"
            aria-controls="header-suggestions"
            aria-expanded={open && suggestions.length > 0}
            className="text-fg placeholder:text-fg-subtle w-full bg-transparent text-sm outline-none"
          />
          {isPending && (
            <Loader2
              size={14}
              className="text-fg-muted ml-1 shrink-0 animate-spin"
              aria-hidden="true"
            />
          )}
        </div>
      </form>

      {open && suggestions.length > 0 && (
        <ul
          id="header-suggestions"
          role="listbox"
          className="border-border bg-surface absolute top-full right-0 left-0 z-50 mt-1.5 max-h-72 overflow-y-auto rounded-md border shadow-[var(--shadow-card)]"
        >
          {suggestions.map((s, i) => (
            <li key={s.login}>
              <button
                type="button"
                role="option"
                aria-selected={i === activeIndex}
                onClick={() => go(s.login, s.avatar_url)}
                onMouseEnter={() => setActiveIndex(i)}
                className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors ${
                  i === activeIndex ? "bg-surface-2" : "hover:bg-surface-2"
                }`}
              >
                <Image
                  src={s.avatar_url}
                  alt=""
                  width={20}
                  height={20}
                  className="rounded-full"
                  unoptimized
                />
                <span>{s.login}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
