import React from "react";
import Link from "next/link";
import type { CoreServicePageData, CoreServiceSummary } from "@/data/coreServices";
import { OFFERING_ICONS, StrokeIcon } from "./designIcons";

interface Props {
  service: CoreServiceSummary;
  detail: CoreServicePageData;
}

/** 02 · UI/UX — headline plus an auto-scrolling card rail that pauses on hover. */
export default function UiUxRailSection({ service, detail }: Props) {
  const items = detail.offerings.items;
  // Rendered twice for a seamless loop; the copy is hidden from assistive tech.
  const loop = [...items.map((it) => ({ it, dup: false })), ...items.map((it) => ({ it, dup: true }))];

  return (
    <section id={service.id} className="dz-rail-sec scroll-mt-8">
      <div className="dz-rail-ghost" aria-hidden="true">
        UI/UX
      </div>
      <div className="dz-wrap dz-rail-head">
        <div className="dz-in" style={{ maxWidth: 680 }}>
          <p className="dz-eyebrow">
            {service.number} — {detail.offerings.badge}
          </p>
          <h2 className="dz-rail-h2">
            Interfaces people understand <span style={{ color: "#315dff" }}>at first glance.</span>
          </h2>
          <p style={{ margin: "20px 0 0", maxWidth: 580, fontSize: 17, lineHeight: 1.7, color: "#5c6c84" }}>
            From early research and user flows to polished screens and a design system your
            developers can build from.
          </p>
        </div>
        <div className="dz-in" style={{ display: "flex", flexWrap: "wrap", gap: 12, animationDelay: "0.15s" }}>
          <Link className="dz-btn dz-btn-dark" href={detail.hero.ctaHref}>
            {detail.hero.ctaText}
          </Link>
          <Link className="dz-btn dz-btn-light" href={service.href}>
            Explore {service.shortTitle} →
          </Link>
        </div>
      </div>
      <div className="dz-rail dz-in" style={{ animationDelay: "0.3s" }}>
        <div className="dz-rail-track">
          {loop.map(({ it, dup }, idx) => (
            <article key={`${it.id}-${dup ? "b" : "a"}`} className="dz-rail-card" aria-hidden={dup || undefined}>
              <div className="dz-rail-vis" aria-hidden="true">
                <span className="dz-rail-num">
                  {service.number.replace(/^0/, "")}.{(idx % items.length) + 1}
                </span>
                <div className="dz-rail-icon">
                  <StrokeIcon d={OFFERING_ICONS[it.id] ?? OFFERING_ICONS["visual-ui-design"]} size={26} />
                </div>
              </div>
              <div style={{ padding: "24px 26px 30px" }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#315dff" }}>{it.subtitle}</p>
                <h3 style={{ margin: "8px 0 0", fontSize: 21, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
                  {it.title}
                </h3>
                <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.65, color: "#5c6c84" }}>{it.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
