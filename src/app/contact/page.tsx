import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ConsultationForm from "@/components/ConsultationForm";
import { SITE, STUDIOS } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Srinjoy Interiors. Book a consultation, call our studios in Hyderabad and Bengaluru, or email our design team.",
  path: "/contact",
});

export default function ContactPage() {
  const byCity = SITE.cities.map((city) => ({ city, studios: STUDIOS.filter((s) => s.city === city) }));

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in touch"
        title="Let's shape your space together"
        intro="Whether you're just exploring ideas or ready to begin, we're here to help. It helps to start with a few details."
      />

      {/* Form + quick contact */}
      <section className="bg-ivory section-y">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-display-md text-navy">A few details to take this forward</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-stone-700">
              Share a little about your home and how you&apos;d like to live in it. A designer will follow up to
              understand your needs and outline the next steps.
            </p>
            <div className="mt-8 space-y-4">
              <a href={`tel:${SITE.phonePrimary.replace(/\s/g, "")}`} className="flex items-center gap-4 rounded-sm bg-white p-4 ring-1 ring-navy/10 transition hover:ring-brass/40">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brass/20 text-brass-600" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L19 13l5 2v3a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span><span className="block text-xs uppercase tracking-wide text-navy/60">Call us</span><span className="font-medium text-navy">{SITE.phonePrimary} · {SITE.phoneSecondary}</span></span>
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 rounded-sm bg-white p-4 ring-1 ring-navy/10 transition hover:ring-brass/40">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brass/20 text-brass-600" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6h16v12H4z" /><path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span><span className="block text-xs uppercase tracking-wide text-navy/60">Email us</span><span className="font-medium text-navy">{SITE.email}</span></span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card p-6 sm:p-8">
              <ConsultationForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Studios */}
      <section className="bg-stone-300/40 section-y" aria-labelledby="studios-heading">
        <div className="container-x">
          <h2 id="studios-heading" className="text-display-md text-navy">Where you&apos;ll find us</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            {byCity.map(({ city, studios }) => (
              <div key={city}>
                <h3 className="font-display text-2xl text-navy">{city}</h3>
                <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                  {studios.map((s) => (
                    <li key={s.area} className="rounded-sm bg-white p-5 ring-1 ring-navy/10">
                      <h4 className="font-display text-lg text-navy">{s.area}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-stone-700">{s.address}</p>
                      <a href={s.map} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-brass-600 hover:underline">View directions →</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
