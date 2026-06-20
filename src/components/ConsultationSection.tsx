import ConsultationForm from "./ConsultationForm";
import Reveal from "./Reveal";

/** Closing call-to-action band with an inline consultation form. Reused site-wide. */
export default function ConsultationSection({
  title = "Book a consultation",
  intro = "Start your home with a Srinjoy designer who stays with you the whole way.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section className="bg-ivory section-y" aria-labelledby="consult-heading">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Let&apos;s begin</p>
          <h2 id="consult-heading" className="mt-3 text-display-md text-navy">{title}</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-stone-700 sm:text-lg">{intro}</p>
          <ul className="mt-8 space-y-3 text-sm text-navy/80">
            {["A relaxed first conversation, no pressure", "Guidance on layout, materials and budget", "A clear set of next steps to act on"].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brass/25 text-brass-600" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card p-6 sm:p-8">
            <ConsultationForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
