"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";

const INK = "#F4EFE6";
const BODY = "#A9B1BC";
const PAPER = "#0A0C0F";
const LINE = "#262C36";
const ACCENT = "#C9A24E";
const CHARCOAL = "#10141B";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    // If middleware sent a callbackUrl, send them there; otherwise use role home
    const callbackUrl = searchParams.get("callbackUrl");
    if (callbackUrl && callbackUrl.startsWith("/")) {
      router.push(callbackUrl);
      router.refresh();
      return;
    }

    // Redirect to role-appropriate dashboard after sign-in
    const meRes = await fetch("/api/auth/session");
    const me = await meRes.json();
    const role = me?.user?.role;
    if (role === "ADMIN")  { router.push("/admin/dashboard");  router.refresh(); return; }
    if (role === "PILOT")  { router.push("/pilot/dashboard");  router.refresh(); return; }
    if (role === "CLIENT") { router.push("/client/dashboard"); router.refresh(); return; }
    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex" style={{ background: PAPER, fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}>

      {/* -- LEFT PANEL: construction aerial with scrim band -- */}
      <div className="hidden lg:block lg:w-[58%] relative overflow-hidden">
        <img
          className="lux-kenburns"
          src="/images/login-construction.jpg"
          alt="Aerial view of a construction site"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: CHARCOAL, color: "#F3EFE7", padding: "34px 44px 30px", borderTop: "1px solid rgba(201,162,78,0.35)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 36, height: 36, background: ACCENT, color: "#181206", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 17, borderRadius: 4 }}>N</div>
            <div style={{ lineHeight: 1.15 }}>
              <div style={{ fontWeight: 800, fontSize: 17, color: "#F4EFE6", letterSpacing: "0.04em" }}>NyxAerial</div>
              <div style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,239,231,0.55)" }}>Command &amp; Control</div>
            </div>
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1.12, color: "#F4EFE6", margin: "0 0 8px" }}>
            Eyes in the Sky. Boots on the Ground.
          </h1>
          <p style={{ fontSize: 12.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,239,231,0.55)", margin: "0 0 24px" }}>
            Nationwide drone pilot operations platform
          </p>
          <div style={{ display: "flex", gap: 0, borderTop: "1px solid rgba(255,255,255,0.16)", paddingTop: 18 }}>
            {[
              { value: "200+", label: "Active Missions" },
              { value: "48", label: "States Covered" },
              { value: "FAA", label: "Part 107 Certified" },
            ].map((stat, i) => (
              <div key={stat.label} style={{ paddingLeft: i === 0 ? 0 : 22, marginLeft: i === 0 ? 0 : 22, borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,0.16)" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: "#F4EFE6", lineHeight: 1.1 }}>{stat.value}</div>
                <div style={{ fontSize: 11.5, color: "rgba(243,239,231,0.55)", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* -- RIGHT LOGIN PANEL -- */}
      <div className="flex-1 flex flex-col justify-between" style={{ background: PAPER }}>

        {/* Mobile wordmark */}
        <div className="lg:hidden flex items-center gap-3 p-8 pb-0">
          <div style={{ width: 36, height: 36, background: ACCENT, color: "#181206", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 17, borderRadius: 4 }}>N</div>
          <span style={{ fontWeight: 800, fontSize: 17, color: INK }}>NyxAerial</span>
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-center justify-center px-8 py-12">
          <div className="w-full max-w-sm lux-rise" style={{ background: "#12161E", border: `1px solid ${LINE}`, borderRadius: 8, padding: "34px 32px" }}>

            <div className="mb-8">
              <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-0.02em", color: INK, margin: "0 0 6px" }}>
                Welcome back.
              </h2>
              <p style={{ fontSize: 14, color: BODY, margin: 0 }}>
                Sign in to access the operations platform
              </p>
            </div>

            {error && (
              <div
                className="text-sm rounded px-4 py-3 mb-6 flex items-center gap-2"
                style={{
                  background: "rgba(229,115,107,0.10)",
                  border: "1px solid rgba(229,115,107,0.4)",
                  color: "#E5736B",
                }}
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold tracking-widest uppercase mb-2"
                  style={{ color: BODY }}
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded text-sm outline-none"
                  placeholder="you@nyxaerial.com"
                  style={{
                    background: "#12161E",
                    border: `1px solid ${LINE}`,
                    color: INK,
                  }}
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-bold tracking-widest uppercase mb-2"
                  style={{ color: BODY }}
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded text-sm outline-none"
                  placeholder="••••••••"
                  style={{
                    background: "#12161E",
                    border: `1px solid ${LINE}`,
                    color: INK,
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded text-sm font-bold flex items-center justify-center gap-2 lux-btn"
                style={{
                  background: loading ? "rgba(201,162,78,0.45)" : ACCENT,
                  color: "#181206",
                  cursor: loading ? "not-allowed" : "pointer",
                  border: "none",
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Authenticating...
                  </span>
                ) : (
                  <>Launch Mission Control <ArrowRight style={{ width: 15, height: 15 }} /></>
                )}
              </button>

              <div className="text-center mt-2">
                <a
                  href="/forgot-password"
                  className="text-xs"
                  style={{ color: BODY }}
                >
                  Forgot password?
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pb-8 px-8" style={{ borderTop: `1px solid ${LINE}` }}>
          <p className="text-xs mb-1 pt-6" style={{ color: BODY }}>
            &copy; 2026 NyxAerial &middot; Internal Operations Platform
          </p>
          <div className="flex items-center justify-center gap-3">
            <a href="/terms" className="text-xs" style={{ color: BODY }}>
              Terms of Service
            </a>
            <span style={{ color: BODY }}>&middot;</span>
            <a href="/privacy" className="text-xs" style={{ color: BODY }}>
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
