import { CtaBand, Icon, PageHeader } from "@/components/ui";
import { ImageBanner } from "@/components/PageMedia";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Dentologist — A Dental-Only Marketing Agency",
  description: "Dentologist is a Silicon Valley–based digital marketing agency that works exclusively with dental practices across the United States.",
  path: "/about",
});

const values = [
  { t: "Dental only. Always.", b: "We say no to every other industry so we can go deep on yours — treatments, patient psychology, insurance and compliance." },
  { t: "Booked patients over vanity metrics", b: "If it doesn't help put a patient in a chair, it doesn't make our report." },
  { t: "Radical transparency", b: "You own every account. You see every dollar. You can leave any month after onboarding." },
  { t: "Engineering-grade execution", b: "Silicon Valley standards for speed, tracking and data — applied to dental growth." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title={<>Built for dentists, <span className="text-iris">by people obsessed with growth.</span></>}
        intro="Dentologist was founded on a simple idea: dental practices deserve a marketing partner that understands dentistry as well as it understands data.">
        <ImageBanner src="/images/how-it-works-desktop.jpg" alt="A calm, modern dental treatment room" />
      </PageHeader>

      <section className="container-x grid gap-16 py-24 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="h-section mt-8">Most dental marketing is built for agencies, not practices.</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/70">
          {/* TODO: replace with your real founder story */}
          <p>Too many practice owners we spoke with were paying for reports full of impressions and clicks while their front desk wondered where the new patients were.</p>
          <p>So we built Dentologist differently: dental-only, measured on booked patients, with one practice per territory and no long-term contracts. Our team combines performance marketing, web engineering and AI with a deep understanding of how patients choose a dentist.</p>
          <p>We&apos;re headquartered in Silicon Valley and partner with practices across the United States.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <p className="eyebrow">What we believe</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {values.map((v) => (
              <div key={v.t} className="card">
                <Icon name="check" className="h-6 w-6 text-iris" />
                <h3 className="h-card mt-12">{v.t}</h3>
                <p className="mt-3 text-[17px] text-muted">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
