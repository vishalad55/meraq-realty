import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import PropertyDetailClient from "./PropertyDetailClient";

async function getProperty(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;
  return data as Property;
}

async function getRelatedProperties(
  type: string,
  currentId: string
): Promise<Property[]> {
  const { data } = await supabase
    .from("properties")
    .select("*")
    .eq("type", type)
    .neq("id", currentId)
    .limit(3);

  return (data as Property[]) || [];
}

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const property = await getProperty(params.slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.title} — MERAQ`,
    description: property.short_description,
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = await getProperty(params.slug);
  if (!property) notFound();

  const related = await getRelatedProperties(property.type, property.id);

  return <PropertyDetailClient property={property} related={related} />;
}
