"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function RoiCalculator() {
  const [patients, setPatients] = useState(10);
  const [value, setValue] = useState(1800);
  const [months, setMonths] = useState(12);

  const { monthly, yearly } = useMemo(() => {
    const monthly = patients * value;
    return { monthly, yearly: monthly * months };
  }, [patients, value, months]);

  return (
    <div className="grid overflow-hidden rounded-[32px] bg-mist lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-10 p-8 sm:p-12">
        <Slider label="Extra new patients per month" value={patients} min={1} max={60} step={1} onChange={setPatients} display={`${patients}`} />
        <Slider label="Average first-year patient value" value={value} min={300} max={8000} step={100} onChange={setValue} display={fmt(value)}
          hint="General patients often fall around $800–$1,500/yr; implant and aligner cases can be far higher. Use your own numbers." />
        <Slider label="Months" value={months} min={3} max={24} step={1} onChange={setMonths} display={`${months} mo`} />
      </div>
      <div className="relative flex flex-col justify-between overflow-hidden bg-ink p-8 text-white sm:p-12">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-iris-600/60 blur-[90px]" />
        <div className="relative">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/60">Revenue opportunity</p>
          <p className="mt-6 font-light text-6xl tracking-[-0.06em] sm:text-7xl" aria-live="polite">{fmt(yearly)}</p>
          <p className="mt-2 text-sm text-white/60">over {months} months · {fmt(monthly)} per month</p>
        </div>
        <div className="relative mt-10">
          <p className="text-sm text-white/70">This is a planning estimate, not a guarantee. Your audit will model it with your real market data.</p>
          <Link href="/free-audit" className="btn-light mt-6 w-full">Model this for my practice</Link>
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, display, hint }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: string; hint?: string;
}) {
  const id = label.replace(/\W+/g, "-").toLowerCase();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/70">{label}</label>
        <span className="font-mono text-3xl tracking-[-0.04em]">{display}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4 h-[3px] w-full cursor-pointer appearance-none rounded-full accent-[#8B6CF0]"
        style={{ background: `linear-gradient(90deg,#8B6CF0 ${pct}%, rgba(11,11,13,.1) ${pct}%)` }} />
      {hint && <p className="mt-2 text-xs text-ink/50">{hint}</p>}
    </div>
  );
}
