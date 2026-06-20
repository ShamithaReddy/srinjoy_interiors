import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ConsultationSection from "@/components/ConsultationSection";
import { JOURNAL } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal",
  description: "Ideas, guides and inspiration on interior design, light, colour and small-space living from the Srinjoy Interiors studio.",
  path: "/journal",
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function JournalPage() {
  return (
    <>
      <PageHero
        crumb="Journal"
        eyebrow="The Srinjoy Journal"
        title="Ideas, guides and quiet inspiration"
        intro="Notes from the studio on designing homes that feel as good as they look."
      />
      <section className="bg-ivory section-y">
        <div className="container-x">
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {JOURNAL.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={i * 0.05}>
                <Link href={`/journal/${post.slug}`} className="lift group flex h-full flex-col overflow-hidden bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.media} alt={`Cover illustration for “${post.title}”`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold text-navy">{post.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-stone-700">{formatDate(post.date)} · {post.readMins} min read</p>
                    <h2 className="mt-2 font-display text-xl text-navy">{post.title}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-700">{post.excerpt}</p>
                    <span className="mt-4 text-sm font-semibold text-brass-600">Read article →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <ConsultationSection />
    </>
  );
}
