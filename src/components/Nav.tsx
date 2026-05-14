"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-display text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
            {navData.logo}
          </span>
          <span className="text-[10px] tracking-[0.3em] text-primary/70 mt-1">
            {navData.tagline}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navData.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href={navData.cta.href}
          target="_blank"
          rel="noopener"
          className="hidden md:inline-block text-xs tracking-[0.2em] uppercase border border-primary/60 text-primary px-5 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          {navData.cta.label}
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground p-2"
          aria-label="Menü"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border/60">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navData.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm tracking-[0.2em] uppercase text-foreground/90 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={navData.cta.href}
              target="_blank"
              rel="noopener"
              className="inline-block text-xs tracking-[0.2em] uppercase border border-primary/60 text-primary px-5 py-3 text-center"
            >
              {navData.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
