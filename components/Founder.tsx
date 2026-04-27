"use client";

import React from "react";
import { companies, testimonials, stats } from "@/data";
import { InfiniteMovingCards } from "./ui/InfiniteCards";

// ─────────────────────────────────────────────────────────────
//  All animation + marquee styles injected as a single block
// ─────────────────────────────────────────────────────────────
const styles = `
  /* ── Left-moving infinite marquee ── */
  @keyframes scroll-left {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  .marquee-outer {
    overflow: hidden;
    width: 100%;
    -webkit-mask-image: linear-gradient(
      to right,
      transparent 0%,
      black 10%,
      black 90%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to right,
      transparent 0%,
      black 10%,
      black 90%,
      transparent 100%
    );
  }

  .marquee-track {
    display: flex;
    width: max-content;
    animation: scroll-left 35s linear infinite;
    gap: 14px;
  }

  .marquee-track:hover {
    animation-play-state: paused;
  }

  /* ── Individual tech pill — brand-colored card style ── */
  .tech-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px 10px 14px;
    border-radius: 14px;
    border: 1.5px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    white-space: nowrap;
    cursor: default;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    flex-shrink: 0;
  }

  /* Left accent bar using brand color */
  .tech-pill::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--brand, goldenrod);
    border-radius: 14px 0 0 14px;
    opacity: 0.9;
  }

  /* Subtle brand-colored glow backdrop */
  .tech-pill::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at 10% 50%,
      color-mix(in srgb, var(--brand, goldenrod) 12%, transparent),
      transparent 65%
    );
    pointer-events: none;
  }

  .tech-pill:hover {
    transform: translateY(-3px) scale(1.05);
    border-color: color-mix(in srgb, var(--brand, goldenrod) 60%, transparent);
    box-shadow:
      0 6px 24px color-mix(in srgb, var(--brand, goldenrod) 25%, transparent),
      0 2px 8px rgba(0,0,0,0.4);
  }

  .tech-pill .pill-icon {
    width: 28px;
    height: 28px;
    object-fit: contain;
    border-radius: 5px;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
  }

  .tech-pill .pill-name {
    font-size: 0.85rem;
    font-weight: 800;
    letter-spacing: 0.03em;
    color: #ffffff;
    font-family: 'DM Mono', 'Fira Code', monospace;
    position: relative;
    z-index: 1;
    text-shadow: 0 1px 4px rgba(0,0,0,0.5);
  }

  /* ── Category label badge ── */
  .cat-badge {
    display: inline-block;
    font-size: 0.55rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding: 3px 8px;
    border-radius: 6px;
    background: color-mix(in srgb, var(--brand, goldenrod) 18%, transparent);
    color: color-mix(in srgb, var(--brand, goldenrod) 100%, white 20%);
    font-family: 'DM Mono', monospace;
    margin-left: 2px;
    position: relative;
    z-index: 1;
    border: 1px solid color-mix(in srgb, var(--brand, goldenrod) 30%, transparent);
  }

  /* ── Section label ── */
  .section-eyebrow {
    font-size: 0.65rem;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: goldenrod;
    text-align: center;
    margin-bottom: 1.2rem;
    font-family: 'DM Mono', monospace;
  }

  /* ── Golden glow divider ── */
  .gold-line {
    height: 1px;
    background: linear-gradient(
      to right,
      transparent,
      rgba(218,165,32,0.55) 25%,
      rgba(218,165,32,1) 50%,
      rgba(218,165,32,0.55) 75%,
      transparent
    );
    margin: 2.2rem auto;
    max-width: 520px;
    border: none;
  }

  /* ── Founder badge ── */
  .founder-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border: 1px solid rgba(218,165,32,0.38);
    border-radius: 9999px;
    padding: 5px 18px;
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: goldenrod;
    background: rgba(218,165,32,0.07);
    margin-bottom: 0.9rem;
    font-family: 'DM Mono', monospace;
  }

  .pulse-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: goldenrod;
    display: inline-block;
    animation: pulse 2.2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.3; transform: scale(0.65); }
  }

  /* ── Stats row ── */
  .stat-val {
    font-size: 2.1rem;
    font-weight: 800;
    color: goldenrod;
    line-height: 1;
    text-shadow: 0 0 22px rgba(218,165,32,0.45);
    font-family: 'DM Mono', monospace;
  }

  .stat-lbl {
    font-size: 0.63rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(218,165,32,0.5);
    font-family: 'DM Mono', monospace;
    margin-top: 4px;
  }
`;

// ── Double array so scroll looks infinite and seamless ──
function doubled<T>(arr: T[]): T[] {
  return [...arr, ...arr];
}

const Founder = () => {
  const looped = doubled(companies);

  return (
    <section id="testimonials" className="py-16 relative">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* ─── HEADING ─── */}
      <div className="flex flex-col items-center mb-2">
        <div className="founder-chip">
          <span className="pulse-dot" />
          Leadership &amp; Vision
        </div>

        <h1
          className="heading text-center"
          style={{ color: "goldenrod", marginBottom: "0.4rem" }}
        >
          Meet Our Founder
        </h1>

        <p
          className="text-center text-sm max-w-md"
          style={{ color: "rgba(218,165,32,0.55)", marginBottom: "0.5rem" }}
        >
          Five years of turning ambitious ideas into world-class digital products.
        </p>
      </div>

      <hr className="gold-line" />

      {/* ─── FOUNDER QUOTE CARDS ─── */}
      <div className="flex flex-col items-center">
        <div className="h-[50vh] md:h-[22rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden w-full">
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="slow"
          />
        </div>

        <hr className="gold-line" />

        {/* ─── TECH STACK MARQUEE (LEFT-MOVING) ─── */}
        <div className="w-full max-w-5xl px-2">
          <p className="section-eyebrow">Technologies We Master</p>

          <div className="marquee-outer ">
            <div className="marquee-track mt-10">
              {looped.map((company, idx) => (
                <div
                  key={`${company.id}-${idx}`}
                  className="tech-pill"
                  title={company.description}
                  style={{
                    /* subtle per-brand glow on hover via CSS var */
                    ["--brand" as string]: company.color ?? "goldenrod",
                  }}
                >
                  {/* Tech icon */}
                  <img
                    src={company.img}
                    alt={company.name}
                    className="pill-icon"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />

                  {/* Tech name as plain text — always visible, no broken-img risk */}
                  <span className="pill-name">{company.name}</span>

                  {/* Category micro-badge */}
                  {"category" in company && (
                    <span className="cat-badge">
                      {(company as { category: string }).category}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── STATS ROW ─── */}
        <div
          className="flex flex-wrap justify-center gap-10 mt-10 w-full max-w-3xl"
          style={{
            borderTop: "1px solid rgba(218,165,32,0.15)",
            paddingTop: "2rem",
          }}
        >
          {(stats ?? [
            { value: "5+",  label: "Years Experience"    },
            { value: "50+", label: "Projects Delivered"  },
            { value: "30+", label: "Happy Clients"       },
            { value: "22",  label: "Tech Stack Mastered" },
          ]).map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center"
            >
              <span className="stat-val">{s.value}</span>
              <span className="stat-lbl">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Founder;