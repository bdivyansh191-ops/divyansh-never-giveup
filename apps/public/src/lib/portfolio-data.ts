import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  DEFAULT_PORTFOLIO_BUNDLE,
  DEFAULT_SITE_SETTINGS,
  type PublishedPortfolioBundle,
  type SiteSettingsPayload,
  type ProjectItem,
  type CertificateItem,
  type SkillCapabilityItem,
  type ExperienceEducationItem,
  type MarqueeBrandItem,
  type ArtworkItem,
} from '@divyansh/shared';

function getPublicSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey || url.includes('your-project')) {
    return null;
  }
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
    },
  });
}

function mergeSettings(raw: Partial<SiteSettingsPayload> | null | undefined): SiteSettingsPayload {
  if (!raw) return DEFAULT_SITE_SETTINGS;
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...raw,
    section_visibility: {
      ...DEFAULT_SITE_SETTINGS.section_visibility,
      ...(raw.section_visibility ?? {}),
    },
    navigation_items:
      Array.isArray(raw.navigation_items) && raw.navigation_items.length > 0
        ? raw.navigation_items
        : DEFAULT_SITE_SETTINGS.navigation_items,
  };
}

function resolveSnapshot<T extends object>(row: T): T {
  const snap = (row as { published_snapshot?: Record<string, unknown> | null }).published_snapshot;
  if (snap && typeof snap === 'object') {
    return { ...row, ...(snap as Partial<T>) };
  }
  return row;
}

export const getPublishedPortfolio = cache(async (): Promise<PublishedPortfolioBundle> => {
  const supabase = getPublicSupabase();
  if (!supabase) {
    return DEFAULT_PORTFOLIO_BUNDLE;
  }

  const ownerId = process.env.PORTFOLIO_OWNER_ID?.trim() || null;

  try {
    let settingsQ = supabase.from('site_settings').select('published_payload, is_published').eq('is_published', true);
    let projectsQ = supabase
      .from('projects')
      .select('*')
      .eq('status', 'published')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });
    let certsQ = supabase
      .from('certificates')
      .select('*')
      .eq('status', 'published')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });
    let capsQ = supabase
      .from('skills_capabilities')
      .select('*')
      .eq('status', 'published')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });
    let expQ = supabase
      .from('experience_education')
      .select('*')
      .eq('status', 'published')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });
    let marqueeQ = supabase
      .from('marquee_brands')
      .select('*')
      .eq('status', 'published')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });
    let artQ = supabase
      .from('artworks')
      .select('*')
      .eq('status', 'published')
      .eq('is_visible', true)
      .order('sort_order', { ascending: true });

    if (ownerId) {
      settingsQ = settingsQ.eq('owner_id', ownerId);
      projectsQ = projectsQ.eq('owner_id', ownerId);
      certsQ = certsQ.eq('owner_id', ownerId);
      capsQ = capsQ.eq('owner_id', ownerId);
      expQ = expQ.eq('owner_id', ownerId);
      marqueeQ = marqueeQ.eq('owner_id', ownerId);
      artQ = artQ.eq('owner_id', ownerId);
    }

    const [settingsRes, projectsRes, certsRes, capsRes, expRes, marqueeRes, artRes] = await Promise.all([
      settingsQ.limit(1).maybeSingle(),
      projectsQ,
      certsQ,
      capsQ,
      expQ,
      marqueeQ,
      artQ,
    ]);

    const settings =
      settingsRes.data?.is_published && settingsRes.data.published_payload
        ? mergeSettings(settingsRes.data.published_payload as Partial<SiteSettingsPayload>)
        : DEFAULT_SITE_SETTINGS;

    const projects =
      projectsRes.data && projectsRes.data.length > 0
        ? (projectsRes.data as ProjectItem[]).map(resolveSnapshot)
        : DEFAULT_PORTFOLIO_BUNDLE.projects;

    const certificates =
      certsRes.data && certsRes.data.length > 0
        ? (certsRes.data as CertificateItem[]).map(resolveSnapshot)
        : DEFAULT_PORTFOLIO_BUNDLE.certificates;

    const capabilities =
      capsRes.data && capsRes.data.length > 0
        ? (capsRes.data as SkillCapabilityItem[]).map(resolveSnapshot)
        : DEFAULT_PORTFOLIO_BUNDLE.capabilities;

    const experience =
      expRes.data && expRes.data.length > 0
        ? (expRes.data as ExperienceEducationItem[]).map(resolveSnapshot)
        : DEFAULT_PORTFOLIO_BUNDLE.experience;

    const marqueeBrands =
      marqueeRes.data && marqueeRes.data.length > 0
        ? (marqueeRes.data as MarqueeBrandItem[])
        : DEFAULT_PORTFOLIO_BUNDLE.marqueeBrands;

    const artworks = (artRes.data as ArtworkItem[] | null)?.map(resolveSnapshot) ?? [];

    return {
      settings,
      projects,
      certificates,
      capabilities,
      experience,
      marqueeBrands,
      artworks,
    };
  } catch {
    return DEFAULT_PORTFOLIO_BUNDLE;
  }
});
