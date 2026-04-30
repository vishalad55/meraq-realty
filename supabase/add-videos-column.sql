-- Run this if you already have the tables created (adds videos column)
ALTER TABLE properties ADD COLUMN IF NOT EXISTS videos JSONB DEFAULT '[]'::jsonb;
