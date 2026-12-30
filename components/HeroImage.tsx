import Image from "next/image";

/**
 * Hero photo with two floating glass cards.
 * Image: public/images/hero.jpg (1600×1600, square, works on laptop and phone)
 */
export default function HeroImage({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-6 rounded-[48px] bg-brand opacity-20 blur-[80px]" aria-hidden="true" />
      <div className="relative aspect-square overflow-hidden rounded-[32px] bg-mist shadow-[0_40px_80px_-30px_rgba(27,17,80,.35)] sm:rounded-[40px]">
        <Image
          src="/images/hero.jpg"
          alt="A dentist welcoming a new patient in a modern, bright dental practice"
          fill
          priority
          sizes="(min-width: 1024px) 560px, 92vw"
          className="object-cover"
        />
      </div>

      {/* booking card */}
      <div className="absolute -left-3 bottom-[12%] w-[min(250px,62%)] animate-float sm:-left-8" aria-hidden="true">
        <div className="flex items-center gap-3 rounded-[20px] border border-white/70 bg-white/90 p-4 shadow-soft backdrop-blur-xl">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium tracking-[-0.01em]">New patient booked</p>
            <p className="truncate text-[11px] text-ink/50">Implant consult · via website</p>
          </div>
        </div>
      </div>

      {/* reviews chip */}
      <div className="absolute -right-2 top-[9%] animate-float [animation-delay:-3s] sm:-right-6" aria-hidden="true">
        <div className="rounded-[18px] border border-white/70 bg-white/90 px-4 py-3 shadow-soft backdrop-blur-xl">
          <p className="text-[13px] tracking-[-0.1em] text-amber-400">★★★★★</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/60">New 5-star review</p>
        </div>
      </div>
    </div>
  );
}
