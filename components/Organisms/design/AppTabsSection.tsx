"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CoreServicePageData, CoreServiceSummary } from "@/data/coreServices";
import { OFFERING_ICONS, StrokeIcon } from "./designIcons";

interface Props {
  service: CoreServiceSummary;
  detail: CoreServicePageData;
}

const STEP_MS = 5000;

/** 03 · App Development — auto-advancing tabs with an animated device stage. */
export default function AppTabsSection({ service, detail }: Props) {
  const items = detail.offerings.items;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setActive((a) => (a + 1) % items.length), STEP_MS);
  }, [items.length]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && !paused) start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start, paused]);

  const num = (i: number) => `${service.number.replace(/^0/, "")}.${i + 1}`;
  const current = items[active];

  return (
    <section
      id={service.id}
      className={`dz-tabs-sec scroll-mt-8${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="dz-wrap">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
          <div style={{ maxWidth: 720 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  display: "inline-flex", width: 36, height: 36, borderRadius: "50%", background: "#315dff",
                  color: "#fff", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800,
                }}
              >
                {service.number}
              </span>
              <span className="dz-eyebrow">{detail.offerings.badge}</span>
            </div>
            <h2 className="dz-h2" style={{ marginTop: 18, fontSize: "clamp(34px, 4.2vw, 56px)" }}>
              {service.tagline}
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="dz-btn dz-btn-light" href={service.href}>
              Explore {service.shortTitle} →
            </Link>
            <Link className="dz-btn dz-btn-primary" href={detail.hero.ctaHref}>
              {detail.hero.ctaText}
            </Link>
          </div>
        </div>

        <div style={{ marginTop: 56, display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-start" }}>
          <div
            role="tablist"
            aria-label={`${service.title} services`}
            style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 6 }}
          >
            {items.map((it, i) => (
              <button
                key={it.id}
                id={`dz-app-tab-${it.id}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="dz-app-panel"
                className={`dz-tab${i === active ? " is-on" : ""}`}
                onClick={() => {
                  setActive(i);
                  start();
                }}
              >
                <span className="dz-tab-n">{num(i)}</span>
                <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.01em" }}>{it.title}</span>
                <span className="dz-tab-prog" aria-hidden="true">
                  <i />
                </span>
              </button>
            ))}
          </div>

          <div
            id="dz-app-panel"
            role="tabpanel"
            aria-labelledby={`dz-app-tab-${current.id}`}
            style={{ flex: "999 1 520px", minWidth: 0 }}
          >
            <div key={current.id} className="dz-tab-panel">
              <div className="dz-tab-stage" aria-hidden="true">
                <div className="dz-tab-dev" />
                <span className="dz-tab-ripple" />
                <div className="dz-tab-core">
                  <StrokeIcon d={OFFERING_ICONS[current.id] ?? OFFERING_ICONS["ios-android"]} size={36} strokeWidth={1.6} />
                </div>
                <span className="dz-tab-big">{num(active)}</span>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#315dff" }}>{current.subtitle}</p>
                <h3 style={{ margin: "8px 0 0", fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em" }}>{current.title}</h3>
                <p style={{ margin: "12px 0 0", maxWidth: 620, fontSize: 17, lineHeight: 1.7, color: "#5c6c84" }}>
                  {current.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
