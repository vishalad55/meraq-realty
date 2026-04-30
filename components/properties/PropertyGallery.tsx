"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface Props {
  images: string[];
  videos?: string[];
  title: string;
}

function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?|$)/i.test(url);
}

export default function PropertyGallery({ images, videos = [], title }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-15%"]);

  // Combine images and videos into a single media array
  const media: { url: string; type: "image" | "video" }[] = [
    ...images.map((url) => ({
      url,
      type: (isVideoUrl(url) ? "video" : "image") as "image" | "video",
    })),
    ...videos.map((url) => ({ url, type: "video" as const })),
  ];

  if (media.length <= 1) return null;

  return (
    <section className="py-16 md:py-24 overflow-hidden" ref={scrollRef}>
      <div className="px-6 md:px-12 mb-8">
        <ScrollReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-gold">Gallery</p>
        </ScrollReveal>
      </div>

      <motion.div
        style={{ x }}
        className="flex gap-4 px-6 md:px-12 pb-4"
      >
        {media.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="flex-shrink-0 relative w-[300px] md:w-[550px] h-[250px] md:h-[380px] overflow-hidden group"
          >
            {item.type === "video" ? (
              <video
                src={item.url}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                muted
                loop
                playsInline
                autoPlay
              />
            ) : (
              <Image
                src={item.url}
                alt={`${title} - ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="550px"
              />
            )}

            {/* Video play indicator */}
            {item.type === "video" && (
              <div className="absolute top-4 right-4 px-2 py-1 bg-charcoal/60 backdrop-blur-sm">
                <span className="text-[9px] tracking-widest uppercase text-off-white/60">Video</span>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
