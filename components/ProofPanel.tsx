"use client";

import { useEffect, useState } from "react";
import Constellation from "./Constellation";

/** Builds a heartbeat-style "call activity" path that scrolls. */
function makePath(seed: number, w = 420, h = 110) {
  const pts: string[] = [];
  const mid = h / 2;
  for (let x = 0; x <= w; x += 6) {
    const k = Math.floor((x + seed) / 6);
    const spike = k % 17 === 0 ? -42 : k % 17 === 1 ? 44 : k % 23 === 0 ? -30 : k % 23 === 1 ? 28 : 0;
    const noise = Math.sin(k * 1.7) * 4 + Math.cos(k * 0.9) * 3;
    pts.push(`${x},${mid + spike + noise}`);
  }
  return `M${pts.join(" L")}`;
}

const rows = [
  ["Channels", "Google Ads · Maps SEO · AI chat"],
  ["Target", "Implant & aligner consults"],
  ["Tracking", "Every call recorded and tagged"],
  ["Baseline", "Your last 90 days, measured first"],
  ["Metric", "Cost per booked patient"],
];

export default function ProofPanel() {
  const [seed, setSeed] = useState(0);
  const [calls, setCalls] = useState(24);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = setInterval(() => setSeed((s) => s + 6), 90);
    const b = setInterval(() => setCalls((c) => (c >= 41 ? 24 : c + 1)), 1400);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, []);

  return (
    <section id="proof" className="container-x scroll-mt-28 py-10 sm:py-16">
      <div className="relative min-h-[46rem] overflow-hidden rounded-[36px] bg-gradient-to-b from-[#B7A6E6] via-[#9C84E6] to-[#6E52C9] p-6 sm:p-10">
        {/* depth: perspective grid + network */}
        <div
          className="absolute inset-x-0 bottom-0 h-[60%] opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            transform: "perspective(700px) rotateX(62deg)",
            transformOrigin: "bottom",
          }}
        />
        <Constellation density={0.00016} linkDistance={150} color="255,255,255" glow="245,235,255" opacity={0.9} />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-[100px]" />

        <div className="relative flex flex-wrap justify-end gap-2">
          <span className="tag">Call tracking</span>
          <span className="tag">No vanity metrics</span>
        </div>

        {/* live readout */}
        <div className="glass relative mt-6 max-w-md sm:absolute sm:left-10 sm:top-10 sm:mt-0">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-ink/70">
              <span className="h-2 w-2 animate-pulseDot rounded-full bg-emerald-400" /> Line 01 · New patients
            </p>
            <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider">Sample</span>
          </div>
          <p className="mt-4 text-3xl tracking-[-0.04em]">Booked calls</p>
          <svg viewBox="0 0 420 110" className="mt-3 h-24 w-full" aria-hidden="true">
            <path d={makePath(seed)} fill="none" stroke="#8B6CF0" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-6xl tracking-[-0.06em] sm:text-7xl">{calls}</span>
            <span className="font-mono text-sm text-ink/60">/week</span>
          </p>
        </div>

        {/* plan card */}
        <div className="glass relative mt-6 sm:absolute sm:bottom-10 sm:right-10 sm:mt-0 sm:w-[34rem]">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/70">Growth plan · Practice 01</p>
            <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider">Measured</span>
          </div>
          <p className="mt-5 text-[28px] leading-[1.1] tracking-[-0.04em] sm:text-[34px]">Does every dollar turn into a patient in the chair?</p>
          <dl className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/70">{k}</dt>
                <dd className="text-[16px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="relative mt-8 max-w-lg text-[18px] leading-relaxed text-white/90 sm:absolute sm:bottom-10 sm:left-10 sm:mt-0">
          Every call tracked, every lead attributed, one monthly report. You see the same numbers we do. The dashboard shown is an illustrative sample.
        </p>
      </div>
    </section>
  );
}
