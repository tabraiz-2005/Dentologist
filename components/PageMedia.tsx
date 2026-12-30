import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";

/** Auto-scrolling strip of service photos, used under page headers. */
export function ImageStrip() {
  const items = [...services, ...services];
  return (
    <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)] sm:mt-16" aria-label="Our services">
      <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] sm:gap-5">
        {items.map((s, i) => (
          <Link
            key={`${s.slug}-${i}`}
            href={`/services/${s.slug}`}
            className="group relative block aspect-[4/3] w-[260px] shrink-0 overflow-hidden rounded-[24px] bg-mist sm:w-[340px]"
            tabIndex={i >= services.length ? -1 : 0}
            aria-hidden={i >= services.length}
          >
            <Image src={`/images/services/${s.slug}.jpg`} alt={`${s.name} for dental practices`} fill sizes="340px" className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />
            <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <span className="text-[17px] tracking-[-0.02em]">{s.name}</span>
              <span className="font-mono text-[11px] text-white/70">{String((i % services.length) + 1).padStart(2, "0")}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Large rounded photo banner under a page header. Taller on phones, wider on laptops. */
export function ImageBanner({ src, alt, priority = true }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[28px] bg-mist shadow-[0_40px_80px_-40px_rgba(27,17,80,.35)] sm:mt-16 sm:aspect-[21/9] sm:rounded-[36px]">
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1320px) 1240px, 92vw" className="object-cover" />
      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-brand opacity-30 blur-[80px]" aria-hidden="true" />
    </div>
  );
}
