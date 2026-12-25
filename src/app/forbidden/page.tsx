import Link from "next/link";

export const metadata = { title: "Rate limit reached" };

export default function ForbiddenPage() {
  return (
    <section className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <p className="text-fg-subtle font-mono text-sm">403</p>
      <h1 className="font-display mt-2 text-4xl font-bold">Rate limit reached</h1>
      <p className="text-fg-muted mt-3 max-w-md">
        The server hit GitHub&apos;s API rate limit. This usually means the configured token is
        invalid, missing, or temporarily throttled. Try again in a few minutes.
      </p>
      <Link
        href="/"
        className="bg-accent hover:bg-accent-2 mt-8 rounded-full px-6 py-3 font-medium transition-colors"
      >
        Back to home
      </Link>
    </section>
  );
}
