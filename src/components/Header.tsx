"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/site";
import Logo from "./Logo";
import { ConsultationButton } from "./ConsultationProvider";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [pathname]);

  // At the very top of every page the header sits over a dark navy hero with a
  // transparent background, so its content must be LIGHT there. Once the header
  // gains its ivory background (on scroll, or when the mobile menu is open), switch
  // back to DARK content for contrast.
  const atTop = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-brand ${
        scrolled || menuOpen ? "bg-ivory/90 backdrop-blur border-b border-navy/10" : "bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <div className="container-x flex h-[68px] items-center justify-between">
        <Logo tone={atTop ? "light" : "dark"} />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`link-underline text-sm font-medium transition-colors ${
                  active
                    ? "text-brass-400"
                    : atTop
                      ? "text-ivory/90 hover:text-brass-400"
                      : "text-navy hover:text-brass-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <ConsultationButton variant={atTop ? "primary" : "dark"}>Book a Consultation</ConsultationButton>
        </div>

        <button
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden ${
            atTop ? "text-ivory" : "text-navy"
          }`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-navy/10 lg:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-3 text-base font-medium ${
                  pathname === item.href ? "bg-navy/5 text-brass-600" : "text-navy"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-1 pt-3">
              <ConsultationButton variant="dark" className="w-full">Book a Consultation</ConsultationButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
