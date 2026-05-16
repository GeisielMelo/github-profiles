import type { SVGProps } from "react";

type TwitterIconProps = SVGProps<SVGSVGElement> & { size?: number | string };

export function TwitterIcon({ size = 16, ...rest }: TwitterIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...rest}
    >
      <path d="M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578a9.3 9.3 0 0 1-2.958 1.13a4.66 4.66 0 0 0-7.938 4.25A13.23 13.23 0 0 1 1.671 3.149a4.66 4.66 0 0 0 1.443 6.22a4.65 4.65 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568a4.7 4.7 0 0 1-2.104.08a4.66 4.66 0 0 0 4.352 3.234A9.35 9.35 0 0 1 0 19.54a13.18 13.18 0 0 0 7.142 2.094c8.572 0 13.26-7.1 13.26-13.26q0-.302-.014-.602a9.5 9.5 0 0 0 2.325-2.41z" />
    </svg>
  );
}
