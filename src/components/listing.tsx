import { memo, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { resolveMediaUrls } from "@/lib/media";
import { MapPin, Plane, ArrowUpRight } from "lucide-react";

type Item = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  extra?: string | null;
  price: number | null;
  image?: string;
};

export const ListingGrid = memo(function ListingGrid({
  items,
  loading,
  linkPrefix,
  emptyLabel,
  priceLabel = "From",
}: {
  items: Item[];
  loading: boolean;
  linkPrefix: string;
  emptyLabel: string;
  priceLabel?: string;
}) {
  if (loading) {
    return (
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-96 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }
  if (!items.length) {
    return (
      <p className="rounded-2xl border border-dashed border-[color:var(--brand-navy)]/15 p-16 text-center text-muted-foreground">
        {emptyLabel}
      </p>
    );
  }
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <Link key={it.id} to={`${linkPrefix}/${it.slug}`} className="group">
          <article className="soft-card overflow-hidden">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[color:var(--brand-cyan-soft)]">
              {it.image ? (
                <img
                  src={it.image}
                  alt={it.title}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[color:var(--brand-navy)]/40">
                  <Plane className="h-14 w-14 -rotate-45" />
                </div>
              )}
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[color:var(--brand-navy)] shadow-md opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-1">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-semibold text-[color:var(--brand-navy)] line-clamp-1">
                {it.title}
              </h3>
              {it.subtitle && (
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground line-clamp-1">
                  <MapPin className="h-3.5 w-3.5 text-[color:var(--brand-cyan)]" /> {it.subtitle}
                </p>
              )}
              {it.extra && (
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{it.extra}</p>
              )}
              <div className="mt-5 flex items-end justify-between border-t border-[color:var(--brand-navy)]/8 pt-4">
                {it.price != null ? (
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground">{priceLabel}</p>
                    <p className="font-display text-2xl font-bold text-[color:var(--brand-navy)]">
                      PKR {Number(it.price).toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <span className="pill-badge">On request</span>
                )}
                <span className="font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--brand-cyan)]">
                  View →
                </span>
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
});

export function useAttachImages<T extends { id: string }>(
  entity: "tour" | "umrah_package" | "group_ticket",
  rows: T[] | null,
): Map<string, string> {
  const [map, setMap] = useState<Map<string, string>>(new Map());
  useEffect(() => {
    if (!rows || rows.length === 0) { setMap(new Map()); return; }
    (async () => {
      const ids = rows.map((r) => r.id);
      const { data } = await supabase
        .from("media")
        .select("entity_id,image_url,storage_path,sort_order")
        .eq("entity_type", entity)
        .in("entity_id", ids)
        .order("sort_order");
      const first = new Map<string, { image_url: string; storage_path: string | null }>();
      (data ?? []).forEach((m) => { if (!first.has(m.entity_id)) first.set(m.entity_id, m); });
      const arr = Array.from(first.values());
      const urls = await resolveMediaUrls(arr);
      const out = new Map<string, string>();
      Array.from(first.keys()).forEach((k, i) => out.set(k, urls[i]));
      setMap(out);
    })();
  }, [entity, rows]);
  return map;
}

export function PageHeader({
  title,
  subtitle,
  badge,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  badge?: string;
  eyebrow?: string;
}) {
  const heading = eyebrow ?? badge;
  return (
    <section className="hero-surface border-b border-[color:var(--brand-navy)]/8">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        {heading && <p className="eyebrow mb-5">{heading}</p>}
        <h1 className="font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
