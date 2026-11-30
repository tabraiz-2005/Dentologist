import LeadForm from "@/components/LeadForm";
import { Icon } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Dental Marketing Growth Audit",
  description: "Get a free, no-obligation growth audit for your dental practice: website, SEO, Google Business Profile, ads and competitors. Delivered within 48 hours.",
  path: "/free-audit",
  keywords: ["free dental marketing audit", "dental SEO audit"],
});

const includes = [
  "Where you rank on Google Maps across your neighborhood",
  "Your top 3 local competitors and what they do better",
  "Website speed, mobile experience and conversion leaks",
  "Google Business Profile and review gaps",
  "Ad spend waste (if you run ads)",
  "A 90-day plan with estimated patient opportunity",
];

export default function FreeAuditPage() {
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-36 text-white">
      <div className="grain absolute inset-0 opacity-60" />
      <div className="absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-mint-400/20 blur-3xl" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow text-mint-300">Free growth audit</p>
          <h1 className="mt-5 text-5xl leading-[1.02] sm:text-6xl">
            Find out exactly where your <em className="text-mint-300">new patients</em> are going.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/70">
            A dental marketing specialist will personally review your online presence and send you a clear, prioritized plan within 48 hours. Free, and no obligation.
          </p>
          <ul className="mt-10 space-y-4">
            {includes.map((i) => (
              <li key={i} className="flex gap-3 text-white/80">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint-400/15 text-mint-300"><Icon name="check" className="h-4 w-4" /></span>
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-ink">
          <LeadForm source="free-audit" />
        </div>
      </div>
    </section>
  );
}
