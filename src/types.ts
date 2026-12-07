export type ProjectCategory =
  | 'Sculptures'
  | 'Murals'
  | 'Concept Developments'
  | 'Sculpture'
  | 'Monumental Art'
  | 'Public Art'
  | 'Architectural Art'
  | 'Installations'
  | 'Corporate Commissions'
  | 'Experimental Works';

export type ProjectStage =
  | 'Concept Development (CGI)'
  | 'Work in Progress'
  | 'Finished Piece';

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  project_stage?: ProjectStage;
  is_public_work?: boolean;
  client_institution: string;
  location: string;
  year: string;
  brief_summary: string;
  background: string;
  creative_brief: string;
  artistic_concept: string;
  design_development: string;
  materials_techniques: string;
  fabrication_execution: string;
  installation_process: string;
  final_work: string;
  hero_image: string;
  thumbnail_image?: string | null;
  before_image: string | null;
  after_image: string | null;
  gallery_images: string[];
  behind_the_scenes_images: string[];
  video_url: string | null;
  alt_text?: string | null;
  source_photo?: string | null;
  review_note?: string | null;
  priority_review?: boolean;
  is_studio_cutout?: boolean;
  aspect_ratio?: string;
  featured: boolean;
  is_placeholder: boolean;
  display_order: number;
  created_at: string;
}

export interface ServiceItem {
  id: number;
  slug: string;
  number_index: string;
  title: string;
  subtitle: string;
  summary: string;
  full_description: string;
  banner_image: string;
  applications: string[];
  capabilities: string[];
  materials: string[];
  related_category: ProjectCategory;
  display_order: number;
}

export interface CompanySettings {
  company_name: string;
  brand_statement: string;
  our_story: string;
  philosophy: string;
  vision: string;
  mission: string;
  values_list: string[];
  capabilities_summary: string;
  email: string;
  telephone: string;
  office_address: string;
  business_location: string;
  map_embed_query: string;
  office_hours: string;
  linkedin_url: string;
  instagram_url: string;
  facebook_url: string;
  other_social: { label: string; url: string }[];
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: 'Leadership' | 'Creative Team' | 'Collaborators';
  bio: string;
  image_url: string | null;
  is_placeholder: boolean;
  display_order: number;
}

export interface PartnerItem {
  id: number;
  name: string;
  sector: string;
  logo_url: string | null;
  is_placeholder: boolean;
  display_order: number;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author_name: string;
  author_role: string;
  organization: string;
  is_placeholder: boolean;
  display_order: number;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  category: string;
  published_at: string;
  read_time: string;
  excerpt: string;
  content: string;
  cover_image: string;
  author: string;
  created_at: string;
}

export interface EnquiryFile {
  id: number;
  enquiry_id: number;
  original_name: string;
  stored_name: string;
  mime_type: string;
  file_size: number;
  created_at: string;
}

export interface Enquiry {
  id: number;
  reference_code: string;
  full_name: string;
  company: string;
  job_title: string;
  email: string;
  telephone: string;
  project_title: string;
  project_category: string;
  project_location: string;
  project_description: string;
  intended_purpose: string;
  approximate_dimensions: string;
  installation_environment: string;
  preferred_materials: string;
  budget_range: string;
  commencement_date: string;
  completion_date: string;
  consent_given: boolean;
  status: 'New' | 'In Review' | 'Proposal Issued' | 'Archived';
  admin_notes: string;
  ai_brief_summary: string | null;
  created_at: string;
  files: EnquiryFile[];
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface BootstrapPayload {
  company: CompanySettings;
  services: ServiceItem[];
  projects: Project[];
  team: TeamMember[];
  partners: PartnerItem[];
  testimonials: TestimonialItem[];
  articles: Article[];
}
