"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

const categories = [
  {
    type: "residential",
    label: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    desc: "Luxury villas, penthouses & apartments",
    num: "01",
  },
  {
    type: "commercial",
    label: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    desc: "Office spaces, retail & mixed-use",
    num: "02",
  },
  {
    type: "land",
    label: "Land",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    desc: "Premium plots & development parcels",
    num: "03",
  },
  {
    type: "warehousing",
    label: "Warehousing",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    desc: "Logistics parks & industrial flex",
    num: "04",
  },
];

export default function CategoryShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section className="py-24 md:py-40 overflow-hidden" ref={scrollRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16" ref={ref}>
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Explore by</p>
          <h2 className="font-serif text-display-sm text-off-white">
            Property <em className="font-normal italic text-gold">Types</em>
          </h2>
        </ScrollReveal>
      </div>

      {/* Horizontal scroll with scroll-linked movement on desktop */}
      <motion.div
        style={{ x }}
        className="flex gap-5 px-6 md:px-12 md:pl-[10%]"
      >
        {categories.map((cat, i) => (
          <motion.div
            key={cat.type}
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: i * 0.15,
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="w-[85vw] md:w-[380px] flex-shrink-0"
          >
            <Link href={`/properties?type=${cat.type}`}>
              <div className="group relative h-[450px] md:h-[550px] overflow-hidden" data-hover>
                {/* Number */}
                <span className="absolute top-6 left-6 z-20 font-serif text-7xl text-white/5 group-hover:text-gold/10 transition-colors duration-700">
                  {cat.num}
                </span>

                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover transition-all duration-1000 group-hover:scale-110 group-hover:brightness-75"
                  sizes="380px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />

                {/* Content with slide-up reveal */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="overflow-hidden">
                    <motion.h3
                      className="font-serif text-3xl md:text-4xl text-off-white mb-2 translate-y-0 group-hover:-translate-y-0 transition-transform duration-500"
                    >
                      {cat.label}
                    </motion.h3>
                  </div>
                  <p className="text-sm text-off-white/50 mb-4">{cat.desc}</p>

                  {/* Animated underline */}
                  <div className="flex items-center gap-3">
                    <div className="w-0 group-hover:w-16 h-[1px] bg-gold transition-all duration-700 ease-out" />
                    <span className="text-[10px] tracking-[0.2em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      Explore
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
