"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/lib/config";
import ScrollReveal from "@/components/ui/ScrollReveal";

function MarqueeRow({
  items,
  duration,
  reverse = false,
}: {
  items: { name: string }[];
  duration: number;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden py-4">
      <motion.div
        animate={{ x: reverse ? [-50 * items.length, 0] : [0, -50 * items.length] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration,
            ease: "linear",
          },
        }}
        className="flex items-center gap-3 whitespace-nowrap"
      >
        {doubled.map((partner, i) => (
          <div
            key={`${partner.name}-${i}`}
            className="flex-shrink-0 px-5 py-3 border border-white/[0.06] bg-white/[0.015] hover:border-gold/20 hover:bg-gold/[0.03] transition-all duration-500"
          >
            <span className="text-[11px] tracking-[0.12em] uppercase text-off-white/35 hover:text-off-white/60 transition-colors duration-500 font-medium">
              {partner.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function LogoMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const allLogos = siteConfig.partnerLogos;
  const row1 = allLogos.slice(0, Math.ceil(allLogos.length / 3));
  const row2 = allLogos.slice(Math.ceil(allLogos.length / 3), Math.ceil((allLogos.length * 2) / 3));
  const row3 = allLogos.slice(Math.ceil((allLogos.length * 2) / 3));

  return (
    <section ref={ref} className="py-20 md:py-28 border-y border-white/[0.04] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">
                Trusted By Industry Leaders
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-off-white">
                Associated <em className="font-normal italic text-gold">Brands</em>
              </h2>
            </div>
            <p className="text-xs text-off-white/25 tracking-wide max-w-xs">
              Proud to have partnered with 60+ prestigious companies across India
            </p>
          </div>
        </ScrollReveal>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <MarqueeRow items={row1} duration={35} />
        <MarqueeRow items={row2} duration={40} reverse />
        <MarqueeRow items={row3} duration={30} />
      </motion.div>
    </section>
  );
}
