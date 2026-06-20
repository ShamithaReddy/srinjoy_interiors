import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ConsultationSection from "@/components/ConsultationSection";
import { JOURNAL } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return JOURNAL.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = JOURNAL.find((p) => p.slug === params.slug);
  if (!post) return pageMetadata({ title: "Article", description: "Srinjoy Interiors journal." });
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/journal/${post.slug}` });
}

// Illustrative article body shared across demo posts.
const BODY = [
  "Good interior design rarely announces itself. It shows up as ease: a room that catches the morning light just right, a hallway that never feels cramped, a kitchen that makes a weeknight dinner simple. The work behind that ease is deliberate, and it starts long before any furniture is chosen.",
  "Begin with how the space is used across a full day. Where does light enter, and when? Which corners go unused, and why? Mapping these rhythms first means every later decision about layout, materials and lighting has a reason behind it.",
  "Material choices should be honest and durable. We favour finishes that age gracefully and surfaces that forgive everyday life, because a home is meant to be lived in, not preserved. The most beautiful room is the one you are not afraid to use.",
  "Finally, leave room to grow. A good home anticipates change: a new family member, a shift to working from home, a new love of hosting. Designing for the life you have and the one ahead is what keeps a space feeling right for years, not seasons.",
];

export default function JournalArticle({ params }: { params: { slug: string } }) {
  const post = JOURNAL.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero crumb={post.category} eyebrow={`${post.readMins} min read`} title={post.title} intro={post.excerpt} />
      <article className="bg-ivory section-y">
        <div className="container-x max-w-3xl">
          <div className="overflow-hidden rounded-sm ring-1 ring-navy/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.media} alt={`Illustration for “${post.title}”`} className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="prose-srinjoy mt-10 space-y-5 text-base leading-relaxed text-stone-700">
            {BODY.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="rounded-sm bg-white/70 p-4 text-sm text-navy/70">
              This is an illustrative article written for the demo build. Replace with your studio&apos;s editorial content before launch.
            </p>
          </div>
          <div className="mt-10">
            <Link href="/journal" className="btn-outline">← Back to the journal</Link>
          </div>
        </div>
      </article>
      <ConsultationSection />
    </>
  );
}
