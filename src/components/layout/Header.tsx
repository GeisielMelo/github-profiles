import Image from "next/image";
import Link from "next/link";
import appIcon from "@/app/icon.svg";
import { GithubIcon } from "@/components/ui/icons/GithubIcon";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";
import { HeaderSearch } from "./HeaderSearch";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "GitHub Profiles";

export function Header() {
  return (
    <header className="border-border bg-bg sticky top-0 z-40 border-b">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image src={appIcon} alt="" width={24} height={24} unoptimized />
          <span className="font-semibold tracking-tight">{siteName}</span>
        </Link>
        <div className="ml-auto">
          <HeaderSearch />
        </div>
        <nav className="flex shrink-0 items-center gap-2 text-sm">
          <Link
            href="/"
            className="text-fg-muted hover:text-fg rounded-md px-3 py-1.5 transition-colors"
          >
            Explore
          </Link>
          <a
            href="https://github.com/GeisielMelo/github-profiles"
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-muted hover:text-fg flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors"
            aria-label="View source on GitHub"
          >
            <GithubIcon size={15} />
            <span className="hidden sm:inline">Source</span>
          </a>
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}
