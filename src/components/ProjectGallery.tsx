"use client";

import { useMemo, useState } from "react";
import { PROJECTS, type Project } from "@/data/site";

type FilterKey = "city" | "typology" | "room";

const FILTERS: { key: FilterKey; label: string; options: string[] }[] = [
  { key: "city", label: "City", options: ["All", "Hyderabad", "Bengaluru"] },
  { key: "typology", label: "Typology", options: ["All", "2BHK", "3BHK", "4BHK", "Villa"] },
  { key: "room", label: "Room", options: ["All", "Living Room", "Kitchen", "Bedroom", "Dining", "Foyer", "Study"] },
];

const PAGE = 6;

export default function ProjectGallery() {
  const [active, setActive] = useState<Record<FilterKey, string>>({ city: "All", typology: "All", room: "All" });
  const [count, setCount] = useState(PAGE);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p: Project) =>
      (active.city === "All" || p.city === active.city) &&
      (active.typology === "All" || p.typology === active.typology) &&
      (active.room === "All" || p.room === active.room)
    );
  }, [active]);

  const visible = filtered.slice(0, count);

  function setFilter(key: FilterKey, value: string) {
    setActive((a) => ({ ...a, [key]: value }));
    setCount(PAGE);
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-10 space-y-4">
        {FILTERS.map((f) => (
          <div key={f.key} className="flex flex-wrap items-center gap-2">
            <span className="mr-1 w-20 text-xs font-semibold uppercase tracking-wide text-navy/60">{f.label}</span>
            {f.options.map((opt) => {
              const on = active[f.key] === opt;
              return (
                <button
                  key={opt}
                  onClick={() => setFilter(f.key, opt)}
                  aria-pressed={on}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    on ? "border-navy bg-navy text-ivory" : "border-navy/20 text-navy hover:border-navy/50"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="py-16 text-center text-stone-700">No projects match these filters yet. Try widening your selection.</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug} className="lift group overflow-hidden bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.media}
                  alt={`${p.title}, ${p.room.toLowerCase()} interior by Srinjoy Interiors`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-xs font-semibold text-navy">{p.collection}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg text-navy">{p.title}</h3>
                <p className="mt-1 text-sm text-stone-700">
                  {p.area}, {p.city} · {p.typology} · {p.sqft} sq. ft.
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {count < filtered.length && (
        <div className="mt-10 text-center">
          <button onClick={() => setCount((c) => c + PAGE)} className="btn-outline">
            Load more projects
          </button>
        </div>
      )}
    </div>
  );
}
