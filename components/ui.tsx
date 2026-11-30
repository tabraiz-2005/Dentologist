import Link from "next/link";
import type { ReactNode } from "react";

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Dentologist home">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill={light ? "#3FD0B0" : "#0B1B2B"} />
        <path
          d="M10.5 8.5c-2.4 0-4 1.9-4 4.6 0 3 1.3 4.6 2 7.2.6 2.3.9 4.2 2.2 4.2 1.4 0 1.5-2.4 2.3-4.4.4-1 .9-1.5 1.8-1.5h2.4c.9 0 1.4.5 1.8 1.5.8 2 .9 4.4 2.3 4.4 1.3 0 1.6-1.9 2.2-4.2.7-2.6 2-4.2 2-7.2 0-2.7-1.6-4.6-4-4.6-2 0-3.1 1.2-5.5 1.2s-3.5-1.2-5.5-1.2Z"
          fill={light ? "#0B1B2B" : "#3FD0B0"}
        />
      </svg>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Dentologist
      </span>
    </span>
  );
}

const paths: Record<string, ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.4 3.2 8.4 7.5 9.5 4.3-1.1 7.5-5.1 7.5-9.5V6z" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  send: <path d="m4 12 16-8-6 16-2.5-6.5z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-36 text-white">
      <div className="grain absolute inset-0 opacity-60" />
      <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-mint-400/20 blur-3xl" />
      <div className="container-x relative">
        <p className="eyebrow text-mint-300">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-white/70">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = "See exactly where your next 100 patients will come from.", sub = "Get a free, no-obligation growth audit of your practice. Delivered in 48 hours by a dental marketing specialist." }: { title?: string; sub?: string }) {
  return (
    <section className="container-x py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-white sm:px-16">
        <div className="grain absolute inset-0 opacity-50" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-mint-400/25 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-4xl leading-tight sm:text-5xl">{title}</h2>
            <p className="mt-4 max-w-xl text-white/70">{sub}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/free-audit" className="btn-mint">
              Get my free audit <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className="btn border border-white/20 text-white hover:bg-white/10">
              View pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
