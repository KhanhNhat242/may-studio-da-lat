import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type Props = { className?: string };

export function ArrowIcon({
  className = "size-6",
  direction = "right",
}: Props & { direction?: "left" | "right" }) {
  return (
    <svg {...base} className={className}>
      <path
        d={direction === "right" ? "M4 12h16m-6-6 6 6-6 6" : "M20 12H4m6-6-6 6 6 6"}
      />
    </svg>
  );
}

export function CloseIcon({ className = "size-6" }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="m5.5 5.5 13 13m0-13-13 13" />
    </svg>
  );
}

export function MenuIcon({ className = "size-6" }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M3.5 8h17m-17 8h17" />
    </svg>
  );
}

export function CameraIcon({ className = "size-6", ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...rest} className={className} strokeWidth={1.2}>
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H7l1.5-2.5h7L17 7h2.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z" />
      <circle cx="12" cy="12.8" r="3.6" />
    </svg>
  );
}

export function HangerIcon({ className = "size-6" }: Props) {
  return (
    <svg {...base} className={className} strokeWidth={1.2}>
      <path d="M10 6.5a2 2 0 1 1 2.7 1.9c-.5.2-.7.5-.7 1.1v.5l8.5 6.2c1 .8.5 2.3-.8 2.3H4.3c-1.3 0-1.8-1.5-.8-2.3L12 10" />
    </svg>
  );
}

export function BrushIcon({ className = "size-6" }: Props) {
  return (
    <svg {...base} className={className} strokeWidth={1.2}>
      <path d="m10.5 11 7.7-7.2c1.3-1.2 3.2.7 2 2L13 13.5M10.5 11l2.5 2.5-1.5 1.7L8.8 12.5ZM8.8 12.5c-3 .3-4 2-4.2 4.2-.1 1.4-.6 2.3-1.6 3.3 4.3.6 8.3-.6 8.5-4.8" />
    </svg>
  );
}
