import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Accordion from "@/components/Accordion";
import Marquee from "@/components/Marquee";
import BeforeAfter from "@/components/BeforeAfter";
import ConsultationSection from "@/components/ConsultationSection";
import { ConsultationButton } from "@/components/ConsultationProvider";
import { COLLECTIONS, FAQS, PARTNERS, PHILOSOPHY, PROCESS, STATS, TESTIMONIALS } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy pt-[68px] text-ivory">
        {/* Background hero video (muted, looping, autoplay). Falls back to the poster
            image if the video can't load or autoplay is blocked. */}
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            poster="/media/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/media/hero.webm" type="video/webm" />
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>
          {/* Scrims: keep the headline readable over any frame of the footage */}
          <div className="absolute inset-0 bg-navy/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/70 to-transparent" />
        </div>

        <div className="container-x relative z-10 py-20">
          <Reveal>
            <p className="eyebrow text-brass-400">Full-home interior design</p>
            <h1 className="mt-4 max-w-4xl text-display-xl text-ivory">
              Homes designed to <span className="accent-italic">grow with you</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">
              At Srinjoy Interiors, design doesn&apos;t start with layouts. It starts with you, your routines and
              where life is headed, then turns all of that into a home that works every day.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ConsultationButton variant="primary">Start your project</ConsultationButton>
              <Link href="/portfolio" className="btn-ghost-light">View our portfolio</Link>
            </div>
          </Reveal>
        </div>

        {/* Scroll cue */}
        <div className="absolute inset-x-0 bottom-7 z-10 hidden justify-center sm:flex" aria-hidden="true">
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-ivory/40 p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-ivory/70" />
          </span>
        </div>
      </section>

      {/* ============================ STATS ============================ */}
      <section className="bg-ivory section-y" aria-labelledby="stats-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why homeowners choose Srinjoy"
            title="A studio built around how people actually live"
            intro="We started in Hyderabad and now work across South India. As a full-home design studio, we build personal homes shaped by real craft and a close read of how people actually live."
          />
          <h2 id="stats-heading" className="sr-only">Our impact in numbers</h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {STATS.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.05} className="bg-ivory p-8">
                <p className="font-display text-4xl text-brass-600">{s.value}</p>
                <p className="mt-1 font-display text-lg text-navy">{s.label}</p>
                <p className="mt-2 text-sm text-stone-700">{s.note}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ====================== PHILOSOPHY (LifeGrowth) ====================== */}
      <section className="bg-navy section-y text-ivory" aria-labelledby="philosophy-heading">
        <div className="container-x">
          <SectionHeading
            tone="light"
            eyebrow="The LifeGrowth philosophy"
            title="Design that fits everyday life"
            intro="It starts with how you live. We look at your routines and the quieter moments in between, then design rooms that feel natural to be in."
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PHILOSOPHY.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.05} className="rounded-sm border border-ivory/10 bg-navy-700/40 p-7">
                <h3 className="font-display text-xl text-brass-400">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ====================== COLLECTIONS PREVIEW ====================== */}
      <section className="bg-ivory section-y" aria-labelledby="collections-heading">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Srinjoy Collections"
              title="Five design languages for modern homes"
              intro="A set of styles that pair lasting design with a real sense of how India lives today."
            />
            <Link href="/collections" className="btn-outline">Explore all collections</Link>
          </div>
          <h2 id="collections-heading" className="sr-only">Design collections</h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.slice(0, 3).map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.05}>
                <Link href={`/collections#${c.slug}`} className="lift group block overflow-hidden bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.media} alt={`${c.name} interior style by Srinjoy Interiors`} loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl text-navy">{c.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">{c.blurb}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ PROCESS ============================ */}
      <section className="bg-stone-300/40 section-y" aria-labelledby="process-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="How your home comes together"
            title="A clear process, start to finish"
            intro="From the first conversation to the day you move in, you always know what is happening next and why."
          />
          <h2 id="process-heading" className="sr-only">Our process</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.05} className="relative rounded-sm bg-white p-6 ring-1 ring-navy/10">
                <span className="font-display text-3xl text-brass-600">{p.step}</span>
                <h3 className="mt-3 font-display text-lg text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ====================== TRANSFORMATIONS (before/after) ====================== */}
      <section className="bg-ivory section-y" aria-labelledby="transform-heading">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Transformations</p>
            <h2 id="transform-heading" className="mt-3 text-display-md text-navy">Before &amp; after, where it matters</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-stone-700 sm:text-lg">
              Real change isn&apos;t just cosmetic. Drag the slider to see how good planning reshapes a room:
              light, flow, storage and warmth, all rethought.
            </p>
            <div className="mt-8">
              <Link href="/portfolio" className="btn-dark">See the full portfolio</Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <BeforeAfter before="/media/before.svg" after="/media/after.svg" alt="Living room transformation" />
          </Reveal>
        </div>
      </section>

      {/* ============================ TESTIMONIALS ============================ */}
      <section className="bg-navy section-y text-ivory" aria-labelledby="testimonials-heading">
        <div className="container-x">
          <SectionHeading
            tone="light"
            eyebrow="Stories from inside Srinjoy homes"
            title="Real homes, honest reviews"
            intro="The little design decisions that changed everything. (Quotes below are illustrative placeholders pending verified client approvals.)"
          />
          <h2 id="testimonials-heading" className="sr-only">Testimonials</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.05} className="rounded-sm border border-ivory/10 bg-navy-700/40 p-8">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="#C9A24B" aria-hidden="true" className="opacity-80">
                  <path d="M7 7H4a1 1 0 00-1 1v5a3 3 0 003 3 1 1 0 001-1v-1a1 1 0 00-1-1 1 1 0 01-1-1v-1h2a1 1 0 001-1V8a1 1 0 00-1-1zm9 0h-3a1 1 0 00-1 1v5a3 3 0 003 3 1 1 0 001-1v-1a1 1 0 00-1-1 1 1 0 01-1-1v-1h2a1 1 0 001-1V8a1 1 0 00-1-1z" />
                </svg>
                <p className="mt-4 font-display text-lg leading-relaxed text-ivory/90">“{t.quote}”</p>
                <p className="mt-5 text-sm font-semibold text-brass-400">{t.name}</p>
                <p className="text-xs text-ivory/60">{t.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ PARTNERS ============================ */}
      <section className="bg-ivory py-14" aria-label="Partners">
        <div className="container-x">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-label text-navy/50">
            The brands we build with
          </p>
          <Marquee items={PARTNERS} />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="bg-ivory section-y" aria-labelledby="faq-heading">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Good to know" title="Your home design questions, answered" />
          <h2 id="faq-heading" className="sr-only">Frequently asked questions</h2>
          <div className="mt-10">
            <Accordion items={FAQS.map((f) => ({ q: f.q, a: f.a }))} />
          </div>
        </div>
      </section>

      <ConsultationSection />
    </>
  );
}
