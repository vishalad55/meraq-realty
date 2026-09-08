"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
    alt: "Luxury living room",
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80",
    alt: "Modern villa exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80",
    alt: "Contemporary mansion",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    alt: "Modern home at dusk",
  },
  {
    src: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1920&q=80",
    alt: "Luxury penthouse interior",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80",
    alt: "Elegant interior",
  },
];

const SLIDE_DURATION = 4200;

function CinematicSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0">
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ clipPath: "inset(0% 50% 0% 50%)", opacity: 0.4 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          exit={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 0 }}
          transition={{
            clipPath: { duration: 1.6, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 1.4, ease: "easeInOut" },
          }}
          className="absolute inset-0"
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: SLIDE_DURATION / 1000 + 1.6, ease: "easeOut" }}
          >
            <Image
              src={SLIDES[current].src}
              alt={SLIDES[current].alt}
              fill
              className="object-cover"
              priority={current === 0}
              sizes="100vw"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0.15, 0.75], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 0.82]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const titleWords = ["Curating", "Exceptional", "Spaces"];

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden">
      {/* Cinematic slideshow background */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        <CinematicSlideshow />

        {/* Overlays for depth & text legibility */}
        <motion.div
          className="absolute inset-0 bg-charcoal"
          style={{ opacity: overlayOpacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-transparent to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/30" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity, y: contentY }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Top labels */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mb-4 flex flex-col items-center gap-2.5"
        >
          <div className="flex items-center gap-4">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="block h-[1px] w-8 md:w-12 bg-gold origin-right"
            />
            <span className="text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-gold/80 font-light">
              Exclusive Mandate Services
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="block h-[1px] w-8 md:w-12 bg-gold origin-left"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 border border-white/15 text-[8px] md:text-[9px] tracking-[0.25em] uppercase text-off-white/50 font-light">
              Strategic Partner
            </span>
            <span className="w-[3px] h-[3px] rounded-full bg-gold/40" />
            <span className="px-2.5 py-0.5 border border-white/15 text-[8px] md:text-[9px] tracking-[0.25em] uppercase text-off-white/50 font-light">
              Professional Realtor
            </span>
          </div>
        </motion.div>

        {/* Title */}
        <h1 className="font-serif text-off-white leading-[0.9] select-none">
          {titleWords.map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                initial={{ y: "120%", rotateX: -40 }}
                animate={{ y: "0%", rotateX: 0 }}
                transition={{
                  delay: 0.7 + i * 0.18,
                  duration: 1.1,
                  ease: [0.77, 0, 0.175, 1],
                }}
                className={`block text-[clamp(1.75rem,5.2vw,4.75rem)] ${
                  i === 1
                    ? "italic font-light text-gold/90"
                    : "font-semibold"
                }`}
                style={{ letterSpacing: "-0.03em" }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
          className="mt-4 text-[10px] md:text-[12px] tracking-[0.12em] text-off-white/50 font-light italic max-w-sm leading-relaxed"
        >
          &ldquo;Great things happen when Mewada gets involved&rdquo;
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.7 }}
          className="mt-5"
        >
          <Link
            href="/properties"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-gold/40 text-gold text-[10px] md:text-[11px] tracking-[0.25em] uppercase hover:bg-gold hover:text-charcoal transition-all duration-700"
            data-hover
          >
            <span>Explore Properties</span>
            <motion.span
              className="inline-block text-sm"
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              &rarr;
            </motion.span>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[8px] tracking-[0.35em] uppercase text-off-white/20 font-light">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-[1px] h-10 bg-gradient-to-b from-gold/50 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-white/[0.04] bg-charcoal/70 backdrop-blur-md z-20">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex items-center gap-14 py-3 whitespace-nowrap"
        >
          {Array(4)
            .fill(null)
            .map((_, i) => (
              <span
                key={i}
                className="flex items-center gap-14 text-[9px] tracking-[0.3em] uppercase text-off-white/15 font-light"
              >
                <span>Residential</span>
                <span className="w-[3px] h-[3px] rounded-full bg-gold/30" />
                <span>Commercial</span>
                <span className="w-[3px] h-[3px] rounded-full bg-gold/30" />
                <span>Land</span>
                <span className="w-[3px] h-[3px] rounded-full bg-gold/30" />
                <span>Warehousing</span>
                <span className="w-[3px] h-[3px] rounded-full bg-gold/30" />
                <span>30+ Years of Trust</span>
                <span className="w-[3px] h-[3px] rounded-full bg-gold/30" />
              </span>
            ))}
        </motion.div>
      </div>
    </section>
  );
}
