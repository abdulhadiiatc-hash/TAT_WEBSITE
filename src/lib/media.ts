import { supabase } from "@/integrations/supabase/client";

export type EntityType = "tour" | "umrah_package" | "group_ticket";

// Resolves stored image_url values into displayable URLs. For private buckets
// image_url may be either a full URL or a storage path.
export async function resolveMediaUrls(
  items: { image_url: string; storage_path?: string | null }[],
): Promise<string[]> {
  const paths: string[] = [];
  const results: (string | null)[] = items.map((m) => {
    if (m.image_url?.startsWith("http")) return m.image_url;
    if (m.storage_path) {
      paths.push(m.storage_path);
      return null;
    }
    paths.push(m.image_url);
    return null;
  });
  if (paths.length === 0) return results as string[];
  const { data } = await supabase.storage
    .from("package-images")
    .createSignedUrls(paths, 60 * 60);
  let i = 0;
  return results.map((r) => {
    if (r) return r;
    const signed = data?.[i++]?.signedUrl ?? "";
    return signed;
  });
}

export async function fetchGallery(entityType: EntityType, entityId: string) {
  const { data } = await supabase
    .from("media")
    .select("*")
    .eq("entity_type", entityType)
    .eq("entity_id", entityId)
    .order("sort_order");
  const rows = data ?? [];
  const urls = await resolveMediaUrls(rows);
  return rows.map((r, i) => ({ ...r, url: urls[i] }));
}
