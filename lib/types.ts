export type PropertyType = "residential" | "commercial" | "land" | "warehousing";

export type PropertyStatus = "available" | "under_negotiation" | "sold";

export interface MediaItem {
  url: string;
  type: "image" | "video";
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  price_label: string;
  area_value: number;
  area_unit: string;
  location: string;
  city: string;
  short_description: string;
  full_description: string;
  highlights: string[];
  maps_embed_url: string;
  featured: boolean;
  images: string[];
  videos: string[];
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  property_of_interest: string | null;
  created_at: string;
}

export interface PropertyFilters {
  type: PropertyType | "all";
  status: PropertyStatus | "all";
  priceRange: [number, number] | null;
  location: string;
}
