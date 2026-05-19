"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/programs", label: "PROGRAMS" },
  { href: "/music", label: "MUSIC" },
  { href: "/impact", label: "IMPACT" },
  { href: "/donate", label: "DONATE" },
  { href: "/contact", label: "CONTACT" },
] as const;

export function Navbar({ hasHero = true }: { hasHero?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!hasHero);

  useEffect(() => {
    if (!hasHero) { setScrolled(true); return; }
    const onScroll = () => {
      const hero = document.querySelector("[data-hero]") as HTMLElement | null;
      if (!hero) { setScrolled(true); return; }
      setScrolled(window.scrollY > hero.offsetTop + hero.offsetHeight - 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasHero]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled ? "bg-white border-[var(--brand)]/20" : "bg-transparent border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-8 py-3">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center border border-black/10 overflow-hidden">
              <img
                src="/assets/logo-Djyc9C_T.png"
                alt="Project Ahimsa logo"
                className="w-full h-full object-contain p-1"
              />
            </div>
            <span
              className="text-xl md:text-3xl font-extrabold leading-none tracking-tight"
              style={{ color: "var(--brand)" }}
            >
              PROJECT<br />AHIMSA
            </span>
          </Link>

          <nav className="hidden md:flex items-center flex-1 justify-evenly ml-12">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-lg font-medium tracking-wide px-3 py-1 rounded transition-colors font-serif ${
                  scrolled
                    ? "hover:opacity-70"
                    : "text-white hover:opacity-80"
                }`}
                style={scrolled ? { color: "var(--brand)" } : {}}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            className={`md:hidden p-2 ${scrolled ? "" : "text-white"}`}
            style={scrolled ? { color: "var(--brand)" } : {}}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <nav
            className={`md:hidden flex flex-col px-4 pb-4 gap-3 ${
              scrolled ? "bg-white" : ""
            }`}
            style={!scrolled ? { background: "var(--nav-bg)" } : {}}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-base font-medium font-serif ${scrolled ? "" : "text-white"}`}
                style={scrolled ? { color: "var(--brand)" } : {}}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
