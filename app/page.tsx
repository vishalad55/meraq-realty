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

async function getFeaturedProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    console.error("Error fetching featured properties:", error);
    return [];
  }
  return (data as Property[]) || [];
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
