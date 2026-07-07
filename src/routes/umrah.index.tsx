import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";
import { ListingGrid, PageHeader, useAttachImages } from "@/components/listing";

export const Route = createFileRoute("/umrah/")({
  head: () => ({
    meta: [
      { title: "Umrah Packages — Wanderly Travel" },
      { name: "description", content: "Spiritual Umrah packages with premium hotels near Haram." },
    ],
  }),
  component: Page,
});

function Page() {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => {
    supabase.from("umrah_packages").select("*").eq("status", "active")
      .order("departure_date", { ascending: true })
      .then(({ data }) => setRows(data ?? []));
  }, []);
  const images = useAttachImages("umrah_package", rows);
  const items = (rows ?? []).map((r) => ({
    id: r.id, slug: r.slug, title: r.package_name,
    subtitle: r.departure_date ? `Departs ${r.departure_date}` : undefined,
    extra: r.duration_days ? `${r.duration_days} days` : undefined,
    price: r.price,
    image: images.get(r.id),
  }));
  return (
    <SiteLayout>
      <PageHeader badge="Spiritual Journey" title="Umrah Packages" subtitle="Thoughtfully planned Umrah packages with premium hotels and full support." />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <ListingGrid items={items} loading={rows === null} linkPrefix="/umrah" emptyLabel="No Umrah packages available right now." priceLabel="Starts from" />
      </div>
    </SiteLayout>
  );
}
