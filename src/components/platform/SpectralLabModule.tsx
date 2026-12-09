'use client';

import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check, Sliders } from 'lucide-react';
import type { AoiScenario, DetectionBox, SpectralBandMode } from '@/lib/geoint-data';
import { SatelliteViewport } from './SatelliteViewport';

interface SpectralLabModuleProps {
  subModule: 'workbench' | 'profiler' | 'preprocessing';
  scenario: AoiScenario;
  bandMode: SpectralBandMode;
  onBandModeChange: (mode: SpectralBandMode) => void;
}

const BAND_EXPLAINERS: Record<
  SpectralBandMode,
  { formula: string; purpose: string; physics: string }
> = {
  rgb: {
    formula: 'R = B4 (665nm) · G = B3 (560nm) · B = B2 (490nm)',
    purpose: 'Visual confirmation, facility layout, ship hulls, and road networks.',
    physics: 'Matches human daylight vision; obstructed by cloud decks and atmospheric smoke.',
  },
  ndvi: {
    formula: 'NDVI = (B8 NIR - B4 Red) / (B8 NIR + B4 Red)',
    purpose: 'Crop biomass health, drought early warning, and illegal canopy clearing.',
    physics: 'Healthy chlorophyll absorbs Red light while cell walls strongly reflect Near-Infrared.',
  },
  ndwi: {
    formula: 'NDWI = (B3 Green - B8 NIR) / (B3 Green + B8 NIR)',
    purpose: 'Monsoon floodwater extent, reservoir storage levels, and wetland boundaries.',
    physics: 'Open water absorbs NIR strongly while reflecting visible green light.',
  },
  nbr: {
    formula: 'NBR = (B8 NIR - B12 SWIR2) / (B8 NIR + B12 SWIR2)',
    purpose: 'Post-wildfire burn severity mapping and bare-earth excavation contrast.',
    physics: 'Charred soil and ash reflect strongly in SWIR-2 while losing NIR reflectance.',
  },
  sar: {
    formula: 'σ⁰ (dB) = 10 · log10(VV / VH Backscatter Intensity)',
    purpose: 'All-weather 24/7 ship detection, cloud-piercing flood maps, and InSAR subsidence.',
    physics: 'Active 9.65 GHz microwaves penetrate clouds; smooth water reflects away (dark), metal double-bounces (bright).',
  },
};

const ARD_STEPS = [
  {
    id: 'l1c',
    label: '01. Level-1C Top-of-Atmosphere Ingest',
    metric: 'Raw 16-bit radiance · ±18 m geolocation error',
    description: 'Raw pushbroom sensor strips received from LEO downlink before geometric or atmospheric correction.',
  },
  {
    id: 'ortho',
    label: '02. DEM Terrain Orthorectification',
    metric: 'CE90 < 3.5 m positional accuracy',
    description: 'Removes off-nadir satellite tilt and mountain relief displacement using a 10 m Digital Elevation Model.',
  },
  {
    id: 'atmo',
    label: '03. Atmospheric Correction (Sen2Cor)',
    metric: 'Surface Reflectance (Bottom-of-Atmosphere)',
    description: 'Compensates for Rayleigh scattering, aerosols, and water vapor so NDVI values remain comparable across dates.',
  },
  {
    id: 'cloud',
    label: '04. Automated Cloud & Shadow Masking',
    metric: 'QA60 + Fmask v4 pixel quality flags',
    description: 'Isolates cirrus clouds and terrain shadows so automated change detectors never fire false deforestation alerts.',
  },
  {
    id: 'cog',
    label: '05. Cloud-Optimized GeoTIFF (COG) Tiling',
    metric: '256×256 internal pyramids · HTTP range reads',
    description: 'Packs multi-resolution overviews so browsers and AI inference workers stream only the pixels needed.',
  },
];

export function SpectralLabModule({
  subModule,
  scenario,
  bandMode,
  onBandModeChange,
}: SpectralLabModuleProps) {
  const [selectedDet, setSelectedDet] = useState<DetectionBox | null>(
    scenario.detections[0] ?? null
  );
  const [ndviThreshold, setNdviThreshold] = useState(0.45);
  const [probedPoint, setProbedPoint] = useState<{
    lat: number;
    lon: number;
    ndvi: number;
    ndwi: number;
    sarDb: number;
  } | null>(null);
  const [enabledPipelineSteps, setEnabledPipelineSteps] = useState<Record<string, boolean>>({
    l1c: true,
    ortho: true,
    atmo: true,
    cloud: true,
    cog: true,
  });

  const explainer = BAND_EXPLAINERS[bandMode];

  if (subModule === 'workbench') {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8">
          <SatelliteViewport
            scenario={scenario}
            bandMode={bandMode}
            onBandModeChange={onBandModeChange}
            selectedDetectionId={selectedDet?.id}
            onSelectDetection={(d) => setSelectedDet(d)}
            ndviThreshold={ndviThreshold}
            onPixelProbe={(p) => setProbedPoint(p)}
          />
        </div>

        <div className="xl:col-span-4 space-y-5">
          {/* Spectral Band Physics Panel */}
          <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-sm text-white">
                Spectral Band Math
              </h3>
              <span className="font-mono text-xs text-cyan-400 uppercase">{bandMode}</span>
            </div>

            <div className="rounded-lg bg-[#070B12] border border-slate-800 px-3 py-2.5 font-mono text-xs text-cyan-300">
              {explainer.formula}
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
              <p>
                <span className="font-semibold text-white">Operational Use: </span>
                {explainer.purpose}
              </p>
              <p>
                <span className="font-semibold text-white">Remote Sensing Physics: </span>
                {explainer.physics}
              </p>
            </div>

            {bandMode === 'ndvi' && (
              <div className="pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label htmlFor="ndvi-thresh" className="text-slate-300 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Canopy Stress Alert Cutoff</span>
                  </label>
                  <span className="font-mono text-amber-300 tabular-nums">
                    &lt; {ndviThreshold.toFixed(2)}
                  </span>
                </div>
                <input
                  id="ndvi-thresh"
                  type="range"
                  min={0.1}
                  max={0.75}
                  step={0.05}
                  value={ndviThreshold}
                  onChange={(e) => setNdviThreshold(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Clicked Detection Inspector */}
          <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-semibold text-sm text-white">
                Selected Feature Inspector
              </h3>
              {selectedDet && (
                <span className="font-mono text-xs text-slate-400">{selectedDet.id}</span>
              )}
            </div>
            {selectedDet ? (
              <div className="space-y-3 text-xs">
                <div>
                  <div className="text-sm font-semibold text-white">{selectedDet.label}</div>
                  <div className="text-slate-400 mt-0.5">
                    {selectedDet.category} · Confidence {Math.round(selectedDet.confidence * 100)}%
                  </div>
                </div>
                <div className="font-mono text-cyan-300 bg-[#070B12] border border-slate-800 rounded px-3 py-2 tabular-nums">
                  {selectedDet.deltaMetric}
                  {selectedDet.areaHa ? ` · ${selectedDet.areaHa} ha` : ''}
                </div>
                <p className="text-slate-300 leading-relaxed">{selectedDet.notes}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Click any bounding box on the satellite viewport to inspect its telemetry.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (subModule === 'profiler') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <SatelliteViewport
              scenario={scenario}
              bandMode={bandMode}
              onBandModeChange={onBandModeChange}
              compact
              onPixelProbe={(p) => setProbedPoint(p)}
            />
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0B111D] p-5 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-display font-semibold text-base text-white">
                Multi-Band Spectral Reflectance Signature
              </h2>
              <span className="font-mono text-xs text-cyan-400">490 nm – 2190 nm</span>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Click anywhere on the satellite image to probe pixel values. Notice how healthy
              vegetation spikes at Near-Infrared (B8) while water absorbs NIR almost completely.
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scenario.spectralProfile} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                  <XAxis dataKey="band" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} domain={[0, 0.8]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070B12',
                      borderColor: '#334155',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line
                    type="monotone"
                    dataKey="healthy"
                    name="Baseline Surface"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    name="Target Anomaly"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="waterOrShadow"
                    name="Water / Shadow"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 block">Probed Lat/Lon</span>
                <span className="text-white tabular-nums">
                  {probedPoint
                    ? `${probedPoint.lat.toFixed(4)}°, ${probedPoint.lon.toFixed(4)}°`
                    : `${scenario.lat.toFixed(4)}°, ${scenario.lon.toFixed(4)}°`}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Computed NDVI / NDWI</span>
                <span className="text-emerald-300 tabular-nums">
                  {probedPoint ? `${probedPoint.ndvi} / ${probedPoint.ndwi}` : '0.62 / 0.14'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">SAR Sigma-0</span>
                <span className="text-amber-300 tabular-nums">
                  {probedPoint ? `${probedPoint.sarDb} dB` : '-8.4 dB'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Sub-module 2C: ARD Preprocessing Pipeline
  const activeCount = Object.values(enabledPipelineSteps).filter(Boolean).length;
  const ardScore = Math.round((activeCount / ARD_STEPS.length) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B111D] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-semibold text-base text-white">
              Analysis-Ready Data (ARD) Calibration Pipeline
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Toggle preprocessing stages to see how raw orbital telemetry becomes ML-ready COG tiles.
            </p>
          </div>
          <span className="font-mono text-sm font-semibold text-cyan-300 tabular-nums shrink-0">
            {ardScore}% Calibrated
          </span>
        </div>

        <div className="divide-y divide-slate-800 border-t border-b border-slate-800">
          {ARD_STEPS.map((step) => {
            const on = enabledPipelineSteps[step.id];
            return (
              <div key={step.id} className="py-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-white">{step.label}</div>
                  <div className="font-mono text-xs text-cyan-400">{step.metric}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEnabledPipelineSteps((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                  }
                  aria-pressed={on}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                    on
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {on && <Check className="w-3.5 h-3.5" />}
                  <span>{on ? 'Active' : 'Bypassed'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B111D] p-6 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <h3 className="font-display font-semibold text-sm text-white">
            Output Calibration Impact
          </h3>
          <dl className="space-y-4 text-xs">
            <div className="pb-3 border-b border-slate-800">
              <dt className="text-slate-400">Geolocation Residual Error (CE90)</dt>
              <dd className="font-mono text-lg font-semibold text-white mt-0.5 tabular-nums">
                {enabledPipelineSteps.ortho ? '2.8 m' : '18.4 m (Unrectified)'}
              </dd>
            </div>
            <div className="pb-3 border-b border-slate-800">
              <dt className="text-slate-400">Radiometric Consistency Across Dates</dt>
              <dd className="font-mono text-lg font-semibold text-white mt-0.5 tabular-nums">
                {enabledPipelineSteps.atmo ? 'Surface Reflectance (BOA)' : 'Raw TOA Radiance'}
              </dd>
            </div>
            <div className="pb-3 border-b border-slate-800">
              <dt className="text-slate-400">False-Positive Change Rate</dt>
              <dd className="font-mono text-lg font-semibold text-white mt-0.5 tabular-nums">
                {enabledPipelineSteps.cloud ? '1.4% (Cloud Masked)' : '22.8% (Cloud Drift)'}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Browser / AI Tile Stream Latency</dt>
              <dd className="font-mono text-lg font-semibold text-white mt-0.5 tabular-nums">
                {enabledPipelineSteps.cog ? '84 ms (COG Range Read)' : '4,200 ms (Full File)'}
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-800 pt-4">
          Commercial GEOINT platforms (Maxar ARD, Planet Basemaps, Sentinel-2 L2A) automate
          these five stages in cloud pipelines before computer-vision inference runs.
        </p>
      </div>
    </div>
  );
}
