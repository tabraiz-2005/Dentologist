"use client";

import { useState } from "react";
import { Icon } from "./ui";

const GOALS = ["Implants", "Invisalign", "Cosmetic", "Full-arch", "New families", "Emergency", "Pediatric", "Ortho"];
const LOCATIONS = ["1", "2-3", "4-10", "10+"] as const;
const BUDGETS = [
  { v: "<2k", l: "Under $2k" },
  { v: "2-5k", l: "$2k – $5k" },
  { v: "5-10k", l: "$5k – $10k" },
  { v: "10k+", l: "$10k+" },
] as const;

type Errors = Record<string, string[] | undefined>;

export default function LeadForm({ source = "free-audit", compact = false }: { source?: string; compact?: boolean }) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Errors>({});
  const [form, setForm] = useState({
    goals: [] as string[],
    locations: "1" as (typeof LOCATIONS)[number],
    monthlyBudget: "2-5k" as (typeof BUDGETS)[number]["v"],
    practice: "",
    website: "",
    city: "",
    name: "",
    email: "",
    phone: "",
    message: "",
    company_fax: "",
  });

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));
  const toggleGoal = (g: string) =>
    set("goals", form.goals.includes(g) ? form.goals.filter((x) => x !== g) : [...form.goals, g]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) return setStep(2);
    setStatus("sending");
    setError("");
    setFieldErrors({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFieldErrors(data.fields || {});
        throw new Error(data.error || "Something went wrong.");
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-[32px] bg-mist p-10 text-center sm:p-14" role="status">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-white">
          <Icon name="check" className="h-7 w-7" />
        </div>
        <h3 className="display mt-6 text-5xl">You&apos;re in, {form.name.split(" ")[0]}.</h3>
        <p className="mx-auto mt-4 max-w-sm text-lg text-muted">
          A dental growth specialist is reviewing {form.practice || "your practice"} now. Expect your audit and a short call invite within 48 hours.
        </p>
      </div>
    );
  }

  const err = (k: string) => fieldErrors[k]?.[0];

  return (
    <form onSubmit={submit} className="relative rounded-[32px] bg-mist p-6 sm:p-10" noValidate>
      <div className="mb-6 flex items-center justify-between">
        <p className="font-mono text-[12px] uppercase tracking-[0.12em]">{step === 1 ? "Tell us about your practice" : "Where should we send your audit?"}</p>
        <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/50">0{step} / 02</p>
      </div>
      <div className="mb-8 h-[3px] overflow-hidden rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-iris transition-all duration-500" style={{ width: step === 1 ? "50%" : "100%" }} />
      </div>

      {/* Honeypot — hidden from humans */}
      <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" value={form.company_fax} onChange={(e) => set("company_fax", e.target.value)} className="hidden" aria-hidden="true" />

      {step === 1 ? (
        <div className="space-y-6">
          <fieldset>
            <legend className="label">Which patients do you want more of?</legend>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => toggleGoal(g)}
                  aria-pressed={form.goals.includes(g)}
                  className={`rounded-full border px-4 py-2.5 text-[15px] transition ${
                    form.goals.includes(g) ? "border-ink bg-ink text-white" : "border-ink/[0.08] bg-white hover:border-iris-300"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </fieldset>

          <div className={`grid gap-6 ${compact ? "" : "sm:grid-cols-2"}`}>
            <fieldset>
              <legend className="label">Locations</legend>
              <div className="grid grid-cols-4 gap-2">
                {LOCATIONS.map((l) => (
                  <button type="button" key={l} onClick={() => set("locations", l)} aria-pressed={form.locations === l}
                    className={`rounded-2xl border py-3.5 font-mono text-sm transition ${form.locations === l ? "border-ink bg-ink text-white" : "border-ink/[0.08] bg-white hover:border-iris-300"}`}>
                    {l}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="budget" className="label">Monthly marketing budget</label>
              <select id="budget" className="input" value={form.monthlyBudget} onChange={(e) => set("monthlyBudget", e.target.value as typeof form.monthlyBudget)}>
                {BUDGETS.map((b) => <option key={b.v} value={b.v}>{b.l}</option>)}
              </select>
            </div>
          </div>

          <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
            <Field id="practice" label="Practice name" value={form.practice} onChange={(v) => set("practice", v)} placeholder="Bright Smiles Dental" error={err("practice")} />
            <Field id="website" label="Website (optional)" value={form.website} onChange={(v) => set("website", v)} placeholder="brightsmiles.com" />
          </div>
          <Field id="city" label="City, State" value={form.city} onChange={(v) => set("city", v)} placeholder="San Jose, CA" />
        </div>
      ) : (
        <div className="space-y-4">
          <Field id="name" label="Your name" value={form.name} onChange={(v) => set("name", v)} placeholder="Dr. Jane Smith" autoComplete="name" error={err("name")} />
          <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
            <Field id="email" type="email" label="Work email" value={form.email} onChange={(v) => set("email", v)} placeholder="jane@brightsmiles.com" autoComplete="email" error={err("email")} />
            <Field id="phone" type="tel" label="Phone" value={form.phone} onChange={(v) => set("phone", v)} placeholder="(408) 555-0100" autoComplete="tel" error={err("phone")} />
          </div>
          <div>
            <label htmlFor="message" className="label">Anything we should know? (optional)</label>
            <textarea id="message" rows={3} className="input" value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="e.g. We just added a CBCT scanner and want more implant cases." />
          </div>
          <p className="text-sm text-ink/50">Please don&apos;t include any patient health information. We&apos;ll never share your details.</p>
        </div>
      )}

      {status === "error" && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        {step === 2 && (
          <button type="button" onClick={() => setStep(1)} className="btn-light">Back</button>
        )}
        <p className="text-[15px] text-ink/50">We only use this to reply to you.</p>
        <button type="submit" disabled={status === "sending" || (step === 1 && form.practice.trim().length < 2)} className="btn-dark ml-auto">
          {status === "sending" ? "Sending…" : step === 1 ? "Continue" : "Get my free audit"} <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40">
        <Icon name="shield" className="h-3.5 w-3.5" /> No contracts · No spam · 48-hour delivery
      </p>
    </form>
  );
}

function Field({ id, label, value, onChange, placeholder, type = "text", autoComplete, error }: {
  id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; autoComplete?: string; error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete}
        className={`input ${error ? "border-red-400" : ""}`} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      {error && <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
