"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CHECK_PATH, StrokeIcon } from "./designIcons";

const PACKAGES = [
  {
    short: "Silver",
    tier: "TIER 01",
    layer: "GET ONLINE",
    name: "Silver · Get Online",
    summary:
      "A clean, fast brand website or digital catalogue designed to establish credibility and start capturing enquiries quickly.",
    highlights: ["Custom responsive design", "SEO & Core Web Vitals setup", "WhatsApp & enquiry capture"],
    href: "/solutions/silver",
  },
  {
    short: "Gold",
    tier: "TIER 02",
    layer: "MANAGE ONLINE",
    name: "Gold · Manage Online",
    summary:
      "Self-service CMS, structured product catalogues, and quotation workflows so your team can update content without developer dependency.",
    highlights: ["Admin panel & easy content updates", "Catalogue filters & RFQ quotations", "Lead tracking & email notifications"],
    href: "/solutions/gold",
    popular: true,
  },
  {
    short: "Premium",
    tier: "TIER 03",
    layer: "SELL & SCALE",
    name: "Premium · Sell & Scale",
    summary:
      "Full e-commerce, custom web/mobile apps, payments, ERP/CRM integrations, and AI automation built for high-growth teams.",
    highlights: ["Online checkout & payment gateways", "Custom apps, portals & integrations", "AI assistants & workflow automation"],
    href: "/solutions/premium",
  },
];

/** 06 · Packages — tier switcher; the 3D stack lights up layer by layer as tiers grow. */
export default function PackagesSwitcherSection() {
  const [tier, setTier] = useState(1);
  const current = PACKAGES[tier];

  return (
    <section id="packages" className="dz-pk-sec scroll-mt-8">
      <div className="dz-wrap">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 32 }}>
          <div style={{ maxWidth: 640 }}>
            <p className="dz-eyebrow">Flexible Packages</p>
            <h2 className="dz-h2">Start Simple. Grow on Your Terms.</h2>
            <p style={{ margin: "16px 0 0", fontSize: 17, lineHeight: 1.7, color: "#5c6c84" }}>
              Launch lean with what you need today, then plug in CMS, commerce, apps, and AI automation
              without rebuilding from scratch.
            </p>
          </div>
          <div className="dz-pk-seg" role="tablist" aria-label="Choose a package">
            {PACKAGES.map((p, i) => (
              <button
                key={p.short}
                id={`dz-pk-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === tier}
                aria-controls="dz-pk-panel"
                className={`dz-pk-opt${i === tier ? " is-on" : ""}`}
                onClick={() => setTier(i)}
              >
                {p.short}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 56, display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
          <div className="dz-pk-stack" aria-hidden="true" style={{ flex: "1 1 420px", minWidth: 0 }}>
            {PACKAGES.map((p, i) => (
              <div key={p.layer} className={`dz-pk-layer dz-pk-l${i + 1} ${i <= tier ? "is-on" : "is-off"}`}>
                {p.layer}
              </div>
            ))}
          </div>

          <div
            id="dz-pk-panel"
            role="tabpanel"
            aria-labelledby={`dz-pk-tab-${tier}`}
            style={{ flex: "1 1 460px", minWidth: 0 }}
          >
            <div key={current.short} className="dz-pk-panel">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", color: "#315dff" }}>{current.tier}</span>
                {current.popular && (
                  <span style={{ padding: "6px 12px", borderRadius: 999, background: "#315dff", color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: "0.1em" }}>
                    MOST POPULAR
                  </span>
                )}
              </div>
              <h3 style={{ margin: "14px 0 0", fontSize: "clamp(30px, 3vw, 40px)", fontWeight: 800, letterSpacing: "-0.035em" }}>
                {current.name}
              </h3>
              <p style={{ margin: "14px 0 0", fontSize: 17, lineHeight: 1.7, color: "#5c6c84" }}>{current.summary}</p>
              <ul style={{ listStyle: "none", margin: "20px 0 0", padding: 0 }}>
                {current.highlights.map((h) => (
                  <li key={h} className="dz-pk-li">
                    <span style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", background: "#315dff", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <StrokeIcon d={CHECK_PATH} size={13} strokeWidth={3.5} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
              <Link className="dz-btn dz-btn-primary" href={current.href} style={{ marginTop: 32, minHeight: 52, padding: "0 28px", fontSize: 15 }}>
                View Package Details →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
