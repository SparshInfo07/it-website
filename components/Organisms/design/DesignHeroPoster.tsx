import React from "react";
import Link from "next/link";

const WORDS = ["What’s Next.", "AI Agents.", "Websites.", "Mobile Apps.", "UI/UX."];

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

      {/* Shapes live in their own box so they scale with the screen and never reach the service links. */}
      {/* Service blocks: one geometric tile per service; each lights up while its word is in the headline. */}
      <div className="dz-sp-art" aria-hidden="true">
        <div className="dz-sp-tile is-ux">
          <span className="dz-sp-tag">01 UI/UX</span>
          <span className="dz-sp-g-quarter" />
          <span className="dz-sp-g-dot" />
        </div>
        <div className="dz-sp-tile is-app">
          <span className="dz-sp-tag">02 Apps</span>
          <span className="dz-sp-g-phone">
            <i />
          </span>
        </div>
        <div className="dz-sp-tile is-web">
          <span className="dz-sp-tag">03 Web</span>
          <span className="dz-sp-g-bars">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="dz-sp-tile is-ai">
          <span className="dz-sp-tag">04 AI</span>
          <span className="dz-sp-g-grid">
            {Array.from({ length: 9 }).map((_, i) => (
              <i key={i} />
            ))}
          </span>
        </div>
      </div>

      <Link className="dz-sp-logo dz-sp-in" href="/" aria-label="Sparsh IT — home">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo, no optimisation needed */}
        <img src="/sparshlogo_full.svg" alt="Sparsh IT" width={150} height={50} />
      </Link>

      <div className="dz-sp-body">
        <div className="dz-sp-meta dz-sp-in">
          <span>Independent Digital Product Studio</span>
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
