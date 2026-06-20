import Link from "next/link";
import { NAV, SITE, STUDIOS } from "@/data/site";
import Logo from "./Logo";

const socialIcons: Record<string, React.ReactNode> = {
  instagram: <path d="M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17.5 6.5h.01M4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4z" />,
  facebook: <path d="M14 8h2V5h-2a3 3 0 00-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V8z" />,
  linkedin: <path d="M6.5 8.5v8M6.5 5.5v.01M10.5 16.5v-5m0 0a2.5 2.5 0 015 0v5m-5-5v5" />,
  youtube: <path d="M3 9a3 3 0 013-3h12a3 3 0 013 3v6a3 3 0 01-3 3H6a3 3 0 01-3-3V9zm7 0l5 3-5 3V9z" />,
  pinterest: <path d="M12 4a8 8 0 00-3 15.4c-.1-1.1.2-2.6.4-3.4l.9-3.8s-.3-.5-.3-1.3c0-1.2.7-2.1 1.6-2.1.8 0 1.1.6 1.1 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.6 1.3 1.6 1.6 0 2.7-2 2.7-4.5 0-1.8-1.3-3.2-3.5-3.2a4 4 0 00-4.1 4c0 .8.3 1.3.6 1.7" />,
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-ivory">
      <div className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/70">{SITE.description}</p>
            <p className="mt-5 font-display text-lg text-brass-400">{SITE.tagline}</p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer Explore">
            <h3 className="text-xs font-semibold uppercase tracking-label text-brass-400">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/" className="link-underline hover:text-ivory">Home</Link></li>
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="link-underline hover:text-ivory">{n.label}</Link></li>
              ))}
              <li><Link href="/careers" className="link-underline hover:text-ivory">Careers</Link></li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-label text-brass-400">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li><a href={`tel:${SITE.phonePrimary.replace(/\s/g, "")}`} className="hover:text-ivory">{SITE.phonePrimary} · Hyderabad</a></li>
              <li><a href={`tel:${SITE.phoneSecondary.replace(/\s/g, "")}`} className="hover:text-ivory">{SITE.phoneSecondary} · Bengaluru</a></li>
              <li><a href={`mailto:${SITE.email}`} className="hover:text-ivory">{SITE.email}</a></li>
            </ul>
            <h3 className="mt-6 text-xs font-semibold uppercase tracking-label text-brass-400">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          {/* Studios */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-label text-brass-400">Studios</h3>
            <ul className="mt-4 space-y-4 text-sm text-ivory/80">
              {STUDIOS.map((s) => (
                <li key={s.area}>
                  <p className="font-medium text-ivory">{s.city}, {s.area}</p>
                  <p className="text-ivory/60">{s.address}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 sm:flex-row">
          <p className="text-xs text-ivory/50">© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          <ul className="flex items-center gap-3">
            {Object.entries(SITE.social).map(([key, href]) => (
              <li key={key}>
                <a href={href} aria-label={key} target="_blank" rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/70 transition hover:border-brass hover:text-brass-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {socialIcons[key]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
