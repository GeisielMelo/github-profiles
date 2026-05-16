import { ArrowUp } from "lucide-react";

const ButtonBackToTop = () => (
  <button
    type="button"
    aria-label="Back to top"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className="border-surface text-surface hover:bg-fg-muted shadow-card fixed right-5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full border bg-white transition-colors"
  >
    <ArrowUp size={14} aria-hidden="true" />
  </button>
);

export default ButtonBackToTop;
