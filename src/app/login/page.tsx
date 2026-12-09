import type { Metadata } from 'next';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { HERO_IMAGE } from '@/lib/geoint-data';
import { getServerSession } from '@/lib/auth';
import { LoginForm } from '@/components/LoginForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sign In – VisionTact GeoInt Console',
  description:
    'Access the VisionTact Geospatial Intelligence interactive console for satellite tasking, spectral band analysis, change detection, and FAISS spatial querying.',
};

const WORKSPACE_MODULES_PREVIEW = [
  '01. Orbital Constellation & Satellite Tasking',
  '02. Multi-Sensor Imagery & Spectral Lab (RGB · NDVI · NDWI · NBR · SAR)',
  '03. Automated Change Detection, OBIA & InSAR Subsidence',
  '04. Spatial Vector Embeddings & Natural-Language Query Agent',
  '05. Industry Mission Playbooks & Operational Briefs',
];

export default async function LoginPage() {
  const session = await getServerSession();
  if (session) {
    redirect('/platform');
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAFBFC]">
      {/* Left Editorial Orbital Column */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#070B12] text-white flex-col justify-between p-12 overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="Low-Earth orbit view of sunlit coastline and atmospheric curve"
          fill
          priority
          sizes="50vw"
          referrerPolicy="no-referrer"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/70 to-[#070B12]/40" />

        <div className="relative z-10">
          <span className="font-display text-lg font-bold tracking-tight text-white">
            VisionTact
          </span>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <div>
            <p className="text-xs font-mono text-cyan-300 mb-2">
              Interactive Geospatial Intelligence Workspace
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance leading-tight">
              Explore every layer of a modern satellite intelligence stack.
            </h2>
          </div>

          <ul className="space-y-2.5 text-sm text-slate-200 border-t border-slate-700/80 pt-5">
            {WORKSPACE_MODULES_PREVIEW.map((item) => (
              <li key={item} className="leading-snug">
                {item}
              </li>
            ))}
          </ul>

          <div className="text-xs font-mono text-slate-400 pt-2">
            5 Real-World AOI Scenarios · 7 Modules · 20 Interactive Sub-Modules
          </div>
        </div>
      </div>

      {/* Right Sign-In Column */}
      <div className="lg:col-span-6 flex items-center justify-center px-6 py-12 bg-white">
        <LoginForm />
      </div>
    </div>
  );
}
