"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Icon, Logo } from "./ui";

/**
 * Two states:
 *  - At the top: a full-width bar inside the page sheet.
 *  - After scrolling: a floating dark pill with an active-section highlight.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Scroll-spy for in-page sections on the homepage
  useEffect(() => {
    if (pathname !== "/") {
      setActive(nav.find((n) => n.href !== "/" && pathname.startsWith(n.href))?.href || "");
      return;
    }
    const ids = nav.filter((n) => n.href.startsWith("/#")).map((n) => n.href.slice(2));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`/#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 sm:px-4">
      {/* Top state */}
      <div
        className={`pointer-events-auto container-x flex items-center justify-between pt-8 transition-all duration-500 ${
          scrolled ? "pointer-events-none -translate-y-6 opacity-0" : "opacity-100"
        }`}
      >
        <Link href="/" className="shrink-0"><Logo className="h-9 sm:h-11" /></Link>
        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-[17px] text-ink/80 transition hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/free-audit" className="btn-dark hidden lg:inline-flex">Free audit</Link>
        <button className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Open menu" aria-expanded={open}>
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {/* Floating pill state */}
      <div
        className={`pointer-events-auto absolute left-1/2 top-4 w-[calc(100%-1.5rem)] max-w-[1080px] -translate-x-1/2 transition-all duration-500 sm:top-6 ${
          scrolled ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-8 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between gap-4 rounded-full bg-[#2A2A2F]/90 py-2 pl-5 pr-2 sm:pl-6 shadow-float backdrop-blur-xl">
          <Link href="/" className="shrink-0"><Logo light className="h-7 sm:h-8" /></Link>
          <nav aria-label="Main (compact)" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2.5 text-[16px] transition ${
                  active === item.href ? "bg-white/10 text-white" : "text-white/65 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/free-audit" className="btn-light whitespace-nowrap px-4 py-3 text-[11px] sm:px-6 sm:py-3.5 sm:text-[13px]">Free audit</Link>
            <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Open menu" aria-expanded={open}>
              <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="pointer-events-auto absolute inset-x-3 top-24 animate-rise rounded-[28px] bg-ink p-6 text-white shadow-float lg:hidden" aria-label="Mobile">
          {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
            <Link key={item.href} href={item.href} className="block border-b border-white/10 py-4 text-lg last:border-0">
              {item.label}
            </Link>
          ))}
          <Link href="/free-audit" className="btn-light mt-5 w-full">Get my free audit</Link>
        </nav>
      )}
    </header>
  );
}
