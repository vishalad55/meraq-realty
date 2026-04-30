"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import AdminLayout from "@/components/layout/AdminLayout";
import PropertyForm from "@/components/admin/PropertyForm";

export default function EditPropertyPage() {
  const params = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase
        .from("properties")
        .select("*")
        .eq("id", params.id)
        .single();

      setProperty(data as Property | null);
      setLoading(false);
    }
    fetch();
  }, [params.id]);

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-off-white">Edit Property</h1>
        <p className="text-sm text-off-white/40 mt-1">
          {property?.title || "Loading..."}
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      ) : property ? (
        <PropertyForm property={property} mode="edit" />
      ) : (
        <p className="text-red-400">Property not found.</p>
      )}
    </AdminLayout>
  );
}
