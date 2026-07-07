import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { ImageManager } from "@/components/admin/image-manager";
import { deleteEntityMedia } from "@/lib/admin-media";

export const Route = createFileRoute("/admin/dashboard/umrah")({
  component: Page,
});

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || `u-${Date.now()}`;
}

function blank() {
  return {
    package_name: "", slug: "", description: "", duration_days: "",
    makkah_hotel: "", madina_hotel: "",
    meals_included: false, transport_included: false, visa_included: false,
    departure_date: "", price: "", featured: false, status: "active",
  };
}

function Page() {
  const [rows, setRows] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>(blank());
  const [savedId, setSavedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    const { data } = await supabase.from("umrah_packages").select("*").order("created_at", { ascending: false });
    setRows(data ?? []);
  }
  useEffect(() => { load(); }, []);

  function openNew() { setEditing(null); setForm(blank()); setSavedId(null); setOpen(true); }
  function openEdit(row: any) {
    setEditing(row);
    setForm({
      package_name: row.package_name, slug: row.slug, description: row.description ?? "",
      duration_days: row.duration_days ?? "", makkah_hotel: row.makkah_hotel ?? "", madina_hotel: row.madina_hotel ?? "",
      meals_included: row.meals_included, transport_included: row.transport_included, visa_included: row.visa_included,
      departure_date: row.departure_date ?? "", price: row.price ?? "", featured: row.featured, status: row.status,
    });
    setSavedId(row.id);
    setOpen(true);
  }

  async function save() {
    setSaving(true);
    const payload = {
      package_name: form.package_name, slug: form.slug || slugify(form.package_name),
      description: form.description || null,
      duration_days: form.duration_days === "" ? null : Number(form.duration_days),
      makkah_hotel: form.makkah_hotel || null, madina_hotel: form.madina_hotel || null,
      meals_included: !!form.meals_included, transport_included: !!form.transport_included, visa_included: !!form.visa_included,
      departure_date: form.departure_date || null,
      price: form.price === "" ? null : Number(form.price),
      featured: !!form.featured, status: form.status,
    };
    if (editing) {
      const { error } = await supabase.from("umrah_packages").update(payload).eq("id", editing.id);
      if (error) { toast.error(error.message); setSaving(false); return; }
      toast.success("Updated");
    } else {
      const { data, error } = await supabase.from("umrah_packages").insert(payload).select("id").single();
      if (error) { toast.error(error.message); setSaving(false); return; }
      setEditing({ id: data.id }); setSavedId(data.id);
      toast.success("Created — you can now upload images");
    }
    setSaving(false);
    load();
  }

  async function remove(row: any) {
    if (!confirm(`Delete "${row.package_name}"?`)) return;
    await deleteEntityMedia("umrah_package", row.id);
    const { error } = await supabase.from("umrah_packages").delete().eq("id", row.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted"); load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Umrah Packages</h1>
          <p className="text-sm text-muted-foreground">Manage Umrah package listings.</p>
        </div>
        <Button onClick={openNew}><Plus className="mr-1 h-4 w-4" /> Add New Package</Button>
      </div>
      <div className="mt-6 rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Package</TableHead>
              <TableHead>Departure</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="py-10 text-center text-muted-foreground">No packages yet.</TableCell></TableRow>
            ) : rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.package_name}</TableCell>
                <TableCell>{r.departure_date ?? "—"}</TableCell>
                <TableCell>{r.price != null ? `PKR ${Number(r.price).toLocaleString()}` : "—"}</TableCell>
                <TableCell><Badge variant={r.status === "active" ? "default" : "secondary"}>{r.status}</Badge></TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="ghost" onClick={() => openEdit(r)}><Pencil className="h-4 w-4" /></Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(r)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader><DialogTitle>{editing ? "Edit Package" : "New Package"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Package name"><Input value={form.package_name} onChange={(e) => setForm({ ...form, package_name: e.target.value, slug: form.slug || slugify(e.target.value) })} /></F>
              <F label="Slug"><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></F>
              <F label="Duration (days)"><Input type="number" value={form.duration_days} onChange={(e) => setForm({ ...form, duration_days: e.target.value })} /></F>
              <F label="Departure date"><Input type="date" value={form.departure_date} onChange={(e) => setForm({ ...form, departure_date: e.target.value })} /></F>
              <F label="Makkah hotel"><Input value={form.makkah_hotel} onChange={(e) => setForm({ ...form, makkah_hotel: e.target.value })} /></F>
              <F label="Madina hotel"><Input value={form.madina_hotel} onChange={(e) => setForm({ ...form, madina_hotel: e.target.value })} /></F>
              <F label="Price"><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></F>
              <F label="Status">
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </F>
            </div>
            <F label="Description"><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></F>
            <div className="grid gap-3 sm:grid-cols-2">
              <Toggle label="Meals included" v={form.meals_included} on={(v) => setForm({ ...form, meals_included: v })} />
              <Toggle label="Transport included" v={form.transport_included} on={(v) => setForm({ ...form, transport_included: v })} />
              <Toggle label="Visa included" v={form.visa_included} on={(v) => setForm({ ...form, visa_included: v })} />
              <Toggle label="Featured on homepage" v={form.featured} on={(v) => setForm({ ...form, featured: v })} />
            </div>
            <ImageManager entityType="umrah_package" entityId={savedId} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
            <Button onClick={save} disabled={saving}>{saving ? "Saving..." : editing ? "Update" : "Create"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function F({ label, children }: any) { return (<div><Label className="mb-1 block">{label}</Label>{children}</div>); }
function Toggle({ label, v, on }: { label: string; v: boolean; on: (v: boolean) => void }) {
  return <label className="flex items-center gap-3 rounded-md border p-3 text-sm"><Switch checked={v} onCheckedChange={on} />{label}</label>;
}
