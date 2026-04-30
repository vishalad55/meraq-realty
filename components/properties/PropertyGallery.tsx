"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!images || images.length <= 1) return null;

  return (
    <section className="py-16">
      <p className="text-xs tracking-[0.3em] uppercase text-gold mb-8 px-6 md:px-12">Gallery</p>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto hide-scrollbar px-6 md:px-12 pb-4"
      >
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 relative w-[300px] md:w-[500px] h-[250px] md:h-[350px] overflow-hidden"
          >
            <Image
              src={img}
              alt={`${title} - Image ${i + 1}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="500px"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
