import { PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Terms of Use", description: `Terms of use for the ${site.name} website.`, path: "/terms" });

// TODO: Have a lawyer review this before launch. This is a starting template, not legal advice.
export default function Terms() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of Use" intro="Last updated: November 2026" />
      <article className="container-x max-w-3xl space-y-6 py-20 leading-relaxed text-ink/75">
        <p>By using this website you agree to these terms. Content on this site is for general information about {site.name}&apos;s services and does not constitute a guarantee of specific marketing results.</p>
        <h2 className="pt-4 text-2xl text-ink">Estimates</h2>
        <p>Any calculators, projections or estimates on this site are illustrative planning tools. Actual results depend on your market, competition, budget and practice operations.</p>
        <h2 className="pt-4 text-2xl text-ink">Chat assistant</h2>
        <p>Our AI assistant provides general information about our services. It does not provide medical, dental, legal or financial advice.</p>
        <h2 className="pt-4 text-2xl text-ink">Contact</h2>
        <p>Questions? Email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </>
  );
}
