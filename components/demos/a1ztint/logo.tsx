import { brand } from "./data";

// Recreation of the A1Z Tint logo (triangle mark + "A1ZTint" wordmark) as SVG/HTML so it can
// follow the page theme: the logo's black parts use --a1z-text, so they turn white in dark mode.
// Replace with the owner's original vector file when available.
const INK = "var(--a1z-text)";
const RED = "#ff0000"; // logo red, fixed regardless of theme
const PAPER = "var(--a1z-bg)";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="180 0 440 420" className={className} aria-hidden focusable="false">
      {/* Triangle "A" */}
      <polygon points="400,4 616,418 184,418" fill={INK} />
      {/* Red Z */}
      <polygon
        points="265,140 470,140 470,192 352,305 490,305 490,360 276,360 276,308 392,195 265,195"
        fill={RED}
        stroke={PAPER}
        strokeWidth="6"
        strokeLinejoin="miter"
      />
      {/* Outlined white 1 */}
      <path
        d="M378 92 h58 v215 h24 v40 h-108 v-40 h26 v-150 l-26 12 v-40 z"
        fill="#ffffff"
        stroke="#0b0c0e"
        strokeWidth="8"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className} style={{ fontFamily: '"Arial Black", "Arial", sans-serif', fontWeight: 900, letterSpacing: "-0.02em" }}>
      <span style={{ color: RED }}>A</span>
      <span style={{ color: INK }}>1</span>
      <span style={{ color: RED }}>Z</span>
      <span style={{ color: INK }}>Tint</span>
    </span>
  );
}

/** Horizontal lockup for the header and footer. */
export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const large = size === "lg";
  return (
    <a href="#top" className="inline-flex items-center gap-2" aria-label={`${brand.name} home`}>
      <LogoMark className={large ? "h-12 w-auto" : "h-9 w-auto"} />
      <Wordmark className={large ? "text-3xl leading-none" : "text-2xl leading-none"} />
    </a>
  );
}
