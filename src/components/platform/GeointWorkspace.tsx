'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Briefcase,
  ChevronRight,
  FileText,
  Layers,
  LayoutGrid,
  LogOut,
  MapPin,
  Menu,
  Radar,
  Satellite,
  Search,
  X,
} from 'lucide-react';
import type { SessionUser } from '@/lib/auth';
import {
  AOI_SCENARIOS,
  INDUSTRY_MISSIONS,
  type AoiId,
  type SpectralBandMode,
} from '@/lib/geoint-data';
import { ConstellationModule } from './ConstellationModule';
import { SpectralLabModule } from './SpectralLabModule';
import { ChangeDetectionModule } from './ChangeDetectionModule';
import { SpatialRagModule } from './SpatialRagModule';
import {
  BriefsAndGovernanceModule,
  IndustryMissionsModule,
} from './MissionsAndBriefsModule';
import { MissionOverviewModule } from './MissionOverviewModule';

type ModuleId =
  | 'overview'
  | 'constellation'
  | 'spectral'
  | 'change'
  | 'rag'
  | 'missions'
  | 'briefs';

interface SubModuleDef {
  id: string;
  label: string;
  description: string;
}

interface ModuleDef {
  id: ModuleId;
  label: string;
  icon: typeof Satellite;
  subModules: SubModuleDef[];
}

const MODULES: ModuleDef[] = [
  {
    id: 'overview',
    label: 'Mission Control',
    icon: LayoutGrid,
    subModules: [
      { id: 'command', label: 'Operations Summary', description: 'Global AOI command overview, active anomalies & quick launchers' },
      { id: 'aoi-manager', label: 'AOI Portfolio & Builder', description: 'Manage monitored regions and register custom watch polygons' },
    ],
  },
  {
    id: 'constellation',
    label: 'Constellation & Tasking',
    icon: Satellite,
    subModules: [
      { id: 'passes', label: 'Orbital Passes', description: 'Live LEO ground tracks & acquisition windows' },
      { id: 'tasking', label: 'Tasking Builder', description: 'Command optical & SAR passes over priority AOIs' },
      { id: 'stac', label: 'STAC COG Catalog', description: 'Filter & stream Cloud-Optimized GeoTIFF archives' },
    ],
  },
  {
    id: 'spectral',
    label: 'Spectral Imagery Lab',
    icon: Layers,
    subModules: [
      { id: 'workbench', label: 'Band Math Workbench', description: 'Switch RGB, NDVI, NDWI, NBR & X-Band SAR modes' },
      { id: 'profiler', label: 'Spectral Profiler', description: 'Click-to-probe pixel reflectance across 7 bands' },
      { id: 'preprocessing', label: 'ARD Preprocessing', description: 'Simulate orthorectification, Sen2Cor & cloud masking' },
    ],
  },
  {
    id: 'change',
    label: 'Change Detection & GeoAI',
    icon: Radar,
    subModules: [
      { id: 'swipe', label: 'Bi-Temporal Swipe', description: 'Drag T1 vs T2 curtain with multi-pass trajectory' },
      { id: 'obia', label: 'Object Detection (OBIA)', description: 'Automated vessels, clearings, floods & tank ledgers' },
      { id: 'insar', label: 'InSAR Subsidence', description: 'Millimeter-scale vertical ground deformation' },
    ],
  },
  {
    id: 'rag',
    label: 'Spatial Vector & Query Agent',
    icon: Search,
    subModules: [
      { id: 'rag', label: 'FAISS Spatial RAG', description: 'Natural-language geospatial querying over tile vectors' },
      { id: 'embeddings', label: 'Tile Embeddings', description: 'Inspect 256×256 satellite chips & 768-d vectors' },
      { id: 'api', label: 'Live GeoJSON API', description: 'Execute live requests against /api/geospatial/run' },
    ],
  },
  {
    id: 'missions',
    label: 'Industry Missions',
    icon: Briefcase,
    subModules: [
      { id: 'defense-maritime', label: 'Defense & Maritime', description: 'Dark-vessel SAR+AIS fusion & port readiness' },
      { id: 'agriculture-forestry', label: 'Agriculture & Forestry', description: 'NDVI yield tracking & EUDR deforestation audits' },
      { id: 'climate-insurance', label: 'Climate & Insurance', description: 'All-weather flood mapping & parametric payouts' },
      { id: 'energy-supply-chain', label: 'Energy & Supply Chain', description: 'Floating-roof oil inventories & pipeline watch' },
      { id: 'infrastructure-insar', label: 'Civil Infrastructure', description: 'Bridge, dam & corridor InSAR stability' },
    ],
  },
  {
    id: 'briefs',
    label: 'Briefs & Governance',
    icon: FileText,
    subModules: [
      { id: 'alerts', label: 'AOI Watch Rules', description: 'Arm automated triggers on incoming satellite downlinks' },
      { id: 'reports', label: 'Executive Briefs', description: 'Export GeoJSON, CSV telemetry & Markdown dossiers' },
      { id: 'architecture', label: 'System Architecture', description: 'Explore full 5-layer GEOINT pipeline provenance' },
    ],
  },
];

export function GeointWorkspace({ user }: { user: SessionUser }) {
  const router = useRouter();
  const [activeModule, setActiveModule] = useState<ModuleId>('overview');
  const [activeSubModule, setActiveSubModule] = useState<string>('command');
  const [activeAoi, setActiveAoi] = useState<AoiId>('amazon');
  const [bandMode, setBandMode] = useState<SpectralBandMode>('ndvi');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const currentModuleDef =
    MODULES.find((m) => m.id === activeModule) || MODULES[0];
  const currentSubDef =
    currentModuleDef.subModules.find((s) => s.id === activeSubModule) ||
    currentModuleDef.subModules[0];
  const scenario = AOI_SCENARIOS[activeAoi];

  const handleSelectModuleAndSub = (modId: ModuleId, subId?: string) => {
    const mod = MODULES.find((m) => m.id === modId) || MODULES[0];
    setActiveModule(modId);
    setActiveSubModule(subId || mod.subModules[0].id);
    setMobileNavOpen(false);
  };

  const handleSelectAoi = (nextAoi: AoiId) => {
    setActiveAoi(nextAoi);
    setBandMode(AOI_SCENARIOS[nextAoi].defaultBand);
  };

  const handleJumpToSpectral = (targetAoi: AoiId, preferredBand?: SpectralBandMode) => {
    setActiveAoi(targetAoi);
    setBandMode(preferredBand || AOI_SCENARIOS[targetAoi].defaultBand);
    setActiveModule('spectral');
    setActiveSubModule('workbench');
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      window.sessionStorage.removeItem('vt_geoint_token');
      window.localStorage.removeItem('vt_geoint_token');
    } catch {
      // Ignore storage errors
    }
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } finally {
      router.replace('/login');
      router.refresh();
    }
  };

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full">
      <div className="h-14 px-5 flex items-center justify-between border-b border-slate-800 shrink-0">
        <Link
          href="/"
          className="font-display font-bold text-base tracking-tight text-white whitespace-nowrap"
        >
          VisionTact
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav
        aria-label="Platform modules"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-4"
      >
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          const isActiveMod = mod.id === activeModule;
          return (
            <div key={mod.id} className="space-y-1">
              <button
                type="button"
                onClick={() => handleSelectModuleAndSub(mod.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isActiveMod
                    ? 'bg-slate-800/90 text-white'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActiveMod ? 'text-cyan-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{mod.label}</span>
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    isActiveMod ? 'rotate-90 text-cyan-400' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div className="pl-4 space-y-0.5">
                {mod.subModules.map((sub) => {
                  const isActiveSub = isActiveMod && sub.id === currentSubDef.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelectModuleAndSub(mod.id, sub.id)}
                      className={`w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer truncate ${
                        isActiveSub
                          ? 'bg-cyan-500/15 text-cyan-300 font-medium'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/35'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 shrink-0 space-y-3">
        <div className="text-xs">
          <div className="font-semibold text-white truncate">{user.name}</div>
          <div className="font-mono text-[11px] text-slate-400 truncate">{user.email}</div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 border border-slate-700 rounded-lg hover:border-slate-500 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{signingOut ? 'Signing Out...' : 'Sign Out'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070B12] text-slate-100 flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:w-[268px] lg:shrink-0 border-r border-slate-800 bg-[#0A101B] flex-col sticky top-0 h-screen">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] bg-[#0A101B] border-r border-slate-800 h-full">
            {renderSidebarNav()}
          </div>
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileNavOpen(false)}
            className="flex-1 bg-black/60"
          />
        </div>
      )}

      {/* Main Content Stage */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Workspace Header */}
        <header className="h-14 px-4 sm:px-6 border-b border-slate-800 bg-[#0A101B]/95 backdrop-blur-sm sticky top-0 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-1.5 rounded-md border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Open module navigation"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-400 min-w-0 truncate">
              <span className="hidden sm:inline text-slate-500">Console</span>
              <span className="hidden sm:inline text-slate-600">/</span>
              <span className="text-slate-300 truncate">{currentModuleDef.label}</span>
              <span className="text-slate-600">/</span>
              <span className="text-cyan-300 font-medium truncate">
                {currentSubDef.label}
              </span>
            </div>
          </div>

          {/* Active AOI Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <MapPin className="w-3.5 h-3.5 text-cyan-400 hidden sm:block" aria-hidden="true" />
            <label htmlFor="global-aoi-select" className="sr-only">
              Active Area of Interest
            </label>
            <select
              id="global-aoi-select"
              value={activeAoi}
              onChange={(e) => handleSelectAoi(e.target.value as AoiId)}
              className="px-3 py-1.5 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 max-w-[200px] sm:max-w-[260px]"
            >
              {Object.values(AOI_SCENARIOS).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortName} ({s.region})
                </option>
              ))}
            </select>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto space-y-6">
          {/* Module Header + Sub-Module Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {currentModuleDef.label}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {currentSubDef.description}
              </p>
            </div>

            {/* Sub-Module Segmented Control */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B111D] border border-slate-800 rounded-lg">
              {currentModuleDef.subModules.map((sub) => {
                const isSel = sub.id === currentSubDef.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveSubModule(sub.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSel
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active AOI Context Strip (Unboxed Metadata) */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-white font-semibold font-sans">{scenario.name}</span>
              <span aria-hidden="true">·</span>
              <span>MGRS {scenario.mgrs}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {scenario.lat.toFixed(4)}°, {scenario.lon.toFixed(4)}°
              </span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <span>{scenario.sensorStack}</span>
              <span aria-hidden="true">·</span>
              <span className="text-cyan-300">{scenario.areaKm2} km²</span>
            </div>
          </div>

          {/* Module Stage with Smooth Compositor Transition */}
          <motion.div
            key={`${activeModule}-${currentSubDef.id}-${activeAoi}`}
            initial={{ opacity: 0.25, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeModule === 'overview' && (
              <MissionOverviewModule
                subModule={currentSubDef.id as 'command' | 'aoi-manager'}
                activeAoi={activeAoi}
                onSelectAoi={handleSelectAoi}
                onNavigateModule={(modId, subId, aoiId, preferredBand) => {
                  if (aoiId) {
                    setActiveAoi(aoiId);
                    setBandMode(preferredBand || AOI_SCENARIOS[aoiId].defaultBand);
                  }
                  setActiveModule(modId);
                  setActiveSubModule(subId);
                }}
              />
            )}

            {activeModule === 'constellation' && (
              <ConstellationModule
                subModule={currentSubDef.id as 'passes' | 'tasking' | 'stac'}
                activeAoi={activeAoi}
                onSelectAoi={handleSelectAoi}
                onJumpToSpectral={(aoi) => handleJumpToSpectral(aoi)}
              />
            )}

            {activeModule === 'spectral' && (
              <SpectralLabModule
                subModule={currentSubDef.id as 'workbench' | 'profiler' | 'preprocessing'}
                scenario={scenario}
                bandMode={bandMode}
                onBandModeChange={setBandMode}
              />
            )}

            {activeModule === 'change' && (
              <ChangeDetectionModule
                subModule={currentSubDef.id as 'swipe' | 'obia' | 'insar'}
                scenario={scenario}
                bandMode={bandMode}
                onBandModeChange={setBandMode}
              />
            )}

            {activeModule === 'rag' && (
              <SpatialRagModule
                subModule={currentSubDef.id as 'rag' | 'embeddings' | 'api'}
                activeAoi={activeAoi}
                scenario={scenario}
                onSelectAoi={handleSelectAoi}
                onBandModeChange={setBandMode}
              />
            )}

            {activeModule === 'missions' && (
              <IndustryMissionsModule
                activeMissionId={
                  INDUSTRY_MISSIONS.some((m) => m.id === currentSubDef.id)
                    ? currentSubDef.id
                    : INDUSTRY_MISSIONS[0].id
                }
                onSelectMissionId={(id) => setActiveSubModule(id)}
                onLaunchMissionInWorkbench={(aoi, band) =>
                  handleJumpToSpectral(aoi, band)
                }
              />
            )}

            {activeModule === 'briefs' && (
              <BriefsAndGovernanceModule
                subModule={currentSubDef.id as 'alerts' | 'reports' | 'architecture'}
                scenario={scenario}
              />
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
