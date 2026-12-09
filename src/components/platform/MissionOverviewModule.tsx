'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowUpRight,
  Layers,
  MapPin,
  OctagonAlert,
  Plus,
  Radar,
  Satellite,
  Search,
  Trash2,
} from 'lucide-react';
import {
  AOI_SCENARIOS,
  SATELLITE_PASSES,
  type AoiId,
  type SpectralBandMode,
} from '@/lib/geoint-data';

interface CustomAoi {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  sector: string;
  sensor: string;
  createdAt: string;
}

const STORAGE_KEY = 'vt_custom_aois_v1';

interface MissionOverviewModuleProps {
  subModule: 'command' | 'aoi-manager';
  activeAoi: AoiId;
  onSelectAoi: (aoi: AoiId) => void;
  onNavigateModule: (
    modId: 'constellation' | 'spectral' | 'change' | 'rag' | 'missions' | 'briefs',
    subId: string,
    aoiId?: AoiId,
    band?: SpectralBandMode
  ) => void;
}

export function MissionOverviewModule({
  subModule,
  activeAoi,
  onSelectAoi,
  onNavigateModule,
}: MissionOverviewModuleProps) {
  const scenarios = Object.values(AOI_SCENARIOS);
  const totalDetections = scenarios.reduce((sum, s) => sum + s.detections.length, 0);
  const criticalCount = scenarios.reduce(
    (sum, s) => sum + s.detections.filter((d) => d.severity === 'critical').length,
    0
  );
  const totalAreaKm2 = scenarios.reduce((sum, s) => sum + s.areaKm2, 0);

  // Custom AOI state persisted in localStorage
  const [customAois, setCustomAois] = useState<CustomAoi[]>([]);
  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [latStr, setLatStr] = useState('29.9792');
  const [lonStr, setLonStr] = useState('32.5498');
  const [sector, setSector] = useState('Maritime & Supply Chain');
  const [sensor, setSensor] = useState('ICEYE X-Band SAR + WorldView-3');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCustomAois(JSON.parse(saved) as CustomAoi[]);
      }
    } catch {
      // Ignore storage read errors in restricted iframe modes
    }
  }, []);

  const persistCustomAois = (next: CustomAoi[]) => {
    setCustomAois(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleCreateAoi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !region.trim()) return;
    const lat = Number.parseFloat(latStr);
    const lon = Number.parseFloat(lonStr);
    if (Number.isNaN(lat) || Number.isNaN(lon)) return;

    const item: CustomAoi = {
      id: `AOI-CUSTOM-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      region: region.trim(),
      lat,
      lon,
      sector,
      sensor,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    persistCustomAois([item, ...customAois]);
    setName('');
    setRegion('');
  };

  const handleDeleteCustomAoi = (id: string) => {
    persistCustomAois(customAois.filter((item) => item.id !== id));
  };

  if (subModule === 'command') {
    return (
      <div className="space-y-6">
        {/* Top Operational Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
            <div className="text-xs text-slate-400">Monitored Global Area</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {totalAreaKm2.toFixed(1)}
              </span>
              <span className="font-mono text-xs text-cyan-400">km²</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Across {scenarios.length + customAois.length} active AOI polygons
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
            <div className="text-xs text-slate-400">Active GeoAI Detections</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {totalDetections}
              </span>
              <span className="font-mono text-xs text-amber-400">
                {criticalCount} critical
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              OBIA, dNDVI, dNDWI &amp; SAR fusion
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
            <div className="text-xs text-slate-400">Scheduled Orbital Passes</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                {SATELLITE_PASSES.length}
              </span>
              <span className="font-mono text-xs text-emerald-400">next 24h</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Optical VHR, Multispectral &amp; X-SAR
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
            <div className="text-xs text-slate-400">FAISS Spatial Vector Index</div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                7,104
              </span>
              <span className="font-mono text-xs text-cyan-400">768-d chips</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Ready for natural-language spatial RAG
            </div>
          </div>
        </div>

        {/* Quick Workflow Launchers */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            {
              title: 'Inspect Spectral Bands',
              desc: 'Switch RGB, NDVI, NDWI, NBR & X-Band SAR with distance measurement.',
              icon: Layers,
              action: () => onNavigateModule('spectral', 'workbench', activeAoi),
            },
            {
              title: 'Run Bi-Temporal Swipe',
              desc: 'Drag T1 vs T2 satellite curtain and audit OBIA change polygons.',
              icon: Radar,
              action: () => onNavigateModule('change', 'swipe', activeAoi),
            },
            {
              title: 'Query Spatial RAG Agent',
              desc: 'Search 256×256 satellite embeddings in plain language via FAISS.',
              icon: Search,
              action: () => onNavigateModule('rag', 'rag', activeAoi),
            },
            {
              title: 'Task LEO Satellites',
              desc: 'Schedule new WorldView-3 optical or ICEYE all-weather SAR passes.',
              icon: Satellite,
              action: () => onNavigateModule('constellation', 'tasking', activeAoi),
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.action}
                className="text-left rounded-xl border border-slate-800 bg-[#0B111D] hover:border-cyan-500/50 p-5 transition-colors cursor-pointer group flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Icon className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <div className="font-display font-semibold text-sm text-white">
                    {card.title}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Global Active AOI Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-white">
              Active Satellite Monitoring Scenarios
            </h2>
            <span className="text-xs text-slate-400">
              Select any AOI to inspect imagery, spectral shifts, and detections
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {scenarios.map((s) => {
              const crit = s.detections.filter((d) => d.severity === 'critical').length;
              const isSelected = s.id === activeAoi;
              return (
                <article
                  key={s.id}
                  className={`rounded-xl border overflow-hidden bg-[#0B111D] flex flex-col ${
                    isSelected ? 'border-cyan-500/60' : 'border-slate-800'
                  }`}
                >
                  <div className="relative aspect-[16/9] bg-slate-950">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B111D] via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-slate-200">
                      <span>{s.region}</span>
                      <span className="text-cyan-300 tabular-nums">{s.gsdMeters} m GSD</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1">
                        <span>{s.sector}</span>
                        {crit > 0 ? (
                          <span className="inline-flex items-center gap-1 text-rose-400 font-medium">
                            <OctagonAlert className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{crit} Critical</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
                            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Active Watch</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-base text-white">
                        {s.shortName}
                      </h3>
                      <div className="mt-2 font-mono text-xs text-cyan-300 tabular-nums">
                        {s.primaryMetricLabel}: {s.primaryMetricValue} {s.primaryMetricUnit}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {s.primaryDelta}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigateModule('spectral', 'workbench', s.id, s.defaultBand)
                        }
                        className="flex-1 px-3 py-1.5 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-md hover:bg-cyan-300 transition-colors cursor-pointer"
                      >
                        Spectral Lab
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateModule('change', 'swipe', s.id, s.defaultBand)}
                        className="flex-1 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700 rounded-md hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        Change Swipe
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Sub-module: AOI Portfolio & Custom AOI Creator
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-white">
              Core Operational AOI Portfolio ({scenarios.length})
            </h2>
            <span className="font-mono text-xs text-slate-400">Pre-loaded STAC Scenes</span>
          </div>
          <div className="divide-y divide-slate-800/80 text-xs">
            {scenarios.map((s) => (
              <div
                key={s.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-800/30"
              >
                <div>
                  <div className="font-semibold text-white">{s.name}</div>
                  <div className="font-mono text-slate-400 mt-0.5 tabular-nums">
                    {s.lat.toFixed(4)}°, {s.lon.toFixed(4)}° · {s.areaKm2} km² · {s.sensorStack}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectAoi(s.id);
                    onNavigateModule('spectral', 'workbench', s.id, s.defaultBand);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-cyan-300 border border-cyan-500/40 rounded-md hover:bg-cyan-500/15 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  Inspect AOI
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-display font-semibold text-sm text-white">
              Custom Saved AOIs ({customAois.length})
            </h3>
            <span className="font-mono text-xs text-slate-400">Saved locally</span>
          </div>
          {customAois.length === 0 ? (
            <div className="p-6 text-xs text-slate-400">
              No custom AOIs created yet. Use the form on the right to register a new geographic
              watch zone (for example, Suez Canal Anchorage or Mato Grosso Soy Concession).
            </div>
          ) : (
            <div className="divide-y divide-slate-800/80 text-xs">
              {customAois.map((item) => (
                <div
                  key={item.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-cyan-400">{item.id}</span>
                      <span className="font-semibold text-white">{item.name}</span>
                    </div>
                    <div className="text-slate-400 mt-0.5 font-mono tabular-nums">
                      {item.region} · {item.lat.toFixed(4)}°, {item.lon.toFixed(4)}° · {item.sensor}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomAoi(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={handleCreateAoi}
        className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B111D] p-6 space-y-4 h-fit"
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-cyan-400" />
          <h3 className="font-display font-semibold text-base text-white">
            Register New Area of Interest
          </h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Define a new geographic monitoring boundary to add to your local VisionTact portfolio.
        </p>

        <div>
          <label htmlFor="aoi-name" className="block text-xs text-slate-300 mb-1">
            AOI Name
          </label>
          <input
            id="aoi-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Suez South Anchorage Watch"
            className="w-full px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label htmlFor="aoi-region" className="block text-xs text-slate-300 mb-1">
            Region / Country
          </label>
          <input
            id="aoi-region"
            type="text"
            required
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="e.g., Suez Governorate, Egypt"
            className="w-full px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="aoi-lat" className="block text-xs text-slate-300 mb-1">
              Center Latitude
            </label>
            <input
              id="aoi-lat"
              type="text"
              required
              value={latStr}
              onChange={(e) => setLatStr(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono bg-[#070B12] border border-slate-700 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div>
            <label htmlFor="aoi-lon" className="block text-xs text-slate-300 mb-1">
              Center Longitude
            </label>
            <input
              id="aoi-lon"
              type="text"
              required
              value={lonStr}
              onChange={(e) => setLonStr(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono bg-[#070B12] border border-slate-700 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="aoi-sector" className="block text-xs text-slate-300 mb-1">
            Mission Sector
          </label>
          <select
            id="aoi-sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
          >
            <option>Maritime &amp; Supply Chain</option>
            <option>Forestry &amp; EUDR Compliance</option>
            <option>Climate Risk &amp; Parametric Insurance</option>
            <option>Energy &amp; Commodity Intelligence</option>
            <option>Civil Infrastructure &amp; InSAR</option>
          </select>
        </div>

        <div>
          <label htmlFor="aoi-sensor" className="block text-xs text-slate-300 mb-1">
            Preferred Sensor Stack
          </label>
          <select
            id="aoi-sensor"
            value={sensor}
            onChange={(e) => setSensor(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
          >
            <option>ICEYE X-Band SAR + WorldView-3</option>
            <option>Sentinel-2B L2A + SkySat 50cm</option>
            <option>TerraSAR-X InSAR + Pléiades Neo</option>
            <option>PlanetScope Daily + Landsat-9 Thermal</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Save Custom AOI</span>
        </button>
      </form>
    </div>
  );
}
