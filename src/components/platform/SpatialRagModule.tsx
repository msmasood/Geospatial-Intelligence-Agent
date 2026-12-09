'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Download, Play, Search, Sparkles } from 'lucide-react';
import {
  AOI_SCENARIOS,
  SPATIAL_RAG_PRESETS,
  type AoiId,
  type AoiScenario,
  type SpatialRagPreset,
  type SpectralBandMode,
} from '@/lib/geoint-data';
import { SatelliteViewport } from './SatelliteViewport';

interface SpatialRagModuleProps {
  subModule: 'rag' | 'embeddings' | 'api';
  activeAoi: AoiId;
  scenario: AoiScenario;
  onSelectAoi: (aoi: AoiId) => void;
  onBandModeChange: (mode: SpectralBandMode) => void;
}

const EMBEDDING_CHIPS = Array.from({ length: 16 }, (_, idx) => {
  const row = Math.floor(idx / 4);
  const col = idx % 4;
  const classes = [
    'Dense Canopy / Baseline',
    'Linear Infrastructure',
    'Active Surface Change',
    'Water / Shadow Reflectance',
  ];
  const cls = classes[(row * 3 + col) % classes.length];
  const sim = Number((0.97 - ((row + col) % 5) * 0.042).toFixed(3));
  return {
    id: `CHIP-${row + 1}${col + 1}`,
    row,
    col,
    cls,
    similarity: sim,
    vectorPreview: `[${(0.41 - row * 0.09).toFixed(3)}, ${(0.18 + col * 0.11).toFixed(3)}, ${(-0.27 + row * 0.06).toFixed(3)}, ... 768d]`,
  };
});

export function SpatialRagModule({
  subModule,
  activeAoi,
  scenario,
  onSelectAoi,
  onBandModeChange,
}: SpatialRagModuleProps) {
  const [queryText, setQueryText] = useState(SPATIAL_RAG_PRESETS[0].query);
  const [activeResult, setActiveResult] = useState<SpatialRagPreset>(SPATIAL_RAG_PRESETS[0]);
  const [isSearching, setIsSearching] = useState(false);

  // Tile Embedding Inspector State
  const [selectedChipIdx, setSelectedChipIdx] = useState(5);

  // Live API Playground State
  const [apiAoi, setApiAoi] = useState<AoiId>(activeAoi);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiLatencyMs, setApiLatencyMs] = useState<number | null>(null);
  const [apiStatus, setApiStatus] = useState<number | null>(null);
  const [apiResponseJson, setApiResponseJson] = useState<string>('');

  const runRagQuery = (prompt: string, preset?: SpatialRagPreset) => {
    setQueryText(prompt);
    setIsSearching(true);
    setTimeout(() => {
      let chosen = preset;
      if (!chosen) {
        const lower = prompt.toLowerCase();
        if (lower.includes('ship') || lower.includes('vessel') || lower.includes('port') || lower.includes('ais')) {
          chosen = SPATIAL_RAG_PRESETS[1];
        } else if (lower.includes('flood') || lower.includes('indus') || lower.includes('water') || lower.includes('ndwi')) {
          chosen = SPATIAL_RAG_PRESETS[2];
        } else if (lower.includes('oil') || lower.includes('tank') || lower.includes('crude') || lower.includes('permian')) {
          chosen = SPATIAL_RAG_PRESETS[3];
        } else {
          chosen = SPATIAL_RAG_PRESETS[0];
        }
      }
      setActiveResult(chosen);
      onSelectAoi(chosen.aoiId);
      onBandModeChange(chosen.bandMode);
      setIsSearching(false);
    }, 220);
  };

  const executeLiveApi = async (targetAoi: AoiId) => {
    setApiLoading(true);
    const start = performance.now();
    try {
      const res = await fetch(`/api/geospatial/run?aoi=${encodeURIComponent(targetAoi)}`);
      const data = await res.json();
      setApiLatencyMs(Math.round(performance.now() - start));
      setApiStatus(res.status);
      setApiResponseJson(JSON.stringify(data, null, 2));
    } catch (err) {
      setApiStatus(500);
      setApiResponseJson(
        JSON.stringify({ error: err instanceof Error ? err.message : 'Request failed' }, null, 2)
      );
    } finally {
      setApiLoading(false);
    }
  };

  const downloadGeoJson = () => {
    if (!apiResponseJson) return;
    const blob = new Blob([apiResponseJson], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `visiontact-${apiAoi}-geoint.geojson`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (subModule === 'rag') {
    const matchedScenario = AOI_SCENARIOS[activeResult.aoiId];

    return (
      <div className="space-y-6">
        {/* Query Bar */}
        <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5 space-y-4">
          <div>
            <h2 className="font-display font-semibold text-base text-white">
              Natural-Language Geospatial Query Agent (FAISS Spatial RAG)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Ask spatial questions in plain language. The engine compiles a STAC filter, queries
              768-dimensional satellite chip embeddings in FAISS, and highlights matching regions.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (queryText.trim()) runRagQuery(queryText);
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Ask about NDVI loss, dark vessels, flood acreage, or crude oil inventory..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#070B12] border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isSearching ? 'Retrieving...' : 'Run Spatial Query'}
            </button>
          </form>

          <div className="flex flex-wrap gap-2 pt-1">
            {SPATIAL_RAG_PRESETS.map((preset) => {
              const isSelected = activeResult.id === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => runRagQuery(preset.query, preset)}
                  className={`px-3 py-1.5 text-xs rounded-md border transition-colors text-left cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-200'
                      : 'bg-[#070B12] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {preset.query}
                </button>
              );
            })}
          </div>
        </div>

        {/* Retrieval Result & Synchronized Viewport */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-6 space-y-5">
            <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-cyan-400 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Synthesized GEOINT Answer</span>
                </span>
                <span className="text-slate-400 tabular-nums">
                  FAISS HNSW · {activeResult.executionMs} ms
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-white leading-snug">
                {activeResult.answerHeadline}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activeResult.answerBody}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                {activeResult.keyFindings.map((f) => (
                  <div key={f.metric} className="bg-[#070B12] border border-slate-800 rounded-lg p-3">
                    <div className="text-[11px] text-slate-400">{f.metric}</div>
                    <div className="font-mono text-sm font-semibold text-white mt-0.5 tabular-nums">
                      {f.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-800">
                <div className="text-[11px] text-slate-400 mb-1">Compiled STAC / Spatial Filter</div>
                <code className="block font-mono text-xs text-cyan-300 bg-[#070B12] border border-slate-800 rounded px-3 py-2 overflow-x-auto">
                  {activeResult.stacFilter}
                </code>
              </div>
            </div>

            {/* Matched FAISS Vector Tiles */}
            <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-800 text-xs font-semibold text-white">
                Top Retrieved Vector Tiles (Cosine Similarity)
              </div>
              <div className="divide-y divide-slate-800/80 text-xs">
                {activeResult.matchedTiles.map((tile) => (
                  <div key={tile.tileId} className="px-5 py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-cyan-300">{tile.tileId}</div>
                      <div className="text-slate-400 mt-0.5">
                        {tile.dominantClass} · {tile.mgrs} · {tile.encoder}
                      </div>
                    </div>
                    <div className="font-mono font-semibold text-emerald-300 tabular-nums shrink-0">
                      {tile.similarity.toFixed(3)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="xl:col-span-6">
            <SatelliteViewport
              scenario={matchedScenario}
              bandMode={activeResult.bandMode}
              onBandModeChange={onBandModeChange}
            />
          </div>
        </div>
      </div>
    );
  }

  if (subModule === 'embeddings') {
    const activeChip = EMBEDDING_CHIPS[selectedChipIdx];
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B111D] p-5 space-y-4">
          <div>
            <h2 className="font-display font-semibold text-base text-white">
              256×256 Satellite Chip Embedding Grid — {scenario.shortName}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Click any indexed spatial chip overlaid on the orthophoto to inspect its 768-dimensional
              foundation-model vector embedding and nearest-neighbor score.
            </p>
          </div>

          <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
            <Image
              src={scenario.image}
              alt={scenario.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
              {EMBEDDING_CHIPS.map((chip, idx) => {
                const isSel = idx === selectedChipIdx;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setSelectedChipIdx(idx)}
                    className={`border border-slate-400/35 transition-colors flex flex-col justify-between p-2 text-left cursor-pointer ${
                      isSel
                        ? 'bg-cyan-500/30 border-cyan-300 ring-1 ring-inset ring-cyan-300'
                        : 'bg-[#070B12]/25 hover:bg-cyan-500/15'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-white bg-[#070B12]/75 px-1.5 py-0.5 rounded w-fit">
                      {chip.id}
                    </span>
                    <span className="font-mono text-[10px] text-cyan-200 bg-[#070B12]/75 px-1.5 py-0.5 rounded w-fit tabular-nums">
                      {chip.similarity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B111D] p-6 space-y-5">
          <div>
            <span className="font-mono text-xs text-cyan-400">{activeChip.id}</span>
            <h3 className="font-display text-lg font-bold text-white mt-0.5">
              {activeChip.cls}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Encoded via Prithvi-EO / Clay Foundation Vision Transformer (256×256×6 bands)
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
            <div>
              <dt className="text-slate-400">Cosine Similarity</dt>
              <dd className="font-mono text-lg font-semibold text-emerald-300 tabular-nums mt-0.5">
                {activeChip.similarity}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">FAISS Index Type</dt>
              <dd className="font-mono text-sm font-semibold text-white mt-1">
                IndexHNSWFlat (768-d)
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Grid Cell (Row, Col)</dt>
              <dd className="font-mono text-sm text-slate-200 tabular-nums mt-0.5">
                ({activeChip.row}, {activeChip.col})
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">MGRS Reference</dt>
              <dd className="font-mono text-sm text-slate-200 tabular-nums mt-0.5">
                {scenario.mgrs}
              </dd>
            </div>
          </dl>

          <div className="border-t border-slate-800 pt-4">
            <div className="text-xs text-slate-400 mb-1.5">Normalized Embedding Vector Sample</div>
            <code className="block font-mono text-xs text-cyan-300 bg-[#070B12] border border-slate-800 rounded p-3 break-all">
              {activeChip.vectorPreview}
            </code>
          </div>
        </div>
      </div>
    );
  }

  // Sub-module 4C: Live GeoJSON & REST API Playground
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B111D] p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-semibold text-base text-white">
            Live Geospatial REST API & GeoJSON Playground
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Execute live HTTP requests against the server route <code className="text-cyan-300">/api/geospatial/run</code> and download structured GeoJSON FeatureCollections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={apiAoi}
            onChange={(e) => setApiAoi(e.target.value as AoiId)}
            aria-label="Select AOI parameter"
            className="px-3 py-2 text-xs bg-[#070B12] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
          >
            {Object.values(AOI_SCENARIOS).map((s) => (
              <option key={s.id} value={s.id}>
                aoi={s.id} ({s.shortName})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => executeLiveApi(apiAoi)}
            disabled={apiLoading}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{apiLoading ? 'Executing...' : 'Send GET Request'}</span>
          </button>

          {apiResponseJson && (
            <button
              type="button"
              onClick={downloadGeoJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download GeoJSON</span>
            </button>
          )}
        </div>
      </div>

      <div className="rounded-lg bg-[#070B12] border border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <span className="text-cyan-300">
          GET /api/geospatial/run?aoi={apiAoi}
        </span>
        {apiStatus !== null && (
          <span className="text-emerald-400 tabular-nums">
            HTTP {apiStatus} · {apiLatencyMs} ms
          </span>
        )}
      </div>

      <pre className="rounded-lg bg-[#05080F] border border-slate-800 p-4 text-xs font-mono text-slate-200 overflow-x-auto max-h-[420px]">
        {apiResponseJson ||
          '// Click "Send GET Request" above to query the live Next.js Geospatial API and inspect the returned GeoJSON FeatureCollection.'}
      </pre>
    </div>
  );
}
