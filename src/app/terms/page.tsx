import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms governing your use of the Srinjoy Interiors website and services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero crumb="Terms & Conditions" eyebrow="Legal" title="Terms & Conditions" />
      <article className="bg-ivory section-y">
        <div className="container-x max-w-3xl space-y-8 text-base leading-relaxed text-stone-700">
          <p className="rounded-sm bg-white/70 p-4 text-sm text-navy/70">
            This is template terms content for the demo build. Review and adapt it with legal counsel before publishing.
          </p>
          {[
            ["Use of this website", "This website is provided for general information about Srinjoy Interiors and its services. By using it, you agree to use it lawfully and not to misuse any content or functionality."],
            ["Intellectual property", "All branding, text, illustrations and design on this site are the property of Srinjoy Interior Design Studio (demo) unless otherwise stated, and may not be reproduced without permission."],
            ["Enquiries & consultations", "Submitting a form does not create a contract. Project scope, pricing and timelines are confirmed only through a signed agreement following consultation."],
            ["No warranties", "Content is provided “as is” without warranties of any kind. Imagery on this demo site is original illustrative artwork, not photographs of completed projects."],
            ["Limitation of liability", "To the extent permitted by law, Srinjoy Interiors is not liable for any indirect or consequential loss arising from use of this website."],
            ["Contact", "Questions about these terms can be sent to hello@srinjoy-interiors.example."],
          ].map(([h, b]) => (
            <section key={h}>
              <h2 className="font-display text-2xl text-navy">{h}</h2>
              <p className="mt-3">{b}</p>
            </section>
          ))}
          <p className="text-sm text-stone-700">Last updated: {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
        </div>
      </article>
    </>
  );
}
