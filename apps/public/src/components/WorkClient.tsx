'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { ProjectItem, SiteSettingsPayload } from '@divyansh/shared';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface WorkClientProps {
  settings: SiteSettingsPayload;
  projects: ProjectItem[];
}

export function WorkClient({ settings, projects }: WorkClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);
  const [lightboxError, setLightboxError] = useState(false);

  useEffect(() => {
    setLightboxLoaded(false);
    setLightboxError(false);
  }, [lightboxImage]);

  useEffect(() => {
    const slug = searchParams.get('project');
    if (slug) {
      const match = projects.find((p) => p.slug === slug);
      setSelectedProject(match || null);
    } else {
      setSelectedProject(null);
    }
  }, [searchParams, projects]);

  // Body scroll lock whenever modal or lightbox is open
  useEffect(() => {
    document.body.style.overflow = selectedProject || lightboxImage ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, lightboxImage]);

  const closeProject = useCallback(() => {
    setLightboxImage(null);
    setSelectedProject(null);
    if (searchParams.get('project')) {
      router.push('/work', { scroll: false });
    }
  }, [router, searchParams]);

  // Escape key: close lightbox first, then project detail modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if (selectedProject) {
          closeProject();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage, selectedProject, closeProject]);

  const openProject = (project: ProjectItem) => {
    setSelectedProject(project);
    router.push(`/work?project=${encodeURIComponent(project.slug)}`, { scroll: false });
  };

  const categories = Array.from(new Set(projects.map((p) => p.category)));
  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category.toLowerCase() === filter.toLowerCase());

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader
        websiteName={settings.website_name}
        brandLogoMode={settings.brand_logo_mode}
        brandLogoLetter={settings.brand_logo_letter}
        brandLogoImageUrl={settings.brand_logo_image_url}
        navigationItems={settings.navigation_items}
        footerCopyright={settings.footer_copyright}
      />

      <main className="flex-1">
        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-gutter-xl border-b border-outline-subtle dark:border-dark-surface-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div>
              <span className="inline-flex items-center font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full mb-gutter-xs">
                Published Archive
              </span>
              <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface dark:text-on-dark-surface leading-none">
                Work
              </h1>
            </div>
            <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-surface-variant max-w-md text-pretty">
              Case studies, brand systems, and digital products managed directly through the connected CMS.
            </p>
          </div>

          {/* Filter & View Controls */}
          <div className="mt-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter projects">
              <button
                type="button"
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`inline-flex items-center gap-gutter-xs font-mono text-label-md uppercase px-gutter-md py-2 rounded-full transition-colors duration-state-change ${
                  filter === 'all'
                    ? 'bg-primary text-on-primary dark:bg-accent dark:text-on-accent'
                    : 'bg-surface dark:bg-dark-surface-container text-on-surface dark:text-on-dark-surface border border-outline-subtle hover:border-primary'
                }`}
              >
                <span>All ({String(projects.length).padStart(2, '0')})</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`inline-flex items-center gap-gutter-xs font-mono text-label-md uppercase px-gutter-md py-2 rounded-full transition-colors duration-state-change ${
                    filter === cat
                      ? 'bg-primary text-on-primary dark:bg-accent dark:text-on-accent'
                      : 'bg-surface dark:bg-dark-surface-container text-on-surface dark:text-on-dark-surface border border-outline-subtle hover:border-primary'
                  }`}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-gutter-xs">
              <span className="font-mono text-label-md uppercase text-on-surface-variant mr-2">View:</span>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Grid view"
                className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${
                  viewMode === 'grid'
                    ? 'bg-primary text-on-primary dark:bg-accent dark:text-on-accent'
                    : 'border border-outline-subtle text-on-surface dark:text-on-dark-surface hover:border-primary'
                }`}
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  grid_view
                </span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                aria-label="List view"
                className={`inline-flex items-center justify-center w-9 h-9 rounded-full ${
                  viewMode === 'list'
                    ? 'bg-primary text-on-primary dark:bg-accent dark:text-on-accent'
                    : 'border border-outline-subtle text-on-surface dark:text-on-dark-surface hover:border-primary'
                }`}
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  view_list
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Project Gallery */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm">
          <div
            className={`grid grid-cols-1 ${
              viewMode === 'grid' ? 'md:grid-cols-2' : 'md:grid-cols-1'
            } gap-x-gutter-xl gap-y-section-sm`}
          >
            {filtered.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => openProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(project);
                  }
                }}
                className="work-card group block text-left rounded-lg cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="relative overflow-hidden rounded-lg bg-surface-container aspect-[4/3] mb-gutter-md border border-outline-subtle">
                  <ImageWithSkeleton
                    src={project.cover_image_url || '/images/project_editorial_01.jpg'}
                    alt={project.title}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-state-change group-hover:scale-[1.03] group-active:scale-[1.02]"
                  />
                  <button
                    type="button"
                    aria-label={`View full-size image for ${project.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImage({
                        src: project.cover_image_url || '/images/project_editorial_01.jpg',
                        alt: project.title,
                      });
                    }}
                    className="absolute bottom-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface/75 text-on-dark-surface opacity-90 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:bg-accent hover:text-on-accent"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      zoom_in
                    </span>
                  </button>
                </div>
                <div className="flex items-baseline justify-between gap-gutter-md">
                  <div className="transition-transform duration-state-change ease-state-change origin-left group-hover:scale-[1.01]">
                    <h2 className="font-headline text-headline-sm text-on-surface dark:text-on-dark-surface group-hover:text-accent-deep transition-colors">
                      {project.title}
                    </h2>
                    <p className="font-mono text-label-md text-on-surface-variant uppercase mt-1">
                      {project.category} {project.client ? `• ${project.client}` : ''} • {project.year}
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined text-on-surface-variant group-hover:text-accent-deep transition-colors"
                    aria-hidden="true"
                  >
                    arrow_outward
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 bg-dark-surface/70 backdrop-blur-sm flex items-center justify-center p-gutter-md"
          onClick={closeProject}
        >
          <div
            className="bg-surface dark:bg-dark-surface border border-outline-subtle rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-gutter-xl flex flex-col gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div>
                <span className="font-mono text-label-md uppercase text-accent-deep">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark-surface mt-1">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project detail"
                className="w-10 h-10 rounded-full border border-outline-subtle flex items-center justify-center hover:bg-surface-container shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {selectedProject.cover_image_url && (
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: selectedProject.cover_image_url,
                    alt: selectedProject.title,
                  })
                }
                aria-label={`Open full-size image for ${selectedProject.title}`}
                className="group relative overflow-hidden rounded-lg bg-surface-container border border-outline-subtle text-left cursor-zoom-in"
              >
                <ImageWithSkeleton
                  src={selectedProject.cover_image_url}
                  alt={selectedProject.title}
                  wrapperClassName="w-full"
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-dark-surface/80 text-on-dark-surface font-mono text-label-sm uppercase px-3 py-1 rounded-full opacity-90 group-hover:opacity-100">
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    zoom_in
                  </span>
                  <span>Full Size</span>
                </span>
              </button>
            )}

            {selectedProject.summary && (
              <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-surface-variant">
                {selectedProject.summary}
              </p>
            )}

            {selectedProject.content && (
              <div className="font-body text-body-md text-on-surface dark:text-on-dark-surface whitespace-pre-wrap">
                {selectedProject.content}
              </div>
            )}

            {selectedProject.live_url && (
              <div>
                <a
                  href={selectedProject.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-body text-label-lg px-gutter-lg py-3 rounded-full hover:bg-primary hover:text-on-primary transition-colors"
                >
                  <span>Visit Live Project</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full-Size Image Lightbox (preserves original proportions, Escape + outside click + close button) */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size preview: ${lightboxImage.alt}`}
          className="fixed inset-0 z-[60] bg-dark-surface/90 backdrop-blur-md flex items-center justify-center p-gutter-lg transition-opacity duration-200"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxImage(null);
            }}
            aria-label="Close image viewer"
            className="fixed top-5 right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface hover:bg-accent hover:text-on-accent transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[92vw] max-h-[88vh] flex items-center justify-center"
          >
            {!lightboxLoaded && !lightboxError && (
              <div
                aria-hidden="true"
                className="w-64 h-48 rounded-lg bg-dark-surface-container animate-pulse"
              />
            )}
            {lightboxError ? (
              <div className="px-gutter-xl py-gutter-lg rounded-lg bg-dark-surface-container text-on-dark-surface font-mono text-label-md">
                Image unavailable
              </div>
            ) : (
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                onLoad={() => setLightboxLoaded(true)}
                onError={() => {
                  setLightboxError(true);
                  setLightboxLoaded(true);
                }}
                className={`max-w-[92vw] max-h-[88vh] w-auto h-auto object-contain rounded-lg shadow-2xl transition-opacity duration-200 ${
                  lightboxLoaded ? 'opacity-100' : 'opacity-0 absolute'
                }`}
              />
            )}
          </div>
        </div>
      )}

      <PublicFooter settings={settings} />
    </div>
  );
}
