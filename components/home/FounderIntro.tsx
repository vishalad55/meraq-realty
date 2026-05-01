"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { siteConfig } from "@/lib/config";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FounderIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={sectionRef} className="py-28 md:py-40 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image — left */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal direction="left">
              <div className="relative">
                {/* Decorative frame */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-gold/30"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-gold/30"
                />

                <div className="relative h-[450px] md:h-[550px] overflow-hidden">
                  <motion.div className="absolute inset-0" style={{ y: imgY }}>
                    <Image
                      src={siteConfig.founder.image}
                      alt={siteConfig.founder.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
                </div>

                {/* Experience badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -bottom-8 right-6 bg-charcoal border border-gold/40 px-6 py-5 text-center"
                >
                  <span className="font-serif text-4xl text-gold block">{siteConfig.founder.experience}</span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-off-white/40 block mt-1">
                    Years Experience
                  </span>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>

          {/* Content — right */}
          <div className="lg:col-span-7 space-y-8 lg:pl-4">
            <ScrollReveal delay={0.15}>
              <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">The Visionary</p>
              <h2 className="font-serif text-4xl md:text-5xl text-off-white leading-tight">
                Meet{" "}
                <em className="font-normal italic text-gold">
                  {siteConfig.founder.name}
                </em>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <p className="text-off-white/50 leading-[1.8] text-sm md:text-base">
                {siteConfig.founder.shortBio}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <div className="flex flex-wrap gap-3 pt-2">
                {siteConfig.founder.memberships.map((m) => (
                  <span
                    key={m}
                    className="px-4 py-2 border border-gold/20 text-[10px] tracking-[0.15em] uppercase text-gold/70"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.45}>
              <div className="flex items-center gap-6 pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-off-white/60 hover:text-gold transition-colors duration-300 group"
                  data-hover
                >
                  <span>Read Full Story</span>
                  <span className="w-8 h-[1px] bg-off-white/20 group-hover:w-14 group-hover:bg-gold transition-all duration-500" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
