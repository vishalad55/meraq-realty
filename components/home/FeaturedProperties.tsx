"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import { Property } from "@/lib/types";
import PropertyCard from "@/components/properties/PropertyCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";

interface Props {
  properties: Property[];
}

export default function FeaturedProperties({ properties }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgX = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={sectionRef} className="py-24 md:py-40 px-6 md:px-12 relative overflow-hidden">
      {/* Floating background text */}
      <motion.div
        style={{ x: bgX }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
      >
        <span className="font-serif text-[15vw] text-white/[0.015] whitespace-nowrap">
          Featured
        </span>
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <ScrollReveal className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Featured</p>
            <h2 className="font-serif text-display-sm text-off-white">
              Curated <em className="font-normal italic text-gold">Selections</em>
            </h2>
          </div>
          <MagneticButton as="a" href="/properties">
            <Link
              href="/properties"
              className="inline-block px-8 py-4 border border-white/10 text-off-white/50 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-500"
            >
              View All
            </Link>
          </MagneticButton>
        </ScrollReveal>

        {/* Asymmetric grid with staggered reveals */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 auto-rows-auto">
          {properties.map((property, i) => {
            const spans = [
              "md:col-span-7 md:row-span-2",
              "md:col-span-5",
              "md:col-span-5",
              "md:col-span-6",
            ];
            return (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.2,
                  duration: 0.8,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className={spans[i] || "md:col-span-6"}
              >
                <PropertyCard property={property} large={i === 0} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
