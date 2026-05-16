import { type HTMLAttributes } from "react";

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  circle?: boolean;
};

export const Skeleton = ({ circle = false, className = "", ...rest }: SkeletonProps) => (
  <div
    role="status"
    aria-live="polite"
    className={[
      "animate-pulse bg-neutral-700/60 motion-reduce:animate-none",
      circle ? "rounded-full" : "rounded-md",
      className,
    ].join(" ")}
    {...rest}
  />
);
