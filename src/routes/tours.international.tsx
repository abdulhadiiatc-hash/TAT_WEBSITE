import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";
import { ListingGrid, PageHeader, useAttachImages } from "@/components/listing";
import { Mountain, ArrowRight, Clock } from "lucide-react";

export const Route = createFileRoute("/tours/international")({
  head: () => ({
    meta: [
      { title: "International Tours — Wanderly Travel" },
      { name: "description", content: "Explore our curated international tour packages." },
    ],
  }),
  component: Page,
});

function Page() {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => {
    supabase.from("tours").select("*").eq("type", "international").eq("status", "active")
      .order("created_at", { ascending: false })
      .then(({ data }) => setRows(data ?? []));
  }, []);
  const images = useAttachImages("tour", rows);
  const items = (rows ?? []).map((r) => ({
    id: r.id, slug: r.slug, title: r.title, subtitle: r.destination, extra: r.duration, price: r.price,
    image: images.get(r.id),
  }));
  return (
    <SiteLayout>
      <PageHeader badge="International" title="International Tours" subtitle="Adventures across the globe, curated by our travel experts." />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <ListingGrid items={items} loading={rows === null} linkPrefix="/tours" emptyLabel="No international tours available right now." priceLabel="Price" />

        <Link
          to="/tours/domestic"
          className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[color:var(--brand-cyan)]/30 bg-[color:var(--brand-cyan-soft)] p-6 transition-shadow hover:shadow-lg md:flex-row md:items-center"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[color:var(--brand-navy)] shadow-sm">
              <Mountain className="h-6 w-6" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-xl font-semibold text-[color:var(--brand-navy)]">Domestic Tours</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--brand-navy)] px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white">
                  <Clock className="h-3 w-3" /> Coming Soon
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Exploring Pakistan? Northern valleys, coastal escapes and heritage circuits — curated itineraries on the way.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[color:var(--brand-navy)]">
            Preview domestic <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </SiteLayout>
  );
}
