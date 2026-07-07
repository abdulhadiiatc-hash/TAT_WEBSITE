import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAdminSession } from "@/hooks/use-admin-session";
import { supabase } from "@/integrations/supabase/client";
import { FileImage, Globe, Home, Inbox, LogOut, MapPin, Plane, Ticket } from "lucide-react";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Admin Dashboard — TAT" }, { name: "robots", content: "noindex" }] }),
  ssr: false,
  component: DashboardLayout,
});

const links = [
  { to: "/admin/dashboard", label: "Overview", icon: Home, exact: true },
  { to: "/admin/dashboard/international", label: "International Tours", icon: Globe },
  { to: "/admin/dashboard/domestic", label: "Domestic Tours", icon: MapPin },
  { to: "/admin/dashboard/umrah", label: "Umrah Packages", icon: Plane },
  { to: "/admin/dashboard/group-tickets", label: "Group Tickets", icon: Ticket },
  { to: "/admin/dashboard/inquiries", label: "Inquiries", icon: Inbox },
  { to: "/admin/dashboard/site-assets", label: "Site Assets", icon: FileImage },
];

function DashboardLayout() {
  const { loading, user, isAdmin } = useAdminSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (loading) return;
    if (!user || !isAdmin) navigate({ to: "/admin" });
  }, [loading, user, isAdmin, navigate]);

  async function logout() {
    await supabase.auth.signOut();
    navigate({ to: "/admin" });
  }

  if (loading || !user || !isAdmin) {
    return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Loading…</div>;
  }

  return (
    <div className="flex min-h-screen bg-muted/20">
      <aside className="hidden w-64 flex-col border-r bg-card md:flex">
        <div className="flex h-16 items-center gap-3 border-b px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-sm">
            <Plane className="h-4 w-4" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-wide">TAT Admin</span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Control Panel</span>
          </div>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {links.map((l) => {
            const active = l.exact ? pathname === l.to : pathname.startsWith(l.to);
            const Icon = l.icon;
            return (
              <Link key={l.to} to={l.to} className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <Icon className="h-4 w-4" /> {l.label}
              </Link>
            );
          })}
        </nav>
        <button onClick={logout} className="m-3 flex items-center gap-3 rounded-md border px-3 py-2 text-sm hover:bg-muted">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </aside>
      <div className="flex-1">
        <header className="flex h-16 items-center justify-between border-b bg-card px-6 md:hidden">
          <span className="font-semibold">Admin</span>
          <button onClick={logout} className="text-sm text-muted-foreground">Logout</button>
        </header>
        <div className="p-6 md:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
