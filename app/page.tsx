import Link from "next/link";
import Faq from "@/components/Faq";
import HeroImage from "@/components/HeroImage";
import Image from "next/image";
import HowItWorks from "@/components/HowItWorks";
import LeadForm from "@/components/LeadForm";
import ProofPanel from "@/components/ProofPanel";
import RoiCalculator from "@/components/RoiCalculator";
import { Icon } from "@/components/ui";
import { faqs } from "@/lib/content";
import { services } from "@/lib/services";

const practiceTypes = ["General dentistry", "Implant centers", "Orthodontics", "Cosmetic dentistry", "Pediatric", "Periodontics", "Endodontics", "Multi-location groups", "DSOs"];

const stats = [
  { v: "1", tone: "text-coral", label: "number we report first: your cost per booked patient." },
  { v: "48h", tone: "text-iris", label: "to deliver your free growth audit, by a dental specialist." },
  { v: "1:1", tone: "text-ink", label: "practice per territory. We never work for your competitor." },
];

const plan = [
  { n: "01", t: "You share your goals", b: "Which treatments you want more of, your current numbers and access to your accounts.", tag: "Week 0" },
  { n: "02", t: "We build and launch", b: "Tracking, landing pages, campaigns and SEO foundations go live, call tracking from day one.", tag: "Weeks 1–4" },
  { n: "03", t: "You see the result", b: "Cost per booked patient against your baseline, and a clear plan for the next 90 days.", tag: "Month 3" },
];

const audiences = [
  { t: "Single practices", b: "A steady pipeline of new patients without hiring a marketing team." },
  { t: "Specialists", b: "Implant, ortho and cosmetic cases, targeted by treatment and value." },
  { t: "Groups & DSOs", b: "Multi-location SEO, ads and reporting in one dashboard." },
];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative min-h-[100svh] pt-36 sm:pt-44">
        <div className="absolute right-0 top-20 h-[40rem] w-[40rem] rounded-full bg-iris-200/40 blur-[120px]" />
        <div className="container-x relative grid items-center gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="relative z-10">
            <p className="eyebrow animate-rise">Dental-only growth agency</p>
            <h1 className="display mt-8 animate-rise text-[min(12.5vw,112px)] lg:text-[clamp(52px,6.3vw,112px)] [animation-delay:80ms]">
              <span className="block whitespace-nowrap">More patients.</span>
              <span className="-mb-[0.14em] block whitespace-nowrap pb-[0.14em] text-brand">Less guesswork.</span>
            </h1>
            <p className="mt-10 max-w-[34rem] animate-rise text-lg leading-relaxed text-muted sm:text-[21px] [animation-delay:160ms]">
              Dentologist is the growth agency built only for dental practices. We run SEO, Google Ads, websites and AI chat, and report one number first: what each booked patient cost you.
            </p>
            <div className="mt-12 flex animate-rise flex-wrap items-center gap-8 [animation-delay:240ms]">
              <Link href="/free-audit" className="btn-dark px-8 py-5">Get your free audit <span aria-hidden="true">→</span></Link>
              <Link href="#how" className="btn-text">How it works <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <HeroImage className="mx-auto mt-10 w-full max-w-[560px] animate-rise lg:mt-0 [animation-delay:200ms]" />
        </div>
        <div className="pb-16" />
      </section>

      {/* ---------- PRACTICE TYPES ---------- */}
      <section className="border-y border-ink/[0.06] py-6" aria-label="Practice types we serve">
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-14 whitespace-nowrap pr-14">
            {[...practiceTypes, ...practiceTypes].map((p, i) => (
              <span key={i} className="flex items-center gap-14 font-mono text-[13px] uppercase tracking-[0.16em] text-ink/45">
                {p} <span className="h-1.5 w-1.5 rounded-full bg-iris-300" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section id="stats" className="container-x scroll-mt-28 py-16 sm:py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.v} className="card" data-reveal>
              <p className={`text-[88px] font-light leading-none tracking-[-0.07em] sm:text-[112px] ${s.tone}`}>{s.v}</p>
              <p className="mt-8 max-w-xs text-[19px] leading-snug text-ink/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <HowItWorks />

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="container-x scroll-mt-28 py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="h-section mt-8 max-w-4xl" data-reveal>Everything that fills a schedule.</h2>
          </div>
          <Link href="/services" className="btn-text shrink-0">All services <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group flex flex-col overflow-hidden rounded-[28px] bg-mist p-3 transition duration-300 hover:bg-white hover:shadow-soft" data-reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-white">
                <Image
                  src={`/images/services/${s.slug}.jpg`}
                  alt={`${s.name} for dental practices`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[11px] text-iris backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition group-hover:bg-ink group-hover:text-white">
                  <Icon name={s.icon} className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5">
                <h3 className="h-card">{s.name}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[12px] uppercase tracking-[0.12em] text-ink/70 transition group-hover:gap-3 group-hover:text-iris">
                  Explore <Icon name="arrow" className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- PROOF ---------- */}
      <ProofPanel />

      {/* ---------- FIRST 90 DAYS (dark) ---------- */}
      <section id="plan" className="container-x scroll-mt-28 py-10 sm:py-16">
        <div className="relative overflow-hidden rounded-[36px] bg-ink px-6 py-20 text-white sm:px-16 sm:py-28">
          <div className="absolute -right-32 -top-48 h-[44rem] w-[44rem] rounded-full bg-iris-600/45 blur-[140px]" />
          <div className="relative">
            <p className="eyebrow text-white/50">For practice owners</p>
            <h2 className="display mt-8 max-w-3xl text-[48px] sm:text-7xl lg:text-[96px]">What the first 90 days look like</h2>
            <p className="mt-8 text-xl text-white/65">One clear goal, measured honestly either way.</p>
            <div className="mt-16 grid gap-5 lg:grid-cols-3">
              {plan.map((p) => (
                <div key={p.n} className="flex min-h-[22rem] flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10" data-reveal>
                  <span className="font-mono text-sm text-iris-300">{p.n}</span>
                  <h3 className="mt-auto pt-16 text-[30px] tracking-[-0.04em] sm:text-[34px]">{p.t}</h3>
                  <p className="mt-4 text-[17px] leading-relaxed text-white/60">{p.b}</p>
                  <span className="tag-dark mt-8 self-start">{p.tag}</span>
                </div>
              ))}
            </div>
            <Link href="#audit" className="btn-light mt-14">Request an audit <Icon name="down" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* ---------- ROI ---------- */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-end">
          <div>
            <p className="eyebrow">Do the math</p>
            <h2 className="h-section mt-8" data-reveal>What is one more patient worth?</h2>
          </div>
          <p className="max-w-xl text-lg text-muted lg:justify-self-end">Drag the sliders to estimate the revenue opportunity for your practice. Your audit models it with real market data.</p>
        </div>
        <div className="mt-14" data-reveal>
          <RoiCalculator />
        </div>
      </section>

      {/* ---------- COMPARISON ---------- */}
      <section className="container-x py-16 sm:py-24">
        <p className="eyebrow">The difference</p>
        <h2 className="h-section mt-8 max-w-4xl" data-reveal>Not another generalist agency.</h2>
        <div className="mt-14 overflow-x-auto rounded-[32px] bg-mist p-2 sm:p-3">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr>
                <th className="p-5" scope="col"><span className="sr-only">Feature</span></th>
                <th className="rounded-t-[22px] bg-ink p-5 font-mono text-[12px] font-normal uppercase tracking-[0.12em] text-white" scope="col">Dentologist</th>
                <th className="p-5 font-mono text-[12px] font-normal uppercase tracking-[0.12em] text-ink/60" scope="col">Generalist agency</th>
                <th className="p-5 font-mono text-[12px] font-normal uppercase tracking-[0.12em] text-ink/60" scope="col">DIY</th>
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
              ].map(([label, a, b, c], r, arr) => (
                <tr key={label as string} className="border-t border-ink/[0.06]">
                  <th scope="row" className="p-5 text-[16px] font-normal">{label}</th>
                  {[a, b, c].map((v, i) => (
                    <td key={i} className={`p-5 ${i === 0 ? `bg-white ${r === arr.length - 1 ? "rounded-b-[22px]" : ""}` : "text-ink/55"}`}>
                      {v === true ? <Icon name="check" className="h-5 w-5 text-iris" /> : v === false ? <span className="text-ink/25">✕</span> : <span className="text-[15px]">{v}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="container-x scroll-mt-28 py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="eyebrow">Questions</p>
            <h2 className="h-section mt-8" data-reveal>Straight answers</h2>
            <p className="mt-8 text-lg text-muted">What we do, how we measure it, and what we won&apos;t promise.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* ---------- AUDIT FORM ---------- */}
      <section id="audit" className="container-x scroll-mt-28 pb-24 pt-8 sm:pb-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <p className="eyebrow">Free growth audit</p>
            <h2 className="display mt-8 text-[56px] sm:text-[88px] lg:text-[104px]" data-reveal>Get your free audit.</h2>
            <p className="mt-8 max-w-md text-xl leading-relaxed text-muted">A dental specialist reviews your rankings, website, reviews and ads, and tells you exactly where patients are slipping away.</p>
            <ul className="mt-14 space-y-8">
              {audiences.map((a) => (
                <li key={a.t} className="grid grid-cols-[1.75rem_1fr] gap-3">
                  <span className="mt-1.5 grid h-5 w-5 place-items-center rounded-full bg-iris-100"><span className="h-2.5 w-2.5 rounded-full bg-iris" /></span>
                  <div>
                    <p className="text-[21px] tracking-[-0.02em]">{a.t}</p>
                    <p className="mt-1.5 text-[17px] text-muted">{a.b}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-14 rounded-[24px] border border-iris-200 bg-iris-50 p-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-iris-700">Founding partner program</p>
              <p className="mt-2 text-[16px] text-ink/75">Our first practices get locked founding pricing, territory priority and direct access to the founding team.</p>
            </div>
          </div>
          <LeadForm source="home" />
        </div>
      </section>
    </>
  );
}
