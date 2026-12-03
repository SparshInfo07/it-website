import React from "react";
import Link from "next/link";

const WORDS = ["What’s next.", "AI agents.", "Websites.", "Mobile apps.", "UI/UX."];

const SERVICES = [
  { n: "01", label: "UI/UX Design", href: "#ui-ux" },
  { n: "02", label: "App Development", href: "#app" },
  { n: "03", label: "Website Development", href: "#website" },
  { n: "04", label: "AI & Intelligence", href: "#ai" },
];

/** 01 · Hero — Swiss poster: oversized type on a 12-column grid with animated geometric shapes. */
export default function DesignHeroPoster() {
  return (
    <section className="dz-sp" id="hero">
      <div className="dz-sp-cols" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>

      <div className="dz-sp-circle" aria-hidden="true" />
      <div className="dz-sp-quarter" aria-hidden="true" />
      <div className="dz-sp-square" aria-hidden="true" />
      <div className="dz-sp-lines" aria-hidden="true">
        <i style={{ animationDelay: "1s" }} />
        <i style={{ animationDelay: "1.1s", width: "70%" }} />
        <i style={{ animationDelay: "1.2s", width: "40%" }} />
      </div>
      <Link className="dz-sp-badge dz-sp-in" href="/contact-us" aria-label="Start your project" style={{ animationDelay: "1.3s" }}>
        <svg className="dz-sp-ring" viewBox="0 0 140 140" aria-hidden="true">
          <defs>
            <path id="dz-sp-circle-path" d="M70 70 m-54 0 a54 54 0 1 1 108 0 a54 54 0 1 1 -108 0" />
          </defs>
          <text fontSize="11.5" fontWeight="800" letterSpacing="3.1" fill="currentColor">
            <textPath href="#dz-sp-circle-path">START YOUR PROJECT • START YOUR PROJECT • </textPath>
          </text>
        </svg>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </Link>

      <div className="dz-sp-body">
        <div className="dz-sp-meta dz-sp-in">
          <span>Independent digital product studio</span>
          <span style={{ color: "#315dff" }}>UI/UX · Apps · Web · AI</span>
        </div>

        <h1 className="dz-sp-big" aria-label="We build what's next: AI agents, websites, mobile apps and UI/UX.">
          <span className="dz-sp-mask" aria-hidden="true">
            <span>We Build</span>
          </span>
          <span className="dz-sp-mask" aria-hidden="true">
            <span style={{ animationDelay: "0.12s" }}>
              <span className="dz-sp-roll">
                {WORDS.map((w) => (
                  <span key={w} className="dz-sp-w">
                    {w}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </h1>

        <div className="dz-sp-foot">
          <div className="dz-sp-intro dz-sp-in" style={{ animationDelay: "0.5s" }}>
            <p>
              Thoughtful UI/UX. Apps and websites that perform. AI that does real work. One studio from
              first sketch to launch.
            </p>
            <div className="dz-sp-acts">
              <Link className="dz-sp-btn is-dark" href="/contact-us">
                Start your project →
              </Link>
              <a className="dz-sp-btn is-line" href="#ui-ux">
                Our services
              </a>
            </div>
          </div>
          <nav className="dz-sp-idx dz-sp-in" aria-label="Services" style={{ animationDelay: "0.7s" }}>
            {SERVICES.map((s) => (
              <a key={s.n} href={s.href}>
                <b>{s.n}</b>
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
