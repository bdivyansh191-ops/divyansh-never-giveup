'use client';

import React from 'react';
import Link from 'next/link';
import type { CertificateItem, SiteSettingsPayload } from '@divyansh/shared';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';

interface CertificatesClientProps {
  settings: SiteSettingsPayload;
  certificates: CertificateItem[];
}

export function CertificatesClient({ settings, certificates }: CertificatesClientProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader
        navigationItems={settings.navigation_items}
        footerCopyright={settings.footer_copyright}
        websiteName={settings.website_name}
        brandLogoMode={settings.brand_logo_mode}
        brandLogoLetter={settings.brand_logo_letter}
        brandLogoImageUrl={settings.brand_logo_image_url}
      />

      <main className="flex-1">
        {/* Page Header: Certificates Index */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-gutter-xl border-b border-outline-subtle dark:border-dark-surface-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div>
              <span className="inline-flex items-center font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full mb-gutter-xs">
                Verified Credentials
              </span>
              <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface dark:text-on-dark-surface leading-none">
                Certificates
              </h1>
            </div>
            <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-surface-variant max-w-md text-pretty">
              Courses, technical certifications, and academic milestones managed directly from the /admin Certificates editor.
            </p>
          </div>
        </section>

        {/* Certificates Grid */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            {certificates.map((cert, idx) => (
              <article
                key={cert.id}
                className="cert-card bg-surface-container-low dark:bg-dark-surface-container border border-outline-subtle dark:border-dark-surface-container rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-md">
                    <span className="font-mono text-label-md uppercase text-on-surface-variant tabular-nums">
                      {String(idx + 1).padStart(2, '0')} • {cert.discipline}
                    </span>
                    <span className="font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full tabular-nums">
                      {cert.year}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-sm text-on-surface dark:text-on-dark-surface text-balance">
                    {cert.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-surface-variant text-pretty">
                    {cert.issuing_org} • {cert.summary}
                  </p>
                </div>

                <div className="pt-gutter-md border-t border-outline-subtle dark:border-dark-surface flex items-center justify-between gap-gutter-md">
                  <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
                    ID: {cert.credential_id || 'N/A'}
                  </span>
                  <div className="flex items-center gap-gutter-md">
                    {cert.pdf_url && (
                      <a
                        href={cert.pdf_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-on-surface dark:text-on-dark-surface hover:text-accent-deep transition-colors"
                      >
                        <span>View PDF</span>
                        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                          picture_as_pdf
                        </span>
                      </a>
                    )}
                    {cert.verify_url && (
                      <a
                        href={cert.verify_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-on-surface dark:text-on-dark-surface hover:text-accent-deep transition-colors"
                      >
                        <span>Verify Credential</span>
                        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                          arrow_outward
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-section-sm flex flex-wrap items-center justify-center gap-gutter-sm">
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-gutter-sm bg-surface dark:bg-dark-surface text-on-surface dark:text-on-dark-surface border border-outline font-body text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-surface-container"
            >
              <span>About Me</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent font-body text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary"
            >
              <span>Explore Work</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter settings={settings} />
    </div>
  );
}
