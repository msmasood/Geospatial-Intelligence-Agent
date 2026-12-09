'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Bell, CheckCircle2, Download, Layers, Plus } from 'lucide-react';
import {
  AOI_SCENARIOS,
  INDUSTRY_MISSIONS,
  type AoiId,
  type AoiScenario,
  type SpectralBandMode,
} from '@/lib/geoint-data';

interface MissionsModuleProps {
  activeMissionId: string;
  onSelectMissionId: (id: string) => void;
  onLaunchMissionInWorkbench: (aoi: AoiId, band: SpectralBandMode) => void;
}

export function IndustryMissionsModule({
  activeMissionId,
  onSelectMissionId,
  onLaunchMissionInWorkbench,
}: MissionsModuleProps) {
  const mission =
    INDUSTRY_MISSIONS.find((m) => m.id === activeMissionId) || INDUSTRY_MISSIONS[0];
  const scenario = AOI_SCENARIOS[mission.aoiId];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {INDUSTRY_MISSIONS.map((m) => {
          const isSel = m.id === mission.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectMissionId(m.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSel
                  ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-200'
                  : 'bg-[#0B111D] border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              {m.sector.split('&')[0].trim()}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden flex flex-col">
          <div className="relative aspect-[16/9] bg-slate-950">
            <Image
              src={scenario.image}
              alt={scenario.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B111D] via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-slate-200">
              <span>{scenario.name}</span>
              <span className="text-cyan-300 tabular-nums">{scenario.gsdMeters} m GSD</span>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <div className="text-xs text-cyan-400 font-mono">Target Buyers: {mission.buyerPersonas}</div>
              <h2 className="font-display text-xl font-bold text-white mt-1">
                {mission.sector}
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {mission.problemSolved}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div>
                <div className="text-slate-400">Sensor Fusion Stack</div>
                <div className="font-mono text-slate-200 mt-1">{mission.sensorStack}</div>
              </div>
              <div>
                <div className="text-slate-400">Measured Operational Outcome</div>
                <div className="font-mono text-emerald-300 mt-1">{mission.quantifiedOutcome}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B111D] p-6 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="font-display font-semibold text-base text-white">
              End-to-End Operational Playbook
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              How {mission.buyerPersonas.split(',')[0]} teams execute this mission inside VisionTact.
            </p>

            <ol className="mt-5 space-y-4 border-t border-slate-800 pt-5">
              {mission.workflowSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="font-mono text-xs text-cyan-400 pt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <button
            type="button"
            onClick={() => onLaunchMissionInWorkbench(mission.aoiId, mission.bandMode)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            <span>Open {scenario.shortName} in Spectral Lab</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface BriefsModuleProps {
  subModule: 'alerts' | 'reports' | 'architecture';
  scenario: AoiScenario;
}

interface AlertRule {
  id: string;
  name: string;
  aoiId: AoiId;
  condition: string;
  channel: string;
  active: boolean;
  lastTriggered: string;
}

const ARCH_LAYERS = [
  {
    id: 'ingest',
    title: '01. Orbital Tasking & Multi-Sensor Ingestion',
    stack: 'WorldView-3 · Sentinel-2B · ICEYE X-SAR · AIS / RF Telemetry',
    details:
      'Downlinks arrive via ground stations into object storage as Cloud-Optimized GeoTIFFs (COGs). Metadata (bounding box, sun angle, cloud cover, sensor bands) is registered in a STAC 1.0 API catalog.',
  },
  {
    id: 'ard',
    title: '02. Cloud ARD Preprocessing & Band Math',
    stack: 'GDAL · Rasterio · Sen2Cor · DEM Orthorectification · Fmask',
    details:
      'Automated pipelines convert raw Level-1C strips into radiometrically consistent Bottom-of-Atmosphere surface reflectance and SAR sigma-0 dB grids so multi-date math (NDVI, NDWI, NBR) stays calibrated.',
  },
  {
    id: 'geoai',
    title: '03. GeoAI Change Detection & OBIA Inference',
    stack: 'PyTorch · Siamese Vision Transformers · OBIA · PS-InSAR',
    details:
      'Distributed GPU workers run object detection (ships, storage tanks, structures), bi-temporal semantic segmentation, and interferometric phase unwrapping within 15 minutes of image arrival.',
  },
  {
    id: 'rag',
    title: '04. FAISS Spatial Vector Index & Query Agent',
    stack: 'Prithvi-EO / Clay 768-d Embeddings · FAISS HNSW · Spatial SQL',
    details:
      'Each 256×256 satellite chip is encoded into a semantic vector linked to MGRS coordinates and capture timestamps, allowing analysts to retrieve terrain anomalies via natural language.',
  },
  {
    id: 'delivery',
    title: '05. Operational Delivery, Webhooks & Governance',
    stack: 'REST GeoJSON API · STAC Feeds · Signed Audit Briefs · RBAC',
    details:
      'Detections flow directly into command dashboards, ERP/claims systems, or downloadable GeoJSON/CSV briefs with cryptographic satellite provenance for regulatory and insurance audits.',
  },
];

export function BriefsAndGovernanceModule({ subModule, scenario }: BriefsModuleProps) {
  const [rules, setRules] = useState<AlertRule[]>([
    {
      id: 'RULE-01',
      name: 'Pará Riparian Deforestation Watch',
      aoiId: 'amazon',
      condition: 'dNDVI < -0.25 across ≥ 5.0 ha polygon',
      channel: 'Webhook + EUDR Compliance Queue',
      active: true,
      lastTriggered: '2026-11-28 14:04 UTC',
    },
    {
      id: 'RULE-02',
      name: 'Europort Dark-Vessel Approach Trigger',
      aoiId: 'port',
      condition: 'SAR Hull > 150 m AND AIS gap > 20 min',
      channel: 'Maritime Watchfloor Pager',
      active: true,
      lastTriggered: '2026-12-08 10:55 UTC',
    },
    {
      id: 'RULE-03',
      name: 'Indus Parametric Flood Payout Trigger',
      aoiId: 'indus',
      condition: 'SAR Flooded Cropland > 500 ha',
      channel: 'Claims Automation API',
      active: true,
      lastTriggered: '2026-08-29 04:31 UTC',
    },
    {
      id: 'RULE-04',
      name: 'Estuary Bridge Pier Settlement Guard',
      aoiId: 'urban',
      condition: 'PS-InSAR Velocity < -8.0 mm/yr',
      channel: 'Geotechnical Engineering Desk',
      active: false,
      lastTriggered: '2026-12-02 06:22 UTC',
    },
  ]);

  const [newRuleName, setNewRuleName] = useState('');
  const [newRuleCondition, setNewRuleCondition] = useState('dNDVI < -0.20 AND cloud_cover < 20%');
  const [newRuleAoi, setNewRuleAoi] = useState<AoiId>(scenario.id);
  const [selectedLayerId, setSelectedLayerId] = useState(ARCH_LAYERS[0].id);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;
    const rule: AlertRule = {
      id: `RULE-0${rules.length + 1}`,
      name: newRuleName.trim(),
      aoiId: newRuleAoi,
      condition: newRuleCondition.trim(),
      channel: 'Webhook + Analyst Inbox',
      active: true,
      lastTriggered: 'Monitoring armed',
    };
    setRules((prev) => [rule, ...prev]);
    setNewRuleName('');
  };

  const triggerDownload = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setExportNotice(`Exported ${filename} successfully.`);
  };

  const handleExportBrief = (format: 'geojson' | 'csv' | 'md') => {
    if (format === 'geojson') {
      const payload = {
        type: 'FeatureCollection',
        name: scenario.name,
        generatedAt: new Date().toISOString(),
        features: scenario.detections.map((d) => ({
          type: 'Feature',
          id: d.id,
          properties: {
            label: d.label,
            category: d.category,
            severity: d.severity,
            confidence: d.confidence,
            deltaMetric: d.deltaMetric,
            areaHa: d.areaHa ?? null,
            notes: d.notes,
          },
          geometry: {
            type: 'Point',
            coordinates: [scenario.lon, scenario.lat],
          },
        })),
      };
      triggerDownload(
        `visiontact-${scenario.id}-detections.geojson`,
        JSON.stringify(payload, null, 2),
        'application/geo+json'
      );
    } else if (format === 'csv') {
      const header = 'id,label,category,severity,confidence,delta_metric,area_ha\n';
      const rows = scenario.detections
        .map(
          (d) =>
            `"${d.id}","${d.label}","${d.category}","${d.severity}",${d.confidence},"${d.deltaMetric}",${d.areaHa ?? ''}`
        )
        .join('\n');
      triggerDownload(`visiontact-${scenario.id}-telemetry.csv`, header + rows, 'text/csv');
    } else {
      const md = `# VisionTact GEOINT Intelligence Brief\n\n**AOI:** ${scenario.name}\n**Region:** ${scenario.region}\n**Coordinates:** ${scenario.lat}, ${scenario.lon} (${scenario.mgrs})\n**Sensor Stack:** ${scenario.sensorStack}\n**Comparison Window:** ${scenario.t1Date} to ${scenario.t2Date}\n\n## Executive Assessment\n${scenario.summary}\n\n## Primary Metric\n- **${scenario.primaryMetricLabel}:** ${scenario.primaryMetricValue} ${scenario.primaryMetricUnit} (${scenario.primaryDelta})\n\n## Verified Detections\n${scenario.detections
        .map(
          (d) =>
            `- **${d.id} (${d.severity.toUpperCase()})** — ${d.label}: ${d.deltaMetric} (Confidence ${Math.round(d.confidence * 100)}%). ${d.notes}`
        )
        .join('\n')}\n`;
      triggerDownload(`visiontact-${scenario.id}-brief.md`, md, 'text/markdown');
    }
  };

  if (subModule === 'alerts') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="font-display font-semibold text-base text-white">
                Persistent AOI Watch Rules
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Automated triggers evaluated on every incoming satellite downlink.
              </p>
            </div>
            <span className="font-mono text-xs text-cyan-400 tabular-nums">
              {rules.filter((r) => r.active).length} / {rules.length} Armed
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {rules.map((rule) => (
              <div
                key={rule.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-cyan-400">{rule.id}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-300">
                      {AOI_SCENARIOS[rule.aoiId].shortName}
                    </span>
                  </div>
                  <div className="font-semibold text-sm text-white">{rule.name}</div>
                  <div className="font-mono text-xs text-amber-300">{rule.condition}</div>
                  <div className="text-xs text-slate-400">
                    Route: {rule.channel} · Last Event: {rule.lastTriggered}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setRules((prev) =>
                      prev.map((r) => (r.id === rule.id ? { ...r, active: !r.active } : r))
                    )
                  }
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer shrink-0 self-start sm:self-center ${
                    rule.active
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {rule.active ? 'Armed' : 'Paused'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleAddRule}
          className="lg:col-span-4 rounded-xl border border-slate-800 bg-[#0B111D] p-5 space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-cyan-400" />
            <h3 className="font-display font-semibold text-sm text-white">
              Create Watch Rule
            </h3>
          </div>

          <div>
            <label htmlFor="rule-name" className="block text-xs text-slate-300 mb-1">
              Rule Name
            </label>
            <input
              id="rule-name"
              type="text"
              required
              value={newRuleName}
              onChange={(e) => setNewRuleName(e.target.value)}
              placeholder="e.g., Northern Levee Seepage Alert"
              className="w-full px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label htmlFor="rule-aoi" className="block text-xs text-slate-300 mb-1">
              Monitored AOI
            </label>
            <select
              id="rule-aoi"
              value={newRuleAoi}
              onChange={(e) => setNewRuleAoi(e.target.value as AoiId)}
              className="w-full px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
            >
              {Object.values(AOI_SCENARIOS).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rule-cond" className="block text-xs text-slate-300 mb-1">
              Trigger Expression
            </label>
            <input
              id="rule-cond"
              type="text"
              required
              value={newRuleCondition}
              onChange={(e) => setNewRuleCondition(e.target.value)}
              className="w-full px-3 py-2 text-xs font-mono bg-[#070B12] border border-slate-700 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Arm Watch Rule</span>
          </button>
        </form>
      </div>
    );
  }

  if (subModule === 'reports') {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="text-xs font-mono text-cyan-400">
              INTELLIGENCE DOSSIER · {scenario.mgrs}
            </div>
            <h2 className="font-display text-xl font-bold text-white mt-1">
              {scenario.name}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Acquisition Window: {scenario.t1Date} → {scenario.t2Date} · {scenario.sensorStack}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleExportBrief('geojson')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export GeoJSON</span>
            </button>
            <button
              type="button"
              onClick={() => handleExportBrief('csv')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => handleExportBrief('md')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Markdown Brief</span>
            </button>
          </div>
        </div>

        {exportNotice && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{exportNotice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="bg-[#070B12] border border-slate-800 rounded-lg p-4">
            <div className="text-slate-400">Primary Indicator</div>
            <div className="font-mono text-2xl font-bold text-white mt-1 tabular-nums">
              {scenario.primaryMetricValue}{' '}
              <span className="text-xs text-cyan-400">{scenario.primaryMetricUnit}</span>
            </div>
            <div className="text-amber-300 mt-1">{scenario.primaryDelta}</div>
          </div>

          <div className="bg-[#070B12] border border-slate-800 rounded-lg p-4">
            <div className="text-slate-400">Monitored Coverage</div>
            <div className="font-mono text-2xl font-bold text-white mt-1 tabular-nums">
              {scenario.areaKm2} <span className="text-xs text-slate-400">km²</span>
            </div>
            <div className="text-slate-400 mt-1">Revisit every {scenario.revisitHours} hours</div>
          </div>

          <div className="bg-[#070B12] border border-slate-800 rounded-lg p-4">
            <div className="text-slate-400">Verified GeoAI Features</div>
            <div className="font-mono text-2xl font-bold text-white mt-1 tabular-nums">
              {scenario.detections.length}{' '}
              <span className="text-xs text-slate-400">objects</span>
            </div>
            <div className="text-slate-400 mt-1">STAC + ARD provenance verified</div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-display font-semibold text-sm text-white">
            Executive Narrative
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
            {scenario.summary}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-display font-semibold text-sm text-white">
            Key Feature Findings
          </h3>
          <div className="divide-y divide-slate-800 border-t border-b border-slate-800 text-xs">
            {scenario.detections.map((d) => (
              <div key={d.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-cyan-400 mr-2">{d.id}</span>
                  <span className="font-semibold text-white">{d.label}</span>
                  <p className="text-slate-400 mt-0.5">{d.notes}</p>
                </div>
                <div className="font-mono text-slate-200 tabular-nums shrink-0">
                  {d.deltaMetric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Sub-module 6C: System Architecture & Data Provenance
  const activeLayer = ARCH_LAYERS.find((l) => l.id === selectedLayerId) || ARCH_LAYERS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 space-y-2">
        {ARCH_LAYERS.map((layer) => {
          const isSel = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedLayerId(layer.id)}
              className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                isSel
                  ? 'bg-cyan-500/15 border-cyan-500/50 text-white'
                  : 'bg-[#0B111D] border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="font-display font-semibold text-sm">{layer.title}</div>
              <div className="font-mono text-xs text-cyan-400 mt-1">{layer.stack}</div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0B111D] p-6 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono">
            <Layers className="w-4 h-4" />
            <span>Selected Architecture Layer</span>
          </div>
          <h2 className="font-display text-xl font-bold text-white">
            {activeLayer.title}
          </h2>
          <div className="rounded-lg bg-[#070B12] border border-slate-800 px-3.5 py-2.5 font-mono text-xs text-cyan-300">
            {activeLayer.stack}
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{activeLayer.details}</p>
        </div>

        <div className="border-t border-slate-800 pt-4 grid grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <span className="text-slate-400 block">Open Geospatial Standards</span>
            <span className="text-white">STAC 1.0 · COG · GeoJSON · OGC</span>
          </div>
          <div>
            <span className="text-slate-400 block">Pipeline Latency Target</span>
            <span className="text-emerald-300">&lt; 15 min downlink → alert</span>
          </div>
        </div>
      </div>
    </div>
  );
}
