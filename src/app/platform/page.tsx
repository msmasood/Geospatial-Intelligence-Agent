import type { Metadata } from 'next';
import { getServerSession } from '@/lib/auth';
import { PlatformSessionGate } from '@/components/platform/PlatformSessionGate';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Workspace – VisionTact GeoInt Console',
  description:
    'Interactive Geospatial Intelligence console with satellite tasking, spectral band math, automated change detection, and FAISS spatial vector querying.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PlatformPage() {
  const user = await getServerSession();
  return <PlatformSessionGate initialUser={user} />;
}
