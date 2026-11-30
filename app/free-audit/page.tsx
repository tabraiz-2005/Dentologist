import LeadForm from "@/components/LeadForm";
import Constellation from "@/components/Constellation";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Dental Marketing Growth Audit",
  description: "Get a free, no-obligation growth audit for your dental practice: website, SEO, Google Business Profile, ads and competitors. Delivered within 48 hours.",
  path: "/free-audit",
  keywords: ["free dental marketing audit", "dental SEO audit"],
});

const includes = [
  ["Maps visibility", "Where you rank on Google Maps across your neighborhood"],
  ["Competitors", "Your top 3 local competitors and what they do better"],
  ["Website", "Speed, mobile experience and conversion leaks"],
  ["Reviews", "Google Business Profile and review gaps"],
  ["Ad spend", "Wasted budget, if you run ads"],
  ["90-day plan", "Prioritized actions with an estimated patient opportunity"],
];

export default function FreeAuditPage() {
  return (
    <section className="relative overflow-hidden pb-24 pt-40 sm:pt-48">
      <Constellation density={0.00006} />
      <div className="absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-iris-200/50 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow animate-rise">Free growth audit</p>
          <h1 className="display mt-8 animate-rise text-[56px] sm:text-[88px] lg:text-[100px] [animation-delay:80ms]">
            Find where your patients <span className="text-iris">go.</span>
          </h1>
          <p className="mt-8 max-w-lg animate-rise text-xl leading-relaxed text-muted [animation-delay:160ms]">
            A dental marketing specialist personally reviews your online presence and sends a clear, prioritized plan within 48 hours. Free, no obligation.
          </p>
          <dl className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
            {includes.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink/60">{k}</dt>
                <dd className="text-[16px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:pt-6">
          <LeadForm source="free-audit" />
        </div>
      </div>
    </section>
  );
}
