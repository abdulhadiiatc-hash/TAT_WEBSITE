import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Globe, MapPin, Plane, Ticket, Inbox } from "lucide-react";

export const Route = createFileRoute("/admin/dashboard/")({
  component: Overview,
});

function Overview() {
  const [stats, setStats] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    (async () => {
      const [intl, dom, umrah, gt, inq] = await Promise.all([
        supabase.from("tours").select("id", { count: "exact", head: true }).eq("type", "international"),
        supabase.from("tours").select("id", { count: "exact", head: true }).eq("type", "domestic"),
        supabase.from("umrah_packages").select("id", { count: "exact", head: true }),
        supabase.from("group_tickets").select("id", { count: "exact", head: true }),
        supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
      ]);
      setStats({
        international: intl.count ?? 0,
        domestic: dom.count ?? 0,
        umrah: umrah.count ?? 0,
        group: gt.count ?? 0,
        newInquiries: inq.count ?? 0,
      });
    })();
  }, []);

  const cards = [
    { label: "International Tours", value: stats?.international, icon: Globe },
    { label: "Domestic Tours", value: stats?.domestic, icon: MapPin },
    { label: "Umrah Packages", value: stats?.umrah, icon: Plane },
    { label: "Group Tickets", value: stats?.group, icon: Ticket },
    { label: "New Inquiries", value: stats?.newInquiries, icon: Inbox },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Overview</h1>
      <p className="mt-1 text-muted-foreground">Snapshot of everything you manage.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.label} className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-primary/10 p-3 text-primary"><Icon className="h-6 w-6" /></div>
              <div>
                <p className="text-sm text-muted-foreground">{c.label}</p>
                <p className="text-2xl font-bold">{c.value ?? "—"}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
