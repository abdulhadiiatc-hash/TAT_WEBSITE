import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { PageHeader } from "@/components/listing";
import { Mountain, Clock, MessageCircle, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

export const Route = createFileRoute("/tours/domestic")({
  head: () => ({
    meta: [
      { title: "Domestic Tours — Coming Soon · Travels Air Touch" },
      { name: "description", content: "Domestic tour packages across Pakistan are coming soon. Reach our travel desk for custom itineraries in the meantime." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHeader badge="Domestic" title="Domestic Tours" subtitle="Discover the beauty close to home." />
      <div className="mx-auto max-w-4xl px-4 py-20">
        <div className="soft-card relative overflow-hidden p-10 text-center md:p-16">
          <div
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(500px 260px at 50% 0%, color-mix(in oklab, var(--brand-cyan) 30%, transparent), transparent 65%)",
            }}
          />
          <div className="relative">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]">
              <Mountain className="h-7 w-7" />
            </span>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-[color:var(--brand-navy)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              <Clock className="h-3.5 w-3.5" /> Coming Soon
            </p>
            <h2 className="mt-6 font-display text-3xl font-bold text-[color:var(--brand-navy)] md:text-5xl">
              Domestic tours are on the way
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              We're curating northern valleys, coastal escapes and heritage circuits across Pakistan.
              In the meantime, our travel desk can build a fully custom domestic itinerary for you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={whatsappLink("Hi, I'd like a custom domestic tour itinerary.")} target="_blank" rel="noopener noreferrer" className="btn-cyan">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <Link to="/contact" className="btn-navy">
                Request an itinerary <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
