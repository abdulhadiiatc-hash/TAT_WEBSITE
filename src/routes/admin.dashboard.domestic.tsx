import { createFileRoute } from "@tanstack/react-router";
import { ToursManager } from "@/components/admin/tours-manager";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/admin/dashboard/domestic")({
  component: Page,
});

function Page() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-dashed bg-accent/30 p-4 text-sm">
        <Badge>Coming soon</Badge>
        <span className="text-muted-foreground">Domestic tours module is being polished — you can still add records here.</span>
      </div>
      <ToursManager tourType="domestic" />
    </div>
  );
}
