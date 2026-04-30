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

interface Props {
  property: Property;
  related: Property[];
}

export default function PropertyDetailClient({ property, related }: Props) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const heroImage =
    property.images?.[0] ||
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920";

  const whatsappMsg = encodeURIComponent(
    `Hi, I'm interested in ${property.title} (${property.price_label}) at ${property.location}.`
  );

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="relative h-[70vh] md:h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: imgY }}>
          <Image
            src={heroImage}
            alt={property.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/10" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 pb-16 max-w-7xl mx-auto"
        >
          <div className="flex gap-3 mb-4">
            <Badge variant={property.status === "sold" ? "red" : property.status === "under_negotiation" ? "gold" : "default"}>
              {statusLabel(property.status)}
            </Badge>
            <Badge>{propertyTypeLabel(property.type)}</Badge>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-off-white">
            {property.title}
          </h1>
          <p className="text-sm md:text-base text-off-white/60 mt-3">
            {property.location}, {property.city}
          </p>
        </motion.div>
      </section>

      {/* Content + Sidebar */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left: Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-serif text-2xl text-off-white mb-6">
                About this Property
              </h2>
              <p className="text-off-white/60 leading-relaxed whitespace-pre-line">
                {property.full_description}
              </p>
            </motion.div>

            {/* Highlights */}
            {property.highlights && property.highlights.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="font-serif text-2xl text-off-white mb-6">
                  Key Highlights
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 border border-white/5 bg-white/[0.02]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="text-sm text-off-white/70">{h}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Map */}
            {property.maps_embed_url && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="font-serif text-2xl text-off-white mb-6">
                  Location
                </h2>
                <div className="w-full h-[300px] md:h-[400px] bg-white/5 overflow-hidden">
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
              </motion.div>
            )}
          </div>

          {/* Right: Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="border border-white/10 p-6 md:p-8 bg-white/[0.02]">
                <div className="text-gold font-serif text-3xl mb-6">
                  {property.price_label}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-off-white/40">Type</span>
                    <span className="text-off-white/80">
                      {propertyTypeLabel(property.type)}
                    </span>
                  </div>
                  <div className="h-[1px] bg-white/5" />
                  <div className="flex justify-between text-sm">
                    <span className="text-off-white/40">Area</span>
                    <span className="text-off-white/80">
                      {formatArea(property.area_value, property.area_unit)}
                    </span>
                  </div>
                  <div className="h-[1px] bg-white/5" />
                  <div className="flex justify-between text-sm">
                    <span className="text-off-white/40">Status</span>
                    <span className="text-off-white/80">
                      {statusLabel(property.status)}
                    </span>
                  </div>
                  <div className="h-[1px] bg-white/5" />
                  <div className="flex justify-between text-sm">
                    <span className="text-off-white/40">Location</span>
                    <span className="text-off-white/80">{property.city}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href={`/contact?property=${encodeURIComponent(property.title)}`}
                    className="block w-full py-3.5 bg-gold text-charcoal text-xs tracking-[0.15em] uppercase text-center font-medium hover:bg-gold-light transition-colors"
                    data-hover
                  >
                    Enquire Now
                  </Link>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3.5 border border-gold text-gold text-xs tracking-[0.15em] uppercase text-center font-medium hover:bg-gold hover:text-charcoal transition-all"
                    data-hover
                  >
                    WhatsApp
                  </a>
                  <Link
                    href={`/contact?property=${encodeURIComponent(property.title)}`}
                    className="block w-full py-3.5 border border-white/10 text-off-white/50 text-xs tracking-[0.15em] uppercase text-center hover:border-gold hover:text-gold transition-all"
                    data-hover
                  >
                    Schedule Visit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <PropertyGallery images={property.images} title={property.title} />

      {/* Related Properties */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 border-t border-white/5">
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">
            More Like This
          </p>
          <h2 className="font-serif text-display-sm text-off-white mb-12">
            Related <em className="font-normal italic text-gold">Properties</em>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
