export type UserRole = 'owner' | 'admin';
export type AccountStatus = 'active' | 'suspended' | 'revoked' | 'pending_invite';
export type InvitationStatus = 'pending' | 'accepted' | 'expired' | 'revoked';
export type DeviceStatus = 'pending' | 'approved' | 'revoked';
export type ContentStatus = 'draft' | 'published' | 'trashed';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  status: AccountStatus;
  invited_by: string | null;
  mfa_enabled: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Invitation {
  id: string;
  email: string;
  full_name: string | null;
  role: 'admin';
  status: InvitationStatus;
  invited_by: string;
  expires_at: string;
  accepted_at: string | null;
  created_at: string;
}

export interface RegisteredDevice {
  id: string;
  user_id: string;
  device_name: string;
  device_fingerprint_hash: string;
  cf_device_id: string | null;
  user_agent: string | null;
  os_info: string | null;
  status: DeviceStatus;
  approved_by: string | null;
  approved_at: string | null;
  revoked_by: string | null;
  revoked_at: string | null;
  last_seen_at: string | null;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  target_type: string;
  target_id: string | null;
  metadata: Record<string, unknown>;
  ip_address: string | null;
  device_id: string | null;
  created_at: string;
}

export interface SiteSettingsPayload {
  website_name: string;
  hero_brand_name: string;
  footer_brand_name: string;
  brand_logo_mode?: 'letter' | 'image';
  brand_logo_letter?: string;
  brand_logo_image_url?: string;
  hero_eyebrow: string;
  hero_status: string;
  hero_headline: string;
  hero_intro: string;
  hero_cta_label: string;
  hero_video_url: string;
  hero_video_poster_url: string;
  hero_video_visible: boolean;
  marquee_visible: boolean;
  about_snippet_eyebrow: string;
  about_snippet_title: string;
  about_snippet_headline: string;
  about_snippet_body: string;
  about_headline: string;
  about_bio_1: string;
  about_bio_2: string;
  about_portrait_url: string;
  about_focus: string;
  about_location: string;
  about_availability: string;
  contact_email: string;
  contact_cta_heading: string;
  contact_cta_eyebrow: string;
  social_linkedin: string;
  social_instagram: string;
  social_instagram_dm: string;
  social_whatsapp: string;
  social_behance: string;
  social_github: string;
  footer_copyright: string;
  footer_tagline: string;
  section_visibility: {
    hero_video: boolean;
    marquee: boolean;
    featured_work: boolean;
    about_snippet: boolean;
    artworks: boolean;
    certificates: boolean;
    experience: boolean;
  };
  navigation_items: Array<{
    number: string;
    label: string;
    href: string;
    visible: boolean;
  }>;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  summary: string;
  content: string;
  cover_image_url: string;
  gallery_urls: string[];
  live_url: string;
  is_featured: boolean;
  is_visible: boolean;
  sort_order: number;
  status: ContentStatus;
  published_snapshot: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  discipline: string;
  issuing_org: string;
  year: string;
  credential_id: string;
  verify_url: string;
  pdf_url: string;
  summary: string;
  is_visible: boolean;
  sort_order: number;
  status: ContentStatus;
  published_snapshot: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface SkillCapabilityItem {
  id: string;
  index_label: string;
  category: string;
  title: string;
  description: string;
  is_visible: boolean;
  sort_order: number;
  status: ContentStatus;
}

export interface ExperienceEducationItem {
  id: string;
  entry_type: 'experience' | 'education';
  period: string;
  role_or_degree: string;
  organization: string;
  description: string;
  is_visible: boolean;
  sort_order: number;
  status: ContentStatus;
}

export interface MarqueeBrandItem {
  id: string;
  name: string;
  direction: 'cw' | 'ccw';
  is_visible: boolean;
  sort_order: number;
  status: ContentStatus;
}

export interface ArtworkItem {
  id: string;
  title: string;
  medium: string;
  year: string;
  image_url: string;
  description: string;
  is_visible: boolean;
  sort_order: number;
  status: ContentStatus;
}

export interface MediaAsset {
  id: string;
  file_name: string;
  storage_path: string;
  public_url: string;
  mime_type: string;
  file_size: number;
  bucket: string;
  uploaded_by: string | null;
  created_at: string;
}

export interface UserVercelConnection {
  user_id: string;
  vercel_user_id: string;
  vercel_username: string;
  vercel_team_id: string | null;
  vercel_project_id: string | null;
  vercel_project_name: string | null;
  github_repo: string | null;
  public_site_url: string | null;
  last_deployment_id: string | null;
  last_deployment_url: string | null;
  last_deployment_status: string | null;
  created_at: string;
  updated_at: string;
}

export interface PublishedPortfolioBundle {
  settings: SiteSettingsPayload;
  projects: ProjectItem[];
  certificates: CertificateItem[];
  capabilities: SkillCapabilityItem[];
  experience: ExperienceEducationItem[];
  marqueeBrands: MarqueeBrandItem[];
  artworks: ArtworkItem[];
}
