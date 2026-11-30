import Link from "next/link";
import Faq from "@/components/Faq";
import { CtaBand, Icon, PageHeader } from "@/components/ui";
import { faqs, plans } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pricing — Dental Marketing Plans",
  description: "Transparent, month-to-month dental marketing plans. Launch, Growth and Dominate plans for single practices, growing practices and multi-location groups.",
  path: "/pricing",
  keywords: ["dental marketing pricing", "dental marketing cost"],
});

export default function PricingPage() {
  return (
    <>
      <PageHeader eyebrow="Pricing" title={<>Transparent plans. <em className="text-mint-300">No long-term contracts.</em></>}
        intro="Management fees below. Ad spend is paid directly to Google and Meta, so you always own your accounts and data." />

      <section className="container-x -mt-10 pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`relative flex flex-col rounded-[2rem] p-8 ${p.featured ? "bg-ink text-white shadow-glow lg:-mt-6" : "card"}`}>
              {p.featured && <span className="absolute -top-3 left-8 rounded-full bg-mint-400 px-3 py-1 text-xs font-bold text-ink">Most popular</span>}
              <h2 className="text-3xl">{p.name}</h2>
              <p className={`mt-2 text-sm ${p.featured ? "text-white/60" : "text-ink/60"}`}>{p.blurb}</p>
              <p className="mt-8 font-display text-5xl">
                {p.price === "Custom" ? "Custom" : <>${p.price}<span className={`font-sans text-base ${p.featured ? "text-white/50" : "text-ink/50"}`}>/mo</span></>}
              </p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5"><Icon name="check" className={`h-5 w-5 shrink-0 ${p.featured ? "text-mint-400" : "text-mint-600"}`} />{f}</li>
                ))}
              </ul>
              <Link href={`/free-audit?plan=${p.name.toLowerCase()}`} className={`mt-10 ${p.featured ? "btn-mint" : "btn-primary"}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/50">
          One-time onboarding fee applies to new websites. All plans include call tracking, monthly reporting and territory exclusivity.
        </p>
      </section>

      <section className="container-x pb-24">
        <h2 className="h-section mb-10">Pricing questions</h2>
        <Faq items={faqs.filter((f) => /contract|own|results|quickly/i.test(f.q))} />
      </section>
      <CtaBand title="Not sure which plan fits?" sub="Your free audit includes a plan recommendation based on your market, goals and budget." />
    </>
  );
}
