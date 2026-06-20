"use client";

import { useState } from "react";

/** Accessible before/after image comparison slider (keyboard + pointer). */
export default function BeforeAfter({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm ring-1 ring-navy/10">
      {/* After (base) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`${alt}, after`} className="absolute inset-0 h-full w-full object-cover" />
      {/* Before (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${alt}, before`} className="h-full w-full object-cover" style={{ width: "100vw", maxWidth: "none" }} />
        <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-3 py-1 text-xs font-semibold text-ivory">Before</span>
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-brass px-3 py-1 text-xs font-semibold text-navy-900">After</span>

      {/* Handle */}
      <div className="absolute inset-y-0" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
        <div className="h-full w-0.5 bg-ivory/90" />
      </div>
      <label className="sr-only" htmlFor="ba-range">Reveal before and after</label>
      <input
        id="ba-range"
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-x-0 bottom-4 mx-auto block w-[85%] cursor-ew-resize accent-brass"
        aria-valuetext={`${pos}% revealing before image`}
      />
    </div>
  );
}
