"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Atmospheric image */}
      <Image
        src={heroData.image}
        alt=""
        fill
        priority
        className="object-cover object-center scale-105"
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,oklch(0.36_0.13_18_/_0.35),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,oklch(0.76_0.105_82_/_0.18),transparent_55%)]" />

      {/* Content — asymmetric, bottom-left anchored */}
      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-24 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px w-12 bg-primary/70" />
            <span className="text-[10px] md:text-xs tracking-[0.35em] text-primary/90">
              {heroData.eyebrow}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground leading-[0.95] tracking-tight italic"
          >
            {heroData.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.7 }}
            className="mt-8 text-base md:text-lg text-foreground/75 max-w-lg leading-relaxed"
          >
            {heroData.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <a
              href={heroData.primaryCta.href}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-primary/90 transition-colors"
            >
              {heroData.primaryCta.label}
              <span className="h-px w-6 bg-primary-foreground group-hover:w-10 transition-all" />
            </a>
            <a
              href={heroData.secondaryCta.href}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center justify-center gap-3 border border-primary/60 text-primary px-8 py-4 text-xs tracking-[0.25em] uppercase hover:bg-primary/10 transition-colors"
            >
              {heroData.secondaryCta.label}
              <span className="h-px w-6 bg-primary/60 group-hover:w-10 transition-all" />
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom-right hours strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.4 }}
          className="hidden md:flex absolute right-10 bottom-24 flex-col items-end gap-2"
        >
          <span className="text-[10px] tracking-[0.35em] text-primary/70">
            BU GECE
          </span>
          <span className="font-display italic text-foreground/85 text-lg">
            {heroData.hours}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
