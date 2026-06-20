import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ConsultationSection from "@/components/ConsultationSection";
import { DIFFERENTIATORS, PROCESS, STATS } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Why Srinjoy",
  description: "Why homeowners choose Srinjoy Interiors: personal design over passing trends, function-first planning, and one accountable team from design to delivery.",
  path: "/why-srinjoy",
});

export default function WhySrinjoyPage() {
  return (
    <>
      <PageHero
        crumb="Why Srinjoy"
        eyebrow="Why choose us"
        title="Good design, properly built"
        intro="A full-home studio where personal design, careful planning and accountable delivery sit together, so the home fits your life rather than the reverse."
      />

      {/* Legacy stats */}
      <section className="bg-ivory section-y">
        <div className="container-x">
          <SectionHeading eyebrow="A track record of good homes" title="Experience you can lean on" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STATS.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.05} className="rounded-sm bg-white p-7 ring-1 ring-navy/10">
                <p className="font-display text-3xl text-brass-600">{s.value}</p>
                <p className="mt-1 font-display text-lg text-navy">{s.label}</p>
                <p className="mt-2 text-sm text-stone-700">{s.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-stone-300/40 section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Designed for the way you live" title="What sets a Srinjoy home apart" intro="We start from how you move through and use your space, then design rooms that feel comfortable and easy to live in." />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {DIFFERENTIATORS.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 0.05} className="rounded-sm bg-white p-8 ring-1 ring-navy/10">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brass/20 font-display text-xl text-brass-600">{i + 1}</span>
                <h3 className="mt-5 font-display text-xl text-navy">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">{d.body}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12">
            <Link href="/portfolio" className="btn-dark">View our portfolio</Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy section-y text-ivory">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow="From design to delivery" title="One clear process, end to end" intro="From the first conversation to the final handover, every step is planned so you always know what is happening and why." />
          <ol className="mt-12 space-y-4">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.04} className="flex gap-6 rounded-sm border border-ivory/10 bg-navy-700/40 p-6">
                <span className="font-display text-3xl text-brass-400">{p.step}</span>
                <div>
                  <h3 className="font-display text-lg text-ivory">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/70">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ConsultationSection />
    </>
  );
}
