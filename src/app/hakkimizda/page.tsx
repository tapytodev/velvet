"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { aboutData } from "@/data/about.data";

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative h-[80svh] min-h-[520px] overflow-hidden">
          <Image
            src={aboutData.hero.image}
            alt=""
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/40 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,oklch(0.36_0.13_18_/_0.35),transparent_60%)]" />

          <div className="relative h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-20">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-primary/70" />
                <span className="text-[10px] tracking-[0.35em] text-primary/90">
                  {aboutData.hero.eyebrow}
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl italic leading-[1.02] text-foreground">
                {aboutData.hero.title}
              </h1>
              <p className="mt-8 text-base md:text-lg text-foreground/75 max-w-xl leading-relaxed">
                {aboutData.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="relative py-32 md:py-44">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,oklch(0.22_0.08_15_/_0.4),transparent_60%)] pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2 }}
              className="md:col-span-4"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/70" />
                <span className="text-[10px] tracking-[0.35em] text-primary/90">
                  {aboutData.story.eyebrow}
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, delay: 0.15 }}
              className="md:col-span-8"
            >
              <h2 className="font-display text-4xl md:text-6xl italic leading-[1.05] text-foreground">
                {aboutData.story.title}
              </h2>
              <div className="mt-10 space-y-6 max-w-2xl">
                {aboutData.story.paragraphs.map((p, i) => (
                  <p key={i} className="text-base md:text-lg text-foreground/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="relative py-32 md:py-40 border-t border-border/40">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2 }}
              className="mb-20 max-w-3xl"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/70" />
                <span className="text-[10px] tracking-[0.35em] text-primary/90">
                  {aboutData.philosophy.eyebrow}
                </span>
              </div>
              <h2 className="mt-6 font-display text-4xl md:text-6xl italic leading-[1.05] text-foreground">
                {aboutData.philosophy.title}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10 md:gap-6">
              {aboutData.philosophy.items.map((item, i) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.2, delay: i * 0.12 }}
                  className="md:px-6 md:border-l md:border-border/40 first:md:border-l-0"
                >
                  <span className="font-display italic text-5xl text-primary/60">
                    {item.index}
                  </span>
                  <h3 className="mt-6 font-display text-2xl italic text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm md:text-base text-foreground/70 leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="relative py-32 md:py-40 border-t border-border/40">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2 }}
              className="mb-16"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/70" />
                <span className="text-[10px] tracking-[0.35em] text-primary/90">
                  {aboutData.gallery.eyebrow}
                </span>
              </div>
              <h2 className="mt-6 font-display text-4xl md:text-6xl italic leading-[1.05] text-foreground">
                {aboutData.gallery.title}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {aboutData.gallery.images.map((img, i) => (
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.2, delay: i * 0.12 }}
                  className={`relative overflow-hidden group ${
                    i === 1 ? "md:translate-y-12 aspect-[3/4]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
