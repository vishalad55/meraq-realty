"use client";

import Image from "next/image";
import Link from "next/link";
import { Property } from "@/lib/types";
import { formatArea, propertyTypeLabel, statusLabel } from "@/lib/utils";

interface Props {
  property: Property;
  large?: boolean;
}

export default function PropertyCard({ property, large = false }: Props) {
  const heroImage = property.images?.[0] || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800";
  const showRibbon = property.status !== "available";

  return (
    <Link href={`/properties/${property.slug}`}>
      <div
        className={`group relative overflow-hidden bg-white/5 ${
          large ? "h-[500px] md:h-full min-h-[500px]" : "h-[400px]"
        }`}
        data-hover
        style={{ cursor: "crosshair" }}
      >
        {/* Image */}
        <Image
          src={heroImage}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes={large ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Status ribbon */}
        {showRibbon && (
          <div className="absolute top-4 left-4 z-10">
            <span
              className={`px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase font-medium ${
                property.status === "sold"
                  ? "bg-red-600 text-white"
                  : "bg-gold text-charcoal"
              }`}
            >
              {statusLabel(property.status)}
            </span>
          </div>
        )}

        {/* Type badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase border border-white/30 text-off-white/80 backdrop-blur-sm">
            {propertyTypeLabel(property.type)}
          </span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
          <h3 className={`font-serif text-off-white mb-2 ${large ? "text-3xl md:text-4xl" : "text-2xl"}`}>
            {property.title}
          </h3>
          <div className="flex items-center gap-3 text-sm text-off-white/60 mb-3">
            <span>{property.location}</span>
            <span className="w-1 h-1 rounded-full bg-gold" />
            <span>{formatArea(property.area_value, property.area_unit)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gold font-medium text-lg">{property.price_label}</span>
            <span className="opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500 text-xs tracking-widest uppercase text-off-white/60">
              View Details →
            </span>
          </div>

          {/* Hover description */}
          <div className="max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500">
            <p className="text-xs text-off-white/50 mt-3 line-clamp-2 leading-relaxed">
              {property.short_description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
