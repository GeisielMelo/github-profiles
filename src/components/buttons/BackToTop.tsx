"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="border-border bg-surface text-fg-muted hover:text-fg hover:border-border-strong fixed right-5 bottom-5 z-30 flex h-9 w-9 items-center justify-center rounded-md border shadow-[var(--shadow-card)] transition-colors"
    >
      <ArrowUp size={16} aria-hidden="true" />
    </button>
  );
}
