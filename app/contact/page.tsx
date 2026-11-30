import LeadForm from "@/components/LeadForm";
import { Icon, PageHeader } from "@/components/ui";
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
      <PageHeader eyebrow="Contact" title="Let's talk about your practice." intro="Reach a dental growth specialist directly. We respond within one business day." />
      <section className="container-x grid gap-14 py-24 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-5">
          {[
            { icon: "phone", label: "Call us", value: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` },
            { icon: "send", label: "Email", value: site.email, href: `mailto:${site.email}` },
            { icon: "pin", label: "Headquarters", value: `${site.address.locality}, ${site.address.region} · Serving all 50 states` },
          ].map((c) => (
            <div key={c.label} className="card flex items-center gap-5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint-50 text-mint-600"><Icon name={c.icon} /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">{c.label}</p>
                {c.href ? <a href={c.href} className="text-lg font-semibold hover:text-mint-600">{c.value}</a> : <p className="text-lg font-semibold">{c.value}</p>}
              </div>
            </div>
          ))}
        </div>
        <LeadForm source="contact" />
      </section>
    </>
  );
}
