import type { Metadata } from 'next';
import { getPublishedPortfolio } from '@/lib/portfolio-data';
import './globals.css';

const FALLBACK_DESCRIPTION =
  'Multidisciplinary designer & creative developer crafting Swiss-inspired digital products, brand systems, and interactive experiences.';

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublishedPortfolio();
  const websiteName = settings.website_name?.trim();
  const title = websiteName ? `${websiteName} | Portfolio` : 'Portfolio';
  const rawIntro = settings.hero_intro?.trim();
  const description =
    rawIntro && !rawIntro.startsWith('[Editable') ? rawIntro : FALLBACK_DESCRIPTION;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface dark:bg-dark-surface text-on-surface dark:text-on-dark-surface font-body antialiased selection:bg-accent selection:text-on-accent transition-colors duration-surface-enter">
        {children}
      </body>
    </html>
  );
}
