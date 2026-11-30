import Link from "next/link";
import { CtaBand, Icon, PageHeader } from "@/components/ui";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Dental Marketing Services — SEO, Google Ads, Websites & More",
  description: "Explore Dentologist's dental marketing services: dental SEO, Google Ads for dentists, dental website design, reputation management, AI patient chat and social media.",
  path: "/services",
  keywords: ["dental marketing services", "dentist marketing"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title={<>Everything a practice needs to <em className="text-mint-300">fill the schedule.</em></>}
        intro="Pick one channel or let us run the whole system. Every service is built specifically for dental practices and measured on booked patients." />
      <section className="container-x py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="card flex flex-col">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-mint-300"><Icon name={s.icon} className="h-6 w-6" /></span>
                <h2 className="text-3xl">{s.name}</h2>
              </div>
              <p className="mt-5 leading-relaxed text-ink/70">{s.intro}</p>
              <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                {s.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" />{d}</li>
                ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="btn-ghost mt-8 self-start">
                {s.name} details <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
