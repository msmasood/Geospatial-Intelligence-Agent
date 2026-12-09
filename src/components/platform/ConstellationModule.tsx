'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Filter, Satellite, Search } from 'lucide-react';
import {
  AOI_SCENARIOS,
  SATELLITE_PASSES,
  STAC_CATALOG_ITEMS,
  type AoiId,
  type SatellitePass,
} from '@/lib/geoint-data';

interface ConstellationModuleProps {
  subModule: 'passes' | 'tasking' | 'stac';
  activeAoi: AoiId;
  onSelectAoi: (aoi: AoiId) => void;
  onJumpToSpectral: (aoi: AoiId) => void;
}

interface TaskingOrder {
  id: string;
  aoiId: AoiId;
  modality: string;
  priority: string;
  maxCloudPct: number;
  windowHours: number;
  createdAt: string;
  status: 'Queued for Uplink' | 'Confirmed Pass';
}

export function ConstellationModule({
  subModule,
  activeAoi,
  onSelectAoi,
  onJumpToSpectral,
}: ConstellationModuleProps) {
  const [selectedPass, setSelectedPass] = useState<SatellitePass>(SATELLITE_PASSES[0]);
  const [modalityFilter, setModalityFilter] = useState<string>('ALL');

  // Tasking Builder State
  const [taskAoi, setTaskAoi] = useState<AoiId>(activeAoi);
  const [taskModality, setTaskModality] = useState<string>('X-Band SAR (0.5m Stripmap)');
  const [taskPriority, setTaskPriority] = useState<string>('Priority (< 12h revisit)');
  const [maxCloud, setMaxCloud] = useState<number>(15);
  const [taskOrders, setTaskOrders] = useState<TaskingOrder[]>([
    {
      id: 'TSK-2026-904',
      aoiId: 'indus',
      modality: 'X-Band SAR (0.5m Stripmap)',
      priority: 'Emergency (< 6h revisit)',
      maxCloudPct: 100,
      windowHours: 6,
      createdAt: '2026-12-09 07:45 UTC',
      status: 'Confirmed Pass',
    },
    {
      id: 'TSK-2026-901',
      aoiId: 'energy',
      modality: 'Optical VHR (0.31m WorldView-3)',
      priority: 'Standard (24h cadence)',
      maxCloudPct: 10,
      windowHours: 24,
      createdAt: '2026-12-09 05:12 UTC',
      status: 'Confirmed Pass',
    },
  ]);
  const [taskSubmittedMsg, setTaskSubmittedMsg] = useState<string | null>(null);

  // STAC Catalog State
  const [stacQuery, setStacQuery] = useState('');
  const [stacSensorFilter, setStacSensorFilter] = useState('ALL');

  const handleSubmitTasking = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: TaskingOrder = {
      id: `TSK-2026-${905 + taskOrders.length}`,
      aoiId: taskAoi,
      modality: taskModality,
      priority: taskPriority,
      maxCloudPct: taskModality.includes('SAR') ? 100 : maxCloud,
      windowHours: taskPriority.includes('6h') ? 6 : taskPriority.includes('12h') ? 12 : 24,
      createdAt: '2026-12-09 08:45 UTC',
      status: 'Queued for Uplink',
    };
    setTaskOrders((prev) => [newOrder, ...prev]);
    setTaskSubmittedMsg(`Tasking order ${newOrder.id} queued for ${AOI_SCENARIOS[taskAoi].shortName}.`);
  };

  if (subModule === 'passes') {
    const filteredPasses =
      modalityFilter === 'ALL'
        ? SATELLITE_PASSES
        : SATELLITE_PASSES.filter((p) => p.modality === modalityFilter);

    return (
      <div className="space-y-6">
        {/* Orbital Ground Track Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-xl border border-slate-800 bg-[#0B111D] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display font-semibold text-base text-white">
                  Low-Earth Orbit Constellation Ground Tracks
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click any orbital pass in the schedule below to inspect swath footprint and nadir geometry.
                </p>
              </div>
              <div className="flex items-center gap-1 p-0.5 bg-[#070B12] border border-slate-800 rounded-lg">
                {['ALL', 'Optical VHR', 'X-Band SAR', 'Multispectral'].map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => setModalityFilter(mod)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      modalityFilter === mod
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mod === 'ALL' ? 'All Sensors' : mod}
                  </button>
                ))}
              </div>
            </div>

            {/* Clean Precision SVG Orbital Ground Track Schematic */}
            <div className="relative rounded-lg bg-[#060A12] border border-slate-800/80 overflow-hidden aspect-[21/9]">
              <svg viewBox="0 0 840 360" className="w-full h-full" role="img" aria-label="Orbital ground track map showing active AOI markers and satellite swath paths">
                {/* Lat/Lon Graticule */}
                {[60, 120, 180, 240, 300].map((y) => (
                  <line key={y} x1="0" y1={y} x2="840" y2={y} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 4" />
                ))}
                {[120, 240, 360, 480, 600, 720].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="360" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 4" />
                ))}
                {/* Equator */}
                <line x1="0" y1="180" x2="840" y2="180" stroke="#334155" strokeWidth="1" />

                {/* Sun-Synchronous Sinusoidal Orbital Ground Tracks */}
                <path
                  d="M 0 280 C 120 40, 260 40, 390 210 C 510 340, 660 320, 840 90"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                <path
                  d="M 0 110 C 150 320, 310 330, 450 140 C 590 20, 710 40, 840 240"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  strokeOpacity="0.65"
                />
                <path
                  d="M 40 360 C 190 90, 340 60, 520 260 C 660 360, 760 200, 840 120"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />

                {/* Plot our 5 Real AOIs using Mercator-like x/y */}
                {(Object.values(AOI_SCENARIOS)).map((aoi) => {
                  const x = ((aoi.lon + 180) / 360) * 840;
                  const y = ((90 - aoi.lat) / 180) * 360;
                  const isTarget = selectedPass.targetAoi === aoi.id;
                  return (
                    <g
                      key={aoi.id}
                      onClick={() => onSelectAoi(aoi.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isTarget ? 14 : 7}
                        fill={isTarget ? 'rgba(6, 182, 212, 0.2)' : 'rgba(148, 163, 184, 0.12)'}
                        stroke={isTarget ? '#22d3ee' : '#64748b'}
                        strokeWidth="1.2"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="3"
                        fill={isTarget ? '#22d3ee' : '#cbd5e1'}
                      />
                      <text
                        x={x + 10}
                        y={y + 4}
                        fill={isTarget ? '#67e8f9' : '#94a3b8'}
                        fontSize="11"
                        fontFamily="monospace"
                      >
                        {aoi.shortName}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="absolute bottom-2.5 left-3 flex items-center gap-5 text-[11px] font-mono text-slate-400">
                <span className="text-cyan-400">— Optical SSO Orbit</span>
                <span className="text-amber-400">-- X-Band SAR Track</span>
                <span className="text-emerald-400">— Sentinel-2 Wide Swath</span>
              </div>
            </div>
          </div>

          {/* Selected Satellite Pass Inspector */}
          <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-[#0B111D] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-cyan-400">{selectedPass.id}</span>
                <span className="text-xs font-mono text-slate-400">{selectedPass.status}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {selectedPass.satellite}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {selectedPass.operator} · {selectedPass.modality}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
                <div>
                  <dt className="text-slate-400">Ground Resolution</dt>
                  <dd className="font-mono text-sm font-semibold text-white mt-0.5 tabular-nums">
                    {selectedPass.gsd}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Swath Width</dt>
                  <dd className="font-mono text-sm font-semibold text-white mt-0.5 tabular-nums">
                    {selectedPass.swathKm} km
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Orbit Altitude</dt>
                  <dd className="font-mono text-sm font-semibold text-white mt-0.5 tabular-nums">
                    {selectedPass.orbitAltitudeKm} km
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Off-Nadir Angle</dt>
                  <dd className="font-mono text-sm font-semibold text-white mt-0.5 tabular-nums">
                    {selectedPass.offNadirDeg}°
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Cloud Forecast</dt>
                  <dd className="font-mono text-sm font-semibold text-white mt-0.5 tabular-nums">
                    {selectedPass.cloudForecastPct}%{' '}
                    {selectedPass.modality === 'X-Band SAR' ? '(Penetrates)' : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Target AOI</dt>
                  <dd className="text-sm font-medium text-cyan-300 mt-0.5 truncate">
                    {AOI_SCENARIOS[selectedPass.targetAoi].shortName}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => onJumpToSpectral(selectedPass.targetAoi)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
            >
              <span>Inspect Target Scene in Spectral Lab</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* High-Density Pass Schedule Table */}
        <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-display font-semibold text-sm text-white">
              Upcoming Orbital Acquisition Windows
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {filteredPasses.length} scheduled passes
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 bg-[#0E1626]">
                  <th className="py-3 px-4 font-medium">Satellite</th>
                  <th className="py-3 px-4 font-medium">Modality</th>
                  <th className="py-3 px-4 font-medium">Target AOI</th>
                  <th className="py-3 px-4 font-medium text-right">GSD</th>
                  <th className="py-3 px-4 font-medium text-right">Swath</th>
                  <th className="py-3 px-4 font-medium text-right">Cloud</th>
                  <th className="py-3 px-4 font-medium">Next Pass (UTC)</th>
                  <th className="py-3 px-4 font-medium">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredPasses.map((pass) => {
                  const isSel = selectedPass.id === pass.id;
                  return (
                    <tr
                      key={pass.id}
                      onClick={() => setSelectedPass(pass)}
                      className={`cursor-pointer transition-colors ${
                        isSel ? 'bg-cyan-500/10' : 'hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3 px-4 font-semibold text-white whitespace-nowrap">
                        {pass.satellite}
                      </td>
                      <td className="py-3 px-4 text-slate-300 whitespace-nowrap">
                        {pass.modality}
                      </td>
                      <td className="py-3 px-4 text-cyan-300 whitespace-nowrap">
                        {AOI_SCENARIOS[pass.targetAoi].shortName}
                      </td>
                      <td className="py-3 px-4 font-mono text-right text-slate-200 tabular-nums">
                        {pass.gsd}
                      </td>
                      <td className="py-3 px-4 font-mono text-right text-slate-300 tabular-nums">
                        {pass.swathKm} km
                      </td>
                      <td className="py-3 px-4 font-mono text-right text-slate-300 tabular-nums">
                        {pass.cloudForecastPct}%
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-300 tabular-nums whitespace-nowrap">
                        {pass.nextPassUtc}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-200 whitespace-nowrap">
                        {pass.status}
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

  if (subModule === 'tasking') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSubmitTasking}
          className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B111D] p-6 space-y-5"
        >
          <div>
            <h2 className="font-display font-semibold text-base text-white">
              New Satellite Tasking Order
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Command a commercial LEO satellite pass over a priority Area of Interest. For
              heavy cloud cover, choose X-Band SAR for guaranteed ground imaging.
            </p>
          </div>

          <div>
            <label htmlFor="task-aoi" className="block text-xs font-medium text-slate-300 mb-1.5">
              Area of Interest (AOI)
            </label>
            <select
              id="task-aoi"
              value={taskAoi}
              onChange={(e) => setTaskAoi(e.target.value as AoiId)}
              className="w-full px-3 py-2 text-sm bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
            >
              {Object.values(AOI_SCENARIOS).map((aoi) => (
                <option key={aoi.id} value={aoi.id}>
                  {aoi.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="task-modality" className="block text-xs font-medium text-slate-300 mb-1.5">
              Sensor Modality
            </label>
            <select
              id="task-modality"
              value={taskModality}
              onChange={(e) => setTaskModality(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
            >
              <option>X-Band SAR (0.5m Stripmap)</option>
              <option>Optical VHR (0.31m WorldView-3)</option>
              <option>Multispectral VNIR+SWIR (3m PlanetScope)</option>
              <option>Interferometric SAR Pair (InSAR)</option>
            </select>
          </div>

          <div>
            <label htmlFor="task-priority" className="block text-xs font-medium text-slate-300 mb-1.5">
              Collection Priority Tier
            </label>
            <select
              id="task-priority"
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
            >
              <option>Emergency (&lt; 6h revisit)</option>
              <option>Priority (&lt; 12h revisit)</option>
              <option>Standard (24h cadence)</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor="cloud-slider" className="font-medium text-slate-300">
                Max Acceptable Cloud Cover
              </label>
              <span className="font-mono text-cyan-300 tabular-nums">
                {taskModality.includes('SAR') ? 'All-Weather (100%)' : `${maxCloud}%`}
              </span>
            </div>
            <input
              id="cloud-slider"
              type="range"
              min={5}
              max={50}
              step={5}
              disabled={taskModality.includes('SAR')}
              value={maxCloud}
              onChange={(e) => setMaxCloud(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer disabled:opacity-40"
            />
          </div>

          {taskSubmittedMsg && (
            <div className="flex items-start gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{taskSubmittedMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            <Satellite className="w-4 h-4" aria-hidden="true" />
            <span>Submit Tasking Request</span>
          </button>
        </form>

        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-sm text-white">
                Active Tasking Queue
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Live collection orders queued for constellation ground-station uplink
              </p>
            </div>
            <span className="font-mono text-xs text-cyan-300 tabular-nums">
              {taskOrders.length} active orders
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {taskOrders.map((order) => (
              <div
                key={order.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/30 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <span className="text-cyan-400 font-semibold">{order.id}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-300">{order.status}</span>
                  </div>
                  <div className="font-display font-semibold text-sm text-white">
                    {AOI_SCENARIOS[order.aoiId].name}
                  </div>
                  <div className="text-xs text-slate-400">
                    {order.modality} · {order.priority} · Max Cloud {order.maxCloudPct}%
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToSpectral(order.aoiId)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700 rounded-md hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  Open AOI
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Sub-module 1C: STAC Imagery Catalog & Archive
  const filteredStac = STAC_CATALOG_ITEMS.filter((item) => {
    const matchesSensor =
      stacSensorFilter === 'ALL' ||
      item.collection.toLowerCase().includes(stacSensorFilter.toLowerCase());
    const matchesQuery =
      !stacQuery.trim() ||
      item.id.toLowerCase().includes(stacQuery.toLowerCase()) ||
      item.sensor.toLowerCase().includes(stacQuery.toLowerCase()) ||
      AOI_SCENARIOS[item.aoiId].name.toLowerCase().includes(stacQuery.toLowerCase());
    return matchesSensor && matchesQuery;
  });

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
      <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-base text-white">
            STAC Cloud-Optimized GeoTIFF (COG) Catalog
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Stream Analysis-Ready Data (ARD) directly from cloud object storage without downloading raw files.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={stacQuery}
              onChange={(e) => setStacQuery(e.target.value)}
              placeholder="Filter scene ID or region..."
              className="pl-8 pr-3 py-1.5 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={stacSensorFilter}
              onChange={(e) => setStacSensorFilter(e.target.value)}
              aria-label="Filter STAC collection"
              className="px-2.5 py-1.5 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Collections</option>
              <option value="sentinel">Sentinel-2 L2A</option>
              <option value="worldview">WorldView VHR</option>
              <option value="iceye">ICEYE X-Band SAR</option>
              <option value="terrasar">TerraSAR-X InSAR</option>
            </select>
          </div>
        </div>
      </div>

      {filteredStac.length === 0 ? (
        <div className="p-10 text-center space-y-3">
          <p className="text-sm text-slate-300">No STAC scenes match your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setStacQuery('');
              setStacSensorFilter('ALL');
            }}
            className="px-3.5 py-1.5 text-xs font-medium text-cyan-300 border border-cyan-500/40 rounded-md hover:bg-cyan-500/10 cursor-pointer"
          >
            Reset Catalog Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-[#0E1626] text-slate-400">
                <th className="py-3 px-4 font-medium">STAC Item ID</th>
                <th className="py-3 px-4 font-medium">Region / AOI</th>
                <th className="py-3 px-4 font-medium">Sensor & Bands</th>
                <th className="py-3 px-4 font-medium text-right">GSD</th>
                <th className="py-3 px-4 font-medium text-right">Cloud</th>
                <th className="py-3 px-4 font-medium text-right">COG Size</th>
                <th className="py-3 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredStac.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/35 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-cyan-300 whitespace-nowrap">
                    {item.id}
                  </td>
                  <td className="py-3.5 px-4 text-white font-medium whitespace-nowrap">
                    {AOI_SCENARIOS[item.aoiId].shortName}
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">
                    {item.sensor} · {item.bands}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-right text-slate-200 tabular-nums">
                    {item.gsd}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-right text-slate-300 tabular-nums">
                    {item.cloudPct.toFixed(1)}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-right text-slate-400 tabular-nums">
                    {item.sizeMb} MB
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onJumpToSpectral(item.aoiId)}
                      className="px-3 py-1 text-xs font-semibold text-slate-950 bg-cyan-400 rounded hover:bg-cyan-300 transition-colors cursor-pointer"
                    >
                      Load Scene
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
