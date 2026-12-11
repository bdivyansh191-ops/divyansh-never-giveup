import Link from 'next/link';
import { getPublishedPortfolio } from '@/lib/portfolio-data';
import { BrandLogoMark } from '@/components/BrandLogoMark';

export const dynamic = 'force-dynamic';

export default async function MenuPage() {
  const { settings } = await getPublishedPortfolio();
  const items = settings.navigation_items.filter((i) => i.visible);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-accent text-on-accent font-body antialiased selection:bg-primary selection:text-on-primary">
      {/* Top Bar: Brand Mark & Close Trigger */}
      <header className="sticky top-0 z-40 bg-accent border-b border-primary/15">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
          <Link
            href="/"
            aria-label={`${settings.website_name || 'Portfolio'} Home`}
            className="inline-flex items-center group hover:opacity-80 transition-opacity duration-state-change"
          >
            <BrandLogoMark
              websiteName={settings.website_name}
              logoMode={settings.brand_logo_mode}
              logoLetter={settings.brand_logo_letter}
              logoImageUrl={settings.brand_logo_image_url}
              tone="accent"
            />
          </Link>

          <Link
            href="/"
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </Link>
        </div>
      </header>

      {/* Primary Full-Screen Navigation Index */}
      <main className="flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto px-gutter-lg lg:px-page-margin py-section-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-label-md uppercase text-on-accent mb-gutter-lg">Navigation Index</p>

            <nav aria-label="Primary Portfolio Navigation" className="border-t border-primary/20">
              {items.map((item, idx) => (
                <Link
                  key={`${item.number}-${item.label}`}
                  href={item.href}
                  style={{ animationDelay: `${0.04 * (idx + 1)}s` }}
                  className="menu-reveal group flex items-center justify-between gap-gutter-md py-gutter-md lg:py-gutter-lg border-b border-primary/20 transition-all duration-state-change ease-state-change hover:pl-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <div className="flex items-baseline gap-gutter-lg">
                    <span className="font-mono text-label-md text-on-accent tabular-nums">{item.number}</span>
                    <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-accent">
                      {item.label}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-headline-sm text-on-accent transition-transform duration-state-change ease-state-change group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  >
                    arrow_outward
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </main>

      {/* Bottom Strip */}
      <footer className="bg-dark-surface border-t border-dark-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-mono text-label-md text-accent">{settings.footer_copyright}</p>
          <p className="font-mono text-label-md text-accent">Swiss Editorial System</p>
        </div>
      </footer>
    </div>
  );
}
