import { createFileRoute } from "@tanstack/react-router";
import { SiteAssetsManager } from "@/components/admin/site-assets-manager";

export const Route = createFileRoute("/admin/dashboard/site-assets")({
  component: SiteAssetsPage,
});

function SiteAssetsPage() {
  return <SiteAssetsManager />;
}
