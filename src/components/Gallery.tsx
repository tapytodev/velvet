"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryData } from "@/data/gallery.data";

export default function Gallery() {
  return (
    <section className="relative py-32 md:py-40 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary/70" />
              <span className="text-[10px] tracking-[0.35em] text-primary/90">
                {galleryData.eyebrow}
              </span>
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-6xl text-foreground italic leading-[1.05]">
              {galleryData.title}
            </h2>
          </div>
        </motion.div>

        {/* Bento — unequal cells */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {galleryData.images.map((img, i) => {
            const colSpan =
              img.span === "lg"
                ? "md:col-span-8"
                : "md:col-span-4";
            const aspect =
              img.span === "lg"
                ? "aspect-[16/10]"
                : "aspect-[4/5]";
            return (
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`relative ${colSpan} ${aspect} overflow-hidden group`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 group-hover:ring-primary/30 transition-all duration-700" />
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
