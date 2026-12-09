import Link from "next/link";
import { services } from "@/lib/services";
import { locations } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="relative border-t border-ink/[0.06]">
      <div className="container-x grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-9" />
          <p className="mt-6 max-w-xs text-[16px] leading-relaxed text-muted">
            The dental-only growth agency. Measured on booked patients, never on vanity metrics.
          </p>
          <a href={`mailto:${site.email}`} className="mt-8 block font-mono text-sm text-ink hover:text-iris">{site.email}</a>
          <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="mt-1 block font-mono text-sm text-ink/60 hover:text-iris">{site.phone}</a>
        </div>
        <FooterCol title="Services" links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
        <FooterCol title="Markets" links={locations.slice(0, 6).map((l) => ({ label: `${l.city}, ${l.state}`, href: `/locations/${l.slug}` }))} />
        <FooterCol
          title="Company"
          links={[
            { label: "About", href: "/about" },
            { label: "Pricing", href: "/pricing" },
            { label: "Locations", href: "/locations" },
            { label: "Free audit", href: "/free-audit" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy", href: "/privacy" },
            { label: "Terms", href: "/terms" },
          ]}
        />
      </div>
      <div className="container-x">
        <p className="select-none pb-6 text-center text-[19vw] font-light leading-[0.8] tracking-[-0.08em] text-ink/[0.045] lg:text-[16rem]" aria-hidden="true">
          Dentologist
        </p>
      </div>
      <div className="border-t border-ink/[0.06]">
        <div className="container-x flex flex-col justify-between gap-3 py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <p>Dental-only · All 50 states · Silicon Valley</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink/50">{title}</h3>
      <ul className="mt-6 space-y-3 text-[16px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-ink/80 transition hover:text-iris">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
