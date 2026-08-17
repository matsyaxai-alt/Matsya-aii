-- ====================================================================
-- MATSYA AI — PRODUCTION SUPABASE SCHEMA & HARDENED FOUNDER RLS
-- Founder Email: matsyaxai@gmail.com
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ====================================================================
-- 2. CREATE ALL TABLES FIRST
-- ====================================================================

-- 2.1 Table: project_inquiries (Client Project Brief Submissions)
CREATE TABLE IF NOT EXISTS public.project_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    company TEXT,
    services TEXT[] NOT NULL DEFAULT '{}',
    project_description TEXT NOT NULL,
    custom_requirement TEXT,
    budget TEXT NOT NULL,
    timeline TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'NEW',
    admin_notes TEXT,
    source TEXT DEFAULT 'website_wizard'
);

-- 2.2 Table: projects (Portfolio Case Studies)
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    cover_image TEXT,
    gallery TEXT[] DEFAULT '{}',
    client_name TEXT,
    year TEXT,
    services TEXT[] DEFAULT '{}',
    overview TEXT,
    challenge TEXT,
    approach TEXT,
    solution TEXT,
    results TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    published BOOLEAN NOT NULL DEFAULT false,
    sort_order INT NOT NULL DEFAULT 0
);

-- 2.3 Table: services (Capabilities & Pricing)
CREATE TABLE IF NOT EXISTS public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_number TEXT NOT NULL,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    starting_price TEXT NOT NULL,
    pricing_type TEXT NOT NULL DEFAULT 'Starting from',
    timeline TEXT NOT NULL,
    sub_services TEXT[] DEFAULT '{}',
    features TEXT[] DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    sort_order INT NOT NULL DEFAULT 0
);

-- 2.4 Table: testimonials (Client Endorsements)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    company TEXT,
    quote TEXT NOT NULL,
    avatar TEXT,
    rating INT DEFAULT 5,
    published BOOLEAN NOT NULL DEFAULT true,
    sort_order INT NOT NULL DEFAULT 0
);

-- 2.5 Table: site_settings (Public Website Content & Socials)
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    brand_name TEXT NOT NULL DEFAULT 'Matsya AI',
    founder_name TEXT NOT NULL DEFAULT 'Satyam Pandey',
    founder_title TEXT NOT NULL DEFAULT 'Creative Technologist & Founder',
    email TEXT NOT NULL DEFAULT 'matsyaxai@gmail.com',
    whatsapp_number TEXT NOT NULL DEFAULT '+91 9519676003',
    instagram_handle TEXT NOT NULL DEFAULT '@matsya.ai',
    instagram_url TEXT NOT NULL DEFAULT 'https://www.instagram.com/matsya.ai',
    google_review_url TEXT DEFAULT '',
    availability_status TEXT NOT NULL DEFAULT 'AVAILABLE FOR SELECT PROJECTS',
    hero_headline TEXT NOT NULL DEFAULT 'BUILD WHAT COMES NEXT.',
    hero_subheadline TEXT NOT NULL DEFAULT 'Matsya AI combines design, digital experiences and intelligent technology to help businesses and creators turn ideas into useful, memorable experiences.',
    hero_cta_text TEXT NOT NULL DEFAULT 'START A PROJECT →',
    footer_tagline TEXT NOT NULL DEFAULT 'Creative technology for businesses and creators.',
    enable_testimonials BOOLEAN NOT NULL DEFAULT false,
    enable_reviews BOOLEAN NOT NULL DEFAULT false
);

-- ====================================================================
-- 3. HELPER FUNCTION FOR FOUNDER AUTHORIZATION
-- ====================================================================
-- Checks if current executing JWT belongs to the verified founder email
CREATE OR REPLACE FUNCTION public.is_founder()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT (auth.jwt() ->> 'email') = 'matsyaxai@gmail.com';
$$;

-- ====================================================================
-- 4. ENABLE ROW LEVEL SECURITY (RLS)
-- ====================================================================

ALTER TABLE public.project_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- ====================================================================
-- 5. HARDENED FOUNDER-ONLY POLICIES
-- ====================================================================

-- 5.1 Project Inquiries
DROP POLICY IF EXISTS "Public can submit project inquiry" ON public.project_inquiries;
DROP POLICY IF EXISTS "Founder can manage inquiries" ON public.project_inquiries;
DROP POLICY IF EXISTS "Auth manage inquiries" ON public.project_inquiries;

-- Public can ONLY insert inquiries
CREATE POLICY "Public can submit project inquiry"
    ON public.project_inquiries
    FOR INSERT
    TO public
    WITH CHECK (true);

-- Only verified founder (matsyaxai@gmail.com) can SELECT, UPDATE, DELETE inquiries
CREATE POLICY "Founder can manage inquiries"
    ON public.project_inquiries
    FOR ALL
    TO authenticated
    USING (public.is_founder())
    WITH CHECK (public.is_founder());

-- 5.2 Projects (Portfolio)
DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;
DROP POLICY IF EXISTS "Founder can manage projects" ON public.projects;
DROP POLICY IF EXISTS "Auth manage projects" ON public.projects;

-- Public can only view published projects
CREATE POLICY "Public can view published projects"
    ON public.projects
    FOR SELECT
    TO public
    USING (published = true);

-- Only verified founder can view drafts, insert, update, or delete projects
CREATE POLICY "Founder can manage projects"
    ON public.projects
    FOR ALL
    TO authenticated
    USING (public.is_founder())
    WITH CHECK (public.is_founder());

-- 5.3 Services (Capabilities & Pricing)
DROP POLICY IF EXISTS "Public can view active services" ON public.services;
DROP POLICY IF EXISTS "Founder can manage services" ON public.services;
DROP POLICY IF EXISTS "Auth manage services" ON public.services;

-- Public can only view active services
CREATE POLICY "Public can view active services"
    ON public.services
    FOR SELECT
    TO public
    USING (is_active = true);

-- Only verified founder can create, edit, or delete services
CREATE POLICY "Founder can manage services"
    ON public.services
    FOR ALL
    TO authenticated
    USING (public.is_founder())
    WITH CHECK (public.is_founder());

-- 5.4 Testimonials
DROP POLICY IF EXISTS "Public can view published testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Founder can manage testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Auth manage testimonials" ON public.testimonials;

-- Public can only view published testimonials
CREATE POLICY "Public can view published testimonials"
    ON public.testimonials
    FOR SELECT
    TO public
    USING (published = true);

-- Only verified founder can manage testimonials
CREATE POLICY "Founder can manage testimonials"
    ON public.testimonials
    FOR ALL
    TO authenticated
    USING (public.is_founder())
    WITH CHECK (public.is_founder());

-- 5.5 Site Settings
DROP POLICY IF EXISTS "Public can view site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Founder can manage site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Auth manage settings" ON public.site_settings;

-- Public can read site settings
CREATE POLICY "Public can view site settings"
    ON public.site_settings
    FOR SELECT
    TO public
    USING (true);

-- Only verified founder can modify site settings
CREATE POLICY "Founder can manage site settings"
    ON public.site_settings
    FOR ALL
    TO authenticated
    USING (public.is_founder())
    WITH CHECK (public.is_founder());

-- ====================================================================
-- 6. PERFORMANCE INDEXES
-- ====================================================================

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.project_inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.project_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_projects_published ON public.projects(published, sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_services_active ON public.services(is_active, sort_order ASC);

-- ====================================================================
-- 7. INITIAL SEED DATA
-- ====================================================================

-- 7.1 Seed Services (Idempotent on slug)
INSERT INTO public.services (
    category_number, name, slug, description, starting_price, pricing_type, timeline, sub_services, features, is_active, sort_order
)
VALUES
(
    '01',
    'GRAPHIC DESIGN',
    'graphic-design',
    'High-impact visual communication crafted for brands, campaigns, and digital touchpoints.',
    '₹1,499+',
    'Starting from',
    '2–4 Days',
    ARRAY['Ads', 'Posters', 'Social Creatives'],
    ARRAY['High-resolution print & web ready', 'Multiple visual concepts', 'Iterative refinement', 'Source files included'],
    true,
    1
),
(
    '02',
    'WEBSITE DESIGN & DEVELOPMENT',
    'website-design-development',
    'Bespoke, high-performance web platforms engineered with modern frameworks and fluid design systems.',
    '₹7,999+',
    'Starting from',
    '1–3 Weeks',
    ARRAY['Business Websites', 'Landing Pages', 'Digital Experiences'],
    ARRAY['Responsive mobile-first architecture', 'Fast loading & SEO optimized', 'Clean TypeScript/React code', 'Custom CMS/database ready'],
    true,
    2
),
(
    '03',
    'BRANDING',
    'branding',
    'End-to-end visual identity systems that position your venture with distinction and authority.',
    '₹4,999+',
    'Starting from',
    '1–2 Weeks',
    ARRAY['Logo Systems', 'Visual Identity', 'Brand Guidelines'],
    ARRAY['Vector logo marks & typography pairings', 'Color theory & application guides', 'Brand asset library', 'Social & print templates'],
    true,
    3
),
(
    '04',
    'SOCIAL MEDIA',
    'social-media',
    'Strategic visual content pipelines designed to capture attention and build consistent brand equity.',
    '₹2,999+',
    'Starting from',
    'Weekly / Monthly Packages',
    ARRAY['Content Systems', 'Campaign Creatives', 'Visual Direction'],
    ARRAY['Platform-optimized aspect ratios', 'Consistent visual narrative', 'Carousel & story frameworks', 'Fast turnaround schedules'],
    true,
    4
),
(
    '05',
    'THUMBNAIL DESIGN',
    'thumbnail-design',
    'Psychologically tuned, high-CTR YouTube thumbnails engineered for maximum viewership and click performance.',
    '₹499+',
    'Starting from',
    '24–48 Hours',
    ARRAY['YouTube Thumbnails', 'High-CTR Concepts', 'Content Packaging'],
    ARRAY['Visual hierarchy & focal point mastery', 'Custom typography & color contrast', 'A/B test variations', 'Rapid delivery'],
    true,
    5
),
(
    '06',
    'AI & AUTOMATION',
    'ai-automation',
    'Custom intelligent workflows, prompt pipelines, and autonomous agent integrations for scaling operations.',
    'Custom Quote',
    'Bespoke scope',
    'Scope Dependent',
    ARRAY['AI Workflows', 'Prompt Engineering', 'Automation', 'Custom AI Solutions'],
    ARRAY['LLM workflow orchestration', 'Custom prompt engineering & evaluation', 'Business process automation', 'API & tool integrations'],
    true,
    6
)
ON CONFLICT (slug) DO NOTHING;

-- 7.2 Seed Site Settings (Idempotent: Only if table is empty)
INSERT INTO public.site_settings (
    brand_name,
    founder_name,
    founder_title,
    email,
    whatsapp_number,
    instagram_handle,
    instagram_url,
    google_review_url,
    availability_status,
    hero_headline,
    hero_subheadline,
    hero_cta_text,
    footer_tagline,
    enable_testimonials,
    enable_reviews
)
SELECT
    'Matsya AI',
    'Satyam Pandey',
    'Creative Technologist & Founder',
    'matsyaxai@gmail.com',
    '+91 9519676003',
    '@matsya.ai',
    'https://www.instagram.com/matsya.ai',
    '',
    'AVAILABLE FOR SELECT PROJECTS',
    'BUILD WHAT COMES NEXT.',
    'Matsya AI combines design, digital experiences and intelligent technology to help businesses and creators turn ideas into useful, memorable experiences.',
    'START A PROJECT →',
    'Creative technology for businesses and creators.',
    false,
    false
WHERE NOT EXISTS (
    SELECT 1 FROM public.site_settings LIMIT 1
);
