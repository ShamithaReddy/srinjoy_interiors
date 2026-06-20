import Reveal from "./Reveal";

/** Standard section header: eyebrow + title + optional intro. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  const titleColor = tone === "light" ? "text-ivory" : "text-navy";
  const introColor = tone === "light" ? "text-ivory/70" : "text-stone-700";
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-3 text-display-md ${titleColor}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${introColor}`}>{intro}</p>}
    </Reveal>
  );
}
