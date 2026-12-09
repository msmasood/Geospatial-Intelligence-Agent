'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Layers,
  Radar,
  Satellite,
  Search,
  Share2,
} from 'lucide-react';
import { AOI_SCENARIOS, LANDING_FAQS, type AoiId } from '@/lib/geoint-data';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Multi-Sensor Tasking & Ingest',
    icon: Satellite,
    aoiId: 'port' as AoiId,
    filterStyle: 'none',
    summary:
      'Low-Earth Orbit constellations (WorldView-3 optical, Sentinel-2 multispectral, and ICEYE X-Band SAR) collect imagery on fixed daily cadences or priority AOI tasking requests. Scenes stream directly into cloud storage as Cloud-Optimized GeoTIFFs (COGs) indexed via STAC.',
    technicalDetail: 'Formats: STAC 1.0 · COG · GRD/SLC SAR · 0.31 m to 10 m GSD',
    outcome: 'Eliminates multi-gigabyte desktop downloads and delivers cloud-free tasking.',
  },
  {
    step: '02',
    title: 'Radiometric Calibration & Spectral Math',
    icon: Layers,
    aoiId: 'amazon' as AoiId,
    filterStyle: 'saturate(1.55) hue-rotate(-14deg) contrast(1.12)',
    summary:
      'Automated preprocessing orthorectifies terrain distortion using Digital Elevation Models, removes atmospheric haze, masks clouds, and computes physical indices—NDVI for vegetation biomass, NDWI for surface water, and NBR for burn severity.',
    technicalDetail: 'NDVI = (NIR - Red) / (NIR + Red) · NDWI = (Green - NIR) / (Green + NIR)',
    outcome: 'Exposes crop drought stress, canopy loss, and flood margins invisible to RGB.',
  },
  {
    step: '03',
    title: 'Automated GeoAI Change Detection',
    icon: Radar,
    aoiId: 'indus' as AoiId,
    filterStyle: 'hue-rotate(155deg) saturate(1.35) contrast(1.15)',
    summary:
      'Siamese vision models and Object-Based Image Analysis (OBIA) compare bi-temporal passes (T1 vs. T2) to count ships, measure floating-roof tank shadows, delineate floodwater extents, and quantify millimeter-scale InSAR ground movement.',
    technicalDetail: 'Models: OBIA Detectors · Bi-Temporal Segmentation · PS-InSAR Interferometry',
    outcome: 'Cuts change-detection turnaround from 5–10 analyst days to under 15 minutes.',
  },
  {
    step: '04',
    title: 'FAISS Spatial Vector Embeddings & RAG',
    icon: Search,
    aoiId: 'energy' as AoiId,
    filterStyle: 'contrast(1.1) brightness(0.96)',
    summary:
      'Earth-observation foundation encoders convert 256×256 satellite chips into 768-dimensional semantic vectors indexed in FAISS alongside MGRS coordinates and timestamps, enabling plain-language spatial queries across entire regions.',
    technicalDetail: 'Index: FAISS HNSW 768-d · Encoders: Prithvi-EO / Clay / SatMAE',
    outcome: 'Lets non-GIS operators retrieve anomalies and historical analogs in milliseconds.',
  },
  {
    step: '05',
    title: 'Operational Briefs, Alerts & API Delivery',
    icon: Share2,
    aoiId: 'urban' as AoiId,
    filterStyle: 'grayscale(0.9) contrast(1.35)',
    summary:
      'Verified detections trigger automated AOI watch rules, publish standard GeoJSON FeatureCollections over REST APIs, and compile auditable intelligence dossiers with full satellite provenance for regulatory or tactical action.',
    technicalDetail: 'Delivery: GeoJSON · REST API · CSV Telemetry · Provenance Briefs',
    outcome: 'Moves geospatial evidence directly into executive, insurance, and command workflows.',
  },
];

export function PipelineInteractiveExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PIPELINE_STAGES[activeIndex];
  const scenario = AOI_SCENARIOS[current.aoiId];
  const Icon = current.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 flex flex-col divide-y divide-slate-200 border-t border-b border-slate-200">
        {PIPELINE_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const StageIcon = stage.icon;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left py-4 px-4 transition-colors flex items-start gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                isActive ? 'bg-slate-900 text-white' : 'bg-transparent text-slate-800 hover:bg-slate-100'
              }`}
            >
              <span
                className={`font-mono text-xs pt-0.5 tabular-nums shrink-0 ${
                  isActive ? 'text-cyan-400' : 'text-slate-400'
                }`}
              >
                {stage.step}.
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-base leading-snug">
                    {stage.title}
                  </span>
                  <StageIcon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                </div>
                {isActive && (
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {stage.summary}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 flex flex-col bg-[#0B1220] text-slate-100 rounded-xl overflow-hidden border border-slate-800">
        <div className="relative h-72 sm:h-80 lg:flex-1 min-h-[300px] overflow-hidden bg-slate-950">
          <motion.div
            key={current.step}
            initial={{ opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={scenario.image}
              alt={scenario.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              referrerPolicy="no-referrer"
              className="object-cover"
              style={{ filter: current.filterStyle }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/30 to-transparent" />
            {/* Precision Vector Bounding Box Overlay */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {scenario.detections.slice(0, 3).map((det) => (
                <g key={det.id}>
                  <rect
                    x={det.x}
                    y={det.y}
                    width={det.w}
                    height={det.h}
                    fill="rgba(6, 182, 212, 0.12)"
                    stroke={det.severity === 'critical' ? '#f59e0b' : '#22d3ee'}
                    strokeWidth="0.45"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              ))}
            </svg>
          </motion.div>

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-200 bg-[#0B1220]/80 backdrop-blur-sm px-3 py-2 rounded-md border border-slate-700/70">
            <span className="truncate">{scenario.name}</span>
            <span className="tabular-nums shrink-0 ml-4 text-cyan-300">
              {scenario.lat.toFixed(4)}°, {scenario.lon.toFixed(4)}°
            </span>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2.5 text-sm font-medium text-cyan-300">
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Stage {current.step} · {current.title}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {scenario.sensorStack}
            </span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">{current.outcome}</p>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4 flex-wrap">
            <span className="font-mono text-xs text-slate-400">{current.technicalDetail}</span>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect in live console</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InteractiveFaqList() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
      {LANDING_FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
            >
              <h3 className="font-display font-semibold text-base sm:text-lg text-slate-900">
                {item.q}
              </h3>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-slate-900' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ${
                isOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
