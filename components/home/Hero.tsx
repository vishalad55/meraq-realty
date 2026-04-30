"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);

  const titleWords = ["Curating", "Exceptional", "Spaces"];

  return (
    <section ref={ref} className="relative h-[110vh] w-full overflow-hidden">
      {/* Background Image with Parallax + Scale */}
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury architecture"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-transparent to-charcoal" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-10 h-screen flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Subtle top label */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "auto" }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="overflow-hidden mb-10"
        >
          <div className="flex items-center gap-4">
            <span className="block h-[1px] w-12 bg-gold" />
            <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-gold">
              Mandate Property Consultants
            </span>
            <span className="block h-[1px] w-12 bg-gold" />
          </div>
        </motion.div>

        {/* Big title with staggered word reveals */}
        <h1 className="font-serif text-off-white leading-[0.9] overflow-hidden">
          {titleWords.map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  delay: 0.6 + i * 0.15,
                  duration: 1,
                  ease: [0.77, 0, 0.175, 1],
                }}
                className={`block text-display ${
                  i === 1 ? "italic font-light text-gold" : "font-semibold"
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-14"
        >
          <MagneticButton as="a" href="/properties">
            <Link
              href="/properties"
              className="inline-flex items-center gap-3 px-10 py-5 border border-gold/50 text-gold text-xs tracking-[0.25em] uppercase hover:bg-gold hover:text-charcoal transition-all duration-700 group"
            >
              <span>Explore Properties</span>
              <motion.span
                className="inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </Link>
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-off-white/30">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-[1px] h-16 bg-gradient-to-b from-gold/60 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Bottom marquee ticker */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-white/5 bg-charcoal/80 backdrop-blur-sm z-20">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex items-center gap-12 py-3 whitespace-nowrap"
        >
          {Array(6)
            .fill(null)
            .map((_, i) => (
              <span key={i} className="flex items-center gap-12 text-[10px] tracking-[0.3em] uppercase text-off-white/20">
                <span>Residential</span>
                <span className="w-1 h-1 rounded-full bg-gold/40" />
                <span>Commercial</span>
                <span className="w-1 h-1 rounded-full bg-gold/40" />
                <span>Land</span>
                <span className="w-1 h-1 rounded-full bg-gold/40" />
                <span>Warehousing</span>
                <span className="w-1 h-1 rounded-full bg-gold/40" />
              </span>
            ))}
        </motion.div>
      </div>
    </section>
  );
}
