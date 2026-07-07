import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";
import { Gallery } from "@/components/gallery";
import { fetchGallery } from "@/lib/media";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plane, Users } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

export const Route = createFileRoute("/group-tickets/$slug")({
  component: Page,
  notFoundComponent: () => (
    <SiteLayout><div className="mx-auto max-w-3xl px-4 py-20 text-center"><h1 className="text-2xl font-semibold">Ticket not found</h1></div></SiteLayout>
  ),
});

function Page() {
  const { slug } = Route.useParams();
  const [gt, setGt] = useState<any | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("group_tickets").select("*").eq("slug", slug).eq("status", "active").maybeSingle();
      if (!data) { setMissing(true); setLoading(false); return; }
      setGt(data);
      const g = await fetchGallery("group_ticket", data.id);
      setImages(g.map((m) => m.url).filter(Boolean));
      setLoading(false);
    })();
  }, [slug]);

  if (loading) return <SiteLayout><div className="mx-auto max-w-5xl p-8"><div className="h-96 animate-pulse rounded-xl bg-muted" /></div></SiteLayout>;
  if (missing) throw notFound();

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Gallery images={images} alt={gt.airline} />
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">Group Flight</Badge>
              <h1 className="flex items-center gap-3 text-3xl font-bold">
                <Plane className="h-7 w-7 text-primary" /> {gt.airline}
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                {gt.origin} → {gt.destination}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Info icon={<Calendar className="h-4 w-4" />} label="Departure" value={gt.departure_date} />
              <Info icon={<Calendar className="h-4 w-4" />} label="Return" value={gt.return_date} />
              <Info icon={<Users className="h-4 w-4" />} label="Seats available" value={gt.seats_available} />
              <Info icon={<Users className="h-4 w-4" />} label="Min group size" value={gt.group_size_min} />
            </div>
            {gt.description && (
              <div>
                <h2 className="text-xl font-semibold">Details</h2>
                <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{gt.description}</p>
              </div>
            )}
          </div>
          <aside className="h-fit rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">Per person</p>
            <p className="mt-1 text-3xl font-bold text-primary">
              PKR {Number(gt.price ?? 0).toLocaleString()}
            </p>
            <a
              href={whatsappLink(
                `Hi, I'd like to book/enquire about the Group Ticket:\n${gt.airline}${gt.flight_number ? ` ${gt.flight_number}` : ""}\n${gt.origin} → ${gt.destination}${gt.departure_date ? `\nDeparture: ${gt.departure_date}` : ""}${gt.return_date ? `\nReturn: ${gt.return_date}` : ""}\nFare: PKR ${Number(gt.price ?? 0).toLocaleString()}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-full rounded-md bg-primary py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Book / Enquire on WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </SiteLayout>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: any }) {
  if (value == null || value === "") return null;
  return (
    <div className="rounded-lg border p-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">{icon}{label}</p>
      <p className="mt-1 font-medium">{String(value)}</p>
    </div>
  );
}
