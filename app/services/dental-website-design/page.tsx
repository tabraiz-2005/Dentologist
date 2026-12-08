import Link from "next/link";
import Constellation from "@/components/Constellation";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import { CtaBand, Icon, JsonLd } from "@/components/ui";
import { getService } from "@/lib/services";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";
import { wd } from "@/lib/websiteDesign";

export const metadata = pageMeta({
  title: "Dental Website Design | Custom Websites for Dentists & Specialists",
  description:
    "Custom dental website design by a dental-only agency. Mobile-first, SEO-ready, WCAG 2.1 AA accessible, with online booking, digital forms, payments and patient education built in.",
  path: "/services/dental-website-design",
  keywords: ["dental website design", "dentist website design", "dental web design company", "ADA accessible dental website"],
});

/** CSS-only browser + phone mockup of a sample practice site. */
function DeviceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      <div className="absolute -inset-10 rounded-full bg-iris-200/50 blur-[90px]" />
      {/* browser */}
      <div className="relative overflow-hidden rounded-[22px] border border-ink/[0.06] bg-white shadow-float">
        <div className="flex items-center gap-1.5 border-b border-ink/[0.06] bg-mist px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" /><span className="h-2.5 w-2.5 rounded-full bg-ink/15" /><span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="ml-3 flex-1 rounded-full bg-white px-3 py-1 font-mono text-[10px] text-ink/40">yourpractice.com</span>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-semibold tracking-tight">Bright Smiles <span className="text-iris">Dental</span></span>
            <span className="rounded-full bg-ink px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white">Book online</span>
          </div>
          <p className="mt-8 text-[30px] font-light leading-[0.95] tracking-[-0.05em]">Gentle care.<br />Beautiful smiles.</p>
          <div className="mt-5 flex gap-2">
            <span className="rounded-full bg-iris px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white">New patients</span>
            <span className="rounded-full border border-ink/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider">Implants</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {["Implants", "Invisalign", "Whitening"].map((t) => (
              <div key={t} className="rounded-xl bg-mist p-3">
                <div className="h-8 rounded-lg bg-gradient-to-br from-iris-100 to-iris-200" />
                <p className="mt-2 text-[10px]">{t}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-mist p-3">
            <span className="text-[11px] text-amber-500">★★★★★</span>
            <span className="text-[10px] text-ink/60">Patient reviews from Google</span>
          </div>
        </div>
      </div>
      {/* phone */}
      <div className="absolute -bottom-10 -right-4 w-[150px] overflow-hidden rounded-[26px] border-[5px] border-ink bg-white shadow-float sm:-right-10 sm:w-[170px]">
        <div className="p-3.5">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-ink/15" />
          <p className="font-mono text-[8px] uppercase tracking-wider text-ink/50">Request appointment</p>
          <div className="mt-2 space-y-1.5">
            {["Name", "Phone", "Preferred time"].map((f) => (
              <div key={f} className="rounded-md bg-mist px-2 py-1.5 text-[8px] text-ink/40">{f}</div>
            ))}
          </div>
          <div className="mt-2.5 rounded-full bg-ink py-1.5 text-center font-mono text-[8px] uppercase tracking-wider text-white">Book</div>
          <p className="mt-2 flex items-center gap-1 text-[8px] text-ink/50"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Confirmed in seconds</p>
        </div>
      </div>
      {/* speed badge */}
      <div className="glass absolute -left-4 bottom-[18%] !rounded-2xl !p-3.5 sm:-left-14">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50">Mobile load</p>
        <p className="text-2xl font-light tracking-[-0.04em]">&lt;2s <span className="font-mono text-[10px] text-iris">target</span></p>
      </div>
    </div>
  );
}

/** Website at the centre, with channels arranged around it. */
function Hub() {
  const n = wd.hub.spokes.length;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <div className="absolute inset-[14%] rounded-full border border-dashed border-ink/15" />
      <div className="absolute inset-[30%] rounded-full border border-ink/[0.08]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        {wd.hub.spokes.map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return <line key={i} x1="50" y1="50" x2={50 + Math.cos(a) * 36} y2={50 + Math.sin(a) * 36} stroke="#8B6CF0" strokeOpacity=".35" strokeWidth=".3" strokeDasharray="1 1" />;
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 grid h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-center text-white shadow-float">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/50 sm:text-[10px]">The hub</p>
          <p className="mt-1 text-lg tracking-[-0.03em] sm:text-2xl">Your website</p>
        </div>
        <span className="absolute inset-0 animate-ping rounded-full bg-iris/20 [animation-duration:3s]" />
      </div>
      {wd.hub.spokes.map((sp, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return (
          <span
            key={sp}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] shadow-soft sm:text-[11px]"
            style={{ left: `${50 + Math.cos(a) * 38}%`, top: `${50 + Math.sin(a) * 38}%` }}
          >
            {sp}
          </span>
        );
      })}
    </div>
  );
}

export default function WebsiteDesignPage() {
  const s = getService("dental-website-design")!;
  return (
    <>
      <JsonLd data={[serviceLd(s), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Dental Website Design", path: "/services/dental-website-design" }])]} />

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden pb-24 pt-40 sm:pt-48">
        <Constellation density={0.00006} />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow animate-rise">{wd.hero.eyebrow}</p>
            <h1 className="display mt-8 animate-rise text-[56px] sm:text-[80px] lg:text-[104px] [animation-delay:80ms]">{wd.hero.title}</h1>
            <p className="mt-6 animate-rise text-[28px] font-light leading-tight tracking-[-0.04em] text-iris sm:text-[36px] [animation-delay:120ms]">{wd.hero.tagline}</p>
            <p className="mt-8 max-w-xl animate-rise text-lg leading-relaxed text-muted sm:text-xl [animation-delay:160ms]">{wd.hero.intro}</p>
            <div className="mt-12 flex animate-rise flex-wrap items-center gap-8 [animation-delay:240ms]">
              <Link href="#evaluation" className="btn-dark px-8 py-5">Free website evaluation <span aria-hidden="true">→</span></Link>
              <Link href="#process" className="btn-text">See our process <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <DeviceMockup />
        </div>
      </section>

      {/* ---------- FLUENT IN DENTISTRY ---------- */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">{wd.fluent.tagline}</p>
            <h2 className="h-section mt-8" data-reveal>{wd.fluent.title}</h2>
          </div>
          <div>
            <p className="text-[24px] leading-snug tracking-[-0.02em] sm:text-[28px]">{wd.fluent.lead}</p>
            <p className="mt-6 text-lg leading-relaxed text-muted">{wd.fluent.body}</p>
          </div>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wd.fluent.questions.map((q, i) => (
            <div key={q.k} className="card" data-reveal>
              <span className="font-mono text-sm text-iris">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h-card mt-10">{q.k}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{q.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- WHY ---------- */}
      <section className="container-x py-10 sm:py-16">
        <div className="relative overflow-hidden rounded-[36px] bg-ink px-6 py-16 text-white sm:px-16 sm:py-24">
          <div className="absolute -left-32 -top-48 h-[36rem] w-[36rem] rounded-full bg-iris-600/40 blur-[130px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow text-white/50">Why Dentologist</p>
              <h2 className="display mt-8 text-[44px] sm:text-6xl lg:text-7xl">{wd.why.title}</h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-white/60">{wd.why.problem}</p>
              <p className="text-white/90">{wd.why.promise}</p>
              <Link href="#evaluation" className="btn-light mt-4">{wd.why.cta} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wd.reasons.map((r, i) => (
              <div key={r.t} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7" data-reveal>
                <span className="font-mono text-sm text-iris-300">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-[22px] tracking-[-0.03em]">{r.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{r.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- EXPERTS ---------- */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="h-section mt-8" data-reveal>{wd.experts.title}</h2>
          </div>
          <div className="space-y-6">
            {wd.experts.body.map((p, i) => (
              <p key={i} className={i === 2 ? "text-[24px] leading-snug tracking-[-0.02em]" : "text-lg leading-relaxed text-muted"}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURES ---------- */}
      <section className="container-x py-20 sm:py-28">
        <p className="eyebrow">What every site includes</p>
        <h2 className="h-section mt-8 max-w-4xl" data-reveal>Outperform the competition.</h2>
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">{wd.featuresIntro}</p>
        <div className="mt-16 grid gap-px overflow-hidden rounded-[32px] bg-ink/[0.07] md:grid-cols-2 lg:grid-cols-3">
          {wd.features.map((f) => (
            <div key={f.t} className="bg-pearl p-8 sm:p-10" data-reveal>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mist"><Icon name={f.icon} className="h-5 w-5" /></span>
              <h3 className="mt-10 text-[24px] tracking-[-0.03em]">{f.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{f.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- PROCESS (dark) ---------- */}
      <section id="process" className="container-x scroll-mt-28 py-10 sm:py-16">
        <div className="relative overflow-hidden rounded-[36px] bg-ink px-6 py-20 text-white sm:px-16 sm:py-28">
          <div className="absolute -right-32 -top-48 h-[44rem] w-[44rem] rounded-full bg-iris-600/45 blur-[140px]" />
          <div className="relative">
            <p className="eyebrow text-white/50">Our process</p>
            <h2 className="display mt-8 max-w-4xl text-[48px] sm:text-7xl lg:text-[88px]">A creative, concierge-style process.</h2>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-white/65">{wd.processIntro}</p>
            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {wd.process.map((p) => (
                <div key={p.n} className="flex min-h-[18rem] flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm" data-reveal>
                  <span className="font-mono text-sm text-iris-300">{p.n}</span>
                  <h3 className="mt-auto pt-12 text-[28px] tracking-[-0.04em]">{p.t}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/60">{p.b}</p>
                  <span className="tag-dark mt-6 self-start">{p.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PATIENT EDUCATION ---------- */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Patient education</p>
            <h2 className="h-section mt-8" data-reveal>{wd.education.title}</h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{wd.education.body}</p>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {wd.education.outcomes.map((o) => (
                <div key={o.k} className="rounded-[20px] bg-ink p-5 text-white" data-reveal>
                  <p className="text-[18px] tracking-[-0.02em] text-iris-200">{o.k}</p>
                  <p className="mt-1.5 text-[14px] text-white/60">{o.v}</p>
                </div>
              ))}
            </div>
          </div>
          <ul className="card space-y-1 !p-4 sm:!p-6">
            {wd.education.points.map((p, i) => (
              <li key={p} className="flex items-center gap-5 rounded-[20px] bg-white p-5 text-[17px]" data-reveal>
                <span className="font-mono text-sm text-iris">{String(i + 1).padStart(2, "0")}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- SPECIALTIES ---------- */}
      <section className="container-x py-20 sm:py-28">
        <p className="eyebrow">Built for every specialty</p>
        <h2 className="h-section mt-8 max-w-4xl" data-reveal>Content that speaks your specialty.</h2>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wd.specialties.map((sp, i) => (
            <div key={sp.t} className="card min-h-[14rem] !p-8" data-reveal>
              <span className="font-mono text-sm text-iris">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-10 text-[24px] tracking-[-0.03em]">{sp.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{sp.b}</p>
            </div>
          ))}
          <Link href="#evaluation" className="flex min-h-[14rem] flex-col justify-between rounded-[28px] bg-ink p-8 text-white transition hover:bg-ink-600" data-reveal>
            <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-white/50">Your practice</span>
            <span className="text-[24px] tracking-[-0.03em]">Get a free evaluation for your specialty <span aria-hidden="true">→</span></span>
          </Link>
        </div>
      </section>

      {/* ---------- ACCESSIBILITY (lavender panel) ---------- */}
      <section className="container-x py-10 sm:py-16">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-b from-[#B7A6E6] via-[#9C84E6] to-[#6E52C9] p-8 sm:p-16">
          <Constellation density={0.00012} linkDistance={150} color="255,255,255" glow="245,235,255" opacity={0.8} />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div className="text-white">
              <div className="flex flex-wrap gap-2">
                <span className="tag">WCAG 2.1 AA</span>
                <span className="tag">ADA-minded</span>
              </div>
              <h2 className="display mt-10 text-[48px] sm:text-7xl">{wd.accessibility.title}</h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/90">{wd.accessibility.body}</p>
              <p className="mt-6 max-w-xl text-sm text-white/70">{wd.accessibility.note}</p>
            </div>
            <div className="glass">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/60">Accessibility checklist</p>
              <ul className="mt-5 divide-y divide-ink/10 border-t border-ink/10">
                {wd.accessibility.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 py-3.5 text-[16px]">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-iris" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PRACTICE TOOLS ---------- */}
      <section className="container-x py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Practice tools</p>
            <h2 className="h-section mt-8 max-w-3xl" data-reveal>Less phone tag. Happier patients.</h2>
          </div>
          <p className="max-w-md text-lg text-muted">Your website should take work off your front desk, not add to it.</p>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {wd.tools.map((t, i) => (
            <div key={t.t} className="card min-h-[15rem]" data-reveal>
              <span className="font-mono text-sm text-iris">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h-card mt-12">{t.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{t.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CARE ---------- */}
      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">After launch</p>
            <h2 className="h-section mt-8" data-reveal>{wd.care.title}</h2>
          </div>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {wd.care.points.map((p) => (
              <div key={p.t} className="grid gap-2 py-7 sm:grid-cols-[14rem_1fr]">
                <dt className="text-[22px] tracking-[-0.03em]">{p.t}</dt>
                <dd className="text-[17px] text-muted">{p.b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- HUB / ATTRACT MORE PATIENTS ---------- */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Attract more new patients</p>
            <h2 className="h-section mt-8" data-reveal>{wd.hub.title}</h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{wd.hub.body}</p>
            <div className="mt-10 flex flex-col gap-3">
              {[
                ["Dental SEO", "/services/dental-seo"],
                ["Google Ads & PPC", "/services/google-ads-for-dentists"],
                ["Reviews & Reputation", "/services/reputation-management"],
                ["Social & Content", "/services/social-media-for-dentists"],
              ].map(([l, h]) => (
                <Link key={h} href={h} className="flex items-center justify-between rounded-[20px] bg-mist px-6 py-5 text-[17px] transition hover:bg-white hover:shadow-soft">
                  {l} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
          <Hub />
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="eyebrow">Website questions</p>
            <h2 className="h-section mt-8" data-reveal>Straight answers</h2>
          </div>
          <Faq items={wd.faqs} />
        </div>
      </section>

      {/* ---------- EVALUATION FORM ---------- */}
      <section id="evaluation" className="container-x scroll-mt-28 pb-16 pt-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <p className="eyebrow">Free website evaluation</p>
            <h2 className="display mt-8 text-[52px] sm:text-[80px]" data-reveal>How does your site stack up?</h2>
            <p className="mt-8 max-w-md text-xl leading-relaxed text-muted">
              We&apos;ll review your current website against your top local competitors (speed, mobile experience, SEO, accessibility and conversion) and send you a clear, prioritized report within 48 hours.
            </p>
          </div>
          <LeadForm source="service:dental-website-design" />
        </div>
      </section>

      <CtaBand title="Ready for a website that works as hard as you do?" />
    </>
  );
}
