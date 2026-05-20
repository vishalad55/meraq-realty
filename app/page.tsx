import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import StatsCounter from "@/components/home/StatsCounter";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import WhyWorkWithUs from "@/components/home/WhyWorkWithUs";
import FounderIntro from "@/components/home/FounderIntro";
import LogoMarquee from "@/components/home/LogoMarquee";

const PLACEHOLDER_PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Banjara Hills Villa",
    slug: "banjara-hills-villa",
    type: "residential",
    status: "available",
    price: 45000000,
    price_label: "₹4.5 Cr",
    area_value: 4200,
    area_unit: "sq.ft",
    location: "Banjara Hills, Hyderabad",
    city: "Hyderabad",
    short_description: "A stunning luxury villa in the heart of Banjara Hills with panoramic city views.",
    full_description: "",
    highlights: [],
    maps_embed_url: "",
    featured: true,
    images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80"],
    videos: [],
    created_at: "",
    updated_at: "",
  },
  {
    id: "2",
    title: "Jubilee Hills Penthouse",
    slug: "jubilee-hills-penthouse",
    type: "residential",
    status: "available",
    price: 85000000,
    price_label: "₹8.5 Cr",
    area_value: 6500,
    area_unit: "sq.ft",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    short_description: "Sky-high penthouse with private terrace overlooking Hyderabad's skyline.",
    full_description: "",
    highlights: [],
    maps_embed_url: "",
    featured: true,
    images: ["https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80"],
    videos: [],
    created_at: "",
    updated_at: "",
  },
  {
    id: "3",
    title: "HITEC City Commercial Space",
    slug: "hitec-city-commercial",
    type: "commercial",
    status: "available",
    price: 120000000,
    price_label: "₹12 Cr",
    area_value: 8000,
    area_unit: "sq.ft",
    location: "HITEC City, Hyderabad",
    city: "Hyderabad",
    short_description: "Premium Grade-A commercial office space in Hyderabad's premier IT corridor.",
    full_description: "",
    highlights: [],
    maps_embed_url: "",
    featured: true,
    images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"],
    videos: [],
    created_at: "",
    updated_at: "",
  },
  {
    id: "4",
    title: "Kokapet Residential Plot",
    slug: "kokapet-residential-plot",
    type: "land",
    status: "available",
    price: 25000000,
    price_label: "₹2.5 Cr",
    area_value: 500,
    area_unit: "sq.yd",
    location: "Kokapet, Hyderabad",
    city: "Hyderabad",
    short_description: "Prime residential plot in the rapidly developing Kokapet growth corridor.",
    full_description: "",
    highlights: [],
    maps_embed_url: "",
    featured: true,
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"],
    videos: [],
    created_at: "",
    updated_at: "",
  },
];

async function getFeaturedProperties(): Promise<Property[]> {
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("featured", true)
      .order("created_at", { ascending: false })
      .limit(4);

    if (error || !data || data.length === 0) {
      return PLACEHOLDER_PROPERTIES;
    }
    return data as Property[];
  } catch {
    return PLACEHOLDER_PROPERTIES;
  }
}

export const revalidate = 60;

export default async function HomePage() {
  const featured = await getFeaturedProperties();

  return (
    <main>
      <Navbar />
      <Hero />
      <StatsCounter />
      <FeaturedProperties properties={featured} />
      <CategoryShowcase />
      <FounderIntro />
      <LogoMarquee />
      <WhyWorkWithUs />
      <Footer />
    </main>
  );
}
