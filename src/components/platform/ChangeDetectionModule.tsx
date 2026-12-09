'use client';

import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, CheckCircle2, OctagonAlert } from 'lucide-react';
import type { AoiScenario, DetectionBox, SpectralBandMode } from '@/lib/geoint-data';
import { SatelliteViewport } from './SatelliteViewport';

interface ChangeDetectionModuleProps {
  subModule: 'swipe' | 'obia' | 'insar';
  scenario: AoiScenario;
  bandMode: SpectralBandMode;
  onBandModeChange: (mode: SpectralBandMode) => void;
}

function SeverityLabel({ severity }: { severity: DetectionBox['severity'] }) {
  if (severity === 'critical') {
    return (
      <span className="inline-flex items-center gap-1.5 text-rose-400 font-medium">
        <OctagonAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Critical</span>
      </span>
    );
  }
  if (severity === 'warning') {
    return (
      <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Warning</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Nominal</span>
    </span>
  );
}

export function ChangeDetectionModule({
  subModule,
  scenario,
  bandMode,
  onBandModeChange,
}: ChangeDetectionModuleProps) {
  const [minConfidence, setMinConfidence] = useState(0.85);
  const [selectedDet, setSelectedDet] = useState<DetectionBox | null>(
    scenario.detections[0] ?? null
  );

  const filteredDetections = scenario.detections.filter(
    (d) => d.confidence >= minConfidence
  );

  if (subModule === 'swipe') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8">
            <SatelliteViewport
              scenario={scenario}
              bandMode={bandMode}
              onBandModeChange={onBandModeChange}
              enableSwipeCompare
              minConfidence={minConfidence}
              selectedDetectionId={selectedDet?.id}
              onSelectDetection={(d) => setSelectedDet(d)}
            />
          </div>

          <div className="xl:col-span-4 space-y-5">
            <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5 space-y-4">
              <div>
                <h2 className="font-display font-semibold text-base text-white">
                  Bi-Temporal Delta Summary
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Drag the vertical divider across the viewport to compare T1 ({scenario.t1Date}) against T2 ({scenario.t2Date}).
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="text-xs text-slate-400">{scenario.primaryMetricLabel}</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-white tabular-nums">
                    {scenario.primaryMetricValue}
                  </span>
                  <span className="font-mono text-xs text-cyan-400">
                    {scenario.primaryMetricUnit}
                  </span>
                </div>
                <div className="text-xs text-amber-300 mt-1">{scenario.primaryDelta}</div>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <label htmlFor="conf-filter" className="text-slate-300">
                    GeoAI Confidence Threshold
                  </label>
                  <span className="font-mono text-cyan-300 tabular-nums">
                    ≥ {Math.round(minConfidence * 100)}%
                  </span>
                </div>
                <input
                  id="conf-filter"
                  type="range"
                  min={0.8}
                  max={0.97}
                  step={0.01}
                  value={minConfidence}
                  onChange={(e) => setMinConfidence(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <div className="mt-2 text-xs font-mono text-slate-400 tabular-nums">
                  Showing {filteredDetections.length} of {scenario.detections.length} detections
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
                {scenario.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Multi-Temporal Trend Chart */}
        <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display font-semibold text-sm text-white">
                {scenario.timeSeriesLabel} — Multi-Pass Trajectory
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Observed orbital series vs. seasonal baseline and automated alert threshold ({scenario.timeSeriesUnit})
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {scenario.sensorStack}
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scenario.timeSeries} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="vtPrimaryFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#070B12',
                    borderColor: '#334155',
                    fontSize: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="primary"
                  name="Observed"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fill="url(#vtPrimaryFill)"
                />
                <Line
                  type="monotone"
                  dataKey="baseline"
                  name="Historical Baseline"
                  stroke="#94a3b8"
                  strokeDasharray="4 4"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  if (subModule === 'obia') {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <SatelliteViewport
              scenario={scenario}
              bandMode={bandMode}
              onBandModeChange={onBandModeChange}
              compact
              selectedDetectionId={selectedDet?.id}
              onSelectDetection={(d) => setSelectedDet(d)}
            />
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B111D] p-5 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-semibold text-base text-white">
                Object-Based Image Analysis (OBIA) Detail
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Click any row in the detection ledger or bounding box on the imagery to cross-highlight.
              </p>

              {selectedDet && (
                <div className="mt-5 space-y-4 border-t border-slate-800 pt-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-400">{selectedDet.id}</span>
                    <SeverityLabel severity={selectedDet.severity} />
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-white">
                      {selectedDet.label}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Class: {selectedDet.category} · Model Confidence{' '}
                      <span className="font-mono text-white tabular-nums">
                        {(selectedDet.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#070B12] border border-slate-800 p-3 font-mono text-xs text-cyan-300 tabular-nums">
                    {selectedDet.deltaMetric}
                    {selectedDet.areaHa ? ` · Footprint ${selectedDet.areaHa} ha` : ''}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedDet.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-xs font-mono text-slate-400 flex items-center justify-between">
              <span>Detector: Siamese-ViT + SAR Fusion</span>
              <span className="tabular-nums">{scenario.detections.length} features</span>
            </div>
          </div>
        </div>

        {/* High-Density OBIA Ledger Table */}
        <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-display font-semibold text-sm text-white">
              Extracted GeoAI Features — {scenario.shortName}
            </h3>
            <span className="text-xs font-mono text-slate-400">Click row to focus</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-[#0E1626] text-slate-400">
                  <th className="py-3 px-4 font-medium">Detection ID</th>
                  <th className="py-3 px-4 font-medium">Feature Label</th>
                  <th className="py-3 px-4 font-medium">Class</th>
                  <th className="py-3 px-4 font-medium">Severity</th>
                  <th className="py-3 px-4 font-medium text-right">Confidence</th>
                  <th className="py-3 px-4 font-medium">Measured Metric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {scenario.detections.map((det) => {
                  const isSel = selectedDet?.id === det.id;
                  return (
                    <tr
                      key={det.id}
                      onClick={() => setSelectedDet(det)}
                      className={`cursor-pointer transition-colors ${
                        isSel ? 'bg-cyan-500/10' : 'hover:bg-slate-800/35'
                      }`}
                    >
                      <td className="py-3 px-4 font-mono text-cyan-300 whitespace-nowrap">
                        {det.id}
                      </td>
                      <td className="py-3 px-4 font-semibold text-white whitespace-nowrap">
                        {det.label}
                      </td>
                      <td className="py-3 px-4 text-slate-300 whitespace-nowrap">
                        {det.category}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <SeverityLabel severity={det.severity} />
                      </td>
                      <td className="py-3 px-4 font-mono text-right text-slate-200 tabular-nums">
                        {(det.confidence * 100).toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300 tabular-nums whitespace-nowrap">
                        {det.deltaMetric}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Sub-module 3C: InSAR Millimeter-Scale Ground Subsidence
  const latestInsar = scenario.insarSeries[scenario.insarSeries.length - 1];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
          <div className="text-xs text-slate-400">Cumulative Vertical Displacement</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {latestInsar.displacementMm.toFixed(1)}
            </span>
            <span className="font-mono text-xs text-cyan-400">mm</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Line-of-sight persistent scatterer velocity
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
          <div className="text-xs text-slate-400">Interferometric Phase Coherence</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              {latestInsar.coherence.toFixed(2)}
            </span>
            <span className="font-mono text-xs text-emerald-400">γ (0–1.0)</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            High coherence confirms reliable radar reflection
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5">
          <div className="text-xs text-slate-400">Engineering Alert Threshold</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-amber-400 tabular-nums">
              -8.0
            </span>
            <span className="font-mono text-xs text-slate-400">mm/yr</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {latestInsar.displacementMm <= -8
              ? 'Threshold breached — geotechnical audit active'
              : 'Within structural engineering tolerance'}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display font-semibold text-base text-white">
              Persistent Scatterer InSAR Deformation Profile — {scenario.shortName}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Measures millimeter-scale surface settlement by comparing radar phase shifts across
              repeated X-Band orbital passes (TerraSAR-X / ICEYE).
            </p>
          </div>
          <span className="font-mono text-xs text-cyan-400">±1.5 mm Precision</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={scenario.insarSeries} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} domain={[-14, 1]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#070B12',
                  borderColor: '#334155',
                  fontSize: '12px',
                  color: '#f8fafc',
                }}
              />
              <ReferenceLine
                y={-8}
                stroke="#f59e0b"
                strokeDasharray="5 5"
                label={{ value: 'Alert (-8 mm)', fill: '#f59e0b', fontSize: 11, position: 'insideTopRight' }}
              />
              <Line
                type="monotone"
                dataKey="displacementMm"
                name="Vertical Displacement (mm)"
                stroke="#06b6d4"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#06b6d4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
