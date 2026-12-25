import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { GlassCard } from "@/components/ui/GlassCard";

export function ProfileReadme({ readme, login }: { readme: string; login: string }) {
  return (
    <GlassCard className="p-6 sm:p-8">
      <h2 className="font-display text-fg-subtle mb-4 text-xs uppercase tracking-wide">
        {login}/{login} README
      </h2>
      <div className="markdown-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
          {readme}
        </ReactMarkdown>
      </div>
    </GlassCard>
  );
}
