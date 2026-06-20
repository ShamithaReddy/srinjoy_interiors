import PageHero from "@/components/PageHero";
import ProjectGallery from "@/components/ProjectGallery";
import ConsultationSection from "@/components/ConsultationSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio",
  description: "Explore full-home interior projects by Srinjoy Interiors across Hyderabad and Bengaluru: living rooms, kitchens, bedrooms and more.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        crumb="Portfolio"
        eyebrow="Our work"
        title="A look through homes we've designed"
        intro="Filter by city, home type and room to see how our full-home approach plays out across real projects."
      />
      <section className="bg-ivory section-y">
        <div className="container-x">
          <ProjectGallery />
        </div>
      </section>
      <ConsultationSection title="Like what you see?" intro="Tell us about your home and we'll show you what's possible." />
    </>
  );
}
