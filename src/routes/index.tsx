import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal, Counter } from "@/components/animated";
import { supabase } from "@/integrations/supabase/client";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site-config";
import {
  Plane, MapPin, Calendar, ArrowRight, Globe2, Mountain, Moon, Ticket,
  ShieldCheck, Headphones, BadgeCheck, ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travels Air Touch — Tours, Umrah & Group Flights" },
      { name: "description", content: "Curated international and domestic tours, Umrah packages and group flight deals. Plan your next journey with Travels Air Touch." },
      { property: "og:title", content: "Travels Air Touch" },
      { property: "og:description", content: "Curated tours, Umrah packages and group flight deals." },
    ],
  }),
  component: Home,
});

type Featured = {
  kind: "tour" | "umrah_package" | "group_ticket";
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  price: number | null;
  image?: string;
};

const HERO_SLIDES = [
  // International tours — Santorini / Europe
  "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1920&q=80&auto=format&fit=crop",
  // Domestic tours — northern mountain valleys
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80&auto=format&fit=crop",
  // Umrah — Masjid al-Haram / Kaaba
  "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1920&q=80&auto=format&fit=crop",
  // Group tickets — aircraft on runway
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80&auto=format&fit=crop",
  // Domestic / adventure — desert dunes
  "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=80&auto=format&fit=crop",
];

function Home() {
  const [items, setItems] = useState<Featured[]>([]);
  const [loading, setLoading] = useState(true);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    (async () => {
      const [t, u, g] = await Promise.all([
        supabase.from("tours").select("id,slug,title,destination,price").eq("featured", true).eq("status", "active").limit(6),
        supabase.from("umrah_packages").select("id,slug,package_name,departure_date,price").eq("featured", true).eq("status", "active").limit(6),
        supabase.from("group_tickets").select("id,slug,airline,origin,destination,departure_date,price").eq("featured", true).eq("status", "active").limit(6),
      ]);
      const featured: Featured[] = [
        ...(t.data ?? []).map((r) => ({ kind: "tour" as const, id: r.id, slug: r.slug, title: r.title, subtitle: r.destination ?? "Tour", price: r.price })),
        ...(u.data ?? []).map((r) => ({ kind: "umrah_package" as const, id: r.id, slug: r.slug, title: r.package_name, subtitle: r.departure_date ? `Departs ${r.departure_date}` : "Umrah Package", price: r.price })),
        ...(g.data ?? []).map((r) => ({ kind: "group_ticket" as const, id: r.id, slug: r.slug, title: `${r.airline} — ${r.origin} → ${r.destination}`, subtitle: r.departure_date ? `Departs ${r.departure_date}` : "Group Ticket", price: r.price })),
      ];
      const ids = featured.map((f) => f.id);
      if (ids.length) {
        const { data: media } = await supabase.from("media").select("entity_type,entity_id,image_url,storage_path").in("entity_id", ids).order("sort_order");
        const { resolveMediaUrls } = await import("@/lib/media");
        const first = new Map<string, { image_url: string; storage_path: string | null }>();
        (media ?? []).forEach((m) => { if (!first.has(m.entity_id)) first.set(m.entity_id, m); });
        const arr = Array.from(first.values());
        const urls = await resolveMediaUrls(arr);
        const keyToUrl = new Map<string, string>();
        Array.from(first.keys()).forEach((k, i) => keyToUrl.set(k, urls[i]));
        featured.forEach((f) => { f.image = keyToUrl.get(f.id); });
      }
      setItems(featured);
      setLoading(false);
    })();
  }, []);

  const services = [
    { to: "/tours/international", icon: Globe2, title: "International Tours", desc: "Curated multi-country escapes across Europe, Asia and beyond.", back: "From Türkiye to Thailand — visas, flights, hotels & guided experiences handled end-to-end.", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80&auto=format&fit=crop" },
    { to: "/tours/domestic", icon: Mountain, title: "Domestic Tours", desc: "Hidden gems and iconic landmarks close to home.", back: "Northern valleys, coastal escapes and heritage circuits — curated for every travel style.", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80&auto=format&fit=crop" },
    { to: "/umrah", icon: Moon, title: "Umrah Packages", desc: "Spiritual journeys with premium hotels near the Haram.", back: "Economy to VIP packages with visa, Ziyarat transfers and 24/7 in-city support.", img: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1200&q=80&auto=format&fit=crop" },
    { to: "/group-tickets", icon: Ticket, title: "Group Tickets", desc: "Discounted group flight allotments on trusted carriers.", back: "Confirmed block seats on major airlines — perfect for families, corporates and student groups.", img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80&auto=format&fit=crop" },
  ];

  const stats: Array<{ value: number; suffix: string; label: string; back: string; img: string; static?: string }> = [
    { value: 20, suffix: "+", label: "Years in travel", back: "Two decades of trusted travel expertise.", img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80&auto=format&fit=crop" },
    { value: 10000, suffix: "+", label: "Happy travellers", back: "Repeat clients across five continents.", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80&auto=format&fit=crop" },
    { value: 25, suffix: "+", label: "Destinations", back: "Curated worldwide destinations, growing every season.", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80&auto=format&fit=crop" },
    { value: 0, suffix: "", label: "Support", back: "Round-the-clock on-trip assistance, wherever you are.", static: "24/7", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80&auto=format&fit=crop" },
  ];

  return (
    <SiteLayout>
      {/* HERO with sliding-track background (matches airtouchpk mechanic) */}
      <section className="relative overflow-hidden border-b border-[color:var(--brand-navy)]/8 bg-background pb-20 pt-24 md:pb-28 md:pt-32">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 flex h-full opacity-100 will-change-transform"
            style={{
              width: `${HERO_SLIDES.length * 100}%`,
              transform: `translate3d(-${(100 / HERO_SLIDES.length) * slide}%, 0, 0)`,
              transition: "transform 1400ms cubic-bezier(0.65, 0, 0.35, 1)",
            }}
          >
            {HERO_SLIDES.map((src) => (
              <div
                key={src}
                className="h-full bg-cover bg-center"
                style={{ width: `${100 / HERO_SLIDES.length}%`, backgroundImage: `url(${src})` }}
              />
            ))}
          </div>
          {/* Light wash to keep navy text legible over any slide */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/60 to-white/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/30 to-transparent" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-center fade-up">
            <span className="pill-badge w-fit">
              <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--brand-cyan)]" /> IATA Accredited Company
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-[color:var(--brand-navy)] md:text-6xl lg:text-7xl">
              Journeys crafted for the <span className="text-[color:var(--brand-cyan)]">curious traveller</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Handpicked international &amp; domestic tours, spiritual Umrah packages and
              unbeatable group flight deals — planned, priced and supported by real
              travel specialists.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/tours/international" className="btn-navy">
                Explore Tours <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost-navy">
                Talk to an expert
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${i === slide ? "w-8 bg-[color:var(--brand-cyan)]" : "w-4 bg-[color:var(--brand-navy)]/20"}`}
                />
              ))}
            </div>
          </div>

          <div className="soft-card relative flex flex-col justify-between p-8 lg:p-10 fade-up">
            <div>
              <span className="pill-badge">Travel Desk</span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[color:var(--brand-navy)]">
                Plan your next trip, fast.
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Share your destination, dates and travellers — we return with a tailored
                itinerary and indicative pricing within 24 hours.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Custom multi-city itineraries", "Group & corporate fares", "Umrah with visa & transfers", "Emergency 24/7 support"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[color:var(--brand-navy)]/80">
                    <BadgeCheck className="h-4 w-4 text-[color:var(--brand-cyan)]" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 space-y-3">
              <Link to="/contact" className="btn-cyan w-full justify-center">
                Message the Travel Desk <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES with flip cards — DARK section */}
      <section className="relative overflow-hidden bg-[color:var(--brand-navy-deep)] py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(700px 340px at 15% 10%, color-mix(in oklab, var(--brand-cyan) 45%, transparent), transparent 60%), radial-gradient(600px 320px at 90% 100%, color-mix(in oklab, var(--brand-cyan) 25%, transparent), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">Core Travel Services</p>
            <h2 className="mt-5 font-display text-4xl font-bold text-white md:text-5xl">
              One accountable partner for every journey
            </h2>
            <p className="mt-5 text-white/75">
              Hover a card to see how we deliver each service — from pilgrimage to leisure and group mobilisations.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.to} delay={i * 120}>
                <div className="flip-card h-52 md:h-56">
                  <div className="flip-card-inner">
                    <div className="flip-face soft-card flex flex-col p-7">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]">
                        <s.icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-6 font-display text-lg font-semibold text-[color:var(--brand-navy)]">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                      <span className="mt-auto inline-flex items-center gap-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--brand-cyan)]">
                        Hover to flip <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="flip-face flip-face-back relative flex flex-col justify-between p-7 text-white">
                      <img src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--brand-navy) 82%, transparent), color-mix(in oklab, var(--brand-navy-deep) 70%, transparent))" }} />
                      <div className="relative">
                        <h3 className="font-display text-lg font-semibold drop-shadow">{s.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/90">{s.back}</p>
                      </div>
                      <Link to={s.to} className="btn-cyan relative justify-center">
                        Explore <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-[color:var(--brand-cyan-soft)]/40 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Featured This Season</p>
              <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">
                Hand-selected journeys
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                A curated snapshot of tours, packages and group fares our travel specialists are booking right now.
              </p>
            </div>
            <Link to="/tours/international" className="btn-ghost-navy">
              View all tours <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            {loading ? (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-96 animate-pulse rounded-2xl bg-white/60" />
                ))}
              </div>
            ) : items.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-[color:var(--brand-navy)]/15 bg-white p-16 text-center text-muted-foreground">
                No featured items yet — add some from the admin panel.
              </p>
            ) : (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((it) => (
                  <FeaturedCard key={`${it.kind}-${it.id}`} item={it} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* GLOBAL FOOTPRINTS - flip stats — DARK section */}
      <section className="relative overflow-hidden bg-[color:var(--brand-navy)] py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-35"
          style={{
            background:
              "radial-gradient(600px 320px at 80% 10%, color-mix(in oklab, var(--brand-cyan) 45%, transparent), transparent 60%), radial-gradient(500px 300px at 10% 90%, color-mix(in oklab, var(--brand-cyan) 25%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Global Footprints</p>
            <h2 className="mt-5 font-display text-4xl font-bold text-white md:text-5xl">
              Numbers behind the journeys
            </h2>
            <p className="mt-4 text-white/70">Two decades of trusted service across continents.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 140}>
                <div className="flip-card h-52">
                  <div className="flip-card-inner">
                    <div className="flip-face soft-card flex flex-col items-center justify-center p-8 text-center">
                      <p className="font-display text-5xl font-bold text-[color:var(--brand-navy)]">
                        {s.static ? s.static : <Counter end={s.value} suffix={s.suffix} />}
                      </p>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">{s.label}</p>
                    </div>
                    <div className="flip-face flip-face-back relative flex flex-col items-center justify-center p-8 text-center text-white">
                      <img src={s.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--brand-cyan) 70%, transparent), color-mix(in oklab, var(--brand-navy) 85%, transparent))" }} />
                      <p className="relative font-display text-base leading-relaxed drop-shadow">{s.back}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — LIGHT section */}
      <section className="relative overflow-hidden bg-[color:var(--brand-cyan-soft)]">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(700px 340px at 15% 20%, color-mix(in oklab, var(--brand-cyan) 30%, transparent), transparent 60%), radial-gradient(600px 320px at 90% 90%, color-mix(in oklab, var(--brand-navy) 15%, transparent), transparent 60%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">Begin the Conversation</p>
            <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">
              Tell us where you want to go — we'll take it from there.
            </h2>
            <p className="mt-5 max-w-xl text-[color:var(--brand-navy)]/70">
              Share the destination, dates and group size. Our travel specialists respond
              within one business day with a tailored plan and clear pricing.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/contact" className="btn-navy justify-center">
              Send an Inquiry <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 text-sm text-[color:var(--brand-navy)]/75 hover:text-[color:var(--brand-navy)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[color:var(--brand-navy)] shadow-sm">
                <Headphones className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--brand-navy)]/55">Call us</p>
                <p className="font-display text-lg text-[color:var(--brand-navy)]">{PHONE_DISPLAY}</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function FeaturedCard({ item }: { item: Featured }) {
  const linkTo =
    item.kind === "tour" ? `/tours/${item.slug}` :
    item.kind === "umrah_package" ? `/umrah/${item.slug}` :
    `/group-tickets/${item.slug}`;
  const label = item.kind === "tour" ? "Tour" : item.kind === "umrah_package" ? "Umrah" : "Group Flight";
  return (
    <Link to={linkTo} className="group">
      <article className="soft-card overflow-hidden">
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-[color:var(--brand-cyan-soft)]">
          {item.image ? (
            <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
          ) : (
            <div className="flex h-full items-center justify-center text-[color:var(--brand-navy)]/40">
              <Plane className="h-14 w-14 -rotate-45" />
            </div>
          )}
          <span className="absolute left-4 top-4 pill-badge bg-white/90">{label}</span>
        </div>
        <div className="p-6">
          <h3 className="font-display text-lg font-semibold text-[color:var(--brand-navy)] line-clamp-1">{item.title}</h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground line-clamp-1">
            {item.kind === "group_ticket" ? <Calendar className="h-3.5 w-3.5 text-[color:var(--brand-cyan)]" /> : <MapPin className="h-3.5 w-3.5 text-[color:var(--brand-cyan)]" />}
            {item.subtitle}
          </p>
          <div className="mt-5 flex items-end justify-between border-t border-[color:var(--brand-navy)]/8 pt-4">
            {item.price != null ? (
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground">From</p>
                <p className="font-display text-2xl font-bold text-[color:var(--brand-navy)]">PKR {Number(item.price).toLocaleString()}</p>
              </div>
            ) : (
              <span className="pill-badge">On request</span>
            )}
            <span className="font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--brand-cyan)]">View →</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
