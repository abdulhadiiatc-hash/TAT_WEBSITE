import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader, useAttachImages } from "@/components/listing";
import { Plane, PlaneLanding, PlaneTakeoff, Clock } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

export const Route = createFileRoute("/group-tickets/")({
  head: () => ({
    meta: [
      { title: "Group Tickets — Air Touch" },
      { name: "description", content: "Discounted group flight tickets to popular destinations." },
    ],
  }),
  component: Page,
});

function fmtDate(d: string | null) {
  if (!d) return "—";
  const [y, m, day] = d.split("-");
  return `${day} - ${m} - ${y}`;
}

function Page() {
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => {
    supabase.from("group_tickets").select("*").eq("status", "active")
      .order("departure_date", { ascending: true })
      .then(({ data }) => setRows(data ?? []));
  }, []);
  const images = useAttachImages("group_ticket", rows);

  const openBook = (r: any) => {
    const msg = `Hi, I want to book Group Ticket:\n${r.airline} ${r.flight_number ?? ""}\n${r.origin} → ${r.destination}\nDate: ${fmtDate(r.departure_date)}\nFare: PKR ${Number(r.price ?? 0).toLocaleString()}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <SiteLayout>
      <PageHeader badge="Group Flights" title="Group Tickets" subtitle="Big savings on group flight bookings to popular destinations." />
      <div className="mx-auto max-w-7xl px-4 py-12">
        {rows === null ? (
          <div className="h-64 animate-pulse rounded-2xl bg-muted" />
        ) : rows.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[color:var(--brand-navy)]/15 p-16 text-center text-muted-foreground">
            No group tickets available right now.
          </p>
        ) : (
          <div className="space-y-6">
            {rows.map((r) => {
              const logo = images.get(r.id);
              const isRound = r.trip_type === "round_trip";
              return (
                <div key={r.id} className="overflow-hidden rounded-xl border border-black/10 shadow-sm">
                  <div className="grid grid-cols-[1.2fr_0.9fr_1fr_1.2fr_0.8fr_0.7fr_1fr_1fr] bg-[color:var(--brand-navy)] text-center text-sm font-bold uppercase tracking-wide text-white">
                    <div className="border-r border-white/20 py-2.5">Date</div>
                    <div className="border-r border-white/20 py-2.5">Airline</div>
                    <div className="border-r border-white/20 py-2.5">Flight</div>
                    <div className="border-r border-white/20 py-2.5">Time</div>
                    <div className="border-r border-white/20 py-2.5">Bag</div>
                    <div className="border-r border-white/20 py-2.5">Meal</div>
                    <div className="border-r border-white/20 py-2.5">Fare</div>
                    <div className="py-2.5"></div>
                  </div>
                  <div className="grid grid-cols-[1.2fr_0.9fr_1fr_1.2fr_0.8fr_0.7fr_1fr_1fr] items-center bg-[color:var(--brand-cyan-soft)] text-center text-sm font-semibold text-[color:var(--brand-navy)]">
                    <div className="border-r border-black/10 px-2 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <PlaneTakeoff className="h-4 w-4" /> {fmtDate(r.departure_date)}
                      </div>
                      {isRound && (
                        <div className="mt-2 flex items-center justify-center gap-2">
                          <PlaneLanding className="h-4 w-4" /> {fmtDate(r.return_date)}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-center border-r border-black/10 px-2 py-4">
                      <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-md bg-white">
                        {logo ? (
                          <img src={logo} alt={r.airline} className="h-full w-full object-contain p-1" />
                        ) : (
                          <Plane className="h-6 w-6 -rotate-45 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    <div className="border-r border-black/10 px-2 py-4">
                      <div>{r.flight_number ?? r.airline}</div>
                      {isRound && r.return_flight_number && (
                        <div className="mt-2">{r.return_flight_number}</div>
                      )}
                    </div>
                    <div className="border-r border-black/10 px-2 py-4">
                      <div className="inline-flex items-center gap-1">
                        {r.departure_time ?? "—"} <Clock className="h-3.5 w-3.5" />
                      </div>
                      {isRound && (
                        <div className="mt-2 inline-flex items-center gap-1">
                          {r.return_time ?? "—"} <Clock className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="border-r border-black/10 px-2 py-4">
                      <div>{r.bag ?? "—"}</div>
                      {isRound && <div className="mt-2">{r.return_bag ?? r.bag ?? "—"}</div>}
                    </div>
                    <div className="border-r border-black/10 px-2 py-4">
                      <span className={r.meal && r.meal.toUpperCase() !== "NO" ? "font-bold text-[color:var(--brand-cyan)]" : "font-bold text-destructive"}>
                        {r.meal ?? "—"}
                      </span>
                    </div>
                    <div className="border-r border-black/10 px-2 py-4">
                      {r.price != null ? `PKR ${Number(r.price).toLocaleString()}` : "On request"}
                    </div>
                    <div className="px-2 py-4">
                      {r.ag_number && (
                        <div className="mb-1 text-xs font-medium">( AG# {r.ag_number} )</div>
                      )}
                      <button
                        onClick={() => openBook(r)}
                        className="rounded-md bg-[color:var(--brand-navy)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[color:var(--brand-cyan)]"
                      >
                        Book Now{typeof r.seats_booked === "number" ? ` (${r.seats_booked})` : ""}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
