import type { SVGProps } from "react";

export interface AntlerIconProps extends SVGProps<SVGSVGElement> {
  /** Rendered size in pixels (width scales to keep the 8:5 aspect ratio). */
  size?: number;
}

/**
 * A 10-point buck antler rack — five tines per side, drawn as a minimal
 * geometric line illustration. Inherits color via `currentColor`.
 */
export default function AntlerIcon({ size = 24, ...props }: AntlerIconProps) {
  const sidePaths = (
    <>
      {/* Main beam — base of the skull plate out to the fifth point */}
      <path d="M31 38 L31 31 C31 25 27.5 21.5 21.5 19 C13.5 15.5 9 10 8 3" />
      {/* Brow tine */}
      <path d="M29 27.5 C26.5 25 25.5 21.5 26.5 17.5" />
      {/* Second tine */}
      <path d="M22.5 19.5 C21 16 21 12 22.5 8" />
      {/* Third tine */}
      <path d="M15.5 15.5 C14.5 12.5 14.5 9.5 16 6" />
      {/* Fourth tine */}
      <path d="M10.5 11 C10 9 10 6.75 11 4.5" />
    </>
  );

  return (
    <svg
      viewBox="0 0 64 40"
      width={(size * 64) / 40}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      {...props}
    >
      <g>{sidePaths}</g>
      <g transform="translate(64 0) scale(-1 1)">{sidePaths}</g>
    </svg>
  );
}
