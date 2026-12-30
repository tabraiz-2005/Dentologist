import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import { CtaBand, Icon, JsonLd, PageHeader } from "@/components/ui";
import { ImageBanner } from "@/components/PageMedia";
import { getService, services } from "@/lib/services";
import { breadcrumbLd, pageMeta, serviceLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // dental-website-design has its own dedicated page
  return services.filter((s) => s.slug !== "dental-website-design").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.name} for Dentists`, description: s.intro.slice(0, 158), path: `/services/${s.slug}`, keywords: s.keywords });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={[serviceLd(s), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }])]} />
      <PageHeader eyebrow={s.name} title={s.headline} intro={s.intro}>
        <div className="mt-12 flex flex-wrap items-center gap-8">
          <Link href="/free-audit" className="btn-dark">Get a free {s.name.toLowerCase()} audit</Link>
          <Link href="/pricing" className="btn-text">See plans <span aria-hidden="true">→</span></Link>
        </div>
        <ImageBanner src={`/images/services/${s.slug}.jpg`} alt={`${s.name} for dental practices`} />
      </PageHeader>

      <section className="container-x grid gap-14 py-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow">What&apos;s included</p>
          <h2 className="h-section mt-8">Everything handled, end to end.</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {s.deliverables.map((d) => (
              <li key={d} className="flex gap-3 rounded-[20px] bg-mist p-5 text-[15px]">
                <Icon name="check" className="h-5 w-5 shrink-0 text-iris-600" /> {d}
              </li>
            ))}
          </ul>

          <p className="eyebrow mt-20">How we measure it</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {s.outcomes.map((o) => (
              <div key={o.label} className="relative overflow-hidden rounded-[24px] bg-ink p-6 text-white">
                <p className="text-xl tracking-[-0.02em] text-iris-200">{o.label}</p>
                <p className="mt-2 text-sm text-white/60">{o.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <LeadForm source={`service:${s.slug}`} compact />
        </aside>
      </section>

      <section className="py-20">
        <div className="container-x">
          <h2 className="display text-5xl">Pairs well with</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="card transition hover:bg-white hover:shadow-soft">
                <Icon name={o.icon} className="h-6 w-6 text-iris-600" />
                <h3 className="h-card mt-10">{o.name}</h3>
                <p className="mt-2 text-sm text-ink/60">{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
