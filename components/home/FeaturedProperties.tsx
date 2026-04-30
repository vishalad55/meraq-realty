"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Property } from "@/lib/types";
import PropertyCard from "@/components/properties/PropertyCard";

interface Props {
  properties: Property[];
}

export default function FeaturedProperties({ properties }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Featured</p>
          <h2 className="font-serif text-display-sm text-off-white">
            Curated <em className="font-normal italic text-gold">Selections</em>
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {properties.map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <PropertyCard property={property} large={i === 0} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <Link
            href="/properties"
            className="inline-block px-8 py-4 border border-white/20 text-off-white/70 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-500"
          >
            View All Properties
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
