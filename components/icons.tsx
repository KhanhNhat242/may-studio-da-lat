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
      <path d="m5.500 5.500 13 13m0-13-13 13" />
    </svg>
  );
}

export function MenuIcon({ className = "size-6" }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M3.500 8h17m-17 8h17" />
    </svg>
  );
}
