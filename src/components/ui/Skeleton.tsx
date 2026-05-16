import type { HTMLAttributes } from "react";

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  circle?: boolean;
};

export function Skeleton({ circle = false, className = "", ...rest }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "animate-pulse bg-white/5 motion-reduce:animate-none",
        circle ? "rounded-full" : "rounded-md",
        className,
      ].join(" ")}
      {...rest}
    />
  );
}
