"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Property } from "@/lib/types";
import { formatArea, propertyTypeLabel, statusLabel } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyGallery from "@/components/properties/PropertyGallery";
import PropertyCard from "@/components/properties/PropertyCard";
import Badge from "@/components/ui/Badge";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";

interface Props {
  property: Property;
  related: Property[];
}

function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?|$)/i.test(url);
}

export default function PropertyDetailClient({ property, related }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const heroMedia = property.images?.[0] || "";
  const heroIsVideo = heroMedia ? isVideoUrl(heroMedia) : false;
  const hasHeroVideo = property.videos?.length > 0;

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${property.title} (${property.price_label}) at ${property.location}.`
  );

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="relative h-[75vh] md:h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
          {hasHeroVideo || heroIsVideo ? (
            <video
              src={hasHeroVideo ? property.videos[0] : heroMedia}
              className="w-full h-full object-cover"
              muted
              loop
              playsInline
              autoPlay
            />
          ) : heroMedia ? (
            <Image
              src={heroMedia}
              alt={property.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <div className="w-full h-full bg-charcoal" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/10" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 pb-16 max-w-7xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 mb-4"
          >
            <Badge variant={property.status === "sold" ? "red" : property.status === "under_negotiation" ? "gold" : "default"}>
              {statusLabel(property.status)}
            </Badge>
            <Badge>{propertyTypeLabel(property.type)}</Badge>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
              className="font-serif text-4xl md:text-6xl lg:text-8xl text-off-white"
            >
              {property.title}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-sm md:text-base text-off-white/50 mt-4"
          >
            {property.location}, {property.city}
          </motion.p>
        </motion.div>
      </section>

      {/* Content + Sidebar */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left: Content */}
          <div className="lg:col-span-2 space-y-16">
            <ScrollReveal>
              <h2 className="font-serif text-2xl md:text-3xl text-off-white mb-6">
                About this Property
              </h2>
              <p className="text-off-white/50 leading-relaxed whitespace-pre-line text-sm md:text-base">
                {property.full_description}
              </p>
            </ScrollReveal>

            {/* Highlights */}
            {property.highlights && property.highlights.length > 0 && (
              <ScrollReveal delay={0.1}>
                <h2 className="font-serif text-2xl md:text-3xl text-off-white mb-8">
                  Key Highlights
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4 p-5 border border-white/5 bg-white/[0.02] hover:border-gold/20 transition-colors duration-500"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                      <span className="text-sm text-off-white/60">{h}</span>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {/* Map */}
            {property.maps_embed_url && (
              <ScrollReveal delay={0.2}>
                <h2 className="font-serif text-2xl md:text-3xl text-off-white mb-6">
                  Location
                </h2>
                <div className="w-full h-[300px] md:h-[400px] bg-white/5 overflow-hidden border border-white/5">
                  <iframe
                    src={property.maps_embed_url}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Property location"
                  />
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Right: Sticky Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="sticky top-24 space-y-6"
            >
              <div className="border border-white/10 p-6 md:p-8 bg-white/[0.02]">
                <div className="text-gold font-serif text-3xl md:text-4xl mb-8">
                  {property.price_label}
                </div>

                <div className="space-y-4 mb-8">
                  {[
                    { label: "Type", value: propertyTypeLabel(property.type) },
                    { label: "Area", value: formatArea(property.area_value, property.area_unit) },
                    { label: "Status", value: statusLabel(property.status) },
                    { label: "Location", value: property.city },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm">
                        <span className="text-off-white/30">{item.label}</span>
                        <span className="text-off-white/70">{item.value}</span>
                      </div>
                      <div className="h-[1px] bg-white/5 mt-4" />
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <MagneticButton as="a" href={`/contact?property=${encodeURIComponent(property.title)}`} className="block w-full">
                    <Link
                      href={`/contact?property=${encodeURIComponent(property.title)}`}
                      className="block w-full py-4 bg-gold text-charcoal text-xs tracking-[0.15em] uppercase text-center font-medium hover:bg-gold-light transition-colors"
                    >
                      Enquire Now
                    </Link>
                  </MagneticButton>

                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-4 border border-gold/50 text-gold text-xs tracking-[0.15em] uppercase text-center font-medium hover:bg-gold hover:text-charcoal transition-all duration-500"
                    data-hover
                  >
                    WhatsApp
                  </a>

                  <Link
                    href={`/contact?property=${encodeURIComponent(property.title)}`}
                    className="block w-full py-4 border border-white/10 text-off-white/40 text-xs tracking-[0.15em] uppercase text-center hover:border-gold/50 hover:text-gold transition-all duration-500"
                    data-hover
                  >
                    Schedule Visit
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery — now supports videos */}
      <PropertyGallery
        images={property.images}
        videos={property.videos}
        title={property.title}
      />

      {/* Related Properties */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 border-t border-white/5">
          <ScrollReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">
              More Like This
            </p>
            <h2 className="font-serif text-display-sm text-off-white mb-12">
              Related <em className="font-normal italic text-gold">Properties</em>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.15}>
                <PropertyCard property={p} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
