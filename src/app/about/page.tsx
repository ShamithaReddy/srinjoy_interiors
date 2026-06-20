import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";
import ConsultationSection from "@/components/ConsultationSection";
import { PARTNERS, TEAM, TIMELINE } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "The story, milestones and people behind Srinjoy Interiors, a full-home design studio building personal, lasting homes since 2013.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our story"
        title="Designed with care. Built properly."
        intro="Interiors built around your routine and comfort, by a team that actually likes the work."
      />

      {/* Story */}
      <section className="bg-ivory section-y">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-3 text-display-md text-navy">A decade of building homes</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-base leading-relaxed text-stone-700">
              <p>Srinjoy Interiors started from a simple idea: a home should change along with the people inside it. Not a showroom to look at, but a place that quietly supports how you actually live, and keeps doing so as things change.</p>
              <p>Over more than a decade we have grown into a full-home studio with design and build under one roof. That means fewer hand-offs, clearer timelines, and one team responsible for the home you move into.</p>
              <p>We are based in South India and work across Hyderabad and Bengaluru. Our approach leans on restraint, warmth and detail rather than whatever is trending this year.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-stone-300/40 section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Milestones" title="How we got here" />
          <ol className="mt-12 space-y-6 border-l-2 border-brass/40 pl-8">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 0.04} className="relative">
                <span className="absolute -left-[2.6rem] top-1 grid h-7 w-7 place-items-center rounded-full bg-brass text-xs font-bold text-navy-900">•</span>
                <p className="font-display text-2xl text-navy">{t.year}</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-stone-700">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="bg-ivory section-y">
        <div className="container-x">
          <SectionHeading eyebrow="The people" title="The people behind the work" intro="The designers and makers who run our projects. (Team members shown are illustrative profiles for this demo.)" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 0.05} className="overflow-hidden rounded-sm bg-white ring-1 ring-navy/10">
                <div className="aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.media} alt={`Portrait illustration of ${m.name}, ${m.role}`} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg text-navy">{m.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brass-600">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-navy py-16 text-ivory">
        <div className="container-x">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-label text-brass-400">The brands we build with</p>
          <div className="[&_span]:text-ivory/40">
            <Marquee items={PARTNERS} />
          </div>
        </div>
      </section>

      <ConsultationSection />
    </>
  );
}
