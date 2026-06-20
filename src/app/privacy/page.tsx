import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Srinjoy Interiors collects, uses and protects your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy Policy" eyebrow="Legal" title="Privacy Policy" />
      <article className="bg-ivory section-y">
        <div className="container-x max-w-3xl space-y-8 text-base leading-relaxed text-stone-700">
          <p className="rounded-sm bg-white/70 p-4 text-sm text-navy/70">
            This is template privacy content for the demo build. Review it with legal counsel and tailor it to your
            jurisdiction and actual data practices before publishing.
          </p>
          {[
            ["Information we collect", "When you contact us or book a consultation, we may collect your name, phone number, email address, city and any details you share about your home. We collect only what we need to respond to you."],
            ["How we use your information", "We use your details to respond to enquiries, schedule consultations, deliver our design services and improve your experience. We do not sell your personal information."],
            ["Cookies & analytics", "Our site may use cookies and privacy-respecting analytics to understand how the site is used. You can control cookies through your browser settings."],
            ["Data retention", "We keep personal information only as long as necessary for the purposes described here, or as required by law."],
            ["Your rights", "You may request access to, correction of, or deletion of your personal information by contacting us at the email below."],
            ["Contact", "For any privacy questions, email hello@srinjoy-interiors.example."],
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
