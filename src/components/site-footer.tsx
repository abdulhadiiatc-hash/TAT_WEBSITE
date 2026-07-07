import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plane, Mail, Phone, MapPin, ImageIcon } from "lucide-react";
import { fetchSiteDocument } from "@/lib/site-documents";
import { SITE_NAME, EMAIL, PHONE_DISPLAY, PHONE_TEL, ADDRESS, MAP_URL } from "@/lib/site-config";

export function SiteFooter() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  useEffect(() => {
    fetchSiteDocument("logo").then((d) => setLogoUrl(d?.url ?? null));
  }, []);

  return (
    <footer className="mt-24 bg-[color:var(--brand-navy-deep)] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt={SITE_NAME} className="h-11 w-11 rounded-full object-contain bg-white/10 p-1" />
            ) : (
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-white/30 bg-white/5 text-white/40"
                aria-label="Logo placeholder"
                title="Logo placeholder"
              >
                <ImageIcon className="h-5 w-5" />
              </span>
            )}
            <div>
              <p className="font-display text-lg font-semibold text-white">
                Travels <span className="text-[color:var(--brand-cyan)]">Air Touch</span>
              </p>
              <p className="text-[0.62rem] font-semibold tracking-[0.28em] text-white/50 uppercase">
                Reliable · Curated · Worldwide
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
            An IATA-accredited travel and ticketing agency. We plan international &
            domestic tours, spiritual Umrah journeys and group flight programs — with
            transparent pricing and 24/7 assistance.
          </p>
        </div>

        <div>
          <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-cyan)]">
            Explore
          </p>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/tours/international", label: "International Tours" },
              { to: "/tours/domestic", label: "Domestic Tours" },
              { to: "/umrah", label: "Umrah Packages" },
              { to: "/group-tickets", label: "Group Tickets" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/70 transition-colors hover:text-[color:var(--brand-cyan)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--brand-cyan)]">
            Reach Us
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-[color:var(--brand-cyan)]" />
              <a href={`mailto:${EMAIL}`} className="hover:text-[color:var(--brand-cyan)]">{EMAIL}</a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-[color:var(--brand-cyan)]" />
              <a href={`tel:${PHONE_TEL}`} className="hover:text-[color:var(--brand-cyan)]">{PHONE_DISPLAY}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-[color:var(--brand-cyan)]" />
              <a href={MAP_URL} target="_blank" rel="noreferrer" className="hover:text-[color:var(--brand-cyan)]">{ADDRESS}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}
