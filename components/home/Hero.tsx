"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.45, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const titleWords = ["Curating", "Exceptional", "Spaces"];

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden">
      {/* Video Background */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        {/* Fallback image (shows while video loads) */}
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury real estate"
          fill
          className={`object-cover transition-opacity duration-1000 ${videoLoaded ? "opacity-0" : "opacity-100"}`}
          priority
          sizes="100vw"
        />

        {/* Video */}
        <video
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? "opacity-100" : "opacity-0"}`}
          src="https://videos.pexels.com/video-files/2659018/2659018-uhd_2560_1440_30fps.mp4"
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
        />

        {/* Multi-layer overlay for depth */}
        <motion.div
          className="absolute inset-0 bg-charcoal"
          style={{ opacity: overlayOpacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/30" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity, y: contentY }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mb-10"
        >
          <div className="flex items-center gap-5">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="block h-[1px] w-10 md:w-14 bg-gold origin-right"
            />
            <span className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-gold/80 font-light">
              Mandate Property Consultants
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="block h-[1px] w-10 md:w-14 bg-gold origin-left"
            />
          </div>
        </motion.div>

        {/* Title with staggered word reveals */}
        <h1 className="font-serif text-off-white leading-[0.88] select-none">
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
                className={`block text-[clamp(3rem,11vw,10rem)] ${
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

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
          className="mt-8 text-[11px] md:text-[13px] tracking-[0.08em] text-off-white/40 font-light max-w-md leading-relaxed"
        >
          Premium real estate across Hyderabad&apos;s most coveted addresses
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.7 }}
          className="mt-10"
        >
          <Link
            href="/properties"
            className="group inline-flex items-center gap-4 px-10 py-5 border border-gold/40 text-gold text-[11px] tracking-[0.25em] uppercase hover:bg-gold hover:text-charcoal transition-all duration-700"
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
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[8px] tracking-[0.35em] uppercase text-off-white/20 font-light">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-[1px] h-14 bg-gradient-to-b from-gold/50 to-transparent"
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
