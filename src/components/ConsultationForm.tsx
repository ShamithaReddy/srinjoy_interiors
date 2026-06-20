"use client";

import { useState } from "react";
import { SITE } from "@/data/site";

type Errors = Partial<Record<"name" | "phone" | "email" | "city", string>>;

/**
 * Reusable consultation / contact form with client-side validation.
 *
 * ⚠️ PLACEHOLDER SUBMIT HANDLER: this does NOT send data anywhere. It simulates
 * a successful submission for demo purposes. Before production, wire `onSubmit`
 * to a real, authenticated endpoint with server-side validation and storage.
 */
export default function ConsultationForm({
  compact = false,
  onDone,
}: {
  compact?: boolean;
  onDone?: () => void;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const city = String(data.get("city") || "").trim();
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[0-9+\-\s()]{7,}$/.test(phone)) next.phone = "Please enter a valid phone number.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!city) next.city = "Please choose a city.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    // --- PLACEHOLDER: simulate network request. Replace with real API call. ---
    await new Promise((r) => setTimeout(r, 700));
    setStatus("success");
    form.reset();
    // Auto-close modal (if any) shortly after success
    if (onDone) setTimeout(onDone, 1600);
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-sm bg-white p-6 text-center ring-1 ring-navy/10">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brass/20 text-brass-600">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-xl">Thank you, we&apos;ll be in touch</h3>
        <p className="mt-2 text-sm text-stone-700">
          This is a demo submission and was not stored. A Srinjoy designer would normally reach out within one business day.
        </p>
      </div>
    );
  }

  const fieldCls =
    "w-full rounded-lg border border-stone-500/60 bg-white px-4 py-3 text-sm text-ink placeholder:text-stone-700/60 focus:border-brass";
  const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-navy/70";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-describedby="form-note">
      <div className={compact ? "" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="name" className={labelCls}>Full name</label>
          <input id="name" name="name" type="text" autoComplete="name" className={fieldCls} placeholder="Your name"
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name && <p id="err-name" className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldCls} placeholder="+91 …"
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} />
          {errors.phone && <p id="err-phone" className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
      </div>

      <div className={compact ? "" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor="email" className={labelCls}>Email <span className="font-normal normal-case text-stone-700">(optional)</span></label>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldCls} placeholder="you@email.com"
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
          {errors.email && <p id="err-email" className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="city" className={labelCls}>City</label>
          <select id="city" name="city" defaultValue="" className={fieldCls}
            aria-invalid={!!errors.city} aria-describedby={errors.city ? "err-city" : undefined}>
            <option value="" disabled>Choose a city</option>
            {SITE.cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.city && <p id="err-city" className="mt-1 text-xs text-red-700">{errors.city}</p>}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor="message" className={labelCls}>Tell us about your home <span className="font-normal normal-case text-stone-700">(optional)</span></label>
          <textarea id="message" name="message" rows={4} className={fieldCls} placeholder="Size, rooms, timeline, what you're hoping for…" />
        </div>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full">
        {status === "submitting" ? "Sending…" : "Request a call back"}
      </button>
      <p id="form-note" className="text-center text-xs text-stone-700">
        Demo form. Submissions are validated client-side only and are not stored.
      </p>
    </form>
  );
}
