/** Continuous logo/word marquee (partners). Pure CSS animation, pauses on hover. */
export default function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="group relative overflow-hidden" aria-label="Trusted partners">
      <div className="flex w-max animate-marquee items-center gap-12 group-hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <span key={i} className="whitespace-nowrap font-display text-xl text-navy/40" aria-hidden={i >= items.length}>
            {item}
          </span>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ivory to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ivory to-transparent" />
    </div>
  );
}
