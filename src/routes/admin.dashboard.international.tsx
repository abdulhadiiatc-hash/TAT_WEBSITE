import { createFileRoute } from "@tanstack/react-router";
import { ToursManager } from "@/components/admin/tours-manager";

export const Route = createFileRoute("/admin/dashboard/international")({
  component: () => <ToursManager tourType="international" />,
});
