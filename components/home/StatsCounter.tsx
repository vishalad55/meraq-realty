"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/lib/config";

function Counter({ value, suffix = "", label, delay = 0 }: { value: number; suffix?: string; label: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => {
      let start = 0;
      const duration = 2000;
      const step = Math.ceil(value / (duration / 16));
      const timer = setInterval(() => {
        start += step;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [inView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="text-center relative"
    >
      <div className="font-serif text-6xl md:text-8xl text-gold tabular-nums">
        {count}{suffix}
      </div>
      <div className="mt-4 text-[10px] tracking-[0.25em] uppercase text-off-white/30">
        {label}
      </div>
      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: delay + 0.3, duration: 0.6 }}
        className="w-8 h-[1px] bg-gold/30 mx-auto mt-6 origin-center"
      />
    </motion.div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="py-32 md:py-44 border-y border-white/5 relative overflow-hidden">
      {/* Floating background text */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="font-serif text-[20vw] text-white/[0.01]">
          MoneRealty
        </span>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
          <Counter value={siteConfig.stats.totalListings} suffix="+" label="Listings" delay={0} />
          <Counter value={siteConfig.stats.cities} label="Cities" delay={0.15} />
          <Counter value={siteConfig.stats.yearsExperience} suffix="+" label="Years Experience" delay={0.3} />
          <Counter value={siteConfig.stats.clientsServed} suffix="+" label="Clients Served" delay={0.45} />
        </div>
      </div>
    </section>
  );
}
