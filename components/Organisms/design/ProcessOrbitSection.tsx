import React from "react";

const STEPS = [
  {
    n: "01",
    short: "Discover",
    title: "Discover & Scope",
    description:
      "We clarify your goals, users, and priorities up front so every screen and feature ties back to measurable outcomes.",
  },
  {
    n: "02",
    short: "Design",
    title: "Design & Prototype",
    description:
      "Interactive Figma prototypes and clean visual systems you can click through and validate before development begins.",
  },
  {
    n: "03",
    short: "Build",
    title: "Build in Sprints",
    description:
      "Clean, maintainable engineering delivered in focused 2-week milestones with working demos you can test continuously.",
  },
  {
    n: "04",
    short: "Launch",
    title: "Launch & Scale",
    description:
      "Smooth production rollout, performance tuning, SEO readiness, and modular upgrades as your business grows.",
  },
];

/** 08 · How We Work — a comet orbits the four stages; the matching step highlights in sync. */
export default function ProcessOrbitSection() {
  return (
    <section id="process" className="dz-orb-sec scroll-mt-8">
      <div className="dz-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>
          <p className="dz-eyebrow">How We Work</p>
          <h2 className="dz-h2" style={{ fontSize: "clamp(34px, 4.4vw, 56px)" }}>Less Guesswork. More Momentum.</h2>
          <ol style={{ listStyle: "none", margin: "28px 0 0", padding: 0 }}>
            {STEPS.map((s) => (
              <li key={s.n} className="dz-orb-step">
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
                  <span style={{ color: "#93abff" }}>{s.n}</span> {s.title}
                </h3>
                <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.6, color: "rgba(201,213,255,.8)" }}>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0 }} aria-hidden="true">
          <div className="dz-orb">
            <span className="dz-orb-ring" />
            <span className="dz-orb-sweep" />
            <span className="dz-orb-comet" />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.2em", color: "#93abff" }}>EVERY 2 WEEKS</span>
              <span style={{ marginTop: 6, fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em" }}>A working demo</span>
            </div>
            {STEPS.map((s, i) => (
              <div key={s.n} className={`dz-orb-node dz-orb-n${i + 1}`}>
                <b>{s.n}</b>
                <span>{s.short}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
