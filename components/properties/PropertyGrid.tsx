"use client";

import { motion } from "framer-motion";
import { Property } from "@/lib/types";
import PropertyCard from "./PropertyCard";

interface Props {
  properties: Property[];
}

export default function PropertyGrid({ properties }: Props) {
  if (properties.length === 0) {
    return (
      <div className="py-32 text-center">
        <p className="font-serif text-2xl text-off-white/40">No properties found</p>
        <p className="text-sm text-off-white/20 mt-2">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-auto">
        {properties.map((property, i) => {
          // Create asymmetric pattern: every 4th item is large
          const isLarge = i % 5 === 0;
          return (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 6) * 0.1, duration: 0.5 }}
              className={isLarge ? "md:col-span-2" : ""}
            >
              <PropertyCard property={property} large={isLarge} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
