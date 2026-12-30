import Link from "next/link";
import { CtaBand, Icon, PageHeader } from "@/components/ui";
import { ImageStrip } from "@/components/PageMedia";
import { locations } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Dental Marketing by City — Silicon Valley & Across the US",
  description: "Dentologist provides dental marketing for practices in San Jose, Palo Alto, San Francisco, Los Angeles, Austin, Dallas, Miami, New York, Chicago, Seattle and nationwide.",
  path: "/locations",
});

export default function LocationsPage() {
  const regions = Array.from(new Set(locations.map((l) => l.region)));
  return (
    <>
      <PageHeader eyebrow="Markets we serve" title={<>Rooted in Silicon Valley. <span className="text-iris">Growing practices nationwide.</span></>}
        intro="We offer one-practice-per-area exclusivity, so availability varies by market. Check yours below.">
        <ImageStrip />
      </PageHeader>
      <section className="container-x py-24">
        <div className="space-y-12">
          {regions.map((r) => (
            <div key={r}>
              <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink/60">{r}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {locations.filter((l) => l.region === r).map((l) => (
                  <Link key={l.slug} href={`/locations/${l.slug}`} className="card flex items-center justify-between !p-7 text-xl tracking-[-0.02em] transition hover:bg-white hover:shadow-soft">
                    <span className="flex items-center gap-3 font-semibold"><Icon name="pin" className="h-5 w-5 text-iris-600" />{l.city}, {l.state}</span>
                    <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Don't see your city?" sub="We work with practices in all 50 states. Request an audit to check territory availability." />
    </>
  );
}
