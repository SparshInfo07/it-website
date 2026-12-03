import React from "react";
import Link from "next/link";
import type { CoreServicePageData, CoreServiceSummary } from "@/data/coreServices";

interface Props {
  service: CoreServiceSummary;
  detail: CoreServicePageData;
}

const INPUTS = ["Website chat", "WhatsApp", "Invoices & PDFs", "Your documents"];
const OUTPUTS = ["Answer sent", "Quote drafted", "CRM updated", "Dashboard insight"];
const ROWS = [70, 170, 270, 370];

const inPath = (y: number) => `M190 ${y} C ${y === 70 || y === 370 ? 340 : 330} ${y}, ${y === 70 || y === 370 ? 360 : 380} 220, 460 220`;
const outPath = (y: number) => `M540 220 C ${y === 70 || y === 370 ? 640 : 620} 220, ${y === 70 || y === 370 ? 660 : 670} ${y}, 810 ${y}`;

/** 05 · AI & Intelligence — data flows from channels through an AI core to outcomes. */
export default function AiFlowSection({ service, detail }: Props) {
  const items = detail.offerings.items;

  return (
    <section id={service.id} className="dz-flow-sec scroll-mt-8">
      <div className="dz-wrap">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
          <div style={{ maxWidth: 640 }}>
            <p className="dz-eyebrow">
              {service.number} — {detail.offerings.badge}
            </p>
            <h2 className="dz-h2" style={{ fontSize: "clamp(34px, 4vw, 54px)" }}>{service.tagline}</h2>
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

        {/* Small screens: the diagram's labels get too small, so show the same flow as chips. */}
        <div className="dz-flow-mobile" aria-hidden="true">
          <div>{INPUTS.map((l) => <span key={l} className="dz-flow-chip">{l}</span>)}</div>
          <span className="dz-flow-mcore">AI + human check</span>
          <div>{OUTPUTS.map((l) => <span key={l} className="dz-flow-chip is-out">{l}</span>)}</div>
        </div>

        <svg
          className="dz-flow-svg"
          viewBox="0 0 1000 440"
          role="img"
          aria-label="Messages, documents and data flow into an AI core with a human check, which answers customers, drafts quotes, updates the CRM and surfaces dashboard insights."
          style={{ display: "block", width: "100%", height: "auto", marginTop: 28, fontFamily: "inherit" }}
        >
          <defs>
            {ROWS.map((y, i) => (
              <path key={`i${i}`} id={`dz-in-${i}`} d={inPath(y)} />
            ))}
            {ROWS.map((y, i) => (
              <path key={`o${i}`} id={`dz-out-${i}`} d={outPath(y)} />
            ))}
            <radialGradient id="dz-core-grad">
              <stop offset="0" stopColor="#6f8cff" />
              <stop offset="1" stopColor="#315dff" />
            </radialGradient>
          </defs>

          <g fill="none" stroke="rgba(147,171,255,.35)" strokeWidth="1.5">
            {ROWS.map((y, i) => (
              <path key={`wi${i}`} className="dz-flow-wire" d={inPath(y)} />
            ))}
            {ROWS.map((y, i) => (
              <path key={`wo${i}`} className="dz-flow-wire" d={outPath(y)} />
            ))}
          </g>

          <g fill="#ffffff">
            {ROWS.map((_, i) => (
              <circle key={`pi${i}`} r="4">
                <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.6}s`}>
                  <mpath href={`#dz-in-${i}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
          <g fill="#93abff">
            {ROWS.map((_, i) => (
              <circle key={`po${i}`} r="4">
                <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${0.3 + i * 0.6}s`}>
                  <mpath href={`#dz-out-${i}`} />
                </animateMotion>
              </circle>
            ))}
          </g>

          <g fontSize="15" fontWeight="800">
            {INPUTS.map((label, i) => (
              <g key={label}>
                <rect x="20" y={ROWS[i] - 24} width="170" height="48" rx="14" fill="#0f1a44" stroke="rgba(147,171,255,.3)" />
                <text x="105" y={ROWS[i] + 6} textAnchor="middle" fill="#ffffff">{label}</text>
              </g>
            ))}
            {OUTPUTS.map((label, i) => (
              <g key={label}>
                <rect x="810" y={ROWS[i] - 24} width="170" height="48" rx="14" fill="#315dff" />
                <text x="895" y={ROWS[i] + 6} textAnchor="middle" fill="#ffffff">{label}</text>
              </g>
            ))}
          </g>

          <circle className="dz-flow-ring" cx="500" cy="220" r="78" fill="none" stroke="rgba(147,171,255,.45)" strokeWidth="1.5" strokeDasharray="3 9" />
          <g className="dz-flow-core">
            <circle cx="500" cy="220" r="56" fill="url(#dz-core-grad)" />
            <circle cx="500" cy="220" r="56" fill="none" stroke="rgba(255,255,255,.4)" />
            <text x="500" y="216" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">AI</text>
            <text x="500" y="236" textAnchor="middle" fill="#dbe3ff" fontSize="10" fontWeight="800" letterSpacing="1.5">
              + HUMAN CHECK
            </text>
          </g>
        </svg>

        <div className="dz-flow-grid">
          {items.map((it) => (
            <div key={it.id} className="dz-flow-cell">
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{it.title}</h3>
              <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.55, color: "rgba(201,213,255,.78)" }}>{it.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
