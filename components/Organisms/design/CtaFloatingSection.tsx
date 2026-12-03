import React from "react";
import Link from "next/link";
import { ARROW_PATH, OFFERING_ICONS, StrokeIcon } from "./designIcons";

const CHIPS = [
  { cls: "dz-cta-f1", label: "UI/UX Design", icon: OFFERING_ICONS["visual-ui-design"] },
  { cls: "dz-cta-f2", label: "App Development", icon: OFFERING_ICONS["ios-android"] },
  { cls: "dz-cta-f3", label: "Websites", icon: "M3 5h18v14H3zM3 9h18" },
  { cls: "dz-cta-f4", label: "AI & Intelligence", icon: "M4 5h16v11H8l-4 4z" },
];

/** 09 · Final CTA — full-bleed blue with a panning grid and floating service chips. */
export default function CtaFloatingSection() {
  return (
    <section id="contact-cta" className="dz-cta-sec">
      <span className="dz-cta-grid" aria-hidden="true" />
      {CHIPS.map((c) => (
        <span key={c.label} className={`dz-cta-chip ${c.cls}`} aria-hidden="true">
          <i>
            <StrokeIcon d={c.icon} size={16} strokeWidth={2.2} />
          </i>
          {c.label}
        </span>
      ))}
      <div style={{ position: "relative", maxWidth: 760, padding: "96px 24px", textAlign: "center" }}>
        <p className="dz-in" style={{ margin: 0, fontSize: 12, fontWeight: 800, letterSpacing: "0.22em", color: "#dbe3ff" }}>
          NOT SURE WHERE TO START?
        </p>
        <h2
          className="dz-in"
          style={{ margin: "18px 0 0", fontSize: "clamp(32px, 4vw, 54px)", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.04em", animationDelay: "0.1s" }}
        >
          Tell us what you&apos;re building and we&apos;ll map out the right combination of services.
        </h2>
        <div className="dz-in" style={{ marginTop: 36, animationDelay: "0.25s" }}>
          <Link className="dz-cta-btn" href="/contact-us">
            Start a Project
            <i aria-hidden="true">
              <StrokeIcon d={ARROW_PATH} size={16} strokeWidth={2.4} />
            </i>
          </Link>
        </div>
      </div>
    </section>
  );
}
