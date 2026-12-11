import { z } from 'zod';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
] as const;

export const ALLOWED_PDF_MIME_TYPES = ['application/pdf'] as const;

export const ALLOWED_VIDEO_MIME_TYPES = ['video/mp4', 'video/webm'] as const;

export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_PDF_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB
export const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

export function validateUploadFile(file: { type: string; size: number; name: string }) {
  const isImage = (ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(file.type);
  const isPdf = (ALLOWED_PDF_MIME_TYPES as readonly string[]).includes(file.type);
  const isVideo = (ALLOWED_VIDEO_MIME_TYPES as readonly string[]).includes(file.type);

  if (!isImage && !isPdf && !isVideo) {
    return {
      ok: false as const,
      error: `Unsupported file type "${file.type}". Allowed: JPEG, PNG, WebP, SVG, PDF, MP4, WebM.`,
    };
  }

  if (isImage && file.size > MAX_IMAGE_SIZE_BYTES) {
    return { ok: false as const, error: 'Image exceeds 10MB maximum size.' };
  }
  if (isPdf && file.size > MAX_PDF_SIZE_BYTES) {
    return { ok: false as const, error: 'PDF exceeds 20MB maximum size.' };
  }
  if (isVideo && file.size > MAX_VIDEO_SIZE_BYTES) {
    return { ok: false as const, error: 'Video exceeds 100MB maximum size.' };
  }

  return {
    ok: true as const,
    bucket: isVideo ? 'portfolio-videos' : isPdf ? 'portfolio-documents' : 'portfolio-images',
  };
}

export const inviteUserSchema = z.object({
  email: z.string().email('Valid email address is required'),
  full_name: z.string().min(1, 'Name is required').max(120),
});

export const acceptInviteSchema = z.object({
  token: z.string().min(20, 'Invalid invitation token'),
  password: z
    .string()
    .min(12, 'Password must be at least 12 characters')
    .regex(/[A-Z]/, 'Password must include an uppercase letter')
    .regex(/[a-z]/, 'Password must include a lowercase letter')
    .regex(/[0-9]/, 'Password must include a number'),
  full_name: z.string().min(1).max(120).optional(),
});

export const projectSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(200).optional(),
  category: z.string().min(1).max(80),
  client: z.string().max(120).default(''),
  year: z.string().max(16).default('2026'),
  summary: z.string().max(1000).default(''),
  content: z.string().max(50000).default(''),
  cover_image_url: z.string().max(2000).default(''),
  gallery_urls: z.array(z.string()).default([]),
  live_url: z.string().max(2000).default(''),
  is_featured: z.boolean().default(true),
  is_visible: z.boolean().default(true),
  sort_order: z.number().int().min(0).default(0),
});

export const certificateSchema = z.object({
  title: z.string().min(1).max(200),
  discipline: z.string().min(1).max(80),
  issuing_org: z.string().max(160).default(''),
  year: z.string().max(16).default('2026'),
  credential_id: z.string().max(120).default(''),
  verify_url: z.string().max(2000).default(''),
  pdf_url: z.string().max(2000).default(''),
  summary: z.string().max(1000).default(''),
  is_visible: z.boolean().default(true),
  sort_order: z.number().int().min(0).default(0),
});

export function isMobileUserAgent(userAgent: string | null | undefined): boolean {
  if (!userAgent) return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(userAgent);
}
