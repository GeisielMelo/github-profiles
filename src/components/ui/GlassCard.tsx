import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "section" | "article";
  hoverable?: boolean;
};

export function GlassCard({
  as = "div",
  hoverable = false,
  className = "",
  children,
  ...rest
}: CardProps) {
  const Component = as;
  const classes = [
    "rounded-md border border-border bg-surface shadow-[var(--shadow-card)]",
    hoverable ? "transition-colors hover:border-border-strong" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
