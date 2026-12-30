import LeadForm from "@/components/LeadForm";
import { Icon, PageHeader } from "@/components/ui";
import { ImageBanner } from "@/components/PageMedia";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Dentologist",
  description: "Talk to a dental marketing specialist at Dentologist. Call, email or send us a message and we'll respond within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk about your practice." intro="Reach a dental growth specialist directly. We respond within one business day.">
        <ImageBanner src="/images/services/reputation-management.jpg" alt="A happy patient at a modern dental reception" />
      </PageHeader>
      <section className="container-x grid gap-14 py-24 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-5">
          {[
            { icon: "phone", label: "Call us", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
            { icon: "send", label: "Email", value: site.email, href: `mailto:${site.email}` },
            { icon: "external", label: "Website", value: site.domain, href: `https://${site.domain}` },
            { icon: "pin", label: "Headquarters", value: `${site.address.locality}, ${site.address.region} · Serving all 50 states` },
          ].map((c) => (
            <div key={c.label} className="card flex items-center gap-5 !p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink"><Icon name={c.icon} /></span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">{c.label}</p>
                {c.href ? <a href={c.href} className="text-lg hover:text-iris">{c.value}</a> : <p className="text-lg">{c.value}</p>}
              </div>
            </div>
          ))}
        </div>
        <LeadForm source="contact" />
      </section>
    </>
  );
}
