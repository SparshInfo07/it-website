import React from "react";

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
