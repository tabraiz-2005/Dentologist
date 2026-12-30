import Link from "next/link";
import type { ReactNode } from "react";
import Constellation from "./Constellation";

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Brand logo. `light` = white "Dento" for dark backgrounds. */
export function Logo({ light = false, className = "h-8 sm:h-9" }: { light?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={light ? "/logo-white.png" : "/logo.png"}
      alt="Dentologist"
      width={1440}
      height={375}
      className={`w-auto select-none ${className}`}
      draggable={false}
    />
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
  down: <path d="M12 5v14m-5-5 5 5 5-5" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.4 3.2 8.4 7.5 9.5 4.3-1.1 7.5-5.1 7.5-9.5V6z" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 8h16M4 16h16" />,
  plus: <path d="M12 5v14M5 12h14" />,
  send: <path d="m4 12 16-8-6 16-2.5-6.5z" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  external: <path d="M7 17 17 7M9 7h8v8" />,
};

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pb-20 sm:pt-48">
      <Constellation density={0.00006} />
      <div className="absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-iris-200/40 blur-3xl" />
      <div className="container-x relative">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="display mt-6 max-w-5xl animate-rise text-[46px] sm:mt-8 sm:text-7xl lg:text-[96px] [animation-delay:80ms]">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl animate-rise text-lg leading-relaxed text-muted sm:text-xl [animation-delay:160ms]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

/** Dark rounded panel with an iris glow, used as the closing call-to-action. */
export function CtaBand({
  title = "See where your next 100 patients will come from.",
  sub = "A free, no-obligation growth audit of your practice, delivered within 48 hours by a dental marketing specialist.",
}: { title?: string; sub?: string }) {
  return (
    <section className="container-x py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[36px] bg-ink px-8 py-16 text-white sm:px-16 sm:py-24">
        <div className="absolute -right-24 -top-40 h-[36rem] w-[36rem] rounded-full bg-iris-600/50 blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-orchid/20 blur-[100px]" />
        <Constellation density={0.00008} color="188,169,248" glow="227,166,242" opacity={0.7} />
        <div className="relative grid items-end gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow text-white/60">Free growth audit</p>
            <h2 className="display mt-6 text-[44px] sm:text-6xl lg:text-7xl">{title}</h2>
            <p className="mt-6 max-w-xl text-lg text-white/65">{sub}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/free-audit" className="btn-light">
              Get my free audit <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
