'use client';

import React from 'react';
import Link from 'next/link';
import type { SiteSettingsPayload } from '@divyansh/shared';
import { AnimatedBrandWordmark } from './AnimatedBrandWordmark';

interface PublicFooterProps {
  settings: SiteSettingsPayload;
}

export function PublicFooter({ settings }: PublicFooterProps) {

  const emailHref = settings.contact_email ? `mailto:${settings.contact_email}` : undefined;
  const igDmHref = settings.social_instagram_dm || settings.social_instagram || undefined;
  const whatsappHref = settings.social_whatsapp || undefined;

  return (
    <footer id="contact" className="bg-dark-surface text-on-dark-surface border-t border-outline-subtle dark:border-dark-surface-container">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-dark-surface-container">
          <div className="md:col-span-6">
            <span className="font-mono text-label-md uppercase text-accent block mb-gutter-sm">
              {settings.contact_cta_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-on-dark-surface mb-gutter-md">
              {settings.contact_cta_heading}
            </h2>

            {/* GET IN TOUCH: Instagram DM, Email mailto, WhatsApp */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {emailHref ? (
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-body text-label-lg px-gutter-lg py-3 rounded-full hover:bg-surface hover:text-on-surface transition-colors duration-state-change"
                >
                  <span>Email</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    mail
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-body text-label-lg px-gutter-lg py-3 rounded-full">
                  <span>Get in Touch</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_outward
                  </span>
                </span>
              )}

              {igDmHref && (
                <a
                  href={igDmHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs bg-dark-surface-container text-on-dark-surface border border-dark-surface-container hover:border-accent font-body text-label-lg px-gutter-md py-3 rounded-full transition-colors duration-state-change"
                >
                  <span>Instagram DM</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              )}

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs bg-dark-surface-container text-on-dark-surface border border-dark-surface-container hover:border-accent font-body text-label-lg px-gutter-md py-3 rounded-full transition-colors duration-state-change"
                >
                  <span>WhatsApp</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    chat
                  </span>
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md uppercase text-on-dark-surface-variant mb-1">Navigation</span>
            <Link href="/work" className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors">
              Work / Projects
            </Link>
            <Link href="/about" className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors">
              About Me
            </Link>
            <Link
              href="/certificates"
              className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors"
            >
              Certificates
            </Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-md uppercase text-on-dark-surface-variant mb-1">Socials</span>
            {settings.social_linkedin && (
              <a
                href={settings.social_linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors"
              >
                LinkedIn
              </a>
            )}
            {settings.social_instagram && (
              <a
                href={settings.social_instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors"
              >
                Instagram
              </a>
            )}
            {settings.social_whatsapp && (
              <a
                href={settings.social_whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors"
              >
                WhatsApp
              </a>
            )}
            {emailHref && (
              <a href={emailHref} className="font-body text-body-md text-on-dark-surface hover:text-accent transition-colors">
                Email
              </a>
            )}
            {!settings.social_linkedin &&
              !settings.social_instagram &&
              !settings.social_whatsapp &&
              !emailHref && (
                <span className="font-mono text-label-sm text-on-dark-surface-variant">
                  Configure social links in CMS
                </span>
              )}
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-mono text-label-md text-on-dark-surface-variant">{settings.footer_copyright}</p>
          <p className="font-mono text-label-md text-on-dark-surface-variant">{settings.footer_tagline}</p>
        </div>

        {/* Final Brand Wordmark Scroll-Progress Sequential Letter Reveal */}
        <div className="pt-section-sm mt-gutter-xl border-t border-dark-surface-container overflow-hidden select-none">
          <p
            aria-label={settings.footer_brand_name || settings.website_name}
            className="font-headline text-display-xl-mobile md:text-display-xl tracking-tight text-on-dark-surface leading-none text-center flex items-baseline justify-center"
          >
            <AnimatedBrandWordmark
              text={settings.footer_brand_name || settings.website_name}
              mode="footer"
              dotColorClass="text-accent"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
