import { Link } from "@tanstack/react-router";
import { Plane, MessageCircle, Menu, X, ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchSiteDocument } from "@/lib/site-documents";
import { SITE_NAME, SITE_TAGLINE, whatsappLink } from "@/lib/site-config";

const nav = [
  { to: "/", label: "Home", exact: true },
  { to: "/tours/international", label: "International" },
  { to: "/umrah", label: "Umrah" },
  { to: "/group-tickets", label: "Group Tickets" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchSiteDocument("logo").then((d) => setLogoUrl(d?.url ?? null));
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={SITE_NAME}
              className="h-11 w-11 rounded-full object-contain bg-white shadow-md ring-1 ring-black/5"
            />
          ) : (
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-[color:var(--brand-navy)]/30 bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]/60"
              title="Logo placeholder — upload from Admin › Site Assets"
              aria-label="Logo placeholder"
            >
              <ImageIcon className="h-5 w-5" />
            </span>
          )}
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold text-[color:var(--brand-navy)]">
              Travels <span className="text-[color:var(--brand-cyan)]">Air Touch</span>
            </span>
            <span className="text-[0.62rem] font-semibold tracking-[0.28em] text-muted-foreground uppercase">
              {SITE_TAGLINE}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="font-display text-sm font-medium text-[color:var(--brand-navy)]/75 transition-colors hover:text-[color:var(--brand-cyan)]"
              activeProps={{ className: "text-[color:var(--brand-navy)] font-semibold border-b-2 border-[color:var(--brand-cyan)] pb-1" }}
              activeOptions={{ exact: n.exact }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              window.open(whatsappLink(), "_blank", "noopener,noreferrer");
            }}
            className="btn-cyan"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </a>
        </div>

        <button
          className="rounded-md p-2 text-[color:var(--brand-navy)] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 font-display text-sm font-medium text-[color:var(--brand-navy)]/80 hover:bg-[color:var(--brand-cyan-soft)]"
                activeProps={{ className: "bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]" }}
                activeOptions={{ exact: n.exact }}
              >
                {n.label}
              </Link>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                window.open(whatsappLink(), "_blank", "noopener,noreferrer");
              }}
              className="btn-cyan mt-2 w-fit"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
