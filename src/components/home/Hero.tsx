import { SearchBar } from "./SearchBar";
import { RecentSearches } from "./RecentSearches";

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-fg-muted font-mono text-xs uppercase tracking-wider">
          github profile reader
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Look up any GitHub profile.
        </h1>
        <p className="text-fg-muted mt-3 text-base">
          Search a username to see contribution heatmaps, top languages, pinned repositories and
          recent public activity — all in one page.
        </p>
        <div className="mt-8">
          <SearchBar />
          <RecentSearches />
        </div>
      </div>
    </section>
  );
}
