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

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || `t-${Date.now()}`;
}

export function ToursManager({ tourType }: { tourType: "international" | "domestic" }) {
  const [rows, setRows] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<any>(blank());
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  function blank() {
    return {
      title: "", slug: "", destination: "", description: "",
      itinerary: "", inclusions: "", exclusions: "",
      price: "", duration: "", featured: false, status: "active",
    };
  }

  async function load() {
    const { data } = await supabase.from("tours").select("*").eq("type", tourType).order("created_at", { ascending: false });
    setRows(data ?? []);
  }
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [tourType]);

  function openNew() { setEditing(null); setForm(blank()); setSavedId(null); setOpen(true); }
  function openEdit(row: any) {
    setEditing(row);
    setForm({
      title: row.title, slug: row.slug, destination: row.destination ?? "", description: row.description ?? "",
      itinerary: row.itinerary ?? "", inclusions: row.inclusions ?? "", exclusions: row.exclusions ?? "",
      price: row.price ?? "", duration: row.duration ?? "", featured: row.featured, status: row.status,
    });
    setSavedId(row.id);
    setOpen(true);
  }

  async function save() {
    setSaving(true);
    const payload = {
      title: form.title, slug: form.slug || slugify(form.title),
      destination: form.destination || null, description: form.description || null,
      itinerary: form.itinerary || null, inclusions: form.inclusions || null, exclusions: form.exclusions || null,
      price: form.price === "" ? null : Number(form.price),
      duration: form.duration || null, featured: !!form.featured, status: form.status,
      type: tourType,
    };
    if (editing) {
      const { error } = await supabase.from("tours").update(payload).eq("id", editing.id);
      if (error) { toast.error(error.message); setSaving(false); return; }
      toast.success("Tour updated");
    } else {
      const { data, error } = await supabase.from("tours").insert(payload).select("id").single();
      if (error) { toast.error(error.message); setSaving(false); return; }
      setSavedId(data.id);
      setEditing({ id: data.id });
      toast.success("Tour created — you can now upload images");
    }
    setSaving(false);
    await load();
  }

  async function remove(row: any) {
    if (!confirm(`Delete "${row.title}"? This also removes its images.`)) return;
    await deleteEntityMedia("tour", row.id);
    const { error } = await supabase.from("tours").delete().eq("id", row.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold capitalize">{tourType} Tours</h1>
          <p className="text-sm text-muted-foreground">Manage your {tourType} tour catalog.</p>
        </div>
        <Button onClick={openNew}><Plus className="mr-1 h-4 w-4" /> Add New Tour</Button>
      </div>

      <div className="mt-6 rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="py-10 text-center text-muted-foreground">No tours yet.</TableCell></TableRow>
            ) : rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.title}</TableCell>
                <TableCell>{r.destination ?? "—"}</TableCell>
                <TableCell>{r.price != null ? `PKR ${Number(r.price).toLocaleString()}` : "—"}</TableCell>
                <TableCell><Badge variant={r.status === "active" ? "default" : "secondary"}>{r.status}</Badge></TableCell>
                <TableCell>{r.featured ? "Yes" : "No"}</TableCell>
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
          <DialogHeader><DialogTitle>{editing ? "Edit Tour" : "New Tour"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title"><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.slug || slugify(e.target.value) })} /></Field>
              <Field label="Slug"><Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></Field>
              <Field label="Destination"><Input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} /></Field>
              <Field label="Duration"><Input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 7 days" /></Field>
              <Field label="Price (PKR)"><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Field>
              <Field label="Status">
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field label="Description"><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
            <Field label="Itinerary"><Textarea rows={4} value={form.itinerary} onChange={(e) => setForm({ ...form, itinerary: e.target.value })} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Inclusions"><Textarea rows={3} value={form.inclusions} onChange={(e) => setForm({ ...form, inclusions: e.target.value })} /></Field>
              <Field label="Exclusions"><Textarea rows={3} value={form.exclusions} onChange={(e) => setForm({ ...form, exclusions: e.target.value })} /></Field>
            </div>
            <label className="flex items-center gap-3 rounded-md border p-3">
              <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
              <span className="text-sm">Featured on homepage</span>
            </label>
            <ImageManager entityType="tour" entityId={savedId} />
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (<div><Label className="mb-1 block">{label}</Label>{children}</div>);
}
