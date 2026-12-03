import React from "react";
import Link from "next/link";
import type { CoreServicePageData, CoreServiceSummary } from "@/data/coreServices";

interface Props {
  service: CoreServiceSummary;
  detail: CoreServicePageData;
}

const URLS = [
  "yourbusiness.com",
  "yourbusiness.com/products",
  "yourbusiness.com/shop",
  "yourbusiness.com/admin",
  "yourbusiness.com — loaded fast",
  "new.yourbusiness.com",
];

function Gauge({ label }: { label: string }) {
  return (
    <svg width="96" height="96" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="none" stroke="#e6ecff" strokeWidth="6" />
      <circle
        cx="32" cy="32" r="27" fill="none" stroke="#315dff" strokeWidth="6" strokeLinecap="round"
        strokeDasharray="170" strokeDashoffset="6" transform="rotate(-90 32 32)"
      />
      <text x="32" y="36" textAnchor="middle" fontSize="10" fontWeight="800" fill="#13223a">
        {label}
      </text>
    </svg>
  );
}

/** 04 · Website Development — a live browser that tours six kinds of site, synced with the list. */
export default function WebsiteTourSection({ service, detail }: Props) {
  const items = detail.offerings.items;
  const num = (i: number) => `${service.number.replace(/^0/, "")}.${i + 1}`;

  return (
    <section id={service.id} className="dz-tour-sec scroll-mt-8">
      <div className="dz-wrap">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
          <div style={{ maxWidth: 680 }}>
            <p className="dz-eyebrow">
              {service.number} — {detail.offerings.badge}
            </p>
            <h2 className="dz-h2" style={{ fontSize: "clamp(34px, 4.4vw, 58px)" }}>{service.tagline}</h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="dz-btn dz-btn-primary" href={detail.hero.ctaHref}>
              {detail.hero.ctaText}
            </Link>
            <Link className="dz-btn dz-btn-ghost" href={service.href}>
              Explore {service.shortTitle} →
            </Link>
          </div>
        </div>

        <div style={{ marginTop: 56, display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
          <ul style={{ flex: "1 1 320px", minWidth: 0, listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 4 }}>
            {items.map((it, i) => (
              <li key={it.id} className="dz-tour-lab">
                <b>{num(i)}</b>
                <span>
                  <span style={{ display: "block", fontSize: 16, fontWeight: 800 }}>{it.title}</span>
                  <span style={{ display: "block", fontSize: 13, fontWeight: 600, opacity: 0.8 }}>{it.subtitle}</span>
                </span>
              </li>
            ))}
          </ul>

          <div style={{ flex: "2 1 560px", minWidth: 0 }} aria-hidden="true">
            <div className="dz-tour-br">
              <div className="dz-tour-bar">
                <span style={{ display: "flex", gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff6b6b" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffc857" }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ade80" }} />
                </span>
                <span className="dz-tour-url">
                  {URLS.map((u) => (
                    <span key={u}>{u}</span>
                  ))}
                </span>
              </div>
              <div className="dz-tour-scr">
                {/* 1 · Business site */}
                <div className="dz-tour-pg" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ height: 170, borderRadius: 16, background: "linear-gradient(120deg,#0a1330,#315dff)", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, padding: "0 28px" }}>
                    <span style={{ width: "55%", height: 16, borderRadius: 8, background: "#fff" }} />
                    <span style={{ width: "35%", height: 10, borderRadius: 5, background: "rgba(255,255,255,.6)" }} />
                    <span style={{ width: 130, height: 34, borderRadius: 999, background: "#fff", marginTop: 6 }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
                    <span className="dz-sk" style={{ height: 120 }} />
                    <span className="dz-sk" style={{ height: 120 }} />
                    <span className="dz-sk" style={{ height: 120 }} />
                  </div>
                  <div className="dz-tour-toast" style={{ background: "#25d366" }}>WhatsApp us</div>
                </div>
                {/* 2 · Catalogue */}
                <div className="dz-tour-pg">
                  <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                    <span className="dz-tour-pill" style={{ background: "#315dff", color: "#fff" }}>All</span>
                    <span className="dz-tour-pill">New</span>
                    <span className="dz-tour-pill">Bulk</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12 }}>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <span key={i} className="dz-sk" style={{ height: 130 }} />
                    ))}
                  </div>
                  <div className="dz-tour-toast" style={{ background: "#0c1730" }}>Request bulk quote</div>
                </div>
                {/* 3 · Store */}
                <div className="dz-tour-pg" style={{ display: "flex", gap: 20 }}>
                  <div style={{ flex: 1, borderRadius: 16, background: "linear-gradient(150deg,#c9d5ff,#93abff)" }} />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, paddingTop: 10 }}>
                    <span className="dz-sk" style={{ width: "80%", height: 18, background: "#13223a" }} />
                    <span className="dz-sk" style={{ width: "40%", height: 14 }} />
                    <span className="dz-sk" style={{ height: 60 }} />
                    <span style={{ height: 48, borderRadius: 12, background: "#315dff", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800 }}>Add to cart</span>
                    <span style={{ height: 48, borderRadius: 12, border: "1px solid #c9d5ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#315dff" }}>Secure checkout</span>
                  </div>
                </div>
                {/* 4 · CMS */}
                <div className="dz-tour-pg" style={{ display: "flex", gap: 16 }}>
                  <div style={{ width: 150, borderRadius: 14, background: "#0c1730", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                    <span className="dz-sk" style={{ height: 10, background: "rgba(255,255,255,.5)" }} />
                    <span className="dz-sk" style={{ height: 10, background: "#315dff" }} />
                    <span className="dz-sk" style={{ height: 10, background: "rgba(255,255,255,.25)" }} />
                    <span className="dz-sk" style={{ height: 10, background: "rgba(255,255,255,.25)" }} />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 15, fontWeight: 800 }}>Edit page</span>
                      <span className="dz-tour-pill" style={{ background: "#315dff", color: "#fff" }}>Publish</span>
                    </div>
                    <span className="dz-sk" style={{ height: 40 }} />
                    <span className="dz-sk" style={{ height: 140 }} />
                    <span className="dz-sk" style={{ height: 40 }} />
                  </div>
                </div>
                {/* 5 · SEO & performance */}
                <div className="dz-tour-pg" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
                  <div style={{ display: "flex", gap: 26 }}>
                    <Gauge label="Speed" />
                    <Gauge label="SEO" />
                    <Gauge label="Vitals" />
                  </div>
                  <span style={{ fontSize: 15, fontWeight: 800 }}>Search-ready and fast on every device</span>
                </div>
                {/* 6 · Redesign */}
                <div className="dz-tour-pg" style={{ display: "flex", gap: 16 }}>
                  <div style={{ flex: 1, borderRadius: 14, background: "#eceae4", padding: 16, display: "flex", flexDirection: "column", gap: 10, filter: "grayscale(1)", opacity: 0.7 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "#6b6b6b" }}>BEFORE</span>
                    <span style={{ height: 60, background: "#c9c5bb" }} />
                    <span style={{ height: 12, background: "#c9c5bb" }} />
                    <span style={{ height: 12, width: "70%", background: "#c9c5bb" }} />
                  </div>
                  <div style={{ flex: 1, borderRadius: 14, background: "linear-gradient(150deg,#0a1330,#315dff)", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "#c9d5ff" }}>AFTER</span>
                    <span style={{ height: 60, borderRadius: 10, background: "rgba(255,255,255,.2)" }} />
                    <span style={{ height: 12, borderRadius: 6, background: "#fff" }} />
                    <span style={{ height: 12, width: "70%", borderRadius: 6, background: "rgba(255,255,255,.6)" }} />
                    <span style={{ marginTop: "auto", padding: "8px 12px", borderRadius: 999, background: "#fff", color: "#315dff", fontSize: 12, fontWeight: 800, alignSelf: "flex-start" }}>
                      Rankings kept
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
