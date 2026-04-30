"use client";

import AdminLayout from "@/components/layout/AdminLayout";
import PropertyForm from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-off-white">Add New Property</h1>
        <p className="text-sm text-off-white/40 mt-1">
          Create a new property listing
        </p>
      </div>
      <PropertyForm mode="create" />
    </AdminLayout>
  );
}
