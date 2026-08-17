export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  cover_image?: string;
  gallery?: string[];
  client_name?: string;
  year?: string;
  services?: string[];
  overview?: string;
  challenge?: string;
  approach?: string;
  solution?: string;
  results?: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export type InquiryStatus = 'NEW' | 'REVIEWING' | 'CONTACTED' | 'IN_PROGRESS' | 'COMPLETED' | 'ARCHIVED';

export interface ProjectInquiry {
  id: string;
  created_at: string;
  name: string;
  email: string;
  whatsapp: string;
  company?: string;
  services: string[];
  project_description: string;
  custom_requirement?: string;
  budget: string;
  timeline: string;
  status: InquiryStatus;
  admin_notes?: string;
  source?: string;
}

export interface ServiceItem {
  id: string;
  category_number: string;
  name: string;
  slug: string;
  description: string;
  starting_price: string;
  pricing_type: string;
  timeline: string;
  sub_services: string[];
  features: string[];
  is_active: boolean;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  avatar?: string;
  rating?: number;
  published: boolean;
  sort_order: number;
  created_at?: string;
}

export interface SiteSettings {
  id?: string;
  brand_name: string;
  founder_name: string;
  founder_title: string;
  email: string;
  whatsapp_number: string;
  instagram_handle: string;
  instagram_url: string;
  google_review_url?: string;
  availability_status: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_cta_text: string;
  footer_tagline: string;
  enable_testimonials: boolean;
  enable_reviews: boolean;
  updated_at?: string;
}
