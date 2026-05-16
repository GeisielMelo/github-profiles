"use client";

import Link from "next/link";

export default function ProfileError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <p className="text-fg-subtle font-mono text-sm">500</p>
      <h1 className="font-display mt-2 text-4xl font-bold">Something went wrong</h1>
      <p className="text-fg-muted mt-3 max-w-md">{error.message || "Failed to load this profile."}</p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="bg-accent hover:bg-accent-2 rounded-full px-6 py-3 font-medium transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border-border hover:border-border-strong rounded-full border px-6 py-3 font-medium transition-colors"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
