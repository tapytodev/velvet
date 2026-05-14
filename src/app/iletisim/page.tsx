"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { contactData } from "@/data/contact.data";

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-32">
        {/* Hero */}
        <section className="relative pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-primary/70" />
                <span className="text-[10px] tracking-[0.35em] text-primary/90">
                  {contactData.hero.eyebrow}
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl italic leading-[1.02] text-foreground">
                {contactData.hero.title}
              </h1>
              <p className="mt-8 text-base md:text-lg text-foreground/75 max-w-xl leading-relaxed">
                {contactData.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Details grid */}
        <section className="relative pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-10">
              {contactData.details.map((d, i) => (
                <motion.div
                  key={d.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                  className="border-b border-border/40 pb-8"
                >
                  <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-3">
                    {d.label}
                  </p>
                  <div className="space-y-1 mb-4">
                    {d.lines.map((line, k) => (
                      <p key={k} className="font-display italic text-2xl text-foreground">
                        {line}
                      </p>
                    ))}
                  </div>
                  <a
                    href={d.href}
                    target={d.href.startsWith("http") ? "_blank" : undefined}
                    rel={d.href.startsWith("http") ? "noopener" : undefined}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary hover:text-foreground transition-colors"
                  >
                    {d.hrefLabel}
                    <ArrowUpRight size={14} />
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.2 }}
              className="space-y-12"
            >
              {/* Hours */}
              <div>
                <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-5">
                  {contactData.hours.label}
                </p>
                <div className="space-y-3">
                  {contactData.hours.items.map((h, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-baseline border-b border-border/40 pb-2"
                    >
                      <span className="text-sm text-foreground/80">{h.day}</span>
                      <span className="text-sm font-display italic text-primary/90">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="relative p-8 md:p-10 border border-primary/40 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,oklch(0.36_0.13_18_/_0.3),transparent_70%)]" />
                <div className="relative">
                  <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-4">
                    {contactData.whatsapp.eyebrow}
                  </p>
                  <h3 className="font-display italic text-3xl md:text-4xl text-foreground leading-tight">
                    {contactData.whatsapp.title}
                  </h3>
                  <p className="mt-4 text-sm text-foreground/70 leading-relaxed">
                    {contactData.whatsapp.description}
                  </p>
                  <a
                    href={contactData.whatsapp.href}
                    target="_blank"
                    rel="noopener"
                    className="mt-8 inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3.5 text-xs tracking-[0.25em] uppercase hover:bg-primary/90 transition-colors"
                  >
                    {contactData.whatsapp.label}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Map strip */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="relative h-[50svh] min-h-[360px] overflow-hidden border-t border-border/40"
        >
          <Image
            src={contactData.mapImage}
            alt="Beyoğlu lokasyon"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/30 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,oklch(0.76_0.105_82_/_0.12),transparent_70%)]" />
          <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex items-end pb-12">
            <p className="font-display italic text-3xl md:text-5xl text-foreground/90">
              Asmalı Mescit, Beyoğlu
            </p>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  );
}
