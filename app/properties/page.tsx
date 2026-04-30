"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { Property, PropertyType, PropertyStatus } from "@/lib/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyFilter from "@/components/properties/PropertyFilter";
import PropertyGrid from "@/components/properties/PropertyGrid";

interface FilterValues {
  type: PropertyType | "all";
  status: PropertyStatus | "all";
  priceRange: string;
  location: string;
}

function PropertiesContent() {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as PropertyType) || "all";

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterValues>({
    type: initialType,
    status: "all",
    priceRange: "all",
    location: "",
  });

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });

    if (filters.type !== "all") {
      query = query.eq("type", filters.type);
    }
    if (filters.status !== "all") {
      query = query.eq("status", filters.status);
    }
    if (filters.priceRange !== "all") {
      const [min, max] = filters.priceRange.split("-").map(Number);
      query = query.gte("price", min).lte("price", max);
    }
    if (filters.location) {
      query = query.or(
        `location.ilike.%${filters.location}%,city.ilike.%${filters.location}%`
      );
    }

    const { data, error } = await query;
    if (error) {
      console.error("Error fetching properties:", error);
    }
    setProperties((data as Property[]) || []);
    setLoading(false);
  }, [filters]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs tracking-[0.3em] uppercase text-gold mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-display-sm text-off-white"
          >
            All <em className="font-normal italic text-gold">Properties</em>
          </motion.h1>
        </div>
      </section>

      <PropertyFilter filters={filters} onChange={setFilters} />

      {loading ? (
        <div className="py-32 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      ) : (
        <PropertyGrid properties={properties} />
      )}
    </>
  );
}

export default function PropertiesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Suspense
        fallback={
          <div className="pt-32 pb-32 text-center">
            <div className="inline-block w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
          </div>
        }
      >
        <PropertiesContent />
      </Suspense>
      <Footer />
    </main>
  );
}
