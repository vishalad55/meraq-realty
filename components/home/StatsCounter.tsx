"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { siteConfig } from "@/lib/config";

function Counter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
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
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-5xl md:text-7xl text-gold">
        {count}{suffix}
      </div>
      <div className="mt-3 text-xs tracking-[0.2em] uppercase text-off-white/50">
        {label}
      </div>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="py-24 md:py-32 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <Counter value={siteConfig.stats.totalListings} suffix="+" label="Listings" />
          <Counter value={siteConfig.stats.cities} label="Cities" />
          <Counter value={siteConfig.stats.yearsExperience} suffix="+" label="Years Experience" />
          <Counter value={siteConfig.stats.clientsServed} suffix="+" label="Clients Served" />
        </div>
      </div>
    </section>
  );
}
