import Image from "next/image";
import Link from "next/link";
import { CtaBand, Icon, PageHeader } from "@/components/ui";
import { ImageStrip } from "@/components/PageMedia";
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
      <PageHeader eyebrow="Services" title={<>Everything a practice needs to <span className="text-iris">fill the schedule.</span></>}
        intro="Pick one channel or let us run the whole system. Every service is built specifically for dental practices and measured on booked patients.">
        <ImageStrip />
      </PageHeader>
      <section className="container-x py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="card flex flex-col" data-reveal>
              <div className="relative -mx-4 -mt-4 mb-8 aspect-[16/9] overflow-hidden rounded-[22px] bg-white sm:-mx-6 sm:-mt-6">
                <Image src={`/images/services/${s.slug}.jpg`} alt={`${s.name} for dental practices`} fill sizes="(min-width: 1024px) 600px, 92vw" className="object-cover" />
              </div>
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink"><Icon name={s.icon} className="h-6 w-6" /></span>
                <h2 className="h-card">{s.name}</h2>
              </div>
              <p className="mt-6 text-[17px] leading-relaxed text-muted">{s.intro}</p>
              <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                {s.deliverables.slice(0, 4).map((d) => (
                  <li key={d} className="flex gap-2 text-[15px]"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-iris" />{d}</li>
                ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="btn-dark mt-10 self-start">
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
