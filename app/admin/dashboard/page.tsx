"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import { propertyTypeLabel, statusLabel } from "@/lib/utils";
import AdminLayout from "@/components/layout/AdminLayout";

interface Stats {
  total: number;
  residential: number;
  commercial: number;
  land: number;
  warehousing: number;
  enquiries: number;
}

export default function AdminDashboard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    residential: 0,
    commercial: 0,
    land: 0,
    warehousing: 0,
    enquiries: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const [propsResult, enquiriesResult] = await Promise.all([
      supabase.from("properties").select("*").order("created_at", { ascending: false }),
      supabase.from("enquiries").select("id", { count: "exact" }),
    ]);

    const props = (propsResult.data as Property[]) || [];
    setProperties(props);
    setStats({
      total: props.length,
      residential: props.filter((p) => p.type === "residential").length,
      commercial: props.filter((p) => p.type === "commercial").length,
      land: props.filter((p) => p.type === "land").length,
      warehousing: props.filter((p) => p.type === "warehousing").length,
      enquiries: enquiriesResult.count || 0,
    });
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this property?")) return;
    await supabase.from("properties").delete().eq("id", id);
    fetchData();
  }

  async function toggleStatus(property: Property) {
    const statusCycle = {
      available: "under_negotiation" as const,
      under_negotiation: "sold" as const,
      sold: "available" as const,
    };
    await supabase
      .from("properties")
      .update({ status: statusCycle[property.status] })
      .eq("id", property.id);
    fetchData();
  }

  const statCards = [
    { label: "Total Listings", value: stats.total, color: "text-off-white" },
    { label: "Residential", value: stats.residential, color: "text-blue-400" },
    { label: "Commercial", value: stats.commercial, color: "text-emerald-400" },
    { label: "Land", value: stats.land, color: "text-amber-400" },
    { label: "Warehousing", value: stats.warehousing, color: "text-purple-400" },
    { label: "Enquiries", value: stats.enquiries, color: "text-gold" },
  ];

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif text-off-white">Dashboard</h1>
          <p className="text-sm text-off-white/40 mt-1">Overview of your properties</p>
        </div>
        <Link
          href="/admin/properties/new"
          className="px-5 py-2.5 bg-gold text-charcoal text-xs tracking-[0.15em] uppercase font-medium hover:bg-gold-light transition-colors"
        >
          + Add Property
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {statCards.map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/5 p-5">
                <div className={`text-2xl font-serif ${stat.color}`}>{stat.value}</div>
                <div className="text-[10px] tracking-[0.15em] uppercase text-off-white/30 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Properties Table */}
          <div className="border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5 bg-white/[0.02]">
                    <th className="text-left px-4 py-3 text-[10px] tracking-[0.15em] uppercase text-off-white/30 font-medium">
                      Property
                    </th>
                    <th className="text-left px-4 py-3 text-[10px] tracking-[0.15em] uppercase text-off-white/30 font-medium">
                      Type
                    </th>
                    <th className="text-left px-4 py-3 text-[10px] tracking-[0.15em] uppercase text-off-white/30 font-medium">
                      Status
                    </th>
                    <th className="text-left px-4 py-3 text-[10px] tracking-[0.15em] uppercase text-off-white/30 font-medium">
                      Price
                    </th>
                    <th className="text-left px-4 py-3 text-[10px] tracking-[0.15em] uppercase text-off-white/30 font-medium">
                      Featured
                    </th>
                    <th className="text-right px-4 py-3 text-[10px] tracking-[0.15em] uppercase text-off-white/30 font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map((property) => (
                    <tr
                      key={property.id}
                      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="text-off-white font-medium">{property.title}</div>
                        <div className="text-off-white/30 text-xs">{property.location}</div>
                      </td>
                      <td className="px-4 py-3 text-off-white/60">
                        {propertyTypeLabel(property.type)}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleStatus(property)}
                          className={`px-2 py-1 text-[10px] tracking-wider uppercase ${
                            property.status === "available"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : property.status === "sold"
                              ? "bg-red-500/10 text-red-400"
                              : "bg-amber-500/10 text-amber-400"
                          }`}
                        >
                          {statusLabel(property.status)}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-off-white/60">{property.price_label}</td>
                      <td className="px-4 py-3">
                        <span className={property.featured ? "text-gold" : "text-off-white/20"}>
                          {property.featured ? "Yes" : "No"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/properties/${property.id}/edit`}
                            className="px-3 py-1.5 text-[10px] tracking-wider uppercase border border-white/10 text-off-white/50 hover:text-gold hover:border-gold transition-colors"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(property.id)}
                            className="px-3 py-1.5 text-[10px] tracking-wider uppercase border border-white/10 text-off-white/50 hover:text-red-400 hover:border-red-400 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
