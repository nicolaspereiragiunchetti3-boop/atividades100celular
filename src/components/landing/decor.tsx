import type { SVGProps } from "react";

/* ============ DOODLES (subtle background icons) ============ */

export function DoodleStar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 1.5c.4 3.6 1.9 5.1 5.5 5.5-3.6.4-5.1 1.9-5.5 5.5-.4-3.6-1.9-5.1-5.5-5.5 3.6-.4 5.1-1.9 5.5-5.5z" />
    </svg>
  );
}

export function DoodleSparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2c.5 4.7 2.3 6.5 7 7-4.7.5-6.5 2.3-7 7-.5-4.7-2.3-6.5-7-7 4.7-.5 6.5-2.3 7-7z" />
      <circle cx="19.5" cy="4.5" r="1.4" />
      <circle cx="4.5" cy="19.5" r="1.1" />
    </svg>
  );
}

export function DoodleCloud(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 40" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14 38c-5.5 0-10-4.3-10-9.6 0-4.8 3.7-8.8 8.5-9.5C14.2 12.6 19.6 8 26 8c6.7 0 12.3 4.9 13.6 11.3.6-.1 1.2-.2 1.9-.2 5.2 0 9.5 4 9.5 9S46.7 37 41.5 37H14z" />
    </svg>
  );
}

export function DoodleBalloon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 64" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20 2c9.4 0 17 7.2 17 16.5 0 8.8-6.6 14.4-12.4 19.2-1.2 1-2.4 2-3.6 3.1-1.2-1.1-2.4-2.1-3.6-3.1C11.6 32.9 5 27.3 5 18.5 5 9.2 10.6 2 20 2z" />
      <path d="M20 41l-2 6h4l-2-6z" opacity="0.8" />
      <path
        d="M19 47c1 3 1 6 0 9-1 3-1 5 1 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleCrayon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 64" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M9 2h6l-1 6h-4l-1-6z" />
      <rect x="7" y="8" width="10" height="48" rx="2" />
      <rect x="9" y="2" width="6" height="2" fill="white" opacity="0.5" />
    </svg>
  );
}

export function DoodleSquiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 12c6-10 12 10 18 0s12-10 18 0 12 10 18 0 12-10 18 0" />
    </svg>
  );
}

export function DoodleHeart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 21s-7.5-4.6-10-9.2C.5 8.7 2.2 5 5.8 5c2 0 3.4 1.1 4.2 2.5C10.8 6.1 12.2 5 14.2 5 17.8 5 19.5 8.7 22 11.8 19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

/* ============ ORGANIC BLOBS (corner decorations) ============ */

export function Blob({
  className = "",
  color = "#FFB6C1",
  style,
}: {
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute animate-wobble ${className}`}
      style={{
        background: color,
        filter: "blur(2px)",
        opacity: 0.55,
        ...style,
      }}
    />
  );
}

/* ============ WAVE / CLOUD SECTION DIVIDERS ============ */

export function WaveDivider({
  flip = false,
  color = "#ffffff",
  className = "",
}: {
  flip?: boolean;
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none -mb-px leading-[0] ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 480 60"
        preserveAspectRatio="none"
        className="block h-[36px] w-full sm:h-[48px]"
        style={{ display: "block" }}
      >
        <path
          d="M0 30 C 60 60, 120 0, 200 24 C 280 48, 340 6, 420 26 C 450 34, 470 30, 480 28 L480 60 L0 60 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

export function CloudDivider({
  color = "#ffffff",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none -mb-px leading-[0] ${className}`}
    >
      <svg
        viewBox="0 0 480 50"
        preserveAspectRatio="none"
        className="block h-[30px] w-full sm:h-[40px]"
        style={{ display: "block" }}
      >
        <path
          d="M0 50 L0 28
             C 20 28 24 10 44 14
             C 56 0 80 0 92 14
             C 104 4 130 6 138 20
             C 150 8 178 8 190 22
             C 204 8 232 8 244 22
             C 258 8 286 8 300 22
             C 314 8 342 8 354 22
             C 368 8 396 8 408 22
             C 422 10 450 10 460 24
             C 472 30 478 28 480 28
             L 480 50 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
