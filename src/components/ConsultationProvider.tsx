"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import ConsultationForm from "./ConsultationForm";

type Ctx = { open: () => void; close: () => void; isOpen: boolean };
const ConsultationContext = createContext<Ctx | null>(null);

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) throw new Error("useConsultation must be used within ConsultationProvider");
  return ctx;
}

export default function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Lock scroll + close on Escape while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <ConsultationContext.Provider value={{ open, close, isOpen }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-title"
        >
          <button
            aria-label="Close consultation dialog"
            className="absolute inset-0 bg-navy-900/70 backdrop-blur-sm"
            onClick={close}
          />
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-sm bg-ivory shadow-lift">
            <div className="flex items-start justify-between gap-4 bg-navy px-6 py-5 text-ivory">
              <div>
                <p className="eyebrow text-brass-400">Book a consultation</p>
                <h2 id="consult-title" className="mt-1 font-display text-2xl">
                  Your home journey starts here
                </h2>
              </div>
              <button
                onClick={close}
                aria-label="Close"
                className="rounded-full p-2 text-ivory/80 transition hover:bg-ivory/10 hover:text-ivory"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <ConsultationForm compact onDone={close} />
            </div>
          </div>
        </div>
      )}
    </ConsultationContext.Provider>
  );
}

/** Convenience button that opens the global consultation modal. */
export function ConsultationButton({
  children = "Book a Consultation",
  variant = "primary",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "primary" | "dark" | "outline" | "ghost-light";
  className?: string;
}) {
  const { open } = useConsultation();
  const cls =
    variant === "primary" ? "btn-primary" : variant === "dark" ? "btn-dark" : variant === "outline" ? "btn-outline" : "btn-ghost-light";
  return (
    <button onClick={open} className={`${cls} ${className}`}>
      {children}
    </button>
  );
}
