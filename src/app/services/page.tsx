import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ConsultationSection from "@/components/ConsultationSection";
import { ConsultationButton } from "@/components/ConsultationProvider";
import { PROCESS, SERVICES } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Full-home interiors, modular kitchens, wardrobes, renovation, styling and design consultation. End-to-end interior design services from Srinjoy Interiors.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title="End-to-end interior design, under one roof"
        intro="From the first sketch to the last cushion, one team handles design and the build, so the home comes together as a single piece of work."
      />

      <section className="bg-ivory section-y">
        <div className="container-x">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 0.05} className="lift flex flex-col overflow-hidden bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.media} alt={`${s.title} by Srinjoy Interiors`} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl text-navy">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">{s.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-navy/80">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process recap */}
      <section className="bg-navy section-y text-ivory">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow="How we work" title="A calm, collaborative process" intro="Five clear steps, one dedicated point of contact, zero guesswork." />
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.05} className="rounded-sm border border-ivory/10 bg-navy-700/40 p-6">
                <span className="font-display text-3xl text-brass-400">{p.step}</span>
                <h3 className="mt-2 font-display text-lg text-ivory">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{p.body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <ConsultationButton variant="primary">Discuss your project</ConsultationButton>
          </div>
        </div>
      </section>

      <ConsultationSection />
    </>
  );
}
