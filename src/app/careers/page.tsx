import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ConsultationSection from "@/components/ConsultationSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers",
  description: "Join Srinjoy Interiors. Explore open roles for designers, project managers and craftspeople who care about how things are made.",
  path: "/careers",
});

const ROLES = [
  { title: "Senior Interior Designer", type: "Full-time", location: "Hyderabad", blurb: "Lead full-home projects from concept to handover, owning design direction and client relationships." },
  { title: "Project Manager, Execution", type: "Full-time", location: "Bengaluru", blurb: "Coordinate on-site delivery, vendors and timelines with a sharp eye for quality and detail." },
  { title: "Junior Designer", type: "Full-time", location: "Hyderabad", blurb: "Support senior designers with layouts, 3D visuals and material boards while growing your craft." },
  { title: "Client Experience Associate", type: "Full-time", location: "Bengaluru", blurb: "Be the welcoming first point of contact, guiding new homeowners through their journey with us." },
];

const VALUES = [
  { title: "Craft over speed", body: "We sweat the details others skip, and we give people the time to do work they are proud of." },
  { title: "One accountable team", body: "Designers and makers sit together. Fewer hand-offs, more ownership, better homes." },
  { title: "Grow with us", body: "Like the homes we design, we want your career here to evolve. We invest in learning and mentorship." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        crumb="Careers"
        eyebrow="Join the studio"
        title="Build homes people love to live in"
        intro="We're a craft-led studio looking for people who care as much about how things are made as how they look."
      />

      <section className="bg-ivory section-y">
        <div className="container-x">
          <h2 className="text-display-md text-navy">Life at Srinjoy</h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.05} className="rounded-sm bg-white p-8 ring-1 ring-navy/10">
                <h3 className="font-display text-xl text-navy">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-stone-300/40 section-y">
        <div className="container-x">
          <h2 className="text-display-md text-navy">Open roles</h2>
          <p className="mt-3 text-sm text-stone-700">Illustrative listings for this demo. To apply, email {""}
            <a href="mailto:careers@srinjoy-interiors.example" className="font-semibold text-brass-600 hover:underline">careers@srinjoy-interiors.example</a>.
          </p>
          <ul className="mt-10 space-y-4">
            {ROLES.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.04} className="flex flex-col gap-4 rounded-sm bg-white p-6 ring-1 ring-navy/10 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-xl text-navy">{r.title}</h3>
                  <p className="mt-1 text-sm text-stone-700">{r.blurb}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-brass-600">{r.type} · {r.location}</p>
                </div>
                <a href="mailto:careers@srinjoy-interiors.example" className="btn-outline shrink-0">Apply</a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationSection title="Not the right role?" intro="We're always glad to meet good people. Tell us about yourself." />
    </>
  );
}
