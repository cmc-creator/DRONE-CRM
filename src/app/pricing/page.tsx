import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import ScrollFx from "@/components/ScrollFx";

const INK = "#F4EFE6";
const BODY = "#A9B1BC";
const PAPER = "#0A0C0F";
const LINE = "#262C36";
const ACCENT = "#C9A24E";
const CHARCOAL = "#10141B";

const TIERS = [
  {
    name: "Solo",
    price: "$49",
    period: "/mo",
    tagline: "For independent FAA Part 107 pilots",
    popular: false,
    features: [
      "1 admin user + 1 pilot portal",
      "Job creation and lifecycle tracking",
      "Client portal (up to 5 clients)",
      "Invoice generation + Stripe payments",
      "Compliance document tracking",
      "Email notifications (job, invoice, compliance)",
      "Public job tracking link",
      "NyxAerial badge in footer",
    ],
    cta: "Get Started",
    ctaHref: "mailto:ops@nyxaerial.com?subject=NyxAerial Solo Plan",
  },
  {
    name: "Network",
    price: "$149",
    period: "/mo",
    tagline: "For regional networks of 2-15 pilots",
    popular: true,
    features: [
      "Everything in Solo",
      "Unlimited pilots + client portals",
      "Lead pipeline + public quote intake form",
      "Contracts + Adobe Sign e-signature",
      "Google Drive integration",
      "Analytics dashboard",
      "Volo AI assistant",
      "Overdue lead follow-up automation",
      "Full white-label: your logo, brand colors, and NyxAerial badge removed",
    ],
    cta: "Start Free Trial",
    ctaHref: "mailto:ops@nyxaerial.com?subject=NyxAerial Network Plan",
  },
  {
    name: "Enterprise",
    price: "$399",
    period: "/mo",
    tagline: "For large fleets and national operators",
    popular: false,
    features: [
      "Everything in Network",
      "Multi-location territory management",
      "QuickBooks live sync",
      "Custom subdomain (portal.yourdomain.com)",
      "API access for custom integrations",
      "Priority support + onboarding call",
      "Custom contract templates",
      "Dedicated deployment",
    ],
    cta: "Contact Sales",
    ctaHref: "mailto:ops@nyxaerial.com?subject=NyxAerial Enterprise Plan",
  },
];

const ADD_ONS = [
  { name: "Extra pilot seats (Solo)", price: "$10 / pilot / mo" },
  { name: "SMS notifications (Twilio)", price: "$19 / mo" },
  { name: "Dedicated onboarding session", price: "$299 one-time" },
  { name: "White-label setup and deploy", price: "$500 - $1,500 one-time" },
  { name: "Custom feature build", price: "Scoped quote" },
];

const USE_CASES = [
  { type: "Solo Part 107 Pilot", desc: "Track jobs, bill clients, and stay compliant, all from your phone." },
  { type: "Regional Drone Network", desc: "Dispatch multiple pilots, manage territories, track payouts." },
  { type: "Aerial Photography Studio", desc: "Client delivery portal, contracts, and Stripe billing." },
  { type: "Drone Inspection Company", desc: "Compliance docs, job lifecycle, report delivery." },
  { type: "Real Estate Media Company", desc: "Client self-service portal, quote intake, automated reminders." },
  { type: "Nationwide Fleet Operator", desc: "Full multi-portal platform with separate admin, pilot, and client roles." },
];

const FAQS = [
  { q: "Can I try it before committing?", a: "Yes. Request a demo instance and we will spin up a seeded environment so you can click through every feature before any payment." },
  { q: "Do I need to be a developer to set it up?", a: "No. White-label setup is handled by NyxAerial. We configure your branding, connect your domain, and hand you the keys." },
  { q: "What does white-label actually mean?", a: "Your company name, logo, colors, and domain. Zero NyxAerial branding visible to your clients or pilots, unless you want it." },
  { q: "Can I switch tiers later?", a: "Yes, at any time. Upgrades are prorated. No contracts required on monthly plans." },
  { q: "Is the data mine?", a: "Completely. Your Neon PostgreSQL database is yours. Export everything as CSV at any time from the built-in export tools." },
];

export default function PricingPage() {
  return (
    <div style={{ background: PAPER, color: BODY, fontFamily: "Inter, system-ui, -apple-system, sans-serif", minHeight: "100vh" }}>

      {/* Header */}
      <header style={{ borderBottom: `1px solid ${LINE}`, background: PAPER }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 clamp(1rem,4vw,2rem)", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 34, height: 34, background: ACCENT, color: "#181206", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, borderRadius: 4 }}>N</div>
            <span style={{ fontWeight: 800, fontSize: 16, color: INK }}>NyxAerial</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Link href="/quote" style={{ fontSize: 14, fontWeight: 500, padding: "8px 14px", color: BODY, textDecoration: "none" }}>Get a Quote</Link>
            <Link className="lux-btn" href="/login" style={{ fontSize: 14, fontWeight: 700, padding: "9px 18px", background: ACCENT, color: "#181206", textDecoration: "none", borderRadius: 4 }}>Log In</Link>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1120, margin: "0 auto", padding: "clamp(3rem,6vw,5rem) clamp(1rem,4vw,2rem) 0" }}>

        {/* Hero */}
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.18em", color: ACCENT, margin: "0 0 16px" }}>PRICING</p>
          <h1 style={{ fontSize: "clamp(2.1rem,4.5vw,3.4rem)", fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.08, color: INK, margin: "0 0 18px" }}>
            Priced the way operators think: by the month, out in the open.
          </h1>
          <p style={{ fontSize: 16.5, lineHeight: 1.7, margin: "0 0 12px" }}>
            Three plans for drone service businesses, white-label ready from day one. Run it under your own brand, for any size of operation.
          </p>
          <p style={{ fontSize: 14, color: ACCENT, fontWeight: 600, margin: 0 }}>
            Annual plans: 2 months free (pay for 10, get 12).
          </p>
        </div>

        {/* Tiers: editorial columns */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 0, borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, marginBottom: 72 }}>
          {TIERS.map((tier) => (
            <div className="lux-lift" key={tier.name} style={{ padding: "34px 30px 38px", borderLeft: `1px solid ${LINE}`, borderTop: tier.popular ? `3px solid ${ACCENT}` : "3px solid transparent", background: tier.popular ? "#12161E" : "transparent", display: "flex", flexDirection: "column" }}>
              {tier.popular && (
                <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", color: ACCENT, margin: "0 0 10px" }}>MOST POPULAR</p>
              )}
              <h2 style={{ fontSize: 20, fontWeight: 800, color: INK, margin: "0 0 6px" }}>{tier.name}</h2>
              <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginBottom: 6 }}>
                <span style={{ fontSize: 44, fontWeight: 900, letterSpacing: "-0.02em", color: INK, lineHeight: 1 }}>{tier.price}</span>
                <span style={{ fontSize: 15, color: BODY }}>{tier.period}</span>
              </div>
              <p style={{ fontSize: 14, margin: "0 0 24px" }}>{tier.tagline}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 30px", flex: 1 }}>
                {tier.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 10, fontSize: 14, lineHeight: 1.55, padding: "6px 0", color: BODY }}>
                    <Check style={{ width: 16, height: 16, color: ACCENT, flexShrink: 0, marginTop: 2 }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href={tier.ctaHref} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px 20px", borderRadius: 4, fontWeight: 700, fontSize: 14, textDecoration: "none", background: tier.popular ? ACCENT : "transparent", color: tier.popular ? "#181206" : INK, border: tier.popular ? `1px solid ${ACCENT}` : `1px solid ${INK}` }}>
                {tier.cta} <ArrowRight style={{ width: 15, height: 15 }} />
              </a>
            </div>
          ))}
        </div>

        {/* White-label setup fee */}
        <div className="lux-lift" style={{ background: "#12161E", border: `1px solid ${LINE}`, padding: "clamp(1.75rem,4vw,2.5rem)", marginBottom: 72, display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ maxWidth: 560 }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: INK, margin: "0 0 8px" }}>White-Label Setup Fee</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>
              One-time fee covers your custom branding deployment: your logo, colors, company name, email sender domain, and custom subdomain. Paid once. Yours forever.
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: INK, letterSpacing: "-0.01em" }}>$500 - $1,500</div>
            <div style={{ fontSize: 13, color: BODY }}>one-time, scope depends on customization depth</div>
          </div>
        </div>

        {/* Add-ons */}
        <div style={{ marginBottom: 72 }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-0.01em", color: INK, margin: "0 0 8px" }}>Add-Ons</h2>
          <p style={{ fontSize: 14.5, margin: "0 0 12px" }}>Bolt on only what your operation needs.</p>
          <div>
            {ADD_ONS.map((a) => (
              <div key={a.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, padding: "15px 0", borderTop: `1px solid ${LINE}` }}>
                <span style={{ fontSize: 15, color: INK, fontWeight: 600 }}>{a.name}</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: ACCENT, whiteSpace: "nowrap" }}>{a.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Use cases */}
        <div style={{ marginBottom: 72 }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-0.01em", color: INK, margin: "0 0 8px" }}>Built for every drone business model</h2>
          <p style={{ fontSize: 14.5, margin: "0 0 12px" }}>One platform, six ways to run it. Rebrand it and ship it in days.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", columnGap: 48 }}>
            {USE_CASES.map((uc, i) => (
              <div key={uc.type} style={{ display: "flex", gap: 16, padding: "18px 0", borderTop: `1px solid ${LINE}` }}>
                <span style={{ fontSize: 20, fontWeight: 900, color: ACCENT, lineHeight: 1.2 }}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: INK, margin: "0 0 4px" }}>{uc.type}</p>
                  <p style={{ fontSize: 14, lineHeight: 1.6, margin: 0 }}>{uc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div style={{ maxWidth: 760, marginBottom: 72 }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-0.01em", color: INK, margin: "0 0 12px" }}>Common Questions</h2>
          <div>
            {FAQS.map((f) => (
              <div key={f.q} style={{ padding: "20px 0", borderTop: `1px solid ${LINE}` }}>
                <p style={{ fontSize: 15.5, fontWeight: 700, color: INK, margin: "0 0 6px" }}>{f.q}</p>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* CTA */}
      <section style={{ background: CHARCOAL, color: "#F3EFE7" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(3rem,6vw,4rem) clamp(1rem,4vw,2rem)", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.7rem,3.6vw,2.4rem)", fontWeight: 900, letterSpacing: "-0.02em", color: "#F4EFE6", margin: "0 0 12px" }}>Ready to launch?</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "rgba(243,239,231,0.75)", margin: "0 auto 30px", maxWidth: 460 }}>
            Email us and we will have your instance configured within 48 hours.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:ops@nyxaerial.com?subject=I%27m interested in NyxAerial" style={{ display: "inline-flex", alignItems: "center", gap: 9, background: ACCENT, color: "#181206", fontWeight: 700, fontSize: 15, padding: "13px 28px", borderRadius: 4, textDecoration: "none" }}>
              Get Started <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <Link href="/quote" style={{ display: "inline-flex", alignItems: "center", fontWeight: 600, fontSize: 15, padding: "13px 28px", borderRadius: 4, color: "#fff", border: "1px solid rgba(255,255,255,0.45)", textDecoration: "none" }}>
              Request a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: CHARCOAL, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "24px clamp(1rem,4vw,2rem)", textAlign: "center", fontSize: 12.5, color: "rgba(243,239,231,0.5)" }}>
          <p style={{ margin: 0 }}>
            &copy; 2026 NyxCollective LLC&trade; &middot; NyxAerial&trade; is a trademark of NyxCollective LLC &middot;{" "}
            <Link href="/privacy" style={{ color: "inherit" }}>Privacy</Link>
            {" "}&middot;{" "}
            <Link href="/terms" style={{ color: "inherit" }}>Terms</Link>
          </p>
        </div>
      </footer>
      <ScrollFx />
    </div>
  );
}
