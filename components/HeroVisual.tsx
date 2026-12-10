"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hero visual: an illustrative "results" scene, showing what a practice gets.
 * Local search card with the practice ranked #1, a new-patients chart, a booking
 * confirmation and a live activity feed. Pure HTML/CSS with a soft mouse-driven 3D tilt.
 */

const feed = [
  { icon: "★", tone: "text-amber-500", title: "New 5-star review", sub: "Google · just now" },
  { icon: "☎", tone: "text-brand-blue", title: "Missed call → booked", sub: "Recovered by AI chat" },
  { icon: "↑", tone: "text-emerald-500", title: "#1 for “implants near me”", sub: "Map pack · this week" },
  { icon: "✓", tone: "text-brand-purple", title: "Invisalign consult request", sub: "Website form · 9:14 PM" },
];

const results = [
  { name: "Bright Smiles Dental", rating: "4.9", reviews: "238", you: true },
  { name: "Downtown Dental Co.", rating: "4.3", reviews: "61", you: false },
  { name: "City Family Dentistry", rating: "4.1", reviews: "44", you: false },
];

function Stars({ dim = false }: { dim?: boolean }) {
  return <span className={`tracking-[-0.1em] ${dim ? "text-ink/25" : "text-amber-400"}`}>★★★★★</span>;
}

export default function HeroVisual({ className = "" }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [count, setCount] = useState(0);

  // Mouse-driven tilt
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.transform = `rotateY(${-8 + x * 6}deg) rotateX(${6 - y * 5}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Cycle the activity feed + count up the chart number
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % feed.length), 2800);
    let n = 0;
    const c = setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= 47) clearInterval(c);
    }, 40);
    return () => {
      clearInterval(t);
      clearInterval(c);
    };
  }, []);

  const item = feed[i];

  return (
    <div className={`relative [perspective:1400px] ${className}`} aria-hidden="true">
      {/* glow */}
      <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-25 blur-[110px]" />

      <div ref={stage} className="relative h-full w-full transition-transform duration-75 [transform-style:preserve-3d]" style={{ transform: "rotateY(-8deg) rotateX(6deg)" }}>
        {/* ---------- MAIN: local search card ---------- */}
        <div className="absolute inset-0 grid place-items-center">
          <div className="w-[min(380px,80%)] overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_40px_80px_-30px_rgba(27,17,80,.35)]">
            {/* search bar */}
            <div className="flex items-center gap-3 border-b border-ink/[0.06] px-5 py-4">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink/40" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <span className="text-[14px] text-ink/70">dentist near me</span>
              <span className="ml-auto rounded-full bg-mist px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/50">Local search</span>
            </div>
            {/* map */}
            <div className="relative h-36 overflow-hidden bg-[#EEF0FA]">
              <svg viewBox="0 0 400 144" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <path d="M0 98 C80 88 120 120 200 100 S330 60 400 72" stroke="#fff" strokeWidth="9" fill="none" />
                <path d="M120 0 C130 50 110 90 140 144" stroke="#fff" strokeWidth="7" fill="none" />
                <path d="M290 0 C270 40 300 90 280 144" stroke="#fff" strokeWidth="6" fill="none" />
                <path d="M0 40 L400 28" stroke="#fff" strokeWidth="4" fill="none" />
                <rect x="20" y="52" width="70" height="30" rx="6" fill="#E3E6F5" />
                <rect x="170" y="10" width="80" height="22" rx="6" fill="#E3E6F5" />
                <rect x="310" y="96" width="70" height="34" rx="6" fill="#E3E6F5" />
              </svg>
              {/* competitor pins */}
              {[[22, 30], [72, 70], [84, 25]].map(([l, t], k) => (
                <span key={k} className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink/25" style={{ left: `${l}%`, top: `${t}%` }} />
              ))}
              {/* your pin */}
              <span className="absolute left-[48%] top-[52%] -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 animate-ping2 rounded-full bg-brand" />
                <span className="relative grid h-9 w-9 place-items-center rounded-full border-[3px] border-white bg-brand text-[11px] font-semibold text-white shadow-lg">#1</span>
              </span>
            </div>
            {/* results */}
            <ul className="p-3">
              {results.map((r, k) => (
                <li key={r.name} className={`flex items-center gap-3 rounded-2xl px-3 py-3 ${r.you ? "bg-gradient-to-r from-[#19C3F0]/10 via-[#3B5BFA]/10 to-[#7B2FF0]/10 ring-1 ring-[#3B5BFA]/20" : ""}`}>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[11px] ${r.you ? "bg-brand text-white" : "bg-mist text-ink/40"}`}>{k + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-[14px] ${r.you ? "font-semibold text-ink" : "text-ink/40"}`}>{r.name}</p>
                    <p className="text-[11px] text-ink/50">
                      <span className={r.you ? "text-ink" : "text-ink/40"}>{r.rating}</span> <Stars dim={!r.you} /> <span className="text-ink/35">({r.reviews})</span>
                    </p>
                  </div>
                  {r.you && <span className="rounded-full bg-ink px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white">Book</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- TOP RIGHT: patients chart ---------- */}
        <div className="absolute right-0 top-[4%] w-[min(220px,46%)] [transform:translateZ(70px)]">
          <div className="animate-float rounded-[22px] border border-white/70 bg-white/[0.97] p-5 shadow-soft backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">New patients</p>
              <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/35">Sample</span>
            </div>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-light tracking-[-0.06em]">{count}</span>
              <span className="text-[11px] font-medium text-emerald-500">this month</span>
            </p>
            <svg viewBox="0 0 200 70" className="mt-2 h-16 w-full">
              <defs>
                <linearGradient id="hv-line" x1="0" x2="1"><stop offset="0" stopColor="#19C3F0" /><stop offset=".5" stopColor="#3B5BFA" /><stop offset="1" stopColor="#7B2FF0" /></linearGradient>
                <linearGradient id="hv-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3B5BFA" stopOpacity=".18" /><stop offset="1" stopColor="#3B5BFA" stopOpacity="0" /></linearGradient>
              </defs>
              <path d="M0 60 C25 58 35 50 55 52 S90 38 110 40 S150 22 170 18 S190 8 200 6 L200 70 L0 70Z" fill="url(#hv-fill)" />
              <path d="M0 60 C25 58 35 50 55 52 S90 38 110 40 S150 22 170 18 S190 8 200 6" fill="none" stroke="url(#hv-line)" strokeWidth="3" strokeLinecap="round" strokeDasharray="600" className="animate-draw" />
              <circle cx="200" cy="6" r="4" fill="#7B2FF0" />
            </svg>
          </div>
        </div>

        {/* ---------- BOTTOM LEFT: booking confirmation ---------- */}
        <div className="absolute bottom-[6%] left-0 hidden w-[min(240px,56%)] sm:block [transform:translateZ(90px)]">
          <div className="animate-float rounded-[22px] border border-white/70 bg-white/90 p-4 shadow-soft backdrop-blur-xl [animation-delay:-2s]">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <div>
                <p className="text-[14px] font-medium tracking-[-0.01em]">Implant consult booked</p>
                <p className="text-[11px] text-ink/50">Tue · 10:30 AM · via website</p>
              </div>
            </div>
            <div className="mt-3 flex gap-1.5">
              {["Mon", "Tue", "Wed", "Thu"].map((d) => (
                <span key={d} className={`flex-1 rounded-lg py-1.5 text-center font-mono text-[9px] uppercase ${d === "Tue" ? "bg-ink text-white" : "bg-mist text-ink/40"}`}>{d}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- TOP LEFT: live activity feed ---------- */}
        <div className="absolute left-0 top-[4%] hidden w-[min(230px,46%)] sm:block [transform:translateZ(50px)]">
          <div className="animate-float [animation-delay:-4s]">
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
              <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" /> Live activity
            </p>
            <div key={i} className="animate-pop rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-soft backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-[15px] ${item.tone}`}>{item.icon}</span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium">{item.title}</p>
                  <p className="text-[10px] text-ink/45">{item.sub}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- BOTTOM RIGHT: cost per patient chip ---------- */}
        <div className="absolute bottom-0 right-[4%] hidden sm:block [transform:translateZ(110px)]">
          <div className="animate-float rounded-full bg-ink px-4 py-2.5 shadow-float [animation-delay:-1s]">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              Cost / booked patient <span className="ml-1 text-white">tracked</span>
            </p>
          </div>
        </div>
      </div>

      <p className="absolute -bottom-8 left-0 right-0 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-ink/30">Illustrative preview</p>
    </div>
  );
}
