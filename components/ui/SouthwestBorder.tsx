import { useId } from "react";

export interface SouthwestBorderProps {
  /**
   * "rule" renders a thin horizontal divider strip (default);
   * "tile" fills its container with the repeating pattern — use it
   * absolutely positioned at low opacity for background texture.
   */
  variant?: "rule" | "tile";
  className?: string;
}

/**
 * A Southwestern geometric pattern — a diamond-and-triangle sequence drawn
 * at 1px line weight. Inherits color via `currentColor`.
 */
export default function SouthwestBorder({
  variant = "rule",
  className = "",
}: SouthwestBorderProps) {
  const patternId = useId();

  const pattern = (
    <pattern
      id={patternId}
      width="48"
      height="24"
      patternUnits="userSpaceOnUse"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {/* Diamond */}
        <path d="M24 4 L34 12 L24 20 L14 12 Z" />
        {/* Inner diamond */}
        <path d="M24 8.5 L28.5 12 L24 15.5 L19.5 12 Z" />
        {/* Triangles flanking the diamond */}
        <path d="M2 16 L7 8 L12 16 Z" />
        <path d="M36 8 L41 16 L46 8 Z" />
      </g>
    </pattern>
  );

  if (variant === "tile") {
    return (
      <svg
        aria-hidden="true"
        className={`h-full w-full ${className}`}
        preserveAspectRatio="none"
      >
        <defs>{pattern}</defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={`h-6 w-full ${className}`}
      viewBox="0 0 480 24"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>{pattern}</defs>
      <rect width="480" height="24" fill={`url(#${patternId})`} />
    </svg>
  );
}
