"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { locationData } from "@/data/location.data";

export default function Location() {
  return (
    <section className="relative py-32 md:py-40 border-t border-border/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left: info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            <span className="text-[10px] tracking-[0.35em] text-primary/90">
              {locationData.eyebrow}
            </span>
          </div>
          <h2 className="mt-6 font-display text-4xl md:text-6xl text-foreground italic leading-[1.05]">
            {locationData.title}
          </h2>

          <div className="mt-12 space-y-10">
            <div>
              <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-3">
                {locationData.address.label}
              </p>
              {locationData.address.lines.map((line, i) => (
                <p key={i} className="text-lg text-foreground/85 font-display italic">
                  {line}
                </p>
              ))}
            </div>

            <div>
              <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-3">
                {locationData.hours.label}
              </p>
              <div className="space-y-2">
                {locationData.hours.items.map((h, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-baseline border-b border-border/40 pb-2 max-w-md"
                  >
                    <span className="text-sm text-foreground/80">{h.day}</span>
                    <span className="text-sm text-primary/90 font-display italic">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-3">
                {locationData.contact.label}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${locationData.contact.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-3 text-foreground/90 hover:text-primary transition-colors"
                >
                  <Phone size={14} className="text-primary" />
                  <span className="text-sm tracking-wider">{locationData.contact.phone}</span>
                </a>
                <a
                  href={locationData.contact.whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-3 border border-primary/50 text-primary px-5 py-3 text-xs tracking-[0.2em] uppercase hover:bg-primary/10 transition-colors"
                >
                  {locationData.contact.whatsappLabel}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: map image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden"
        >
          <Image
            src={locationData.mapImage}
            alt="Beyoğlu sokağı"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,oklch(0.76_0.105_82_/_0.12),transparent_60%)]" />
          <div className="absolute bottom-8 left-8 right-8 flex items-center gap-3">
            <MapPin size={16} className="text-primary" />
            <span className="font-display italic text-foreground/90 text-lg">
              Asmalı Mescit · İstanbul
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
