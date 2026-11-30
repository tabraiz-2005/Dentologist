import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { CtaBand, Icon, JsonLd, PageHeader } from "@/components/ui";
import { getLocation, locations } from "@/lib/content";
import { services } from "@/lib/services";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props) {
  const l = getLocation((await params).slug);
  if (!l) return {};
  return pageMeta({
    title: `Dental Marketing Agency in ${l.city}, ${l.state}`,
    description: `Dental SEO, Google Ads and websites for dentists in ${l.city}, ${l.state}. Dentologist helps ${l.city} practices attract more high-value patients — with territory exclusivity.`,
    path: `/locations/${l.slug}`,
    keywords: [`dental marketing ${l.city}`, `dental SEO ${l.city}`, `dentist marketing ${l.state}`],
  });
}

export default async function LocationPage({ params }: Props) {
  const l = getLocation((await params).slug);
  if (!l) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }, { name: l.city, path: `/locations/${l.slug}` }]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Dental marketing in ${l.city}, ${l.state}`,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: { "@type": "City", name: `${l.city}, ${l.state}` },
          },
        ]}
      />
      <PageHeader eyebrow={`${l.city}, ${l.state} · ${l.region}`} title={<>Dental marketing for <em className="text-mint-300">{l.city}</em> practices.</>} intro={l.blurb} />

      <section className="container-x grid gap-14 py-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="h-section">How we help {l.city} dentists grow</h2>
          <p className="mt-5 text-lg text-ink/70">
            Patients in {l.city} pick a dentist from the first few Google results, the map pack and the reviews they see there. We make sure your practice is the obvious choice, then track every call and booking so you know what&apos;s working.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-mint-500">
                <Icon name={s.icon} className="h-5 w-5 text-mint-600" />
                <h3 className="mt-3 font-sans font-semibold">{s.name} in {l.city}</h3>
                <p className="mt-1 text-sm text-ink/60">{s.short}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-mint-50 p-7">
            <h3 className="font-sans text-lg font-semibold">Territory availability in {l.city}</h3>
            <p className="mt-2 text-ink/70">We work with one practice per area for each treatment focus. Request your audit to check whether your neighborhood is still open.</p>
          </div>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <LeadForm source={`location:${l.slug}`} compact />
        </aside>
      </section>
      <CtaBand />
    </>
  );
}
