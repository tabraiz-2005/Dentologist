import Link from "next/link";
import Faq from "@/components/Faq";
import RoiCalculator from "@/components/RoiCalculator";
import ImplantStory from "@/components/ImplantStory";
import { CtaBand, Icon } from "@/components/ui";
import { faqs, processSteps } from "@/lib/content";
import { services } from "@/lib/services";

const practiceTypes = ["General dentistry", "Implant centers", "Orthodontics", "Cosmetic dentistry", "Pediatric dentistry", "Periodontics", "Endodontics", "Multi-location groups", "DSOs"];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-ink pb-24 pt-36 text-white sm:pt-44">
        <div className="grain absolute inset-0 opacity-60" />
        <div className="absolute -right-32 top-10 h-[36rem] w-[36rem] rounded-full bg-mint-400/20 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

        <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-rise">
            <p className="eyebrow text-mint-300">Dental-only growth agency · Silicon Valley</p>
            <h1 className="mt-6 text-5xl leading-[0.98] sm:text-7xl">
              More booked patients.
              <span className="block italic text-mint-300">Less guesswork.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
              Dentologist helps US dental practices attract high-value patients for implants, Invisalign and cosmetic care, using SEO, Google Ads, conversion-built websites and AI chat. We report one number first: <strong className="text-white">cost per booked patient.</strong>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/free-audit" className="btn-mint px-7 py-4 text-base">
                Get my free growth audit <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn border border-white/20 px-7 py-4 text-base text-white hover:bg-white/10">
                Explore services
              </Link>
            </div>
            <ul className="mt-10 grid max-w-lg grid-cols-1 gap-3 text-sm text-white/70 sm:grid-cols-3">
              {["100% dental-focused", "One practice per area", "Month-to-month"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-mint-400" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Illustrative dashboard — shows the reporting style, not client data */}
          <div className="relative animate-rise [animation-delay:150ms]" aria-hidden="true">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Your growth dashboard</p>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/60">Sample</span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { k: "Booked patients", v: "↑ tracked", c: "text-mint-300" },
                  { k: "Cost / booked patient", v: "$ reported", c: "text-white" },
                  { k: "Calls answered", v: "% recorded", c: "text-white" },
                  { k: "Map pack rank", v: "Geo-grid", c: "text-gold" },
                ].map((m) => (
                  <div key={m.k} className="rounded-2xl bg-white/[0.06] p-4">
                    <p className="text-[11px] text-white/50">{m.k}</p>
                    <p className={`mt-1 font-display text-xl ${m.c}`}>{m.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-white/[0.06] p-4">
                <p className="text-[11px] text-white/50">New-patient leads by channel</p>
                <div className="mt-4 flex h-28 items-end gap-2">
                  {[34, 48, 42, 60, 55, 72, 68, 84, 79, 92, 88, 100].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-mint-600/60 to-mint-300" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 text-ink shadow-soft sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">New lead · 11:42 PM</p>
              <p className="mt-1 text-sm font-semibold">Implant consult request</p>
              <p className="text-xs text-ink/60">Captured by AI chat while you slept</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PRACTICE TYPES MARQUEE ---------- */}
      <section className="border-b border-ink/5 bg-white py-7" aria-label="Practice types we serve">
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap pr-12">
            {[...practiceTypes, ...practiceTypes].map((p, i) => (
              <span key={i} className="flex items-center gap-12 font-display text-xl text-ink/40">
                {p} <span className="text-mint-400">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROBLEM ---------- */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Why dental-only</p>
            <h2 data-reveal className="h-section mt-5">Generic agencies sell clicks. Practices need patients in chairs.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { t: "They don't know dentistry", b: "An implant patient and a cleaning patient need different keywords, pages, offers and follow-up. We build around your treatment mix." },
              { t: "They report vanity metrics", b: "Impressions and clicks don't pay for a CBCT scanner. We report calls, booked appointments and cost per booked patient." },
              { t: "They work for your competitor", b: "We partner with one practice per area for the same treatment focus. Your market is locked while you're with us." },
              { t: "They lock you into contracts", b: "After a 90-day onboarding, every plan is month-to-month. We earn the next month every month." },
            ].map((c) => (
              <div key={c.t} className="card">
                <h3 className="font-sans text-lg font-semibold">{c.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 3D IMPLANT SCROLL STORY ---------- */}
      <ImplantStory />

      {/* ---------- SERVICES ---------- */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 data-reveal className="h-section mt-5 max-w-2xl">A complete patient-acquisition system, run by dental marketers.</h2>
            </div>
            <Link href="/services" className="btn-ghost">All services</Link>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group card flex flex-col transition hover:-translate-y-1 hover:shadow-glow" data-reveal>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint-50 text-mint-600 transition group-hover:bg-ink group-hover:text-mint-300">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Learn more <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section id="process" className="container-x scroll-mt-24 py-24 sm:py-32">
        <p className="eyebrow">How it works</p>
        <h2 data-reveal className="h-section mt-5 max-w-3xl">From audit to fully booked in four steps.</h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <li key={s.n} className="bg-pearl p-8" data-reveal>
              <span className="font-display text-5xl text-mint-500">{s.n}</span>
              <h3 className="mt-6 font-sans text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- ROI ---------- */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Do the math</p>
            <h2 data-reveal className="h-section mt-5">What would a few more patients a month be worth?</h2>
            <p className="mt-5 text-ink/65">Drag the sliders to estimate the revenue opportunity for your practice.</p>
          </div>
          <div className="mt-12">
            <RoiCalculator />
          </div>
        </div>
      </section>

      {/* ---------- COMPARISON ---------- */}
      <section className="container-x py-24 sm:py-32">
        <div className="text-center">
          <p className="eyebrow justify-center">The difference</p>
          <h2 data-reveal className="h-section mx-auto mt-5 max-w-3xl">Dentologist vs. the usual options</h2>
        </div>
        <div className="mt-14 overflow-x-auto rounded-3xl border border-ink/10 bg-white shadow-soft">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink/10">
                <th className="p-5 font-semibold text-ink/50" scope="col"></th>
                <th className="bg-ink p-5 font-display text-lg text-white" scope="col">Dentologist</th>
                <th className="p-5 font-semibold" scope="col">Generalist agency</th>
                <th className="p-5 font-semibold" scope="col">Doing it yourself</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Works only with dental practices", true, false, "—"],
                ["Territory exclusivity", true, false, "—"],
                ["Reports cost per booked patient", true, false, false],
                ["Call tracking & recording", true, "Sometimes", false],
                ["HIPAA-conscious workflows", true, "Rarely", "Depends"],
                ["24/7 AI patient chat", true, false, false],
                ["Month-to-month after onboarding", true, "Rarely", true],
              ].map(([label, a, b, c]) => (
                <tr key={label as string} className="border-b border-ink/5 last:border-0">
                  <th scope="row" className="p-5 font-medium">{label}</th>
                  {[a, b, c].map((v, i) => (
                    <td key={i} className={`p-5 ${i === 0 ? "bg-mint-50/60 font-semibold" : "text-ink/60"}`}>
                      {v === true ? <Icon name="check" className="h-5 w-5 text-mint-600" /> : v === false ? <span className="text-ink/30">✕</span> : v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- FOUNDING PARTNERS (honest social proof for a new agency) ---------- */}
      <section className="bg-ink py-24 text-white sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-mint-300">Founding partner program</p>
            <h2 className="h-section mt-5">We&apos;re choosing a small group of practices to grow with first.</h2>
            <p className="mt-6 max-w-xl text-white/70">
              Founding partners get senior-strategist attention, locked founding pricing, and first claim on their territory. In return, we ask for honest feedback and — if we earn it — a case study.
            </p>
            <Link href="/free-audit" className="btn-mint mt-9">Apply for a founding spot</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "Locked founding pricing", b: "Your rate stays fixed for as long as you stay." },
              { t: "Territory priority", b: "First claim on your area before we open it to others." },
              { t: "Senior strategist", b: "Direct access to the founding team, not a junior account manager." },
              { t: "90-day performance review", b: "If we're not moving your numbers, we'll tell you — and adjust." },
            ].map((p) => (
              <li key={p.t} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6" data-reveal>
                <Icon name="check" className="h-5 w-5 text-mint-400" />
                <h3 className="mt-4 font-sans font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm text-white/60">{p.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="h-section mt-5">Questions dentists ask us</h2>
            <p className="mt-5 text-ink/65">Still curious? Ask Denti, our assistant, in the corner — or <Link href="/contact" className="font-semibold underline decoration-mint-400 underline-offset-4">talk to a human</Link>.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
