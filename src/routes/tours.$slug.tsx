import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";
import { Gallery } from "@/components/gallery";
import { fetchGallery } from "@/lib/media";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

export const Route = createFileRoute("/tours/$slug")({
  component: Page,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Tour not found</h1>
      </div>
    </SiteLayout>
  ),
});

function Page() {
  const { slug } = Route.useParams();
  const [tour, setTour] = useState<any | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("tours").select("*").eq("slug", slug).eq("status", "active").maybeSingle();
      if (!data) { setMissing(true); setLoading(false); return; }
      setTour(data);
      const g = await fetchGallery("tour", data.id);
      setImages(g.map((m) => m.url).filter(Boolean));
      setLoading(false);
    })();
  }, [slug]);

  if (loading) return <SiteLayout><div className="mx-auto max-w-5xl p-8"><div className="h-96 animate-pulse rounded-xl bg-muted" /></div></SiteLayout>;
  if (missing) throw notFound();

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Gallery images={images} alt={tour.title} />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2 capitalize">{tour.type}</Badge>
              <h1 className="text-3xl font-bold">{tour.title}</h1>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                {tour.destination && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {tour.destination}</span>}
                {tour.duration && <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {tour.duration}</span>}
              </div>
            </div>
            {tour.description && <Section title="Overview" body={tour.description} />}
            {tour.itinerary && <Section title="Itinerary" body={tour.itinerary} />}
            {tour.inclusions && <Section title="Inclusions" body={tour.inclusions} />}
            {tour.exclusions && <Section title="Exclusions" body={tour.exclusions} />}
          </div>
          <aside className="h-fit rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">Price</p>
            <p className="mt-1 text-3xl font-bold text-primary">
              PKR {Number(tour.price ?? 0).toLocaleString()}
            </p>
            <a
              href={whatsappLink(
                `Hi, I'd like to enquire about the tour:\n${tour.title}${tour.destination ? `\nDestination: ${tour.destination}` : ""}${tour.duration ? `\nDuration: ${tour.duration}` : ""}\nPrice: PKR ${Number(tour.price ?? 0).toLocaleString()}`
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

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{body}</p>
    </div>
  );
}
