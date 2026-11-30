import { PageHeader } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How ${site.name} collects and uses information.`, path: "/privacy" });

// TODO: Have a lawyer review this before launch. This is a starting template, not legal advice.
export default function Privacy() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" intro="Last updated: November 2026" />
      <article className="container-x max-w-3xl space-y-6 py-20 text-[17px] leading-relaxed text-muted">
        <p>{site.legalName} (&quot;{site.name}&quot;, &quot;we&quot;) respects your privacy. This policy explains what we collect through this website and how we use it.</p>
        <h2 className="pt-6 text-3xl tracking-[-0.03em] text-ink">Information we collect</h2>
        <p>When you submit a form or use our chat assistant, we collect the business contact details you provide (such as name, practice name, email, phone and website) and information about your marketing goals. We also collect standard analytics data such as pages visited and device type.</p>
        <h2 className="pt-6 text-3xl tracking-[-0.03em] text-ink">Patient health information</h2>
        <p>Our website forms and chat are not designed to receive protected health information (PHI). Please do not submit patient information through this site.</p>
        <h2 className="pt-6 text-3xl tracking-[-0.03em] text-ink">How we use information</h2>
        <p>We use your information to respond to your request, prepare your growth audit, and send relevant follow-up communications. We do not sell your personal information.</p>
        <h2 className="pt-6 text-3xl tracking-[-0.03em] text-ink">AI chat assistant</h2>
        <p>Messages sent to our chat assistant are processed by a third-party AI provider to generate responses.</p>
        <h2 className="pt-6 text-3xl tracking-[-0.03em] text-ink">Your choices</h2>
        <p>You may request access to or deletion of your information at any time by emailing <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>. California residents may have additional rights under the CCPA/CPRA.</p>
      </article>
    </>
  );
}
