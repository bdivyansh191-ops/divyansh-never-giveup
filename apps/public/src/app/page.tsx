import { getPublishedPortfolio } from '@/lib/portfolio-data';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await getPublishedPortfolio();
  return <HomeClient data={data} />;
}
