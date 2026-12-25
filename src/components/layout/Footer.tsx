import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-border border-t py-6">
      <div className="text-fg-subtle mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 text-sm">
        <Link href="/" className="hover:text-fg-muted transition-colors">
          Home
        </Link>
        <a
          href="https://github.com/GeisielMelo/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg-muted transition-colors"
        >
          © {new Date().getFullYear()} Geisiel Melo
        </a>
        <a
          href="https://github.com/GeisielMelo/github-profiles"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg-muted transition-colors"
        >
          Source
        </a>
      </div>
    </footer>
  );
}
