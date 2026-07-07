import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { deleteSingleMedia, uploadEntityImages, type EntityKind } from "@/lib/admin-media";
import { resolveMediaUrls } from "@/lib/media";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Upload } from "lucide-react";
import { toast } from "sonner";

export function ImageManager({ entityType, entityId }: { entityType: EntityKind; entityId: string | null }) {
  const [existing, setExisting] = useState<{ id: string; storage_path: string | null; url: string }[]>([]);
  const [pending, setPending] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  async function refresh() {
    if (!entityId) return;
    const { data } = await supabase.from("media").select("id, image_url, storage_path, sort_order").eq("entity_type", entityType).eq("entity_id", entityId).order("sort_order");
    const rows = data ?? [];
    const urls = await resolveMediaUrls(rows);
    setExisting(rows.map((r, i) => ({ id: r.id, storage_path: r.storage_path, url: urls[i] })));
  }
  useEffect(() => { refresh(); /* eslint-disable-next-line */ }, [entityId, entityType]);

  async function uploadNow() {
    if (!entityId || pending.length === 0) return;
    setUploading(true);
    try {
      await uploadEntityImages(entityType, entityId, pending, existing.length);
      setPending([]);
      await refresh();
      toast.success("Images uploaded");
    } catch (e: any) {
      toast.error(e.message ?? "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function removeOne(id: string, path: string | null) {
    await deleteSingleMedia(id, path);
    await refresh();
  }

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div>
        <p className="font-medium">Images</p>
        <p className="text-xs text-muted-foreground">
          {entityId ? "Upload multiple images. They'll be added to the gallery." : "Save the item first, then upload images."}
        </p>
      </div>

      {existing.length > 0 && (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {existing.map((m) => (
            <div key={m.id} className="relative aspect-square overflow-hidden rounded-md border">
              <img src={m.url} alt="" className="h-full w-full object-cover" />
              <button type="button" onClick={() => removeOne(m.id, m.storage_path)} className="absolute right-1 top-1 rounded-full bg-background/80 p-1 hover:bg-background">
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Input type="file" accept="image/*" multiple disabled={!entityId} onChange={(e) => setPending(Array.from(e.target.files ?? []))} />
        <Button type="button" onClick={uploadNow} disabled={!entityId || pending.length === 0 || uploading}>
          <Upload className="mr-2 h-4 w-4" /> {uploading ? "Uploading..." : `Upload ${pending.length || ""}`}
        </Button>
      </div>
    </div>
  );
}
