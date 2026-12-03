import React from "react";
import Link from "next/link";

function TileText({ tag, title, desc }: { tag: string; title: string; desc: string }) {
  return (
    <div style={{ padding: "26px 28px 30px" }}>
      <p style={{ margin: 0, fontSize: 11, fontWeight: 800, letterSpacing: "0.16em", color: "#315dff" }}>{tag}</p>
      <h3 style={{ margin: "8px 0 0", fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em" }}>{title}</h3>
      <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.6, color: "#5c6c84" }}>{desc}</p>
      <p style={{ margin: "16px 0 0", fontSize: 12, fontWeight: 800, letterSpacing: "0.12em", color: "#315dff" }}>
        LEARN MORE <span className="dz-ind-arrow">→</span>
      </p>
    </div>
  );
}

/** 07 · Industries — asymmetric bento; each tile runs its own small animation. */
export default function IndustriesBentoSection() {
  return (
    <section id="industries" className="dz-ind-sec scroll-mt-8">
      <div className="dz-wrap">
        <div style={{ maxWidth: 640 }}>
          <p className="dz-eyebrow">Industries</p>
          <h2 className="dz-h2">Tailored for How Your Business Operates.</h2>
        </div>

        <div className="dz-ind-grid">
          <Link className="dz-ind-tile dz-ind-wide" href="/industries/manufacturers-wholesale">
            <div className="dz-ind-vis" aria-hidden="true">
              <div style={{ position: "absolute", left: 24, right: 24, top: 24, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10 }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className={`dz-ind-p${i === 1 ? " is-pick" : ""}`} />
                ))}
              </div>
              <span className="dz-ind-toast">Quote request sent</span>
            </div>
            <TileText
              tag="B2B & INDUSTRIAL"
              title="Manufacturers & Wholesale"
              desc="Digital product catalogues, technical spec sheets, and bulk RFQ quotation workflows that accelerate B2B sales."
            />
          </Link>

          <Link className="dz-ind-tile dz-ind-narrow" href="/industries/ecommerce">
            <div className="dz-ind-vis" aria-hidden="true" style={{ background: "#13223a" }}>
              <span className="dz-ind-drop" style={{ background: "#93abff" }} />
              <span className="dz-ind-drop" style={{ background: "#315dff", animationDelay: "1.3s", marginLeft: -18 }} />
              <span className="dz-ind-drop" style={{ background: "#ffffff", animationDelay: "2.6s", marginLeft: 18 }} />
              <svg width="110" height="100" viewBox="0 0 24 24" fill="none" stroke="#c9d5ff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: "50%", bottom: 8, marginLeft: -55 }}>
                <path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="dz-ind-swing">Sale</span>
            </div>
            <TileText
              tag="COMMERCE"
              title="Retail & E-Commerce"
              desc="High-craft storefronts, seasonal collection pages, self-service CMS, and frictionless online checkout."
            />
          </Link>

          <Link className="dz-ind-tile dz-ind-narrow" href="/industries/service-businesses">
            <div className="dz-ind-vis" aria-hidden="true">
              <div style={{ position: "absolute", left: 24, right: 24, top: 26, display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 6 }}>
                {Array.from({ length: 21 }).map((_, i) => (
                  <span key={i} className={`dz-ind-day${i === 9 ? " is-pick" : ""}`} />
                ))}
              </div>
              <span className="dz-ind-toast" style={{ animationDuration: "5s", left: 24, right: "auto" }}>Appointment booked</span>
            </div>
            <TileText
              tag="OPERATIONS"
              title="Service Businesses"
              desc="Clear service catalogues, structured client intake, and automated booking and appointment workflows."
            />
          </Link>

          <Link className="dz-ind-tile dz-ind-wide" href="/industries/startups-founders">
            <div className="dz-ind-vis" aria-hidden="true" style={{ background: "linear-gradient(150deg,#0a1330,#1a2b6b)" }}>
              <svg className="dz-ind-trail" viewBox="0 0 400 190" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <path d="M90 170 C 160 160, 220 110, 290 50" fill="none" stroke="#93abff" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg className="dz-ind-rocket" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12zM14 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
              </svg>
              <span style={{ position: "absolute", right: 24, top: 20, padding: "6px 12px", borderRadius: 999, background: "rgba(255,255,255,.12)", color: "#c9d5ff", fontSize: 12, fontWeight: 800 }}>
                MVP → Scale
              </span>
            </div>
            <TileText
              tag="PRODUCT & SAAS"
              title="Startups & Founders"
              desc="Product discovery, clickable prototypes, rapid MVP engineering, and scalable architectures ready for growth."
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
