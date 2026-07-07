import { supabase } from "@/integrations/supabase/client";

export type EntityKind = "tour" | "umrah_package" | "group_ticket";

const folderMap: Record<EntityKind, string> = {
  tour: "tours",
  umrah_package: "umrah",
  group_ticket: "group-tickets",
};

export async function uploadEntityImages(
  entityType: EntityKind,
  entityId: string,
  files: File[],
  startingSortOrder = 0,
) {
  const folder = folderMap[entityType];
  const inserts: {
    entity_type: EntityKind;
    entity_id: string;
    image_url: string;
    storage_path: string;
    sort_order: number;
  }[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const safeName = `${Date.now()}-${i}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const path = `${folder}/${entityId}/${safeName}`;
    const { data, error } = await supabase.storage.from("package-images").upload(path, file, { upsert: false });
    if (error) throw error;
    // Bucket is private on Lovable Cloud — store the path; the frontend signs URLs on demand.
    inserts.push({
      entity_type: entityType,
      entity_id: entityId,
      image_url: data.path,
      storage_path: data.path,
      sort_order: startingSortOrder + i,
    });
  }

  if (inserts.length) {
    const { error } = await supabase.from("media").insert(inserts);
    if (error) throw error;
  }
}

export async function deleteEntityMedia(entityType: EntityKind, entityId: string) {
  const { data: media } = await supabase
    .from("media")
    .select("id, storage_path, image_url")
    .eq("entity_type", entityType)
    .eq("entity_id", entityId);
  const paths = (media ?? [])
    .map((m) => m.storage_path)
    .filter((p): p is string => !!p);
  if (paths.length) {
    await supabase.storage.from("package-images").remove(paths);
  }
  if ((media ?? []).length) {
    await supabase.from("media").delete().eq("entity_type", entityType).eq("entity_id", entityId);
  }
}

export async function deleteSingleMedia(mediaId: string, storagePath: string | null) {
  if (storagePath) await supabase.storage.from("package-images").remove([storagePath]);
  await supabase.from("media").delete().eq("id", mediaId);
}
