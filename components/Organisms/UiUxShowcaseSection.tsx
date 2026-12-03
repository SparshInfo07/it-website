"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CoreServicePageData, CoreServiceSummary } from "@/data/coreServices";

interface UiUxShowcaseSectionProps {
  service: CoreServiceSummary;
  detail: CoreServicePageData;
}

const ACCENT_THEMES = [
  { name: "Cobalt", bg: "#315dff", soft: "rgba(49, 93, 255, 0.18)", text: "#93abff" },
  { name: "Emerald", bg: "#10b981", soft: "rgba(16, 185, 129, 0.18)", text: "#6ee7b7" },
  { name: "Violet", bg: "#7c3aed", soft: "rgba(124, 58, 237, 0.2)", text: "#c4b5fd" },
];

const CANVAS_CSS = `
.uiux-creative-root .uiux-grid-bg {
  background-image: radial-gradient(rgba(147, 171, 255, 0.18) 1px, transparent 1px);
  background-size: 20px 20px;
}
.uiux-creative-root .uiux-card {
  position: relative;
  overflow: hidden;
  transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.28s ease, box-shadow 0.28s ease, background-color 0.28s ease;
}
.uiux-creative-root .uiux-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(49, 93, 255, 0.11), transparent 65%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
.uiux-creative-root .uiux-card:hover::before,
.uiux-creative-root .uiux-card.is-active::before {
  opacity: 1;
}
.uiux-creative-root .uiux-card.is-active {
  border-color: rgba(49, 93, 255, 0.45);
  box-shadow: 0 20px 50px rgba(49, 93, 255, 0.12);
  background: #ffffff;
}
@keyframes uiuxFloatA {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(10px, -8px, 0); }
}
@keyframes uiuxFloatB {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(-10px, 7px, 0); }
}
@keyframes uiuxPulseRing {
  0% { transform: scale(0.8); opacity: 0.9; }
  100% { transform: scale(2.1); opacity: 0; }
}
@keyframes uiuxDash {
  to { stroke-dashoffset: -36; }
}
.uiux-creative-root .uiux-cursor-a { animation: uiuxFloatA 5.5s ease-in-out infinite; }
.uiux-creative-root .uiux-cursor-b { animation: uiuxFloatB 6.2s ease-in-out infinite; }
.uiux-creative-root .uiux-pulse { animation: uiuxPulseRing 1.9s cubic-bezier(0.2, 0.8, 0.2, 1) infinite; }
.uiux-creative-root .uiux-flow-line { stroke-dasharray: 6 6; animation: uiuxDash 1.4s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  .uiux-creative-root .uiux-cursor-a,
  .uiux-creative-root .uiux-cursor-b,
  .uiux-creative-root .uiux-pulse,
  .uiux-creative-root .uiux-flow-line { animation: none; }
}
`;

export default function UiUxShowcaseSection({ service, detail }: UiUxShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [themeIdx, setThemeIdx] = useState(0);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [toggleOn, setToggleOn] = useState(true);

  const items = detail.offerings.items;
  const activeItem = items[activeIdx] ?? items[0];
  const accent = ACCENT_THEMES[themeIdx];

  // Scroll entrance choreography
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-uiux-head]", {
        y: 30,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sec, start: "top 82%", once: true },
      });

      gsap.from("[data-uiux-card]", {
        y: 26,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: "[data-uiux-list]", start: "top 84%", once: true },
      });

      gsap.from("[data-uiux-canvas]", {
        y: 36,
        scale: 0.97,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-uiux-canvas]", start: "top 84%", once: true },
      });
    }, sec);

    return () => ctx.revert();
  }, []);

  // Animate canvas stage whenever active discipline changes
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 14, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "power2.out", clearProps: "transform" },
    );
    return () => {
      tween.kill();
    };
  }, [activeIdx]);

  // Gentle auto-cycle across the 6 disciplines when not hovered
  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id={service.id}
      className="uiux-creative-root relative scroll-mt-8 overflow-hidden bg-[#f5f8ff] py-20 sm:py-28"
    >
      <style dangerouslySetInnerHTML={{ __html: CANVAS_CSS }} />

      {/* Subtle oversized background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 top-12 text-[18vw] font-extrabold leading-none tracking-[-0.06em] text-[#315dff]/[0.04]"
      >
        UI/UX
      </div>

      <div className="relative z-10 mx-auto max-w-[1260px] px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div data-uiux-head="" className="inline-flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#315dff] text-xs font-extrabold text-white shadow-[0_8px_20px_rgba(49,93,255,0.35)]">
                {service.number}
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#315dff]">
                {detail.offerings.badge} · INTERACTIVE STUDIO
              </span>
            </div>

            <h2
              data-uiux-head=""
              className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#13223a] sm:text-5xl"
            >
              {service.title}
            </h2>

            <p data-uiux-head="" className="mt-3 text-lg font-semibold text-[#13223a]/85">
              {service.tagline}
            </p>

            <p data-uiux-head="" className="mt-3 text-base leading-relaxed text-[#5c6c84]">
              {detail.hero.subtitle}
            </p>
          </div>

          <div data-uiux-head="" className="flex shrink-0 flex-wrap gap-3">
            <Link
              href={service.href}
              className="inline-flex items-center justify-center rounded-full border border-[#13223a]/15 bg-white px-6 py-3 text-sm font-bold text-[#13223a] transition hover:border-[#315dff] hover:text-[#315dff]"
            >
              Explore {service.shortTitle} →
            </Link>
            <Link
              href={detail.hero.ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-[#315dff] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(49,93,255,0.28)] transition hover:-translate-y-0.5 hover:bg-[#254edb]"
            >
              {detail.hero.ctaText}
            </Link>
          </div>
        </div>

        {/* Interactive Split: 6 Disciplines Left + Live Figma-Style Studio Canvas Right */}
        <div
          className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: 6 interactive discipline cards */}
          <div data-uiux-list="" className="grid gap-4 sm:grid-cols-2">
            {items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-uiux-card=""
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onPointerMove={handlePointerMove}
                  aria-pressed={isActive}
                  className={`uiux-card group rounded-3xl border border-[#13223a]/10 bg-white/85 p-6 text-left ${
                    isActive ? "is-active" : "hover:-translate-y-0.5 hover:border-[#315dff]/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] ${
                        isActive ? "text-[#315dff]" : "text-[#6b7b95]"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-[#315dff]" : "bg-[#cbd5e1]"
                        }`}
                      />
                      {service.number}.{idx + 1}
                    </span>
                    <span
                      className={`text-xs font-bold transition-transform ${
                        isActive
                          ? "translate-x-0 text-[#315dff]"
                          : "-translate-x-1 text-slate-300 group-hover:translate-x-0"
                      }`}
                    >
                      ↗
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold tracking-[-0.02em] text-[#13223a]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#13223a]/75">{item.subtitle}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#5c6c84]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Live Interactive Design Canvas */}
          <div
            data-uiux-canvas=""
            className="lg:sticky lg:top-8 overflow-hidden rounded-[28px] border border-[#1e2f5c] bg-[#09122b] text-white shadow-[0_30px_80px_rgba(9,18,43,0.28)]"
          >
            {/* Top Figma-style toolbar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0d193a] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#9fb4ff]">
                  Frame 0{activeIdx + 1} · {activeItem.title}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">100% · Auto</span>
            </div>

            {/* Canvas Body with dot-grid + floating collaborative cursors */}
            <div className="uiux-grid-bg relative min-h-[390px] p-6 sm:p-8 flex flex-col justify-between">
              {/* Floating collaborative cursors */}
              <div
                aria-hidden="true"
                className="uiux-cursor-a pointer-events-none absolute right-6 top-5 z-20 flex items-center gap-1.5"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="#315dff">
                  <path d="M2 1l12 6-5.2 1.8L7 14 2 1z" />
                </svg>
                <span className="rounded-full bg-[#315dff] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow">
                  UX Lead
                </span>
              </div>

              <div
                aria-hidden="true"
                className="uiux-cursor-b pointer-events-none absolute bottom-16 right-8 z-20 hidden sm:flex items-center gap-1.5"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="#10b981">
                  <path d="M2 1l12 6-5.2 1.8L7 14 2 1z" />
                </svg>
                <span className="rounded-full bg-[#10b981] px-2.5 py-0.5 text-[10px] font-extrabold text-[#052e16] shadow">
                  Dev Ready
                </span>
              </div>

              {/* Dynamic discipline visual */}
              <div ref={stageRef} className="relative z-10 flex-1 flex flex-col justify-center">
                {activeIdx === 0 && (
                  <div className="space-y-4">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9fb4ff]">
                      Live Insight Synthesis
                    </div>
                    {[
                      { label: "Buyer clarity on first visit", pct: "94%" },
                      { label: "Friction points mapped & prioritised", pct: "88%" },
                      { label: "Stakeholder alignment before build", pct: "100%" },
                    ].map((row) => (
                      <div key={row.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-slate-200">{row.label}</span>
                          <span className="text-[#9fb4ff]">{row.pct}</span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#315dff] to-[#6ee7b7] transition-all duration-700"
                            style={{ width: row.pct }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeIdx === 1 && (
                  <div className="space-y-5">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9fb4ff]">
                      Interactive User Journey Flow
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <svg viewBox="0 0 420 150" className="w-full h-auto" aria-hidden="true">
                        <path
                          d="M 65 75 C 115 75, 115 35, 165 35 C 215 35, 215 115, 265 115 C 315 115, 315 75, 360 75"
                          fill="none"
                          stroke="#315dff"
                          strokeWidth="2.5"
                          className="uiux-flow-line"
                        />
                        {[
                          { x: 55, y: 75, label: "Land" },
                          { x: 165, y: 35, label: "Explore" },
                          { x: 265, y: 115, label: "Configure" },
                          { x: 365, y: 75, label: "Convert" },
                        ].map((node) => (
                          <g key={node.label}>
                            <rect
                              x={node.x - 36}
                              y={node.y - 18}
                              width="72"
                              height="36"
                              rx="10"
                              fill="#0f1f4a"
                              stroke="#6b8cff"
                              strokeWidth="1.5"
                            />
                            <text
                              x={node.x}
                              y={node.y + 4}
                              textAnchor="middle"
                              fill="#ffffff"
                              fontSize="11"
                              fontWeight="700"
                            >
                              {node.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                      <p className="mt-3 text-xs text-slate-300">
                        Every screen earns its place — zero dead ends, 3-click path from discovery
                        to action.
                      </p>
                    </div>
                  </div>
                )}

                {activeIdx === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9fb4ff]">
                        Clickable Prototype Preview
                      </span>
                      <button
                        type="button"
                        onClick={() => setWireframeMode((v) => !v)}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white/20"
                      >
                        {wireframeMode ? "Switch to Hi-Fi UI" : "Switch to Wireframe"}
                      </button>
                    </div>

                    <div
                      className={`rounded-2xl border p-5 transition-all duration-300 ${
                        wireframeMode
                          ? "border-dashed border-[#9fb4ff]/50 bg-transparent"
                          : "border-white/15 bg-gradient-to-br from-[#132554] to-[#0c1736]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div
                            className={`h-2.5 w-24 rounded-full ${
                              wireframeMode ? "border border-dashed border-slate-400" : "bg-[#6b8cff]"
                            }`}
                          />
                          <div
                            className={`h-4 w-44 rounded-md ${
                              wireframeMode ? "border border-dashed border-slate-400" : "bg-white/90"
                            }`}
                          />
                        </div>
                        <div className="relative flex h-9 w-9 items-center justify-center">
                          <span className="uiux-pulse absolute inset-0 rounded-full bg-[#315dff]" />
                          <span className="relative h-3.5 w-3.5 rounded-full bg-[#9fb4ff] ring-4 ring-[#315dff]/40" />
                        </div>
                      </div>
                      <div className="mt-5 grid grid-cols-3 gap-2.5">
                        {[1, 2, 3].map((k) => (
                          <div
                            key={k}
                            className={`h-16 rounded-xl ${
                              wireframeMode
                                ? "border border-dashed border-slate-500/70"
                                : "bg-white/10 border border-white/10"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeIdx === 3 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9fb4ff]">
                        Live Visual Direction
                      </span>
                      <div className="flex items-center gap-2">
                        {ACCENT_THEMES.map((t, idx) => (
                          <button
                            key={t.name}
                            type="button"
                            onClick={() => setThemeIdx(idx)}
                            aria-label={`Preview ${t.name} theme`}
                            className={`h-5 w-5 rounded-full border-2 transition ${
                              idx === themeIdx ? "scale-110 border-white" : "border-transparent opacity-70"
                            }`}
                            style={{ backgroundColor: t.bg }}
                          />
                        ))}
                      </div>
                    </div>

                    <div
                      className="rounded-2xl border border-white/15 p-5 transition-colors duration-300"
                      style={{ backgroundColor: accent.soft }}
                    >
                      <span
                        className="inline-block rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em]"
                        style={{ backgroundColor: accent.bg, color: "#ffffff" }}
                      >
                        {accent.name} Token Active
                      </span>
                      <p className="mt-4 text-2xl font-extrabold tracking-[-0.03em] text-white">
                        Manrope 800 · Crisp Hierarchy
                      </p>
                      <p className="mt-1.5 text-xs text-slate-200/85">
                        Click the colour dots above to test live brand token harmony in real time.
                      </p>
                    </div>
                  </div>
                )}

                {activeIdx === 4 && (
                  <div className="space-y-4">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9fb4ff]">
                      Reusable Component Kit
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-[#315dff] px-4 py-1.5 text-xs font-bold text-white">
                          Primary CTA
                        </span>
                        <span className="rounded-full border border-white/25 px-4 py-1.5 text-xs font-bold text-white">
                          Ghost CTA
                        </span>
                        <span className="rounded-full bg-[#10b981]/20 px-3 py-1 text-[11px] font-bold text-[#6ee7b7]">
                          ● Live Token
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d193a] px-4 py-3">
                        <span className="text-xs font-semibold text-slate-200">
                          Interactive Switch Component
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={toggleOn}
                          onClick={() => setToggleOn((v) => !v)}
                          className={`relative h-6 w-11 rounded-full transition-colors ${
                            toggleOn ? "bg-[#315dff]" : "bg-slate-600"
                          }`}
                        >
                          <span
                            className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                              toggleOn ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeIdx === 5 && (
                  <div className="space-y-4">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9fb4ff]">
                      UX Audit &amp; Usability Impact
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <span className="text-3xl font-extrabold tracking-[-0.04em] text-[#6ee7b7]">
                          +42%
                        </span>
                        <p className="mt-1 text-xs text-slate-300">Faster task completion</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <span className="text-3xl font-extrabold tracking-[-0.04em] text-[#9fb4ff]">
                          -58%
                        </span>
                        <p className="mt-1 text-xs text-slate-300">Drop-off on key flows</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs text-slate-300">
                      Every audit ships with annotated friction findings, quick wins, and redesigned
                      priority screens.
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Step Indicators */}
              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[11px] font-bold text-slate-400">
                  {activeIdx + 1} / {items.length} · Hover or click any card
                </span>
                <div className="flex items-center gap-1.5">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Show ${item.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeIdx ? "w-6 bg-[#6b8cff]" : "w-1.5 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
