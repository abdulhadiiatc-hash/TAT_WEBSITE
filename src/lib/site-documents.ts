import { supabase } from "@/integrations/supabase/client";

export type SiteDocKey = "logo" | "iata_license" | "company_profile";

export async function fetchSiteDocument(key: SiteDocKey) {
  const { data } = await supabase
    .from("site_documents")
    .select("key, url, file_name")
    .eq("key", key)
    .maybeSingle();
  return data ?? null;
}

export async function fetchAllSiteDocuments() {
  const { data } = await supabase
    .from("site_documents")
    .select("key, url, file_name");
  const map: Record<string, { url: string | null; file_name: string | null }> = {};
  (data ?? []).forEach((d) => {
    map[d.key] = { url: d.url, file_name: d.file_name };
  });
  return map;
}

// Uploads to the private "site-documents" bucket and updates the row.
// Returns the signed URL persisted (long expiry).
export async function uploadSiteDocument(key: SiteDocKey, file: File) {
  const safeName = `${key}-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const path = `${key}/${safeName}`;
  const { error: upErr } = await supabase.storage
    .from("site-documents")
    .upload(path, file, { upsert: true, contentType: file.type || undefined });
  if (upErr) throw upErr;

  // 10-year signed URL — good enough for public display of the asset.
  const { data: signed, error: signErr } = await supabase.storage
    .from("site-documents")
    .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
  if (signErr) throw signErr;

  const url = signed.signedUrl;
  const { error: dbErr } = await supabase
    .from("site_documents")
    .upsert({ key, url, file_name: file.name, updated_at: new Date().toISOString() });
  if (dbErr) throw dbErr;

  return { url, file_name: file.name };
}
