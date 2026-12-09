'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Crosshair, Eye, EyeOff, RotateCcw, Ruler, ZoomIn, ZoomOut } from 'lucide-react';
import type {
  AoiScenario,
  DetectionBox,
  SpectralBandMode,
} from '@/lib/geoint-data';

interface SatelliteViewportProps {
  scenario: AoiScenario;
  bandMode: SpectralBandMode;
  onBandModeChange?: (mode: SpectralBandMode) => void;
  showDetections?: boolean;
  selectedDetectionId?: string | null;
  onSelectDetection?: (det: DetectionBox) => void;
  minConfidence?: number;
  enableSwipeCompare?: boolean;
  ndviThreshold?: number;
  onPixelProbe?: (probe: {
    lat: number;
    lon: number;
    xPct: number;
    yPct: number;
    ndvi: number;
    ndwi: number;
    sarDb: number;
  }) => void;
  compact?: boolean;
}

const BAND_CONFIG: Record<
  SpectralBandMode,
  {
    label: string;
    short: string;
    filter: string;
    overlayGradient: string;
    legendMin: string;
    legendMid: string;
    legendMax: string;
    rampCss: string;
  }
> = {
  rgb: {
    label: 'True Color (RGB B4-B3-B2)',
    short: 'RGB',
    filter: 'none',
    overlayGradient: 'none',
    legendMin: '0.00',
    legendMid: '0.50',
    legendMax: '1.00 Reflectance',
    rampCss: 'linear-gradient(90deg, #1e293b 0%, #64748b 50%, #f8fafc 100%)',
  },
  ndvi: {
    label: 'Vegetation Health (NDVI)',
    short: 'NDVI',
    filter: 'saturate(1.7) hue-rotate(-18deg) contrast(1.18)',
    overlayGradient:
      'radial-gradient(circle at 30% 50%, rgba(239, 68, 68, 0.16), rgba(16, 185, 129, 0.14))',
    legendMin: '-0.20 Bare',
    legendMid: '+0.35 Stress',
    legendMax: '+0.85 Dense',
    rampCss: 'linear-gradient(90deg, #dc2626 0%, #f59e0b 45%, #10b981 100%)',
  },
  ndwi: {
    label: 'Surface Water & Flood (NDWI)',
    short: 'NDWI',
    filter: 'hue-rotate(155deg) saturate(1.45) contrast(1.16)',
    overlayGradient:
      'linear-gradient(135deg, rgba(6, 182, 212, 0.18), rgba(15, 23, 42, 0.25))',
    legendMin: '-0.40 Dry',
    legendMid: '0.00 Moist',
    legendMax: '+0.65 Water',
    rampCss: 'linear-gradient(90deg, #78350f 0%, #94a3b8 48%, #0284c7 100%)',
  },
  nbr: {
    label: 'Burn & Disturbance (NBR)',
    short: 'NBR',
    filter: 'sepia(0.45) hue-rotate(-35deg) saturate(1.9) contrast(1.22)',
    overlayGradient:
      'linear-gradient(180deg, rgba(245, 158, 11, 0.14), rgba(185, 28, 28, 0.18))',
    legendMin: '-0.50 Severe',
    legendMid: '0.00 Neutral',
    legendMax: '+0.60 Healthy',
    rampCss: 'linear-gradient(90deg, #7f1d1d 0%, #f59e0b 50%, #22c55e 100%)',
  },
  sar: {
    label: 'X-Band Radar (SAR VV/VH)',
    short: 'SAR',
    filter: 'grayscale(1) contrast(1.42) brightness(0.92)',
    overlayGradient:
      'repeating-linear-gradient(0deg, rgba(6,182,212,0.03) 0px, rgba(6,182,212,0.03) 1px, transparent 1px, transparent 3px)',
    legendMin: '-24 dB Water',
    legendMid: '-10 dB Land',
    legendMax: '+14 dB Metal',
    rampCss: 'linear-gradient(90deg, #020617 0%, #64748b 55%, #f8fafc 100%)',
  },
};

export function SatelliteViewport({
  scenario,
  bandMode,
  onBandModeChange,
  showDetections = true,
  selectedDetectionId,
  onSelectDetection,
  minConfidence = 0,
  enableSwipeCompare = false,
  ndviThreshold,
  onPixelProbe,
  compact = false,
}: SatelliteViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [overlaysVisible, setOverlaysVisible] = useState(showDetections);
  const [measureMode, setMeasureMode] = useState(false);
  const [measurePts, setMeasurePts] = useState<
    { xPct: number; yPct: number; lat: number; lon: number }[]
  >([]);
  const [swipePct, setSwipePct] = useState(52);
  const [draggingSwipe, setDraggingSwipe] = useState(false);
  const [cursorInfo, setCursorInfo] = useState<{
    lat: number;
    lon: number;
    xPct: number;
    yPct: number;
    ndvi: number;
    ndwi: number;
    sarDb: number;
  }>({
    lat: scenario.lat,
    lon: scenario.lon,
    xPct: 50,
    yPct: 50,
    ndvi: 0.62,
    ndwi: 0.14,
    sarDb: -8.4,
  });

  const activeBand = BAND_CONFIG[bandMode];
  const visibleDetections = scenario.detections.filter(
    (d) => d.confidence >= minConfidence
  );

  const computeProbe = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    const lat = scenario.lat + (0.5 - yPct / 100) * 0.14;
    const lon = scenario.lon + (xPct / 100 - 0.5) * 0.18;

    // Deterministic terrain-aware local telemetry approximation
    const wave = Math.sin(xPct * 0.14) * Math.cos(yPct * 0.12);
    const inCriticalBox = visibleDetections.some(
      (b) =>
        b.severity === 'critical' &&
        xPct >= b.x &&
        xPct <= b.x + b.w &&
        yPct >= b.y &&
        yPct <= b.y + b.h
    );

    const ndvi = Number(
      Math.max(-0.2, Math.min(0.88, (inCriticalBox ? 0.19 : 0.64) + wave * 0.18)).toFixed(2)
    );
    const ndwi = Number(
      Math.max(-0.4, Math.min(0.72, (scenario.id === 'indus' || inCriticalBox ? 0.41 : -0.12) + wave * 0.15)).toFixed(2)
    );
    const sarDb = Number(
      Math.max(-22, Math.min(15, (scenario.id === 'port' && inCriticalBox ? 12.8 : -9.2) + wave * 4.5)).toFixed(1)
    );

    return { lat, lon, xPct, yPct, ndvi, ndwi, sarDb };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (enableSwipeCompare && draggingSwipe) {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const next = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
        setSwipePct(next);
      }
      return;
    }

    const probe = computeProbe(e.clientX, e.clientY);
    if (probe) {
      setCursorInfo(probe);
    }
  };

  const handleClickCanvas = (e: React.MouseEvent<HTMLDivElement>) => {
    const probe = computeProbe(e.clientX, e.clientY);
    if (probe) {
      setCursorInfo(probe);
      onPixelProbe?.(probe);
      if (measureMode) {
        setMeasurePts((prev) =>
          prev.length >= 2
            ? [{ xPct: probe.xPct, yPct: probe.yPct, lat: probe.lat, lon: probe.lon }]
            : [...prev, { xPct: probe.xPct, yPct: probe.yPct, lat: probe.lat, lon: probe.lon }]
        );
      }
    }
  };

  const measuredDistanceMeters = (() => {
    if (measurePts.length < 2) return null;
    const [a, b] = measurePts;
    const R = 6371000;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLon = ((b.lon - a.lon) * Math.PI) / 180;
    const lat1 = (a.lat * Math.PI) / 180;
    const lat2 = (b.lat * Math.PI) / 180;
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  })();

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B111D] overflow-hidden flex flex-col">
      {/* Top Viewport Toolbar */}
      <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-[#0E1626]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-semibold text-slate-200 truncate">
            {scenario.name}
          </span>
          <span className="hidden sm:inline text-xs font-mono text-slate-400 tabular-nums shrink-0">
            {scenario.gsdMeters} m GSD · {scenario.t2Date}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onBandModeChange && (
            <div className="flex items-center gap-0.5 p-0.5 bg-[#070B12] border border-slate-800 rounded-lg">
              {(Object.keys(BAND_CONFIG) as SpectralBandMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onBandModeChange(mode)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    bandMode === mode
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {BAND_CONFIG[mode].short}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setMeasureMode((m) => !m);
              setMeasurePts([]);
            }}
            title={measureMode ? 'Exit distance measurement' : 'Measure ground distance (click 2 points)'}
            className={`px-2 py-1.5 rounded-md border text-xs font-mono inline-flex items-center gap-1 transition-colors cursor-pointer ${
              measureMode
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                : 'border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Measure</span>
          </button>

          <button
            type="button"
            onClick={() => setOverlaysVisible((v) => !v)}
            title={overlaysVisible ? 'Hide detection overlays' : 'Show detection overlays'}
            className="p-1.5 rounded-md border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {overlaysVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))))}
            title="Zoom in"
            className="p-1.5 rounded-md border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
            title="Zoom out"
            className="p-1.5 rounded-md border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              title="Reset zoom"
              className="p-1.5 rounded-md border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Satellite Imagery Stage */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDraggingSwipe(false)}
        onPointerLeave={() => setDraggingSwipe(false)}
        onClick={handleClickCanvas}
        className={`relative w-full overflow-hidden bg-slate-950 select-none cursor-crosshair ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/9] min-h-[340px]'
        }`}
      >
        <div
          className="absolute inset-0 transition-transform duration-200"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
        >
          {/* Current T2 Layer (or Primary Spectral Layer) */}
          <Image
            src={scenario.image}
            alt={scenario.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 70vw"
            referrerPolicy="no-referrer"
            className="object-cover"
            style={{ filter: activeBand.filter }}
          />

          {/* Spectral Tint Overlay */}
          {activeBand.overlayGradient !== 'none' && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: activeBand.overlayGradient }}
            />
          )}

          {/* Optional NDVI Anomaly Threshold Highlight Layer */}
          {typeof ndviThreshold === 'number' && bandMode === 'ndvi' && (
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-150"
              style={{
                background:
                  'radial-gradient(circle at 20% 55%, rgba(239,68,68,0.38) 0%, transparent 28%), radial-gradient(circle at 56% 38%, rgba(245,158,11,0.34) 0%, transparent 32%)',
                opacity: Math.max(0.1, Math.min(0.95, (ndviThreshold + 0.1) * 1.1)),
              }}
            />
          )}

          {/* Bi-Temporal T1 Baseline Split Layer */}
          {enableSwipeCompare && (
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - swipePct}% 0 0)` }}
            >
              <Image
                src={scenario.image}
                alt={`${scenario.imageAlt} — T1 baseline acquisition`}
                fill
                sizes="(max-width: 1024px) 100vw, 70vw"
                referrerPolicy="no-referrer"
                className="object-cover"
                style={{
                  filter: 'saturate(0.85) brightness(0.95) hue-rotate(12deg)',
                }}
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#070B12]/85 border border-slate-700 text-[11px] font-mono text-slate-200">
                T1 Baseline · {scenario.t1Date}
              </div>
            </div>
          )}

          {enableSwipeCompare && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#070B12]/85 border border-cyan-500/40 text-[11px] font-mono text-cyan-300 pointer-events-none">
              T2 Current · {scenario.t2Date}
            </div>
          )}

          {/* Interactive GeoAI Detection Bounding Boxes */}
          {overlaysVisible && (
            <div className="absolute inset-0">
              {visibleDetections.map((det) => {
                const isSelected = selectedDetectionId === det.id;
                const borderColor =
                  det.severity === 'critical'
                    ? 'border-amber-400 bg-amber-500/15'
                    : det.severity === 'warning'
                    ? 'border-cyan-400 bg-cyan-500/12'
                    : 'border-emerald-400 bg-emerald-500/12';

                return (
                  <button
                    key={det.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDetection?.(det);
                    }}
                    style={{
                      left: `${det.x}%`,
                      top: `${det.y}%`,
                      width: `${det.w}%`,
                      height: `${det.h}%`,
                    }}
                    className={`absolute border transition-all cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-white ${borderColor} ${
                      isSelected ? 'ring-2 ring-white border-2 z-20' : 'hover:bg-white/10 z-10'
                    }`}
                  >
                    <span className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-mono font-medium bg-[#070B12]/90 text-slate-100 whitespace-nowrap border border-slate-700">
                      {det.id} · {Math.round(det.confidence * 100)}%
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Ground Distance Measurement Vector */}
          {measureMode && measurePts.length > 0 && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-25"
              aria-hidden="true"
            >
              {measurePts.length === 2 && (
                <line
                  x1={measurePts[0].xPct}
                  y1={measurePts[0].yPct}
                  x2={measurePts[1].xPct}
                  y2={measurePts[1].yPct}
                  stroke="#22d3ee"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {measurePts.map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.xPct}
                  cy={pt.yPct}
                  r="1.1"
                  fill="#22d3ee"
                  stroke="#070B12"
                  strokeWidth="0.35"
                />
              ))}
            </svg>
          )}

          {/* Subtle Coordinate Grid Reticle */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.35) 1px, transparent 1px)',
              backgroundSize: '20% 25%',
            }}
          />
        </div>

        {/* Draggable Swipe Handle for Bi-Temporal Mode */}
        {enableSwipeCompare && (
          <div
            role="slider"
            aria-label="Bi-temporal comparison curtain"
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={Math.round(swipePct)}
            tabIndex={0}
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingSwipe(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSwipePct((v) => Math.max(5, v - 5));
              if (e.key === 'ArrowRight') setSwipePct((v) => Math.min(95, v + 5));
            }}
            style={{ left: `${swipePct}%` }}
            className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-30 cursor-ew-resize"
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#070B12] border-2 border-cyan-400 flex items-center justify-center text-[10px] font-mono text-cyan-300 shadow">
              ↔
            </div>
          </div>
        )}

        {/* Measurement HUD Banner */}
        {measureMode && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-md bg-[#070B12]/92 border border-cyan-500/50 text-[11px] font-mono text-cyan-200 z-30 pointer-events-none whitespace-nowrap">
            {measuredDistanceMeters !== null
              ? `Measured Ground Span: ${
                  measuredDistanceMeters >= 1000
                    ? `${(measuredDistanceMeters / 1000).toFixed(2)} km`
                    : `${measuredDistanceMeters} m`
                } (Click again to start new span)`
              : measurePts.length === 1
              ? 'Point A locked — click second point to measure ground distance'
              : 'Mensuration active — click two points on imagery'}
          </div>
        )}

        {/* Bottom-Left Live Crosshair Telemetry HUD */}
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-md bg-[#070B12]/88 border border-slate-800 text-[11px] font-mono text-slate-200 flex items-center gap-3 pointer-events-none">
          <Crosshair className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">
            {cursorInfo.lat.toFixed(4)}°, {cursorInfo.lon.toFixed(4)}°
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline tabular-nums text-emerald-300">
            NDVI {cursorInfo.ndvi.toFixed(2)}
          </span>
          <span className="hidden md:inline tabular-nums text-cyan-300">
            NDWI {cursorInfo.ndwi.toFixed(2)}
          </span>
          <span className="hidden md:inline tabular-nums text-amber-300">
            SAR {cursorInfo.sarDb} dB
          </span>
        </div>

        {/* Bottom-Right Calibrated Color Ramp Legend */}
        <div className="hidden sm:flex flex-col gap-1 absolute bottom-3 right-3 px-3 py-2 rounded-md bg-[#070B12]/88 border border-slate-800 pointer-events-none w-52">
          <div className="text-[10px] font-mono text-slate-300 truncate">
            {activeBand.label}
          </div>
          <div
            className="h-1.5 w-full rounded-sm"
            style={{ background: activeBand.rampCss }}
          />
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 tabular-nums">
            <span>{activeBand.legendMin}</span>
            <span>{activeBand.legendMid}</span>
            <span>{activeBand.legendMax}</span>
          </div>
        </div>
      </div>

      {/* Swipe Range Slider Fallback for Precision Control */}
      {enableSwipeCompare && (
        <div className="px-4 py-2.5 bg-[#0E1626] border-t border-slate-800 flex items-center gap-4 text-xs">
          <span className="font-mono text-slate-400 shrink-0">
            T1 ({scenario.t1Date})
          </span>
          <input
            type="range"
            min={5}
            max={95}
            value={Math.round(swipePct)}
            onChange={(e) => setSwipePct(Number(e.target.value))}
            aria-label="Adjust T1 and T2 image comparison split"
            className="flex-1 accent-cyan-400 cursor-pointer"
          />
          <span className="font-mono text-cyan-300 shrink-0">
            T2 ({scenario.t2Date})
          </span>
        </div>
      )}
    </div>
  );
}
