import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <p className="text-fg-subtle font-mono text-sm">404</p>
      <h1 className="font-display mt-2 text-4xl font-bold">User not found</h1>
      <p className="text-fg-muted mt-3 max-w-md">
        We could not find a GitHub user with that username. Check the spelling and try again.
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
