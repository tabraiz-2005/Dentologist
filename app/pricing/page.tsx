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
      <PageHeader eyebrow="Pricing" title={<>Transparent plans. <span className="text-iris">No long-term contracts.</span></>}
        intro="Management fees below. Ad spend is paid directly to Google and Meta, so you always own your accounts and data." />

      <section className="container-x pb-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`relative flex flex-col overflow-hidden rounded-[32px] p-8 sm:p-10 ${p.featured ? "bg-ink text-white" : "bg-mist"}`}>
              {p.featured && <><div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-iris-600/50 blur-[90px]" /><span className="relative mb-6 self-start rounded-full bg-iris px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white">Most popular</span></>}
              <h2 className="relative text-[34px] tracking-[-0.04em]">{p.name}</h2>
              <p className={`mt-2 text-sm ${p.featured ? "text-white/60" : "text-ink/60"}`}>{p.blurb}</p>
              <p className="relative mt-10 text-7xl font-light tracking-[-0.06em]">
                {p.price === "Custom" ? "Custom" : <>${p.price}<span className={`font-mono text-sm tracking-normal ${p.featured ? "text-white/50" : "text-ink/50"}`}>/mo</span></>}
              </p>
              <ul className="relative mt-10 flex-1 space-y-4 text-[16px]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5"><Icon name="check" className={`h-5 w-5 shrink-0 ${p.featured ? "text-iris-300" : "text-iris"}`} />{f}</li>
                ))}
              </ul>
              <Link href={`/free-audit?plan=${p.name.toLowerCase()}`} className={`relative mt-12 ${p.featured ? "btn-light" : "btn-dark"}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/50">
          One-time onboarding fee applies to new websites. All plans include call tracking, monthly reporting and territory exclusivity.
        </p>
      </section>

      <section className="container-x pb-24">
        <h2 className="h-section mb-14">Pricing questions</h2>
        <Faq items={faqs.filter((f) => /contract|own|results|quickly/i.test(f.q))} />
      </section>
      <CtaBand title="Not sure which plan fits?" sub="Your free audit includes a plan recommendation based on your market, goals and budget." />
    </>
  );
}
