import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import ScrollFx from "@/components/ScrollFx";

const INK = "#F4EFE6";
const BODY = "#A9B1BC";
const PAPER = "#0A0C0F";
const LINE = "#262C36";
const ACCENT = "#C9A24E";
const CHARCOAL = "#10141B";

const FIELD_LOG = [
  { id: "J-1041", client: "Lakeside Realty", type: "Real Estate", pilot: "R. Chen", status: "In Flight" },
  { id: "J-1040", client: "SkyBridge Dev", type: "Construction", pilot: "A. Reyes", status: "Delivered" },
  { id: "J-1039", client: "Harbor Hotels", type: "Commercial", pilot: "M. Torres", status: "Editing" },
  { id: "J-1038", client: "Peak Real Estate", type: "Real Estate", pilot: "K. Patel", status: "Paid" },
];

const FEATURES = [
  { title: "Every job, quote to delivery", desc: "Open a job, assign a pilot, and watch it move. Everyone on the team sees the same status at the same time." },
  { title: "Your pilot roster, handled", desc: "Part 107 certs, W-9s, availability, and payouts for every pilot you fly, kept in one place instead of five spreadsheets." },
  { title: "Invoices that go out on their own", desc: "Bill straight from the job, collect through Stripe, and let it sync to QuickBooks without you touching it twice." },
  { title: "Your clients, on a map", desc: "See every client plotted where they actually are, then build the day's route with one click." },
  { title: "Compliance without the shoebox", desc: "FAA certs, Part 107 waivers, and insurance documents tracked, with 1099-NEC reports generated when tax season lands." },
  { title: "Numbers you will actually read", desc: "Revenue trends, where your leads come from, win rate by channel, and quarterly summaries you can export as CSV." },
  { title: "Leads in, quotes out", desc: "A public quote form feeds a simple pipeline board, so a new lead turns into a paying client in seconds, not days." },
  { title: "Portals for clients and pilots", desc: "Clients track jobs, pay invoices, and download deliverables themselves. Pilots see their own work. Nobody has to call you." },
];

const FLOW = [
  { step: "Quote", desc: "A request lands from your public quote form and becomes a lead on your board." },
  { step: "Fly", desc: "You assign a pilot, who sees the job, the site, and the shot list in their portal." },
  { step: "Deliver", desc: "Files go to the client portal, where the client reviews and downloads them." },
  { step: "Paid", desc: "The invoice is already out through Stripe. At year end, the 1099s write themselves." },
];

const TESTIMONIALS = [
  { name: "Marcus T.", role: "Solo Part 107 Pilot", text: "Cut my admin time in half. I quote, invoice, and get paid without ever opening a spreadsheet." },
  { name: "Desert Sky Aerial", role: "10-pilot Regional Network", text: "Pilot dispatch and compliance tracking alone is worth every dollar. 1099 season is now a 20-minute task." },
  { name: "Apex Drone Solutions", role: "Commercial Real Estate Imaging", text: "Clients love the portal. They check progress, download deliverables, and pay invoices without calling us." },
];

const TIERS = [
  { title: "Solo Operators", lines: ["Job tracking and invoicing", "Client portal", "Compliance docs", "1099 readiness"] },
  { title: "Regional Networks", lines: ["Multi-pilot dispatch", "Lead pipeline and quotes", "Analytics dashboard", "Full white-label"] },
  { title: "Enterprise Fleets", lines: ["Territory management", "QuickBooks sync", "API access", "Custom subdomain portal"] },
];

export default function LandingPage() {
  return (
    <div style={{ background: PAPER, color: BODY, fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>
      <div className="lux-progress" aria-hidden><div className="lux-progress-fill" /></div>

      {/* Top bar */}
      <header style={{ borderBottom: `1px solid ${LINE}`, background: PAPER, position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(1rem,4vw,2.5rem)", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, background: ACCENT, color: "#181206", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, borderRadius: 4 }}>N</div>
            <div style={{ lineHeight: 1.1 }}>
              <span style={{ fontWeight: 800, fontSize: 16, color: INK }}>NyxAerial</span>
              <span style={{ fontSize: 12, color: BODY, marginLeft: 7 }}>by NyxCollective</span>
            </div>
          </div>
          <nav style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Link href="/pricing" style={{ fontSize: 14, fontWeight: 500, padding: "8px 14px", color: BODY, textDecoration: "none" }}>Pricing</Link>
            <Link href="/quote" style={{ fontSize: 14, fontWeight: 500, padding: "8px 14px", color: BODY, textDecoration: "none" }}>Get a Quote</Link>
            <Link href="/login" style={{ fontSize: 14, fontWeight: 600, padding: "8px 14px", color: INK, textDecoration: "none" }}>Sign In</Link>
            <Link className="lux-btn" href="/signup" style={{ fontSize: 14, fontWeight: 700, padding: "9px 18px", background: ACCENT, color: "#181206", textDecoration: "none", borderRadius: 4 }}>Request Access</Link>
          </nav>
        </div>
      </header>

      {/* Hero: full-bleed aerial photo, copy panel low-left */}
      <section style={{ position: "relative", minHeight: "86vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <img className="lux-kenburns" src="/images/hero-neighborhood.jpg" alt="Aerial view of a housing subdivision" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div className="lux-heroglow" aria-hidden />
        <div style={{ position: "relative", width: "100%", maxWidth: 1240, margin: "0 auto", padding: "clamp(2rem,5vw,4rem) clamp(1rem,4vw,2.5rem)" }}>
          <div className="lux-rise lux-stagger" style={{ background: CHARCOAL, color: "#F3EFE7", maxWidth: 620, padding: "clamp(1.75rem,4vw,2.75rem)", border: "1px solid rgba(201,162,78,0.35)" }}>
            <p className="lux-shimmer" style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.18em", color: "#E3C078", margin: "0 0 18px" }}>FOR FAA PART 107 DRONE OPERATORS</p>
            <h1 style={{ fontSize: "clamp(2.2rem,4.6vw,3.6rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", margin: "0 0 18px", color: "#F4EFE6" }}>
              The office for people who work in the sky.
            </h1>
            <p style={{ fontSize: "clamp(1rem,1.6vw,1.13rem)", lineHeight: 1.7, margin: "0 0 28px", color: "rgba(243,239,231,0.82)" }}>
              NyxAerial runs the ground side of your drone business: jobs, pilots, compliance, and invoices. The only thing on your mind at takeoff is the flight.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <Link className="lux-btn" href="/signup" style={{ display: "inline-flex", alignItems: "center", gap: 9, background: ACCENT, color: "#181206", fontWeight: 700, fontSize: 15, padding: "13px 26px", borderRadius: 4, textDecoration: "none" }}>
                Request Access <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
              <Link href="/pricing" style={{ display: "inline-flex", alignItems: "center", fontWeight: 600, fontSize: 15, padding: "13px 26px", borderRadius: 4, color: "#fff", border: "1px solid rgba(255,255,255,0.45)", textDecoration: "none" }}>
                See Pricing
              </Link>
            </div>
            <p style={{ fontSize: 13, margin: "22px 0 0", color: "rgba(243,239,231,0.6)" }}>
              Admin, pilot, and client portals. Your account is live within 24 hours of your request.
            </p>
          </div>
        </div>
      </section>

      {/* Field log */}
      <section data-reveal style={{ background: "#12161E", borderBottom: `1px solid ${LINE}` }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(2.5rem,5vw,4rem) clamp(1rem,4vw,2.5rem)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", color: ACCENT, margin: 0 }}>FROM THE FIELD LOG</h2>
            <p style={{ fontSize: 13, color: BODY, margin: 0 }}>A working Tuesday, as NyxAerial sees it.</p>
          </div>
          <div>
            {FIELD_LOG.map((j) => (
              <div className="lux-fieldlog-row" key={j.id} style={{ display: "grid", gridTemplateColumns: "76px 1.4fr 1fr 1fr auto", gap: 16, alignItems: "center", padding: "15px 0", borderTop: `1px solid ${LINE}` }}>
                <span style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, color: ACCENT }}>{j.id}</span>
                <span style={{ fontSize: 15, fontWeight: 600, color: INK }}>{j.client}</span>
                <span style={{ fontSize: 14 }}>{j.type}</span>
                <span style={{ fontSize: 14 }}>{j.pilot}</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: INK, display: "inline-flex", alignItems: "center", gap: 7 }}>{j.status === "In Flight" && <span className="lux-pulse" aria-hidden />}{j.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features: editorial numbered list */}
      <section data-reveal style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(3.5rem,7vw,6rem) clamp(1rem,4vw,2.5rem)" }}>
        <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", color: ACCENT, margin: "0 0 14px" }}>01 - THE PLATFORM</p>
        <h2 style={{ fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.12, color: INK, margin: "0 0 18px", maxWidth: 720 }}>
          Paperwork before propellers. Handled.
        </h2>
        <p style={{ fontSize: 16, lineHeight: 1.7, maxWidth: 620, margin: "0 0 20px" }}>
          This is not a general-purpose CRM bent into shape for drones. Every piece of it was built for Part 107 aerial work, and it shows in the parts you touch every day.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", columnGap: 56 }}>
          {FEATURES.map((f) => (
            <div className="lux-feat" key={f.title} style={{ padding: "22px 0", borderTop: `1px solid ${LINE}` }}>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: INK, margin: "0 0 8px" }}>{f.title}</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flow: quote to paid */}
      <section data-reveal style={{ background: "#12161E", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(3.5rem,7vw,5.5rem) clamp(1rem,4vw,2.5rem)" }}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", color: ACCENT, margin: "0 0 14px" }}>02 - HOW A JOB MOVES</p>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.12, color: INK, margin: "0 0 40px" }}>
            Quote to paid, without the group text.
          </h2>
          <div className="lux-route" aria-hidden style={{ margin: "-14px 0 38px" }}><span className="lux-route-dot" /></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 36 }}>
            {FLOW.map((s, i) => (
              <div key={s.step}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 30, fontWeight: 900, color: ACCENT, lineHeight: 1 }}>{s.step}</span>
                  {i < FLOW.length - 1 && <ArrowRight style={{ width: 18, height: 18, color: BODY }} />}
                </div>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, marginTop: 36, color: BODY }}>
            Most operators are set up the same afternoon: roster in, certs uploaded, rates set, first job dispatched.
          </p>
        </div>
      </section>

      {/* Testimonials: pull quotes */}
      <section data-reveal style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(3.5rem,7vw,6rem) clamp(1rem,4vw,2.5rem)" }}>
        <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", color: ACCENT, margin: "0 0 14px" }}>03 - FROM OPERATORS</p>
        <h2 style={{ fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.12, color: INK, margin: "0 0 16px" }}>
          Word from the field.
        </h2>
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} style={{ margin: 0, padding: "34px 0", borderTop: `1px solid ${LINE}` }}>
            <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star className="lux-star" key={i} style={{ width: 15, height: 15, fill: ACCENT, color: ACCENT, animationDelay: `${i * 0.18}s` }} />
              ))}
            </div>
            <blockquote style={{ fontSize: "clamp(1.25rem,2.4vw,1.6rem)", fontWeight: 600, lineHeight: 1.45, color: INK, margin: "0 0 18px" }}>
              &ldquo;{t.text}&rdquo;
            </blockquote>
            <figcaption style={{ fontSize: 14 }}>
              <span style={{ fontWeight: 700, color: INK }}>{t.name}</span>
              <span style={{ color: BODY }}> - {t.role}</span>
            </figcaption>
          </figure>
        ))}
      </section>

      {/* Who it is for */}
      <section data-reveal style={{ background: "#12161E", borderTop: `1px solid ${LINE}` }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(3.5rem,7vw,5.5rem) clamp(1rem,4vw,2.5rem)" }}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", color: ACCENT, margin: "0 0 14px" }}>04 - WHO IT IS FOR</p>
          <h2 style={{ fontSize: "clamp(1.9rem,4vw,3rem)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.12, color: INK, margin: "0 0 14px" }}>
            One pilot or a whole fleet.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, maxWidth: 560, margin: "0 0 36px" }}>
            From solo Part 107 operators to enterprise fleets, NyxAerial scales with the size of your operation.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 40 }}>
            {TIERS.map((t) => (
              <div className="lux-shine" key={t.title} style={{ borderTop: `2px solid ${INK}`, paddingTop: 18 }}>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: INK, margin: "0 0 14px" }}>{t.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {t.lines.map((l) => (
                    <li key={l} style={{ fontSize: 14.5, padding: "7px 0", borderTop: `1px solid ${LINE}` }}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 15, marginTop: 36 }}>
            <Link href="/pricing" style={{ color: ACCENT, fontWeight: 700, textDecoration: "none" }}>
              See plans and pricing <ArrowRight style={{ width: 15, height: 15, verticalAlign: "middle" }} />
            </Link>
          </p>
        </div>
      </section>

      {/* CTA over desert photo */}
      <section data-reveal>
        <img className="lux-kenburns" src="/images/cta-desert.jpg" alt="Aerial view of desert survey land" style={{ display: "block", width: "100%", height: 220, objectFit: "cover" }} />
        <div style={{ background: CHARCOAL, color: "#F3EFE7" }}>
          <div className="lux-glow" style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(3rem,6vw,4.5rem) clamp(1rem,4vw,2.5rem)", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(1.9rem,4vw,2.8rem)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.15, color: "#F4EFE6", margin: "0 0 16px" }}>
              Spend less time at the desk. More time in the air.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(243,239,231,0.75)", maxWidth: 520, margin: "0 auto 32px" }}>
              Send a request and your account is live within 24 hours, with your roster and rates already in it.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link className="lux-btn" href="/signup" style={{ display: "inline-flex", alignItems: "center", gap: 9, background: ACCENT, color: "#181206", fontWeight: 700, fontSize: 15, padding: "13px 28px", borderRadius: 4, textDecoration: "none" }}>
                Request Access <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
              <Link href="/pricing" style={{ display: "inline-flex", alignItems: "center", fontWeight: 600, fontSize: 15, padding: "13px 28px", borderRadius: 4, color: "#fff", border: "1px solid rgba(255,255,255,0.45)", textDecoration: "none" }}>
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: CHARCOAL, borderTop: "1px solid rgba(255,255,255,0.12)", color: "rgba(243,239,231,0.55)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "28px clamp(1rem,4vw,2.5rem)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13 }}>
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} NyxCollective LLC. All rights reserved. NyxAerial is a trademark of NyxCollective LLC.</p>
          <p style={{ margin: 0, display: "flex", gap: 18 }}>
            <Link href="/pricing" style={{ color: "inherit", textDecoration: "none" }}>Pricing</Link>
            <Link href="/quote" style={{ color: "inherit", textDecoration: "none" }}>Get a Quote</Link>
            <Link href="/privacy" style={{ color: "inherit", textDecoration: "none" }}>Privacy</Link>
            <Link href="/terms" style={{ color: "inherit", textDecoration: "none" }}>Terms</Link>
            <Link href="/login" style={{ color: "inherit", textDecoration: "none" }}>Sign In</Link>
            <a href="https://nyxcollective.com" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>nyxcollective.com</a>
          </p>
        </div>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(1rem,4vw,2.5rem) 24px", fontSize: 11.5, color: "rgba(243,239,231,0.35)" }}>
          <p style={{ margin: 0 }}>Photos: construction aerial, City of Cologne open data (dl-de/by-2-0), via Wikimedia Commons; desert aerial, ESO (CC BY 4.0), via Wikimedia Commons; subdivision aerial, CC0, via Wikimedia Commons.</p>
        </div>
      </footer>
      <div className="lux-grain" aria-hidden />
      <ScrollFx />
    </div>
  );
}
