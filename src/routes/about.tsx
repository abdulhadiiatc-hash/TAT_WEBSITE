import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/animated";
import { fetchAllSiteDocuments } from "@/lib/site-documents";
import {
  ShieldCheck, Compass, HandshakeIcon, Sparkles, Users, Globe2,
  ArrowRight, CheckCircle2, Award, Plane, Headphones, FileText, Download,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Travels Air Touch — Journeys crafted with care" },
      { name: "description", content: "IATA-accredited travel & ticketing house delivering international tours, Umrah packages and group flights with 20+ years of experience." },
      { property: "og:title", content: "About Travels Air Touch" },
      { property: "og:description", content: "20+ years of trusted travel expertise across tours, Umrah and group flights." },
    ],
  }),
  component: About,
});

const values = [
  { icon: ShieldCheck, label: "Integrity" },
  { icon: Sparkles, label: "Transparency" },
  { icon: Award, label: "Excellence" },
  { icon: HandshakeIcon, label: "Professionalism" },
  { icon: Compass, label: "Ethical Travel" },
  { icon: Users, label: "Commitment" },
  { icon: Globe2, label: "Global Reach" },
  { icon: Headphones, label: "Client Care" },
];

const process = [
  { n: "01", t: "Discovery Call", d: "Understand traveller profile, destinations, dates, budget and preferences." },
  { n: "02", t: "Itinerary Design", d: "Custom-built day-by-day plan with flights, hotels and experiences." },
  { n: "03", t: "Quote & Approval", d: "Transparent pricing — no hidden markups; adjustments until you're happy." },
  { n: "04", t: "Visa & Documents", d: "Complete visa dossier, insurance and Protector paperwork for Umrah." },
  { n: "05", t: "Booking Confirmation", d: "Airline PNRs, hotel vouchers and transfer confirmations issued." },
  { n: "06", t: "Pre-Departure Brief", d: "Detailed travel pack, weather guidance and local etiquette notes." },
  { n: "07", t: "On-Trip Support", d: "24/7 concierge over WhatsApp, in-city coordinators for Umrah." },
  { n: "08", t: "Safe Return", d: "Return transfers, post-trip debrief and loyalty benefits." },
];

const whyUs = [
  { t: "IATA-Accredited Ticketing", d: "Direct GDS access on all major carriers — genuine fares, instant issuance." },
  { t: "Transparent Pricing", d: "No hidden charges. Every quote itemises flights, hotels, visas and transfers." },
  { t: "Compliance-First", d: "Every Umrah mobilisation cleared through the Protector of Emigrants." },
  { t: "24/7 On-Trip Support", d: "A real human on WhatsApp — every day, every hour, wherever you are." },
];

const milestones = [
  { year: "Founded", head: "Travels Air Touch", body: "A boutique travel house founded in Lahore to deliver honest, well-crafted journeys for South-Asian travellers." },
  { year: "IATA Accreditation", head: "Trusted Ticketing Partner", body: "Formal IATA accreditation — direct fare access across every major global carrier and alliance." },
  { year: "Umrah Desk", head: "Government-Approved Umrah Operator", body: "Dedicated pilgrimage desk with Makkah & Madinah in-city coordinators and Ziyarat transfers." },
  { year: "Today", head: "End-to-End Travel Partner", body: "International & domestic tours, Umrah packages and group flights — one accountable team." },
];

function About() {
  return (
    <SiteLayout>
      {/* HERO — light */}
      <section className="relative overflow-hidden bg-background pb-16 pt-24 md:pb-20 md:pt-28">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(900px 400px at 80% -10%, color-mix(in oklab, var(--brand-cyan) 25%, transparent), transparent 60%), radial-gradient(700px 400px at 10% 110%, color-mix(in oklab, var(--brand-navy) 12%, transparent), transparent 55%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="fade-up">
            <span className="pill-badge"><ShieldCheck className="h-3.5 w-3.5 text-[color:var(--brand-cyan)]" /> About Travels Air Touch</span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-[color:var(--brand-navy)] md:text-6xl">
              Journeys crafted with <span className="text-[color:var(--brand-cyan)]">care, honesty & taste</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              An IATA-accredited travel & ticketing house delivering international tours,
              domestic escapes, Umrah packages and group flight allotments — planned by
              specialists who actually travel the routes they sell.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 fade-up">
            {[
              { n: "20+", l: "Years" },
              { n: "10k+", l: "Travellers" },
              { n: "IATA", l: "Accredited" },
            ].map((s) => (
              <div key={s.l} className="soft-card p-6 text-center">
                <p className="font-display text-3xl font-bold text-[color:var(--brand-navy)]">{s.n}</p>
                <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW + mission/vision — DARK */}
      <section className="relative overflow-hidden bg-[color:var(--brand-navy-deep)] py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(700px 340px at 15% 10%, color-mix(in oklab, var(--brand-cyan) 45%, transparent), transparent 60%), radial-gradient(600px 320px at 90% 100%, color-mix(in oklab, var(--brand-cyan) 25%, transparent), transparent 65%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div>
              <p className="eyebrow">Company Overview</p>
              <h2 className="mt-5 font-display text-4xl font-bold md:text-5xl">
                A travel &amp; ticketing house built on trust.
              </h2>
              <p className="mt-6 text-white/80 leading-relaxed">
                <strong className="text-white">Travels Air Touch</strong> is a full-service
                travel and ticketing agency dedicated to crafting reliable, honest and
                genuinely delightful journeys. We specialise in international &amp;
                domestic tours, spiritual Umrah packages and group flight allotments —
                priced transparently and supported end-to-end by real travel specialists.
              </p>
              <p className="mt-4 text-white/70 leading-relaxed">
                From a single family holiday to a full corporate mobilisation of 200
                pilgrims, every mandate follows the same disciplined process — from the
                first discovery call to safe return home.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-cyan">Talk to a specialist <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/tours/international" className="btn-ghost-navy">Explore tours</Link>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-5">
            <Reveal delay={120}>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-cyan)]">Our Mission</p>
                <p className="mt-3 leading-relaxed text-white/85">
                  To deliver ethical, transparent and expertly crafted travel — connecting
                  our clients with unforgettable experiences while treating every booking
                  with the care of our own family's holiday.
                </p>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-cyan)]">Our Vision</p>
                <p className="mt-3 leading-relaxed text-white/85">
                  To become the region's most trusted travel partner — known for
                  professionalism, integrity and long-term relationships with both
                  travellers and airline partners.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CORE VALUES — light */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Core Values</p>
          <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">The principles behind every journey</h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.label} delay={i * 90}>
              <div className="soft-card flex items-center gap-4 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]">
                  <v.icon className="h-5 w-5" />
                </span>
                <p className="font-display text-base font-semibold text-[color:var(--brand-navy)]">{v.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* OUR PROCESS — dark */}
      <section className="relative overflow-hidden bg-[color:var(--brand-navy)] py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(700px 340px at 85% 10%, color-mix(in oklab, var(--brand-cyan) 45%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Our Process</p>
            <h2 className="mt-5 font-display text-4xl font-bold text-white md:text-5xl">An 8-step journey to your journey</h2>
            <p className="mt-4 text-white/70">Every trip follows the same disciplined path — from first idea to safe return.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 90}>
                <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--brand-cyan)]/60">
                  <span className="font-display text-4xl font-bold text-[color:var(--brand-cyan)]">{p.n}</span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US — light */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <div>
              <p className="eyebrow">Compliance &amp; Trust</p>
              <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">Why travellers choose Travels Air Touch</h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Genuine IATA fares, honest advice and a real human on the other end of the
                line — even at 3 AM in a foreign airport. That is what we sell.
              </p>
              <Link to="/contact" className="btn-navy mt-8">Start planning <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {whyUs.map((w, i) => (
              <Reveal key={w.t} delay={i * 120}>
                <div className="soft-card p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[color:var(--brand-navy)]">{w.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MILESTONES — dark */}
      <section className="relative overflow-hidden bg-[color:var(--brand-navy-deep)] py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-35"
          style={{
            background:
              "radial-gradient(600px 320px at 10% 10%, color-mix(in oklab, var(--brand-cyan) 40%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Milestones</p>
            <h2 className="mt-5 font-display text-4xl font-bold text-white md:text-5xl">The Air Touch timeline</h2>
          </div>
          <ol className="relative mx-auto mt-14 max-w-4xl border-l border-white/15 pl-8">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 120} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full border border-[color:var(--brand-cyan)]/60 bg-[color:var(--brand-navy-deep)] text-[0.65rem] font-bold text-[color:var(--brand-cyan)]">
                  {i + 1}
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-cyan)]">{m.year}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{m.head}</h3>
                <p className="mt-2 text-white/75 leading-relaxed">{m.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CREDENTIALS / DOCUMENTS — light */}
      <CredentialsSection />

      {/* CTA — light */}
      <section className="relative overflow-hidden bg-[color:var(--brand-cyan-soft)]">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(700px 340px at 15% 20%, color-mix(in oklab, var(--brand-cyan) 30%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-20 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">Let's plan your next journey together.</h2>
            <p className="mt-4 max-w-xl text-[color:var(--brand-navy)]/70">Tell us the destination and dates — we'll return a tailored itinerary within one business day.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/contact" className="btn-navy justify-center">Send an inquiry <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/tours/international" className="btn-ghost-navy justify-center">Browse tours <Plane className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function CredentialsSection() {
  const [docs, setDocs] = useState<Record<string, { url: string | null; file_name: string | null }>>({});
  useEffect(() => { fetchAllSiteDocuments().then(setDocs); }, []);

  const slots: { key: "iata_license" | "company_profile"; title: string; blurb: string }[] = [
    { key: "iata_license", title: "IATA License", blurb: "Our formal IATA accreditation certificate — direct GDS access on all major carriers." },
    { key: "company_profile", title: "Company Profile", blurb: "Full company profile: services, team, capabilities and case studies." },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center">Credentials</p>
        <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">Official documents</h2>
        <p className="mt-4 text-muted-foreground">Download our licence and company profile.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {slots.map((s) => {
          const doc = docs[s.key];
          const has = !!doc?.url;
          return (
            <Reveal key={s.key}>
              <div className="soft-card flex h-full flex-col gap-4 p-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]">
                    <FileText className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[color:var(--brand-navy)]">{s.title}</h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">PDF Document</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
                <div className="mt-auto">
                  {has ? (
                    <a
                      href={doc!.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={doc!.file_name ?? true}
                      onClick={(e) => {
                        e.preventDefault();
                        window.open(doc!.url!, "_blank", "noopener,noreferrer");
                      }}
                      className="btn-navy"
                    >
                      <Download className="h-4 w-4" /> Download PDF
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 rounded-xl border-2 border-dashed border-[color:var(--brand-navy)]/25 bg-[color:var(--brand-cyan-soft)]/40 px-4 py-3 text-sm text-[color:var(--brand-navy)]/70">
                      <FileText className="h-4 w-4" />
                      PDF placeholder — upload from Admin › Site Assets
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
