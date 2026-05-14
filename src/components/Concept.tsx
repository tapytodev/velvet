"use client";

import { motion } from "framer-motion";
import { conceptData } from "@/data/concept.data";

export default function Concept() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      {/* Faint radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.36_0.13_18_/_0.15),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <span className="text-[10px] tracking-[0.35em] text-primary/90">
              {conceptData.eyebrow}
            </span>
          </div>
          <p className="mt-12 font-display italic text-3xl text-primary/80">
            {conceptData.signature}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-8"
        >
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] text-foreground italic">
            {conceptData.title}
          </h2>
          <div className="mt-10 space-y-6 max-w-2xl">
            {conceptData.paragraphs.map((p, i) => (
              <p key={i} className="text-base md:text-lg text-foreground/75 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
