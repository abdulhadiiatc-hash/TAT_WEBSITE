import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { ImageManager } from "@/components/admin/image-manager";
import { deleteEntityMedia } from "@/lib/admin-media";

export const Route = createFileRoute("/admin/dashboard/group-tickets")({
  component: Page,
});

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || `g-${Date.now()}`;
}

function blank() {
  return {
    airline: "", origin: "", destination: "",
    trip_type: "one_way",
    flight_number: "", departure_date: "", departure_time: "", bag: "", meal: "YES",
    return_flight_number: "", return_date: "", return_time: "", return_bag: "",
    ag_number: "",
    price: "", group_size_min: "", seats_available: "", seats_booked: "",
    description: "", status: "active", featured: false,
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
    const { data } = await supabase.from("group_tickets").select("*").order("created_at", { ascending: false });
    setRows(data ?? []);
  }
  useEffect(() => { load(); }, []);

  function openNew() { setEditing(null); setForm(blank()); setSavedId(null); setOpen(true); }
  function openEdit(row: any) {
    setEditing(row);
    setForm({
      airline: row.airline ?? "", origin: row.origin ?? "", destination: row.destination ?? "",
      trip_type: row.trip_type ?? "one_way",
      flight_number: row.flight_number ?? "",
      departure_date: row.departure_date ?? "", departure_time: row.departure_time ?? "",
      bag: row.bag ?? "", meal: row.meal ?? "YES",
      return_flight_number: row.return_flight_number ?? "",
      return_date: row.return_date ?? "", return_time: row.return_time ?? "", return_bag: row.return_bag ?? "",
      ag_number: row.ag_number ?? "",
      price: row.price ?? "",
      group_size_min: row.group_size_min ?? "",
      seats_available: row.seats_available ?? "",
      seats_booked: row.seats_booked ?? "",
      description: row.description ?? "", status: row.status, featured: row.featured,
    });
    setSavedId(row.id);
    setOpen(true);
  }

  async function save() {
    setSaving(true);
    const slug = `${slugify(form.airline)}-${slugify(form.origin)}-${slugify(form.destination)}-${Date.now().toString(36)}`;
    const payload: any = {
      airline: form.airline, origin: form.origin, destination: form.destination,
      trip_type: form.trip_type,
      flight_number: form.flight_number || null,
      departure_date: form.departure_date || null,
      departure_time: form.departure_time || null,
      bag: form.bag || null, meal: form.meal || null,
      return_flight_number: form.return_flight_number || null,
      return_date: form.return_date || null,
      return_time: form.return_time || null,
      return_bag: form.return_bag || null,
      ag_number: form.ag_number || null,
      price: form.price === "" ? null : Number(form.price),
      group_size_min: form.group_size_min === "" ? null : Number(form.group_size_min),
      seats_available: form.seats_available === "" ? null : Number(form.seats_available),
      seats_booked: form.seats_booked === "" ? 0 : Number(form.seats_booked),
      description: form.description || null, status: form.status, featured: !!form.featured,
    };
    if (editing) {
      const { error } = await supabase.from("group_tickets").update(payload).eq("id", editing.id);
      if (error) { toast.error(error.message); setSaving(false); return; }
      toast.success("Updated");
    } else {
      const { data, error } = await supabase.from("group_tickets").insert({ ...payload, slug }).select("id").single();
      if (error) { toast.error(error.message); setSaving(false); return; }
      setEditing({ id: data.id }); setSavedId(data.id);
      toast.success("Created — you can now upload the airline logo");
    }
    setSaving(false);
    load();
  }

  async function remove(row: any) {
    if (!confirm(`Delete ${row.airline} ${row.origin}→${row.destination}?`)) return;
    await deleteEntityMedia("group_ticket", row.id);
    const { error } = await supabase.from("group_tickets").delete().eq("id", row.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted"); load();
  }

  const isRound = form.trip_type === "round_trip";

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Group Tickets</h1>
          <p className="text-sm text-muted-foreground">Manage bulk-flight offerings.</p>
        </div>
        <Button onClick={openNew}><Plus className="mr-1 h-4 w-4" /> Add New Group Ticket</Button>
      </div>
      <div className="mt-6 rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Airline</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Trip</TableHead>
              <TableHead>Departure</TableHead>
              <TableHead>Fare</TableHead>
              <TableHead>Seats</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow><TableCell colSpan={8} className="py-10 text-center text-muted-foreground">No tickets yet.</TableCell></TableRow>
            ) : rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.airline}</TableCell>
                <TableCell>{r.origin} → {r.destination}</TableCell>
                <TableCell className="text-xs">{r.trip_type === "round_trip" ? "Round" : "One-way"}</TableCell>
                <TableCell>{r.departure_date ?? "—"}</TableCell>
                <TableCell>{r.price != null ? `PKR ${Number(r.price).toLocaleString()}` : "—"}</TableCell>
                <TableCell>{r.seats_available ?? "—"}</TableCell>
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
          <DialogHeader><DialogTitle>{editing ? "Edit Group Ticket" : "New Group Ticket"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Airline"><Input value={form.airline} onChange={(e) => setForm({ ...form, airline: e.target.value })} /></F>
              <F label="Trip type">
                <Select value={form.trip_type} onValueChange={(v) => setForm({ ...form, trip_type: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one_way">One-way</SelectItem>
                    <SelectItem value="round_trip">Round trip</SelectItem>
                  </SelectContent>
                </Select>
              </F>
              <F label="Origin"><Input value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} /></F>
              <F label="Destination"><Input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} /></F>
            </div>

            <div className="rounded-md border p-3">
              <p className="mb-2 text-sm font-semibold">Outbound</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <F label="Flight #"><Input placeholder="e.g. PA-470" value={form.flight_number} onChange={(e) => setForm({ ...form, flight_number: e.target.value })} /></F>
                <F label="Date"><Input type="date" value={form.departure_date} onChange={(e) => setForm({ ...form, departure_date: e.target.value })} /></F>
                <F label="Time"><Input placeholder="23:35 - 03:15" value={form.departure_time} onChange={(e) => setForm({ ...form, departure_time: e.target.value })} /></F>
                <F label="Bag"><Input placeholder="20 KG or 40+7 KG" value={form.bag} onChange={(e) => setForm({ ...form, bag: e.target.value })} /></F>
              </div>
            </div>

            {isRound && (
              <div className="rounded-md border p-3">
                <p className="mb-2 text-sm font-semibold">Return</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <F label="Flight #"><Input placeholder="e.g. PK 960" value={form.return_flight_number} onChange={(e) => setForm({ ...form, return_flight_number: e.target.value })} /></F>
                  <F label="Date"><Input type="date" value={form.return_date} onChange={(e) => setForm({ ...form, return_date: e.target.value })} /></F>
                  <F label="Time"><Input placeholder="12:10 - 19:40" value={form.return_time} onChange={(e) => setForm({ ...form, return_time: e.target.value })} /></F>
                  <F label="Bag"><Input placeholder="40+7 KG" value={form.return_bag} onChange={(e) => setForm({ ...form, return_bag: e.target.value })} /></F>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <F label="Meal"><Input placeholder="YES / NO" value={form.meal} onChange={(e) => setForm({ ...form, meal: e.target.value })} /></F>
              <F label="Fare (PKR)"><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></F>
              <F label="AG #"><Input placeholder="e.g. 198" value={form.ag_number} onChange={(e) => setForm({ ...form, ag_number: e.target.value })} /></F>
              <F label="Status">
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </F>
              <F label="Seats available"><Input type="number" value={form.seats_available} onChange={(e) => setForm({ ...form, seats_available: e.target.value })} /></F>
              <F label="Seats booked"><Input type="number" value={form.seats_booked} onChange={(e) => setForm({ ...form, seats_booked: e.target.value })} /></F>
              <F label="Min group size"><Input type="number" value={form.group_size_min} onChange={(e) => setForm({ ...form, group_size_min: e.target.value })} /></F>
            </div>
            <F label="Description"><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></F>
            <label className="flex items-center gap-3 rounded-md border p-3 text-sm">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
              Featured on homepage
            </label>
            <div>
              <p className="mb-2 text-sm font-semibold">Airline logo</p>
              <ImageManager entityType="group_ticket" entityId={savedId} />
            </div>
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
