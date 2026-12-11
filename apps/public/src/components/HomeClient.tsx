'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { type PublishedPortfolioBundle } from '@divyansh/shared';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { HeroShowreel } from './HeroShowreel';
import { ScrollWordReveal } from './ScrollWordReveal';
import { AnimatedBrandWordmark } from './AnimatedBrandWordmark';
import { ImageWithSkeleton } from './ImageWithSkeleton';

interface HomeClientProps {
  data: PublishedPortfolioBundle;
}

export function HomeClient({ data }: HomeClientProps) {
  const { settings, projects, marqueeBrands, artworks } = data;
  const [activeFilter, setActiveFilter] = useState('all');

  const websiteName = settings.website_name || 'DIVYANSH.';
  const heroBrandName = settings.hero_brand_name || websiteName;

  const featuredProjects = projects.filter((p) => p.is_featured);
  // Remove "Editorial" from Featured Work filter chips only
  const categories = Array.from(new Set(featuredProjects.map((p) => p.category))).filter(
    (c) => c.toLowerCase() !== 'editorial'
  );

  const visibleProjects =
    activeFilter === 'all'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  const cwBrands = marqueeBrands.filter((b) => b.direction === 'cw');
  const ccwBrands = marqueeBrands.filter((b) => b.direction === 'ccw');

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader
        websiteName={websiteName}
        brandLogoMode={settings.brand_logo_mode}
        brandLogoLetter={settings.brand_logo_letter}
        brandLogoImageUrl={settings.brand_logo_image_url}
        navigationItems={settings.navigation_items}
        footerCopyright={settings.footer_copyright}
      />

      <main className="flex-1">
        {/* Hero: Large Letter-by-Letter Animated Name Reveal */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm lg:pt-section-lg pb-section-sm">
          <div
            className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg reveal-text"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="flex flex-wrap items-center gap-gutter-md min-w-0 max-w-full">
              <span className="font-mono text-label-md uppercase text-on-surface-variant dark:text-on-dark-surface-variant">
                {settings.hero_eyebrow}
              </span>
            </div>
            <span className="inline-flex items-center gap-gutter-xs font-mono text-label-md uppercase text-on-surface-variant dark:text-on-dark-surface-variant">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0 blink-dot" aria-hidden="true" />
              {settings.hero_status}
            </span>
          </div>

          <h1
            aria-label={heroBrandName}
            className="font-headline text-display-xl-mobile md:text-display-xl tracking-tight text-on-surface dark:text-on-dark-surface leading-none mb-gutter-xl overflow-hidden"
          >
            <AnimatedBrandWordmark text={heroBrandName} mode="hero" dotColorClass="text-accent-deep" />
          </h1>

          {/* Animated Intro & About Statement with Scroll-Based Word Reveal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end pt-gutter-lg border-t border-outline-subtle dark:border-dark-surface-container">
            <div className="lg:col-span-7">
              <ScrollWordReveal
                text={settings.hero_headline}
                className="font-headline text-headline-md text-on-surface dark:text-on-dark-surface text-balance"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md reveal-text" style={{ animationDelay: '0.52s' }}>
              <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-surface-variant text-pretty">
                {settings.hero_intro}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent font-body text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary"
                >
                  <span>
                    {settings.hero_cta_label === 'Explore Selected Work'
                      ? 'Explore Work'
                      : settings.hero_cta_label || 'Explore Work'}
                  </span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Full-Width Video Container */}
        {settings.section_visibility.hero_video && settings.hero_video_visible && (
          <HeroShowreel videoUrl={settings.hero_video_url} />
        )}

        {/* Dual Opposing Client Marquee Bands */}
        {settings.section_visibility.marquee && settings.marquee_visible && (cwBrands.length > 0 || ccwBrands.length > 0) && (
          <section
            aria-label="Studio Collaborations"
            className="border-t border-outline-subtle dark:border-dark-surface-container overflow-hidden bg-surface-container-low dark:bg-dark-surface-container"
          >
            {cwBrands.length > 0 && (
              <div className="py-gutter-md border-b border-outline-subtle dark:border-dark-surface-container overflow-hidden">
                <div className="marquee-track-forward items-center">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className="flex items-center gap-gutter-xl pr-gutter-xl shrink-0"
                    >
                      {cwBrands.map((brand, idx) => (
                        <React.Fragment key={`${dup}-${brand.id}`}>
                          <span
                            className={`font-headline text-headline-md uppercase tracking-tight ${
                              idx % 2 === 0
                                ? 'text-on-surface dark:text-on-dark-surface'
                                : 'text-on-surface-variant dark:text-on-dark-surface-variant'
                            }`}
                          >
                            {brand.name}
                          </span>
                          <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        </React.Fragment>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {ccwBrands.length > 0 && (
              <div className="py-gutter-md bg-dark-surface text-on-dark-surface overflow-hidden">
                <div className="marquee-track-reverse items-center">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1 ? 'true' : undefined}
                      className="flex items-center gap-gutter-xl pr-gutter-xl shrink-0"
                    >
                      {ccwBrands.map((brand, idx) => (
                        <React.Fragment key={`${dup}-${brand.id}`}>
                          <span
                            className={`font-mono text-title-lg uppercase tracking-wider ${
                              idx % 2 === 0 ? 'text-on-dark-surface' : 'text-on-dark-surface-variant'
                            }`}
                          >
                            {brand.name}
                          </span>
                          <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        </React.Fragment>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Featured Project Gallery with Category Filters */}
        {settings.section_visibility.featured_work && (
          <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-section-lg border-t border-outline-subtle dark:border-dark-surface-container pt-section-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full mb-gutter-xs">
                  Selected Index
                </span>
                <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface dark:text-on-dark-surface">
                  Featured Work
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter projects by category">
                <button
                  type="button"
                  aria-pressed={activeFilter === 'all'}
                  onClick={() => setActiveFilter('all')}
                  className={`inline-flex items-center gap-gutter-xs font-mono text-label-md uppercase px-gutter-md py-2 rounded-full transition-colors duration-state-change ease-state-change ${
                    activeFilter === 'all'
                      ? 'bg-primary text-on-primary dark:bg-accent dark:text-on-accent'
                      : 'bg-surface dark:bg-dark-surface-container text-on-surface dark:text-on-dark-surface border border-outline-subtle dark:border-dark-surface-container hover:border-primary'
                  }`}
                >
                  <span>All</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeFilter === cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`inline-flex items-center gap-gutter-xs font-mono text-label-md uppercase px-gutter-md py-2 rounded-full transition-colors duration-state-change ease-state-change ${
                      activeFilter === cat
                        ? 'bg-primary text-on-primary dark:bg-accent dark:text-on-accent'
                        : 'bg-surface dark:bg-dark-surface-container text-on-surface dark:text-on-dark-surface border border-outline-subtle dark:border-dark-surface-container hover:border-primary'
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-sm">
              {visibleProjects.map((project) => {
                const displayCat =
                  project.category.toLowerCase() === 'editorial' ? '' : project.category;
                return (
                  <Link
                    key={project.id}
                    href={`/work?project=${encodeURIComponent(project.slug)}`}
                    className="project-card group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <ImageWithSkeleton
                      src={project.cover_image_url || '/images/project_editorial_01.jpg'}
                      alt={project.title}
                      wrapperClassName="rounded-lg bg-surface-container aspect-[4/3] mb-gutter-md border border-outline-subtle dark:border-dark-surface-container"
                      className="w-full h-full object-cover transition-transform duration-surface-enter ease-state-change group-hover:scale-[1.03] group-active:scale-[1.02]"
                    />
                    <header className="flex items-baseline justify-between gap-gutter-md">
                      <div className="transition-transform duration-state-change ease-state-change origin-left group-hover:scale-[1.01]">
                        <h3 className="font-headline text-headline-sm text-on-surface dark:text-on-dark-surface group-hover:text-accent-deep transition-colors duration-state-change">
                          {project.title}
                        </h3>
                        <p className="font-mono text-label-md text-on-surface-variant dark:text-on-dark-surface-variant uppercase mt-1">
                          {displayCat ? `${displayCat} • ${project.year}` : project.year}
                        </p>
                      </div>
                      <span
                        className="material-symbols-outlined text-on-surface-variant group-hover:text-accent-deep transition-colors duration-state-change"
                        aria-hidden="true"
                      >
                        arrow_outward
                      </span>
                    </header>
                  </Link>
                );
              })}
            </div>

            <div className="mt-section-sm flex justify-center">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-gutter-sm bg-surface dark:bg-dark-surface text-on-surface dark:text-on-dark-surface border border-outline dark:border-dark-surface-container font-body text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-surface-container dark:hover:bg-dark-surface-container"
              >
                <span>View Full Project Archive</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </section>
        )}

        {/* Visual Studies Band (if published in CMS) */}
        {settings.section_visibility.artworks && artworks.length > 0 && (
          <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-section-lg border-t border-outline-subtle dark:border-dark-surface-container pt-section-sm">
            <div className="mb-gutter-xl">
              <span className="inline-flex items-center font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full mb-gutter-xs">
                Visual Studies
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark-surface">
                Illustrations &amp; Artwork
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {artworks.map((art) => (
                <article key={art.id} className="group">
                  <ImageWithSkeleton
                    src={art.image_url}
                    alt={art.title}
                    wrapperClassName="rounded-lg bg-surface-container aspect-[4/3] mb-gutter-sm border border-outline-subtle"
                    className="w-full h-full object-cover transition-transform duration-surface-enter ease-state-change group-hover:scale-[1.03]"
                  />
                  <h3 className="font-headline text-title-lg text-on-surface dark:text-on-dark-surface">{art.title}</h3>
                  <p className="font-mono text-label-sm text-on-surface-variant uppercase">
                    {art.medium} • {art.year}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* About Snippet Section */}
        {settings.section_visibility.about_snippet && (
          <section
            id="about"
            className="bg-surface-container-low dark:bg-dark-surface-container border-t border-outline-subtle dark:border-dark-surface-container py-section-lg"
          >
            <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              <div className="lg:col-span-4">
                <span className="inline-flex items-center font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full mb-gutter-xs">
                  {settings.about_snippet_eyebrow}
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark-surface">
                  {settings.about_snippet_title}
                </h2>
              </div>
              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                <ScrollWordReveal
                  text={settings.about_snippet_headline}
                  className="font-headline text-headline-md text-on-surface dark:text-on-dark-surface text-pretty"
                />
                <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-surface-variant max-w-prose text-pretty">
                  {settings.about_snippet_body}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-outline-subtle dark:border-dark-surface">
                  <div>
                    <span className="font-mono text-label-md uppercase text-on-surface-variant block">Focus</span>
                    <span className="font-headline text-title-lg text-on-surface dark:text-on-dark-surface mt-1 block">
                      {settings.about_focus}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-label-md uppercase text-on-surface-variant block">Location</span>
                    <span className="font-headline text-title-lg text-on-surface dark:text-on-dark-surface mt-1 block">
                      {settings.about_location}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-label-md uppercase text-on-surface-variant block">Availability</span>
                    <span className="inline-flex items-center gap-1.5 font-headline text-title-lg text-on-surface dark:text-on-dark-surface mt-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      {settings.about_availability}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <PublicFooter settings={settings} />
    </div>
  );
}
