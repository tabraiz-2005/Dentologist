"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Icon, Logo } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Every page opens on a dark hero, so the header is light-on-dark until the user scrolls.
  const onDark = !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-ink/5 bg-pearl/85 py-3 backdrop-blur-xl" : "py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Link href="/" className="shrink-0">
          <Logo light={onDark} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${
                onDark ? "text-white/75 hover:text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className={`text-sm font-semibold ${onDark ? "text-white" : "text-ink"}`}>
            Contact
          </Link>
          <Link href="/free-audit" className={onDark ? "btn-mint" : "btn-primary"}>
            Free growth audit
          </Link>
        </div>

        <button
          className={`lg:hidden ${onDark ? "text-white" : "text-ink"}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <Icon name={open ? "close" : "menu"} className="h-7 w-7" />
        </button>
      </div>

      {open && (
        <div className="container-x lg:hidden">
          <nav className="mt-4 rounded-3xl border border-ink/10 bg-white p-6 shadow-soft" aria-label="Mobile">
            {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
              <Link key={item.href} href={item.href} className="block border-b border-ink/5 py-3 font-medium text-ink last:border-0">
                {item.label}
              </Link>
            ))}
            <Link href="/free-audit" className="btn-primary mt-4 w-full">
              Free growth audit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
