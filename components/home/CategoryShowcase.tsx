"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    type: "residential",
    label: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    desc: "Luxury villas, penthouses & apartments",
  },
  {
    type: "commercial",
    label: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    desc: "Office spaces, retail & mixed-use",
  },
  {
    type: "land",
    label: "Land",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    desc: "Premium plots & development parcels",
  },
  {
    type: "warehousing",
    label: "Warehousing",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    desc: "Logistics parks & industrial flex",
  },
];

export default function CategoryShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Explore by</p>
          <h2 className="font-serif text-display-sm text-off-white">
            Property <em className="font-normal italic text-gold">Types</em>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scroll on desktop, stack on mobile */}
      <div className="flex flex-col md:flex-row md:overflow-x-auto hide-scrollbar gap-4 px-6 md:px-12">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.type}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="md:min-w-[320px] md:flex-shrink-0"
          >
            <Link href={`/properties?type=${cat.type}`}>
              <div className="group relative h-[400px] md:h-[500px] overflow-hidden" data-hover>
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-serif text-3xl text-off-white mb-2">{cat.label}</h3>
                  <p className="text-sm text-off-white/60">{cat.desc}</p>
                  <div className="mt-4 w-0 group-hover:w-12 h-[1px] bg-gold transition-all duration-500" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
