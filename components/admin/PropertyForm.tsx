"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Property, PropertyType, PropertyStatus } from "@/lib/types";
import { generateSlug } from "@/lib/utils";

interface Props {
  property?: Property;
  mode: "create" | "edit";
}

const defaultForm = {
  title: "",
  slug: "",
  type: "residential" as PropertyType,
  status: "available" as PropertyStatus,
  price: 0,
  price_label: "",
  area_value: 0,
  area_unit: "sqft",
  location: "",
  city: "Hyderabad",
  short_description: "",
  full_description: "",
  highlights: [""] as string[],
  maps_embed_url: "",
  featured: false,
  images: [] as string[],
  videos: [] as string[],
};

export default function PropertyForm({ property, mode }: Props) {
  const router = useRouter();
  const [form, setForm] = useState(
    property
      ? {
          ...property,
          highlights: property.highlights?.length ? property.highlights : [""],
          videos: property.videos || [],
        }
      : defaultForm
  );
  const [uploading, setUploading] = useState(false);
  const [uploadingVideos, setUploadingVideos] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleTitleChange = (title: string) => {
    setForm({
      ...form,
      title,
      slug: mode === "create" ? generateSlug(title) : form.slug,
    });
  };

  const handleHighlightChange = (index: number, value: string) => {
    const updated = [...form.highlights];
    updated[index] = value;
    setForm({ ...form, highlights: updated });
  };

  const addHighlight = () => {
    if (form.highlights.length < 6) {
      setForm({ ...form, highlights: [...form.highlights, ""] });
    }
  };

  const removeHighlight = (index: number) => {
    setForm({
      ...form,
      highlights: form.highlights.filter((_, i) => i !== index),
    });
  };

  const handleImageUpload = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      setUploading(true);

      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
        const filePath = `properties/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(filePath, file);

        if (uploadError) {
          console.error("Upload error:", uploadError);
          continue;
        }

        const { data: urlData } = supabase.storage
          .from("property-images")
          .getPublicUrl(filePath);

        uploadedUrls.push(urlData.publicUrl);
      }

      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
      setUploading(false);
    },
    []
  );

  const handleVideoUpload = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      setUploadingVideos(true);

      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
        const filePath = `properties/videos/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(filePath, file);

        if (uploadError) {
          console.error("Video upload error:", uploadError);
          continue;
        }

        const { data: urlData } = supabase.storage
          .from("property-images")
          .getPublicUrl(filePath);

        uploadedUrls.push(urlData.publicUrl);
      }

      setForm((prev) => ({
        ...prev,
        videos: [...prev.videos, ...uploadedUrls],
      }));
      setUploadingVideos(false);
    },
    []
  );

  const removeImage = (index: number) => {
    setForm({
      ...form,
      images: form.images.filter((_, i) => i !== index),
    });
  };

  const removeVideo = (index: number) => {
    setForm({
      ...form,
      videos: form.videos.filter((_, i) => i !== index),
    });
  };

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= form.images.length) return;
    const images = [...form.images];
    const [moved] = images.splice(from, 1);
    images.splice(to, 0, moved);
    setForm({ ...form, images });
  };

  const moveVideo = (from: number, to: number) => {
    if (to < 0 || to >= form.videos.length) return;
    const videos = [...form.videos];
    const [moved] = videos.splice(from, 1);
    videos.splice(to, 0, moved);
    setForm({ ...form, videos });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const cleanHighlights = form.highlights.filter((h) => h.trim() !== "");

    const payload = {
      title: form.title,
      slug: form.slug,
      type: form.type,
      status: form.status,
      price: Number(form.price),
      price_label: form.price_label,
      area_value: Number(form.area_value),
      area_unit: form.area_unit,
      location: form.location,
      city: form.city,
      short_description: form.short_description.slice(0, 100),
      full_description: form.full_description,
      highlights: cleanHighlights,
      maps_embed_url: form.maps_embed_url,
      featured: form.featured,
      images: form.images,
      videos: form.videos,
    };

    let result;
    if (mode === "create") {
      result = await supabase.from("properties").insert(payload);
    } else {
      result = await supabase
        .from("properties")
        .update(payload)
        .eq("id", property!.id);
    }

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    router.push("/admin/dashboard");
  };

  const inputClass =
    "w-full bg-white/5 border border-white/10 px-4 py-3 text-off-white text-sm focus:border-gold focus:outline-none transition-colors";
  const labelClass =
    "block text-xs tracking-[0.15em] uppercase text-off-white/40 mb-2";

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
      {/* Title & Slug */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className={inputClass}
            placeholder="The Ivory Penthouse"
          />
        </div>
        <div>
          <label className={labelClass}>Slug</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            className={inputClass}
            placeholder="the-ivory-penthouse"
          />
        </div>
      </div>

      {/* Type, Status, Featured */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className={labelClass}>Type *</label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as PropertyType })}
            className={inputClass}
          >
            <option value="residential" className="bg-charcoal">Residential</option>
            <option value="commercial" className="bg-charcoal">Commercial</option>
            <option value="land" className="bg-charcoal">Land</option>
            <option value="warehousing" className="bg-charcoal">Warehousing</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Status *</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as PropertyStatus })}
            className={inputClass}
          >
            <option value="available" className="bg-charcoal">Available</option>
            <option value="under_negotiation" className="bg-charcoal">Under Negotiation</option>
            <option value="sold" className="bg-charcoal">Sold</option>
          </select>
        </div>
        <div className="flex items-end">
          <label className="flex items-center gap-3 cursor-pointer py-3">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="w-4 h-4 accent-[#c9a96e]"
            />
            <span className="text-sm text-off-white/60">Featured on Homepage</span>
          </label>
        </div>
      </div>

      {/* Price & Area */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <label className={labelClass}>Price (number) *</label>
          <input
            type="number"
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Price Label *</label>
          <input
            type="text"
            required
            value={form.price_label}
            onChange={(e) => setForm({ ...form, price_label: e.target.value })}
            className={inputClass}
            placeholder="₹8.5 Cr"
          />
        </div>
        <div>
          <label className={labelClass}>Area Value *</label>
          <input
            type="number"
            required
            value={form.area_value}
            onChange={(e) => setForm({ ...form, area_value: Number(e.target.value) })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Area Unit</label>
          <select
            value={form.area_unit}
            onChange={(e) => setForm({ ...form, area_unit: e.target.value })}
            className={inputClass}
          >
            <option value="sqft" className="bg-charcoal">sqft</option>
            <option value="acres" className="bg-charcoal">acres</option>
            <option value="sq.m" className="bg-charcoal">sq.m</option>
            <option value="sq.yds" className="bg-charcoal">sq.yds</option>
          </select>
        </div>
      </div>

      {/* Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Location / Micro-market *</label>
          <input
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={inputClass}
            placeholder="Banjara Hills, Road No. 12"
          />
        </div>
        <div>
          <label className={labelClass}>City *</label>
          <input
            type="text"
            required
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className={inputClass}
            placeholder="Hyderabad"
          />
        </div>
      </div>

      {/* Descriptions */}
      <div>
        <label className={labelClass}>Short Description (max 100 chars) *</label>
        <input
          type="text"
          required
          maxLength={100}
          value={form.short_description}
          onChange={(e) => setForm({ ...form, short_description: e.target.value })}
          className={inputClass}
        />
        <p className="text-xs text-off-white/20 mt-1">{form.short_description.length}/100</p>
      </div>

      <div>
        <label className={labelClass}>Full Description *</label>
        <textarea
          required
          rows={6}
          value={form.full_description}
          onChange={(e) => setForm({ ...form, full_description: e.target.value })}
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Highlights */}
      <div>
        <label className={labelClass}>Key Highlights (up to 6)</label>
        <div className="space-y-3">
          {form.highlights.map((h, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={h}
                onChange={(e) => handleHighlightChange(i, e.target.value)}
                className={`${inputClass} flex-1`}
                placeholder={`Highlight ${i + 1}`}
              />
              {form.highlights.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeHighlight(i)}
                  className="px-3 text-red-400/50 hover:text-red-400 transition-colors"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          {form.highlights.length < 6 && (
            <button
              type="button"
              onClick={addHighlight}
              className="text-xs text-gold/60 hover:text-gold transition-colors"
            >
              + Add Highlight
            </button>
          )}
        </div>
      </div>

      {/* Maps URL */}
      <div>
        <label className={labelClass}>Google Maps Embed URL</label>
        <input
          type="text"
          value={form.maps_embed_url}
          onChange={(e) => setForm({ ...form, maps_embed_url: e.target.value })}
          className={inputClass}
          placeholder="https://www.google.com/maps/embed?pb=..."
        />
      </div>

      {/* Image Upload */}
      <div>
        <label className={labelClass}>Images (first = hero)</label>
        <div
          className="border-2 border-dashed border-white/10 p-8 text-center hover:border-gold/30 transition-colors cursor-pointer"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleImageUpload(e.dataTransfer.files);
          }}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleImageUpload(e.target.files)}
            className="hidden"
            id="image-upload"
          />
          <label htmlFor="image-upload" className="cursor-pointer">
            <p className="text-off-white/30 text-sm mb-1">
              {uploading ? "Uploading..." : "Drag & drop images or click to browse"}
            </p>
            <p className="text-off-white/15 text-xs">PNG, JPG, WebP</p>
          </label>
        </div>

        {form.images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {form.images.map((img, i) => (
              <div key={i} className="relative group aspect-video bg-white/5 overflow-hidden">
                <Image
                  src={img}
                  alt={`Image ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
                {i === 0 && (
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-gold text-charcoal text-[8px] tracking-wider uppercase">
                    Hero
                  </span>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  {i > 0 && (
                    <button type="button" onClick={() => moveImage(i, i - 1)} className="text-white text-xs px-2 py-1 bg-white/20 hover:bg-white/30">←</button>
                  )}
                  <button type="button" onClick={() => removeImage(i)} className="text-red-400 text-xs px-2 py-1 bg-white/20 hover:bg-red-400/30">×</button>
                  {i < form.images.length - 1 && (
                    <button type="button" onClick={() => moveImage(i, i + 1)} className="text-white text-xs px-2 py-1 bg-white/20 hover:bg-white/30">→</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video Upload */}
      <div>
        <label className={labelClass}>Videos (first = hero video if present)</label>
        <div
          className="border-2 border-dashed border-white/10 p-8 text-center hover:border-gold/30 transition-colors cursor-pointer"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleVideoUpload(e.dataTransfer.files);
          }}
        >
          <input
            type="file"
            multiple
            accept="video/mp4,video/webm,video/mov,video/quicktime"
            onChange={(e) => handleVideoUpload(e.target.files)}
            className="hidden"
            id="video-upload"
          />
          <label htmlFor="video-upload" className="cursor-pointer">
            <p className="text-off-white/30 text-sm mb-1">
              {uploadingVideos ? "Uploading videos..." : "Drag & drop videos or click to browse"}
            </p>
            <p className="text-off-white/15 text-xs">MP4, WebM, MOV</p>
          </label>
        </div>

        {form.videos.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
            {form.videos.map((vid, i) => (
              <div key={i} className="relative group aspect-video bg-white/5 overflow-hidden">
                <video src={vid} className="w-full h-full object-cover" muted playsInline />
                {i === 0 && (
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-gold text-charcoal text-[8px] tracking-wider uppercase">
                    Hero Video
                  </span>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  {i > 0 && (
                    <button type="button" onClick={() => moveVideo(i, i - 1)} className="text-white text-xs px-2 py-1 bg-white/20 hover:bg-white/30">←</button>
                  )}
                  <button type="button" onClick={() => removeVideo(i)} className="text-red-400 text-xs px-2 py-1 bg-white/20 hover:bg-red-400/30">×</button>
                  {i < form.videos.length - 1 && (
                    <button type="button" onClick={() => moveVideo(i, i + 1)} className="text-white text-xs px-2 py-1 bg-white/20 hover:bg-white/30">→</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={saving}
          className="px-8 py-3.5 bg-gold text-charcoal text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : mode === "create" ? "Create Property" : "Update Property"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/dashboard")}
          className="px-8 py-3.5 border border-white/10 text-off-white/50 text-xs tracking-[0.2em] uppercase hover:border-white/30 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
