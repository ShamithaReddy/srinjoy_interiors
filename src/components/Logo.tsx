import Link from "next/link";

/**
 * Srinjoy emblem + wordmark, drawn inline so it scales and recolours cleanly.
 * `tone` switches the wordmark colour for light vs dark backgrounds.
 */
export default function Logo({
  tone = "dark",
  withWordmark = true,
  className = "",
}: {
  tone?: "dark" | "light";
  withWordmark?: boolean;
  className?: string;
}) {
  const word = tone === "light" ? "#F6F1E7" : "#14233A";
  return (
    <Link href="/" aria-label="Srinjoy Interiors home" className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 512 512" aria-hidden="true" className="shrink-0">
        <rect width="512" height="512" rx="116" fill="#14233A" />
        <circle cx="256" cy="248" r="150" fill="none" stroke="#C9A24B" strokeWidth="9" />
        <g fill="none" stroke="#C9A24B" strokeLinecap="round" strokeLinejoin="round">
          <path d="M150 312 L256 196 L362 312" strokeWidth="15" />
          <path d="M188 312 L256 238 L324 312" strokeWidth="11" strokeOpacity="0.85" />
          <path d="M222 312 L256 276 L290 312" strokeWidth="8" strokeOpacity="0.7" />
        </g>
        <line x1="150" y1="322" x2="362" y2="322" stroke="#C9A24B" strokeWidth="7" strokeLinecap="round" />
        <circle cx="256" cy="196" r="9" fill="#C9A24B" />
      </svg>
      {withWordmark && (
        <span className="leading-none">
          <span className="block font-display text-lg font-semibold tracking-wide" style={{ color: word }}>
            Srinjoy
          </span>
          <span className="block text-[0.6rem] font-semibold uppercase tracking-label text-brass-600">
            Interiors
          </span>
        </span>
      )}
    </Link>
  );
}
