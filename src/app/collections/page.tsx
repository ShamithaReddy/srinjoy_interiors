import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ConsultationSection from "@/components/ConsultationSection";
import { ConsultationButton } from "@/components/ConsultationProvider";
import { COLLECTIONS } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Collections",
  description: "Five interior design styles from Srinjoy Interiors: Modern Zen, Warm Minimal, Art Deco Revival, Industrial Calm and Earthen.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        crumb="Collections"
        eyebrow="Srinjoy Collections"
        title="Design styles for the way you want to live"
        intro="Each collection is a starting point rather than a fixed template. We take the mood and adapt it to your home, your light and how you use the space."
      />

      {/* Quick nav */}
      <nav aria-label="Collections" className="sticky top-[68px] z-30 border-b border-navy/10 bg-ivory/95 backdrop-blur">
        <div className="container-x flex gap-2 overflow-x-auto py-3">
          {COLLECTIONS.map((c) => (
            <a key={c.slug} href={`#${c.slug}`} className="whitespace-nowrap rounded-full border border-navy/20 px-4 py-1.5 text-sm text-navy transition hover:border-navy hover:bg-navy hover:text-ivory">
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="bg-ivory">
        {COLLECTIONS.map((c, i) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-32 section-y odd:bg-ivory even:bg-stone-300/30">
            <div className={`container-x grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal>
                <div className="overflow-hidden rounded-sm ring-1 ring-navy/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.media} alt={`${c.name} interior styling by Srinjoy Interiors`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow">Collection {String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-display-md text-navy">{c.name}</h2>
                <p className="mt-4 text-base leading-relaxed text-stone-700 sm:text-lg">{c.blurb}</p>
                <p className="mt-4 rounded-sm bg-white/60 p-4 text-sm leading-relaxed text-navy/80">
                  <span className="font-semibold text-navy">Who it&apos;s for: </span>{c.forWhom}
                </p>
                <div className="mt-7">
                  <ConsultationButton variant="dark">Design my home in {c.name}</ConsultationButton>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <ConsultationSection />
    </>
  );
}
