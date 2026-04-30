"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PropertyType, PropertyStatus } from "@/lib/types";

interface FilterValues {
  type: PropertyType | "all";
  status: PropertyStatus | "all";
  priceRange: string;
  location: string;
}

interface Props {
  filters: FilterValues;
  onChange: (filters: FilterValues) => void;
}

const types = [
  { value: "all", label: "All Types" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "land", label: "Land" },
  { value: "warehousing", label: "Warehousing" },
];

const statuses = [
  { value: "all", label: "All" },
  { value: "available", label: "Available" },
  { value: "under_negotiation", label: "Under Negotiation" },
  { value: "sold", label: "Sold" },
];

const priceRanges = [
  { value: "all", label: "Any Price" },
  { value: "0-10000000", label: "Under ₹1 Cr" },
  { value: "10000000-50000000", label: "₹1 Cr - ₹5 Cr" },
  { value: "50000000-100000000", label: "₹5 Cr - ₹10 Cr" },
  { value: "100000000-999999999", label: "₹10 Cr+" },
];

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="relative px-4 py-2 text-xs tracking-wider uppercase whitespace-nowrap transition-colors duration-300"
      data-hover
    >
      {active && (
        <motion.div
          layoutId="filter-pill"
          className="absolute inset-0 bg-gold rounded-full"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className={`relative z-10 ${active ? "text-charcoal" : "text-off-white/60 hover:text-off-white"}`}>
        {children}
      </span>
    </button>
  );
}

export default function PropertyFilter({ filters, onChange }: Props) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="sticky top-0 z-30 bg-charcoal/90 backdrop-blur-lg border-b border-white/5 py-4">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Type pills */}
        <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar">
          {types.map((t) => (
            <Pill
              key={t.value}
              active={filters.type === t.value}
              onClick={() => onChange({ ...filters, type: t.value as FilterValues["type"] })}
            >
              {t.label}
            </Pill>
          ))}

          <div className="w-[1px] h-6 bg-white/10 mx-3 flex-shrink-0" />

          {statuses.map((s) => (
            <Pill
              key={s.value}
              active={filters.status === s.value}
              onClick={() => onChange({ ...filters, status: s.value as FilterValues["status"] })}
            >
              {s.label}
            </Pill>
          ))}

          <button
            onClick={() => setShowMore(!showMore)}
            className="ml-auto text-xs text-off-white/40 hover:text-gold transition-colors flex-shrink-0 uppercase tracking-wider"
            data-hover
          >
            {showMore ? "Less" : "More Filters"}
          </button>
        </div>

        {/* Expanded filters */}
        {showMore && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="flex flex-col md:flex-row gap-4 mt-4 pt-4 border-t border-white/5"
          >
            <select
              value={filters.priceRange}
              onChange={(e) => onChange({ ...filters, priceRange: e.target.value })}
              className="bg-white/5 border border-white/10 text-off-white/70 text-xs px-4 py-2.5 rounded-none focus:border-gold focus:outline-none"
            >
              {priceRanges.map((pr) => (
                <option key={pr.value} value={pr.value} className="bg-charcoal">
                  {pr.label}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Search location..."
              value={filters.location}
              onChange={(e) => onChange({ ...filters, location: e.target.value })}
              className="bg-white/5 border border-white/10 text-off-white/70 text-xs px-4 py-2.5 rounded-none focus:border-gold focus:outline-none placeholder:text-off-white/30 flex-1"
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
