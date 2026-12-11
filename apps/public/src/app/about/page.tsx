import Link from 'next/link';
import { getPublishedPortfolio } from '@/lib/portfolio-data';
import { PublicHeader } from '@/components/PublicHeader';
import { PublicFooter } from '@/components/PublicFooter';
import { ImageWithSkeleton } from '@/components/ImageWithSkeleton';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const { settings, capabilities, experience } = await getPublishedPortfolio();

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
        {/* Page Header: Swiss Editorial About */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-sm border-b border-outline-subtle dark:border-dark-surface-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div>
                <span className="inline-flex items-center font-mono text-label-md uppercase text-on-accent-tint bg-accent-tint px-2.5 py-0.5 rounded-full mb-gutter-xs">
                  Practice &amp; Profile
                </span>
                <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface dark:text-on-dark-surface leading-none">
                  About Me
                </h1>
              </div>
              <p className="font-headline text-headline-md text-on-surface dark:text-on-dark-surface text-balance pt-gutter-sm">
                {settings.about_headline}
              </p>
            </div>

            {/* Right-Side Portrait Photo (adapts dynamically to natural aspect ratio) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <ImageWithSkeleton
                src={settings.about_portrait_url || '/images/about_portrait.jpg'}
                alt="Studio portrait"
                loading="eager"
                wrapperClassName="inline-block max-w-full rounded-xl bg-surface-container dark:bg-dark-surface-container border border-outline-subtle dark:border-dark-surface-container"
                className="block w-auto h-auto max-w-full md:max-w-[460px] max-h-[540px] min-w-[180px] min-h-[160px] object-contain"
              />
            </div>
          </div>
        </section>

        {/* Biography & Studio Facts Grid */}
        <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <p className="font-body text-body-lg text-on-surface-variant dark:text-on-dark-surface-variant max-w-prose text-pretty">
                {settings.about_bio_1}
              </p>
              <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-surface-variant max-w-prose text-pretty">
                {settings.about_bio_2}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent font-body text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary"
                >
                  <span>Explore Work</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/certificates"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-surface dark:bg-dark-surface text-on-surface dark:text-on-dark-surface border border-outline font-body text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-surface-container"
                >
                  <span>View Certificates</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_outward
                  </span>
                </Link>
              </div>
            </div>

            {/* Studio Metadata Panel */}
            <aside className="lg:col-span-5 bg-surface-container-low dark:bg-dark-surface-container border border-outline-subtle dark:border-dark-surface-container rounded-lg p-gutter-xl">
              <span className="font-mono text-label-md uppercase text-on-surface-variant block mb-gutter-lg">
                Studio Facts
              </span>
              <dl className="flex flex-col divide-y divide-outline-subtle dark:divide-dark-surface">
                <div className="py-gutter-md flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-mono text-label-md uppercase text-on-surface-variant">Focus</dt>
                  <dd className="font-headline text-title-md text-on-surface dark:text-on-dark-surface text-right">
                    {settings.about_focus}
                  </dd>
                </div>
                <div className="py-gutter-md flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-mono text-label-md uppercase text-on-surface-variant">Location</dt>
                  <dd className="font-headline text-title-md text-on-surface dark:text-on-dark-surface text-right">
                    {settings.about_location}
                  </dd>
                </div>
                <div className="py-gutter-md flex items-baseline justify-between gap-gutter-md">
                  <dt className="font-mono text-label-md uppercase text-on-surface-variant">Availability</dt>
                  <dd className="inline-flex items-center gap-gutter-xs font-headline text-title-md text-on-surface dark:text-on-dark-surface">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                    {settings.about_availability}
                  </dd>
                </div>
                {settings.contact_email && (
                  <div className="pt-gutter-md flex items-baseline justify-between gap-gutter-md">
                    <dt className="font-mono text-label-md uppercase text-on-surface-variant">Contact</dt>
                    <dd className="font-mono text-label-md text-on-surface dark:text-on-dark-surface text-right">
                      {settings.contact_email}
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>
        </section>

        {/* Core Capabilities / Skills */}
        <section className="bg-surface-container-low dark:bg-dark-surface-container border-t border-outline-subtle dark:border-dark-surface-container py-section-sm">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin">
            <div className="mb-gutter-xl">
              <span className="font-mono text-label-md uppercase text-on-surface-variant block mb-gutter-xs">
                Disciplines
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark-surface">
                Core Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {capabilities.map((cap) => (
                <article
                  key={cap.id}
                  className="bg-surface dark:bg-dark-surface border border-outline-subtle dark:border-dark-surface-container rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-md h-full"
                >
                  <span className="font-mono text-label-md uppercase text-on-surface-variant">{cap.index_label}</span>
                  <div>
                    <h3 className="font-headline text-headline-sm text-on-surface dark:text-on-dark-surface mb-gutter-xs">
                      {cap.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-surface-variant text-pretty">
                      {cap.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Education Index */}
        {settings.section_visibility.experience && (
          <section className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section-sm border-t border-outline-subtle dark:border-dark-surface-container">
            <div className="mb-gutter-xl">
              <span className="font-mono text-label-md uppercase text-on-surface-variant block mb-gutter-xs">
                Background
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark-surface">
                Experience &amp; Education
              </h2>
            </div>

            <div className="border-t border-outline-subtle dark:border-dark-surface-container">
              {experience.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-subtle dark:border-dark-surface-container items-baseline"
                >
                  <span className="md:col-span-3 font-mono text-label-md text-on-surface-variant tabular-nums">
                    {item.period}
                  </span>
                  <span className="md:col-span-5 font-headline text-title-lg text-on-surface dark:text-on-dark-surface">
                    {item.role_or_degree}
                  </span>
                  <span className="md:col-span-4 font-body text-body-md text-on-surface-variant md:text-right">
                    {item.organization}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <PublicFooter settings={settings} />
    </div>
  );
}
