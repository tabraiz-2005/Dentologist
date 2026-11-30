import Link from "next/link";
import { services } from "@/lib/services";
import { locations } from "@/lib/content";
import { site } from "@/lib/site";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white/70">
      <div className="container-x grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            The growth partner for dental practices across the United States. Dental-only, month-to-month, and measured on booked patients.
          </p>
          <div className="mt-6 space-y-1 text-sm">
            <a href={`mailto:${site.email}`} className="block hover:text-white">{site.email}</a>
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="block hover:text-white">{site.phone}</a>
          </div>
        </div>

        <FooterCol title="Services" links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
        <FooterCol title="Markets" links={locations.slice(0, 6).map((l) => ({ label: `${l.city}, ${l.state}`, href: `/locations/${l.slug}` }))} />
        <FooterCol
          title="Company"
          links={[
            { label: "About", href: "/about" },
            { label: "Pricing", href: "/pricing" },
            { label: "Free audit", href: "/free-audit" },
            { label: "Contact", href: "/contact" },
            { label: "Privacy", href: "/privacy" },
            { label: "Terms", href: "/terms" },
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Dental marketing for practices in all 50 states · Headquartered in Silicon Valley</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition hover:text-mint-300">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
