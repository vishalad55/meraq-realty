# MERAQ — Premium Realtor Website

A full-stack premium property listing website built with Next.js 14, Supabase, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS + Framer Motion
- **Backend/CMS:** Supabase (PostgreSQL + Auth + Storage)
- **Fonts:** Cormorant Garamond + Inter (Google Fonts)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your **Project URL** and **Anon Key** from Settings > API
3. Note your **Service Role Key** from Settings > API (keep this secret)

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 4. Set Up Database

1. Go to Supabase Dashboard > SQL Editor
2. Run the contents of `supabase/schema.sql` to create tables and RLS policies
3. Run `supabase/seed.sql` to populate with sample data

### 5. Set Up Storage

1. Go to Supabase Dashboard > Storage
2. Create a new **public** bucket named `property-images`
3. Add a policy to allow public reads and authenticated uploads

### 6. Create Admin User

1. Go to Supabase Dashboard > Authentication > Users
2. Create a new user with email/password (this will be your admin login)

### 7. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
/app
  /page.tsx                        - Homepage
  /properties/page.tsx             - All listings with filters
  /properties/[slug]/page.tsx      - Property detail page
  /contact/page.tsx                - Contact form
  /admin/page.tsx                  - Admin login
  /admin/dashboard/page.tsx        - Admin dashboard
  /admin/properties/new/page.tsx   - Add new property
  /admin/properties/[id]/edit/     - Edit property
/components
  /ui/          - Button, Badge, CustomCursor
  /layout/      - Navbar, Footer, AdminSidebar, AdminLayout
  /properties/  - PropertyCard, PropertyGrid, PropertyFilter, PropertyGallery
  /home/        - Hero, FeaturedProperties, CategoryShowcase, StatsCounter, WhyWorkWithUs
  /admin/       - PropertyForm
/lib
  /config.ts    - Brand settings (name, colors, contact, socials)
  /supabase.ts  - Supabase client
  /types.ts     - TypeScript interfaces
  /utils.ts     - Utility functions
/supabase
  /schema.sql   - Database schema + RLS policies
  /seed.sql     - Sample data (8 properties)
```

## Brand Configuration

All brand-level settings are in `/lib/config.ts`:
- Company name, tagline, description
- Contact info (email, phone, WhatsApp, address)
- Social media links
- Stats counters
- Color palette

## Deploy to Vercel

1. Push to GitHub
2. Import in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, stats, featured properties, categories |
| `/properties` | All listings with type/status/price/location filters |
| `/properties/[slug]` | Property detail with gallery, specs, map |
| `/contact` | Contact form (saves to Supabase) |
| `/admin` | Admin login |
| `/admin/dashboard` | Property management dashboard |
| `/admin/properties/new` | Add new property |
| `/admin/properties/[id]/edit` | Edit existing property |
