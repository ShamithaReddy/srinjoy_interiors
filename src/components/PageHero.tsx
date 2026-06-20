import Link from "next/link";
import Reveal from "./Reveal";

/** Inner-page hero with breadcrumb on the navy brand field. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy pt-[68px] text-ivory">
      {/* decorative brass arcs echoing the logo */}
      <svg className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] opacity-20" viewBox="0 0 512 512" aria-hidden="true">
        <circle cx="256" cy="256" r="180" fill="none" stroke="#C9A24B" strokeWidth="2" />
        <circle cx="256" cy="256" r="130" fill="none" stroke="#C9A24B" strokeWidth="2" />
      </svg>
      <div className="container-x py-16 sm:py-24">
        <Reveal>
          {eyebrow && <p className="eyebrow text-brass-400">{eyebrow}</p>}
          <h1 className="mt-3 max-w-3xl text-display-lg text-ivory">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">{intro}</p>}
          <nav aria-label="Breadcrumb" className="mt-8 text-sm text-ivory/60">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-brass-400">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-brass-400">{crumb}</li>
            </ol>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
