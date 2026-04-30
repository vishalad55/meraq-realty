-- Create custom types
CREATE TYPE property_type AS ENUM ('residential', 'commercial', 'land', 'warehousing');
CREATE TYPE property_status AS ENUM ('available', 'under_negotiation', 'sold');

-- Properties table
CREATE TABLE properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  type property_type NOT NULL DEFAULT 'residential',
  status property_status NOT NULL DEFAULT 'available',
  price NUMERIC NOT NULL DEFAULT 0,
  price_label TEXT NOT NULL DEFAULT '',
  area_value NUMERIC NOT NULL DEFAULT 0,
  area_unit TEXT NOT NULL DEFAULT 'sqft',
  location TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT 'Hyderabad',
  short_description TEXT NOT NULL DEFAULT '',
  full_description TEXT NOT NULL DEFAULT '',
  highlights JSONB DEFAULT '[]'::jsonb,
  maps_embed_url TEXT DEFAULT '',
  featured BOOLEAN DEFAULT false,
  images JSONB DEFAULT '[]'::jsonb,
  videos JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enquiries table
CREATE TABLE enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  property_of_interest TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Public can read properties
CREATE POLICY "Public can view properties" ON properties
  FOR SELECT USING (true);

-- Authenticated users can manage properties
CREATE POLICY "Authenticated users can insert properties" ON properties
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update properties" ON properties
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated users can delete properties" ON properties
  FOR DELETE TO authenticated USING (true);

-- Anyone can submit enquiries
CREATE POLICY "Anyone can insert enquiries" ON enquiries
  FOR INSERT WITH CHECK (true);

-- Only authenticated users can view enquiries
CREATE POLICY "Authenticated users can view enquiries" ON enquiries
  FOR SELECT TO authenticated USING (true);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Create storage bucket for property images & videos
-- Run this in Supabase Dashboard > Storage > Create bucket named "property-images" (public)
