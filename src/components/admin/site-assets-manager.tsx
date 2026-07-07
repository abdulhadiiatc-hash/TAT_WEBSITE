import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Upload, ExternalLink, FileText, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import {
  fetchAllSiteDocuments,
  uploadSiteDocument,
  type SiteDocKey,
} from "@/lib/site-documents";

type Slot = {
  key: SiteDocKey;
  label: string;
  accept: string;
  icon: React.ComponentType<{ className?: string }>;
  hint: string;
};

const SLOTS: Slot[] = [
  { key: "logo", label: "Site Logo", accept: "image/*", icon: ImageIcon, hint: "PNG / SVG with transparent background works best." },
  { key: "iata_license", label: "IATA License (PDF)", accept: "application/pdf", icon: FileText, hint: "Uploaded PDF is shown as a download link on the About page." },
  { key: "company_profile", label: "Company Profile (PDF)", accept: "application/pdf", icon: FileText, hint: "Uploaded PDF is shown as a download link on the About page." },
];

export function SiteAssetsManager() {
  const [docs, setDocs] = useState<Record<string, { url: string | null; file_name: string | null }>>({});
  const [busy, setBusy] = useState<SiteDocKey | null>(null);

  async function refresh() {
    setDocs(await fetchAllSiteDocuments());
  }
  useEffect(() => { refresh(); }, []);

  async function onFile(key: SiteDocKey, file: File | null) {
    if (!file) return;
    setBusy(key);
    try {
      await uploadSiteDocument(key, file);
      toast.success(`${key.replace("_", " ")} updated`);
      await refresh();
    } catch (e: any) {
      toast.error(e.message ?? "Upload failed");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Site Assets</h2>
        <p className="text-sm text-muted-foreground">Logo, IATA license and company profile PDF shown across the website.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {SLOTS.map((s) => {
          const doc = docs[s.key];
          const Icon = s.icon;
          return (
            <Card key={s.key} className="flex flex-col gap-3 p-5">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary" />
                <p className="font-medium">{s.label}</p>
              </div>
              <p className="text-xs text-muted-foreground">{s.hint}</p>
              {doc?.url ? (
                <div className="rounded-md border bg-muted/40 p-3 text-sm">
                  <p className="truncate">{doc.file_name ?? "Uploaded"}</p>
                  <a href={doc.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-primary hover:underline">
                    View <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ) : (
                <div className="rounded-md border border-dashed p-3 text-center text-xs text-muted-foreground">
                  No file uploaded yet
                </div>
              )}
              <div className="flex items-center gap-2">
                <Input
                  type="file"
                  accept={s.accept}
                  disabled={busy === s.key}
                  onChange={(e) => onFile(s.key, e.target.files?.[0] ?? null)}
                />
                <Button type="button" variant="outline" size="icon" disabled title="Choose file to upload">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
              {busy === s.key && <p className="text-xs text-muted-foreground">Uploading…</p>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
