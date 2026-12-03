"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const SR_WORDS = ["WHAT'S NEXT", "AI AGENTS", "WEBSITES", "MOBILE APPS", "UI/UX"];
const SR_HOLD = 2600;

const DESIGN_HERO_CSS = `
.design-hero-root .sr {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: clamp(72px, 11svh, 120px) 0 clamp(32px, 5svh, 72px);
  color: #ffffff;
  background: radial-gradient(70% 60% at 30% 42%, #1a2b6b 0%, transparent 70%), #0a1330;
  font-family: var(--font-manrope), 'Manrope', sans-serif;
}
.design-hero-root .sr-ghost {
  position: absolute;
  left: 0;
  top: 54%;
  z-index: 0;
  white-space: nowrap;
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-weight: 800;
  font-size: 34vw;
  line-height: 1;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(147, 171, 255, 0.09);
  transform: translateY(-50%);
  animation: designSrDrift 40s linear infinite;
  pointer-events: none;
}
@keyframes designSrDrift { to { transform: translate(-50%, -50%); } }
.design-hero-root .sr-stage {
  position: relative;
  z-index: 1;
  width: min(1260px, calc(100% - 9vw));
  margin: 0 auto;
}
.design-hero-root .sr-over {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #93abff;
  margin-bottom: 22px;
}
.design-hero-root h1.sr-h {
  margin: 0;
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-weight: 800;
  color: #ffffff;
}
.design-hero-root .sr-l1 {
  display: block;
  font-size: clamp(48px, 7vw, 120px);
  line-height: 1;
  letter-spacing: -0.06em;
}
.design-hero-root .sr-l2 {
  display: flex;
  align-items: flex-end;
  flex-wrap: nowrap;
  white-space: nowrap;
  height: 1em;
  margin-top: 0.04em;
  font-size: clamp(44px, 10vw, 180px);
  line-height: 1;
  letter-spacing: -0.065em;
  color: #93abff;
}
.design-hero-root .sr-slot {
  display: inline-flex;
  flex: none;
  white-space: nowrap;
  transition: width 0.75s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.design-hero-root .sr-dot { flex: none; color: #315dff; }
.design-hero-root .sr-cell {
  position: relative;
  display: inline-block;
  height: 1em;
  line-height: 1;
  vertical-align: top;
  clip-path: inset(0 -0.5em);
}
.design-hero-root .sr-cell > b { visibility: hidden; font-weight: inherit; white-space: pre; }
.design-hero-root .sr-col {
  position: absolute;
  left: 50%;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  translate: -50% 0;
}
.design-hero-root .sr-col span { display: block; height: 1em; line-height: 1; white-space: pre; }
.design-hero-root .sr-fitm {
  position: absolute;
  left: -9999px;
  top: 0;
  visibility: hidden;
  white-space: nowrap;
  font-size: 100px;
}
.design-hero-root .sr-low {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 32px;
  align-items: end;
  margin-top: 48px;
}
.design-hero-root .sr-sub {
  margin: 0 0 24px;
  max-width: 520px;
  font-size: 18px;
  line-height: 1.6;
  color: rgba(214, 223, 255, 0.76);
}
.design-hero-root .sr-acts { display: flex; gap: 12px; flex-wrap: wrap; }
.design-hero-root .sr-btn {
  border: 0;
  border-radius: 999px;
  padding: 16px 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 13px;
  line-height: 1.2;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
}
.design-hero-root .sr-btn:hover { transform: translateY(-3px); }
.design-hero-root .sr-btn.white { background: #ffffff; color: #182b68; }
.design-hero-root .sr-btn.ghost {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #ffffff;
}
.design-hero-root .sr-idx { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.design-hero-root .sr-idx button {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  width: 100%;
  padding: 3px 0;
  border: 0;
  background: none;
  font-family: var(--font-manrope), 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: rgba(214, 223, 255, 0.42);
  cursor: pointer;
  transition: color 0.3s ease;
}
.design-hero-root .sr-idx button:hover { color: rgba(255, 255, 255, 0.8); }
.design-hero-root .sr-idx button:focus-visible { outline: 2px solid #93abff; outline-offset: 4px; border-radius: 4px; }
.design-hero-root .sr-idx i {
  display: block;
  width: 28px;
  height: 2px;
  background: rgba(255, 255, 255, 0.14);
  overflow: hidden;
  transition: width 0.4s ease;
}
.design-hero-root .sr-idx i::after {
  content: '';
  display: block;
  height: 100%;
  width: 0;
  background: #93abff;
}
.design-hero-root .sr-idx button.on { color: #ffffff; }
.design-hero-root .sr-idx button.on i { width: 56px; }
.design-hero-root .sr-idx button.on i::after { animation: designSrFill var(--sr-hold, 2600ms) linear forwards; }
@keyframes designSrFill { to { width: 100%; } }

@media (min-width: 761px) and (max-height: 860px) {
  .design-hero-root .sr-l1 { font-size: clamp(40px, min(7vw, 11svh), 120px); }
  .design-hero-root .sr-over { margin-bottom: 14px; }
  .design-hero-root .sr-low { margin-top: clamp(18px, 4svh, 48px); }
  .design-hero-root .sr-sub { font-size: 16px; margin-bottom: 16px; }
}
@media (max-width: 760px) {
  .design-hero-root .sr { padding: 72px 0 36px; }
  .design-hero-root .sr-low { grid-template-columns: minmax(0, 1fr); margin-top: 32px; }
  .design-hero-root .sr-idx { grid-auto-flow: column; justify-content: start; gap: 14px; overflow-x: auto; }
  .design-hero-root .sr-idx button { font-size: 11px; justify-content: flex-start; white-space: nowrap; min-height: 36px; }
  .design-hero-root .sr-idx i { display: none; }
  .design-hero-root .sr-sub { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .design-hero-root .sr-ghost { animation: none; }
  .design-hero-root .sr-slot { transition: none; }
}
`;

export default function DesignHero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const srSlot = root.querySelector<HTMLElement>("#designSrSlot");
    const srLine = root.querySelector<HTMLElement>(".sr-l2");
    const srStage = root.querySelector<HTMLElement>(".sr-stage");
    const srButtons = Array.from(root.querySelectorAll<HTMLButtonElement>(".sr-idx button"));
    const entranceItems = Array.from(root.querySelectorAll<HTMLElement>("[data-entrance]"));
    const srReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!srReduce && entranceItems.length) {
      gsap.fromTo(
        entranceItems,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }

    let srPrev = "";
    let srCur = 0;
    let srTimer: ReturnType<typeof setTimeout> | undefined;
    let srAlive = true;

    const srFit = () => {
      if (!srSlot || !srLine || !srStage) return;
      const m = document.createElement("span");
      m.className = "sr-fitm";
      srLine.append(m);
      let widest = 0;
      SR_WORDS.forEach((w) => {
        m.textContent = `${w}.`;
        widest = Math.max(widest, m.getBoundingClientRect().width);
      });
      m.remove();
      if (!widest) return;
      const size = Math.min(
        180,
        Math.floor(((srStage.clientWidth * 0.98) / widest) * 100),
        Math.max(44, Math.floor(window.innerHeight * 0.18)),
      );
      srLine.style.fontSize = `${size}px`;
      srSlot.style.transition = "none";
      srSlot.style.width = "auto";
      srSlot.style.width = `${srSlot.scrollWidth}px`;
      void srSlot.offsetWidth;
      srSlot.style.transition = "";
    };

    const srRender = (word: string) => {
      if (!srSlot) return;
      srSlot.style.width = `${srSlot.offsetWidth}px`;
      srSlot.textContent = "";
      [...word].forEach((ch, i) => {
        const cell = document.createElement("span");
        const sizer = document.createElement("b");
        const col = document.createElement("span");
        cell.className = "sr-cell";
        col.className = "sr-col";
        sizer.textContent = ch;
        [srPrev[i] || " ", String.fromCharCode(65 + ((i * 7 + word.length) % 26)), ch].forEach(
          (c) => {
            const span = document.createElement("span");
            span.textContent = c;
            col.append(span);
          },
        );
        cell.append(sizer, col);
        srSlot.append(cell);
        if (srPrev && !srReduce) {
          col.animate([{ transform: "translateY(0)" }, { transform: "translateY(-66.666%)" }], {
            duration: 760,
            delay: i * 55,
            easing: "cubic-bezier(.55,1.55,.45,1)",
            fill: "forwards",
          });
        } else {
          col.style.transform = "translateY(-66.666%)";
        }
      });
      const width = Array.from(srSlot.querySelectorAll<HTMLElement>(".sr-cell")).reduce(
        (t, c) => t + c.getBoundingClientRect().width,
        0,
      );
      void srSlot.offsetWidth;
      srSlot.style.width = `${width}px`;
      srPrev = word;
    };

    const srGo = (i: number) => {
      if (!srAlive) return;
      srCur = i;
      srRender(SR_WORDS[i]);
      srButtons.forEach((b, k) => {
        b.classList.remove("on");
        b.setAttribute("aria-pressed", String(k === i));
        b.style.setProperty("--sr-hold", `${SR_HOLD}ms`);
      });
      const active = srButtons[i];
      if (active) {
        void active.offsetWidth;
        active.classList.add("on");
      }
      if (srTimer) clearTimeout(srTimer);
      if (!srReduce) srTimer = setTimeout(() => srGo((srCur + 1) % SR_WORDS.length), SR_HOLD);
    };

    const handlers = srButtons.map((b) => {
      const handler = () => srGo(Number(b.dataset.sr) || 0);
      b.addEventListener("click", handler);
      return { b, handler };
    });

    const onResize = () => srFit();
    if (srSlot) {
      window.addEventListener("resize", onResize);
      document.fonts.ready.then(() => {
        if (!srAlive) return;
        srFit();
        srGo(srReduce ? SR_WORDS.length - 1 : 0);
      });
    }

    return () => {
      srAlive = false;
      if (srTimer) clearTimeout(srTimer);
      window.removeEventListener("resize", onResize);
      handlers.forEach(({ b, handler }) => b.removeEventListener("click", handler));
      gsap.killTweensOf(entranceItems);
    };
  }, []);

  return (
    <div ref={rootRef} className="design-hero-root">
      <style dangerouslySetInnerHTML={{ __html: DESIGN_HERO_CSS }} />
      <section className="sr" id="hero">
        <div className="sr-ghost" aria-hidden="true">
          SPARSH SPARSH SPARSH
        </div>
        <div className="sr-stage">
          <div className="sr-over" data-entrance="">
            INDEPENDENT DIGITAL PRODUCT STUDIO
          </div>
          <h1
            className="sr-h"
            aria-label="We build what's next: AI agents, websites, mobile apps and UI/UX."
          >
            <span className="sr-l1" data-entrance="">
              We Build
            </span>
            <span className="sr-l2" data-entrance="" aria-hidden="true">
              <span className="sr-slot" id="designSrSlot">
                WHAT&apos;S NEXT
              </span>
              <span className="sr-dot">.</span>
            </span>
          </h1>
          <div className="sr-low">
            <div data-entrance="">
              <p className="sr-sub">
                Thoughtful UI/UX. Apps and websites that perform. AI that does real work. One studio
                from first sketch to launch.
              </p>
              <div className="sr-acts">
                <Link className="sr-btn white" href="/contact-us">
                  Start your project
                </Link>
                <a className="sr-btn ghost" href="#ui-ux">
                  Explore our services
                </a>
              </div>
            </div>
            <ol className="sr-idx" data-entrance="">
              {SR_WORDS.map((word, idx) => (
                <li key={word}>
                  <button type="button" data-sr={idx}>
                    {word}
                    <i />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
