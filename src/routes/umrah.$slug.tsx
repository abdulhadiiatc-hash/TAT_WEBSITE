import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";
import { Gallery } from "@/components/gallery";
import { fetchGallery } from "@/lib/media";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, Check, X } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

export const Route = createFileRoute("/umrah/$slug")({
  component: Page,
  notFoundComponent: () => (
    <SiteLayout><div className="mx-auto max-w-3xl px-4 py-20 text-center"><h1 className="text-2xl font-semibold">Package not found</h1></div></SiteLayout>
  ),
});

function Page() {
  const { slug } = Route.useParams();
  const [pkg, setPkg] = useState<any | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("umrah_packages").select("*").eq("slug", slug).eq("status", "active").maybeSingle();
      if (!data) { setMissing(true); setLoading(false); return; }
      setPkg(data);
      const g = await fetchGallery("umrah_package", data.id);
      setImages(g.map((m) => m.url).filter(Boolean));
      setLoading(false);
    })();
  }, [slug]);

  if (loading) return <SiteLayout><div className="mx-auto max-w-5xl p-8"><div className="h-96 animate-pulse rounded-xl bg-muted" /></div></SiteLayout>;
  if (missing) throw notFound();

  const features: [string, boolean][] = [
    ["Meals included", pkg.meals_included],
    ["Transport included", pkg.transport_included],
    ["Visa included", pkg.visa_included],
  ];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Gallery images={images} alt={pkg.package_name} />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">Umrah</Badge>
              <h1 className="text-3xl font-bold">{pkg.package_name}</h1>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                {pkg.departure_date && <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Departs {pkg.departure_date}</span>}
                {pkg.duration_days && <span>{pkg.duration_days} days</span>}
              </div>
            </div>
            {pkg.description && (
              <div>
                <h2 className="text-xl font-semibold">Overview</h2>
                <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{pkg.description}</p>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {pkg.makkah_hotel && (
                <div className="rounded-lg border p-4">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground"><Building2 className="h-4 w-4" /> Makkah Hotel</p>
                  <p className="mt-1 font-medium">{pkg.makkah_hotel}</p>
                </div>
              )}
              {pkg.madina_hotel && (
                <div className="rounded-lg border p-4">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground"><Building2 className="h-4 w-4" /> Madina Hotel</p>
                  <p className="mt-1 font-medium">{pkg.madina_hotel}</p>
                </div>
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold">What's included</h2>
              <ul className="mt-2 space-y-1">
                {features.map(([label, on]) => (
                  <li key={label} className="flex items-center gap-2 text-sm">
                    {on ? <Check className="h-4 w-4 text-primary" /> : <X className="h-4 w-4 text-muted-foreground" />}
                    <span className={on ? "" : "text-muted-foreground line-through"}>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="h-fit rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">Starts from</p>
            <p className="mt-1 text-3xl font-bold text-primary">
              PKR {Number(pkg.price ?? 0).toLocaleString()}
            </p>
            <a
              href={whatsappLink(
                `Hi, I'd like to enquire about the Umrah package:\n${pkg.package_name}${pkg.duration_days ? `\nDuration: ${pkg.duration_days} days` : ""}${pkg.departure_date ? `\nDeparture: ${pkg.departure_date}` : ""}${pkg.makkah_hotel ? `\nMakkah Hotel: ${pkg.makkah_hotel}` : ""}${pkg.madina_hotel ? `\nMadina Hotel: ${pkg.madina_hotel}` : ""}\nPrice: PKR ${Number(pkg.price ?? 0).toLocaleString()}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-full rounded-md bg-primary py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Enquire on WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}
