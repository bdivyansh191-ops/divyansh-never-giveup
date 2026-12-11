import { Suspense } from 'react';
import { getPublishedPortfolio } from '@/lib/portfolio-data';
import { WorkClient } from '@/components/WorkClient';

export const dynamic = 'force-dynamic';

export default async function WorkPage() {
  const { settings, projects } = await getPublishedPortfolio();
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface" />}>
      <WorkClient settings={settings} projects={projects} />
    </Suspense>
  );
}
