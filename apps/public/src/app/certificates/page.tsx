import { getPublishedPortfolio } from '@/lib/portfolio-data';
import { CertificatesClient } from '@/components/CertificatesClient';

export const dynamic = 'force-dynamic';

export default async function CertificatesPage() {
  const { settings, certificates } = await getPublishedPortfolio();
  return <CertificatesClient settings={settings} certificates={certificates} />;
}
