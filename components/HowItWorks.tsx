import Link from "next/link";
import { getImageProps } from "next/image";

/**
 * "How it works": a large art-directed photo (wide on laptops, portrait on phones)
 * followed by the four-step process and the commitments behind it.
 *
 * Images: public/images/how-it-works-desktop.jpg (2400×1200) and
 *         public/images/how-it-works-mobile.jpg (1080×1350)
 */
const steps = [
  { n: "01", t: "Free growth audit", b: "We review your rankings, website, reviews, ads and top competitors, and show exactly where new patients are slipping away.", tag: "Within 48 hours" },
  { n: "02", t: "Strategy & market lock", b: "A 90-day plan built around your most profitable treatments, and your territory locked so no nearby competitor can hire us.", tag: "Week 1" },
  { n: "03", t: "Launch", b: "Call tracking, landing pages, campaigns and SEO foundations go live, every lead attributed from day one.", tag: "Weeks 2–4" },
  { n: "04", t: "Optimize & report", b: "Weekly tuning of bids, pages and content. A monthly report that leads with your cost per booked patient.", tag: "Every month" },
];

const commitments = [
  { v: "48h", l: "to deliver your free growth audit" },
  { v: "30 days", l: "from kickoff to campaigns live" },
  { v: "100%", l: "of calls & forms tracked to source" },
  { v: "0", l: "long-term contracts after onboarding" },
];

export default function HowItWorks() {
  const common = { alt: "A modern dental practice with a calm, welcoming treatment room", sizes: "(min-width: 1320px) 1240px, 100vw" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/images/how-it-works-desktop.jpg", width: 2400, height: 1200, quality: 80 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/images/how-it-works-mobile.jpg", width: 1080, height: 1350, quality: 80 });

  return (
    <section id="how" className="container-x scroll-mt-28 py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow">How it works</p>
          <h2 className="h-section mt-8 max-w-4xl" data-reveal>From free audit to a full schedule.</h2>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-muted">
          A clear four-step process. No long onboarding, no mystery work, and one number that tells you whether it&apos;s working.
        </p>
      </div>

      {/* Art-directed image: portrait on phones, wide on laptops */}
      <div className="relative mt-14 overflow-hidden rounded-[32px] bg-mist sm:rounded-[36px]" data-reveal>
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop} />
          <source media="(max-width: 767px)" srcSet={mobile} />
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...rest} className="aspect-[4/5] h-auto w-full object-cover md:aspect-[2/1]" />
        </picture>
        {/* overlay card */}
        <div className="glass absolute bottom-4 left-4 right-4 !p-5 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-sm sm:!p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60">Your first 90 days</p>
          <div className="mt-4 flex items-center gap-2">
            {["Audit", "Plan", "Launch", "Grow"].map((s, i) => (
              <div key={s} className="flex flex-1 flex-col items-center gap-2">
                <span className={`h-1.5 w-full rounded-full ${i < 3 ? "bg-brand" : "bg-ink/10"}`} />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink/70">{s}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[15px] leading-snug text-ink/80">Most practices see tracked new-patient calls from paid search within the first few weeks.</p>
        </div>
      </div>

      {/* Steps */}
      <ol className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="card flex flex-col !p-7 sm:!p-8" data-reveal>
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm text-iris">{s.n}</span>
              <span className="tag !px-3 !py-1 !text-[10px]">{s.tag}</span>
            </div>
            <h3 className="h-card mt-10">{s.t}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.b}</p>
          </li>
        ))}
      </ol>

      {/* Commitments */}
      <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-[28px] bg-ink text-white lg:grid-cols-4">
        {commitments.map((c, i) => (
          <div key={c.l} className={`p-7 sm:p-9 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
            <p className="text-5xl font-light tracking-[-0.06em] sm:text-6xl">{c.v}</p>
            <p className="mt-3 text-[15px] leading-snug text-white/60">{c.l}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/free-audit" className="btn-dark">Start with a free audit <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
