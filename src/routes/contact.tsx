import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/animated";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Mail, Phone, MapPin, CheckCircle2, MessageCircle,
  ArrowRight, ShieldCheck, Clock, Award,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import {
  SITE_NAME, EMAIL, PHONE_DISPLAY, PHONE_TEL,
  ADDRESS, MAP_URL, MAP_EMBED_URL, whatsappLink,
} from "@/lib/site-config";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(120),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  query_type: z.enum(["General", "Tour", "Umrah", "Group Ticket"]),
  message: z.string().trim().min(1, "Message required").max(2000),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Travels Air Touch — Talk to a specialist" },
      { name: "description", content: `Reach the ${SITE_NAME} desk in Lahore for tours, Umrah packages and group flights. WhatsApp, phone or email — a real specialist replies within hours.` },
      { property: "og:title", content: "Contact Travels Air Touch" },
      { property: "og:description", content: "Talk to our travel desk about tours, Umrah and group tickets." },
    ],
  }),
  component: Page,
});

function Page() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", query_type: "General", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setSubmitting(true);
    const payload = { ...parsed.data, phone: parsed.data.phone || null };
    const { error } = await supabase.from("inquiries").insert(payload);
    setSubmitting(false);
    if (error) { toast.error(error.message); return; }
    setDone(true);
    setForm({ name: "", email: "", phone: "", query_type: "General", message: "" });
  }

  return (
    <SiteLayout>
      {/* HERO — light */}
      <section className="relative overflow-hidden bg-background pb-14 pt-24 md:pb-16 md:pt-28">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(900px 400px at 80% -10%, color-mix(in oklab, var(--brand-cyan) 25%, transparent), transparent 60%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="fade-up">
            <span className="pill-badge"><MessageCircle className="h-3.5 w-3.5 text-[color:var(--brand-cyan)]" /> Contact · Travel Desk</span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-[color:var(--brand-navy)] md:text-6xl">
              Start a conversation with our <span className="text-[color:var(--brand-cyan)]">travel desk</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              International tours, Umrah packages, group flights and custom itineraries — most
              inquiries receive a personal response within a few working hours.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-cyan">
                <MessageCircle className="h-4 w-4" /> WhatsApp {PHONE_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`} className="btn-ghost-navy">
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 fade-up">
            {[
              { icon: Clock, n: "< 4h", l: "Avg response" },
              { icon: Award, n: "20+ yrs", l: "Industry presence" },
              { icon: ShieldCheck, n: "IATA", l: "Accredited" },
            ].map((s) => (
              <div key={s.l} className="soft-card p-6 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[color:var(--brand-cyan-soft)] text-[color:var(--brand-navy)]">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-display text-2xl font-bold text-[color:var(--brand-navy)]">{s.n}</p>
                <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + CONTACT — dark */}
      <section className="relative overflow-hidden bg-[color:var(--brand-navy-deep)] py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(700px 340px at 15% 10%, color-mix(in oklab, var(--brand-cyan) 45%, transparent), transparent 60%), radial-gradient(600px 320px at 90% 100%, color-mix(in oklab, var(--brand-cyan) 25%, transparent), transparent 65%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="rounded-3xl bg-white p-8 text-[color:var(--brand-navy)] shadow-2xl md:p-10">
              <p className="eyebrow">Send an Inquiry</p>
              <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">Tell us about your trip.</h2>
              <p className="mt-3 text-sm text-muted-foreground">Saved securely to our private desk. We never share your details.</p>

              {done ? (
                <div className="mt-8 rounded-2xl border border-[color:var(--brand-cyan)]/40 bg-[color:var(--brand-cyan-soft)]/50 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[color:var(--brand-cyan)]" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[color:var(--brand-navy)]">Thanks — we got it!</h3>
                  <p className="mt-2 text-muted-foreground">Our travel desk will reach out shortly.</p>
                  <button
                    className="btn-ghost-navy mt-6 mx-auto"
                    onClick={() => setDone(false)}
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input id="name" className="mt-1.5" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required maxLength={120} />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone / WhatsApp *</Label>
                      <Input id="phone" className="mt-1.5" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required maxLength={40} />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" className="mt-1.5" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required maxLength={255} />
                    </div>
                    <div>
                      <Label>Inquiry For</Label>
                      <Select value={form.query_type} onValueChange={(v) => setForm({ ...form, query_type: v })}>
                        <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="General">General</SelectItem>
                          <SelectItem value="Tour">Tour</SelectItem>
                          <SelectItem value="Umrah">Umrah</SelectItem>
                          <SelectItem value="Group Ticket">Group Ticket</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" className="mt-1.5" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required maxLength={2000} placeholder="Destination, dates, travellers, budget…" />
                  </div>
                  <button type="submit" disabled={submitting} className="btn-navy w-full justify-center disabled:opacity-60">
                    {submitting ? "Sending…" : (<>Submit Inquiry <ArrowRight className="h-4 w-4" /></>)}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact info */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <p className="eyebrow">Direct Lines</p>
                <h3 className="mt-4 font-display text-3xl font-bold text-white">Reach the desk directly.</h3>
                <p className="mt-3 text-white/70">Prefer voice or WhatsApp? Every channel below reaches a real specialist.</p>
              </div>
              <div className="grid gap-3">
                <ContactRow
                  href={whatsappLink()}
                  icon={<MessageCircle className="h-5 w-5" />}
                  label="WhatsApp"
                  value={PHONE_DISPLAY}
                />
                <ContactRow
                  href={`tel:${PHONE_TEL}`}
                  icon={<Phone className="h-5 w-5" />}
                  label="Phone"
                  value={PHONE_DISPLAY}
                />
                <ContactRow
                  href={`mailto:${EMAIL}`}
                  icon={<Mail className="h-5 w-5" />}
                  label="Email"
                  value={EMAIL}
                />
                <ContactRow
                  href={MAP_URL}
                  icon={<MapPin className="h-5 w-5" />}
                  label="Office"
                  value={ADDRESS}
                />
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-cyan)]">Travel Desk</p>
                <p className="mt-3 font-display text-lg text-white">{SITE_NAME} · IATA Accredited</p>
                <p className="mt-1 text-sm text-white/60">Operating hours: Mon–Sat, 9am–8pm · 24/7 on-trip support</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP — light */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Visit The Office</p>
          <h2 className="mt-5 font-display text-4xl font-bold text-[color:var(--brand-navy)] md:text-5xl">Find us on the map</h2>
          <p className="mt-4 text-muted-foreground">{ADDRESS}</p>
        </div>
        <div className="mt-10 overflow-hidden rounded-3xl border shadow-lg">
          <iframe
            src={MAP_EMBED_URL}
            title="Travels Air Touch — Office Location"
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="mt-6 text-center">
          <a href={MAP_URL} target="_blank" rel="noreferrer" className="btn-ghost-navy">
            <MapPin className="h-4 w-4" /> Open in Google Maps
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}

function ContactRow({
  href, icon, label, value,
}: { href: string; icon: React.ReactNode; label: string; value: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-start gap-4 rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-[color:var(--brand-cyan)]/60 hover:bg-white/10"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[color:var(--brand-cyan)]/20 text-[color:var(--brand-cyan)]">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/60">{label}</p>
        <p className="mt-1 truncate font-display text-base text-white group-hover:text-[color:var(--brand-cyan)]">{value}</p>
      </div>
    </a>
  );
}
