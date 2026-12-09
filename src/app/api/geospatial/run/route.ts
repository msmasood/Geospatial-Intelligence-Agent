import { NextRequest, NextResponse } from 'next/server';
import { runGeospatialDemo } from '@/geospatial/agent';

const AOI_PRESETS: Record<
  string,
  {
    name: string;
    bbox: [number, number, number, number];
    sensor: string;
    index: string;
    meanIndexValue: number;
    changeDeltaPct: number;
    changedAreaHa: number;
    detections: number;
  }
> = {
  amazon: {
    name: 'Amazon Basin — Pará Clearing Corridor',
    bbox: [-53.42, -5.81, -53.18, -5.59],
    sensor: 'Sentinel-2B L2A + SkySat 50cm',
    index: 'NDVI',
    meanIndexValue: 0.61,
    changeDeltaPct: -28.4,
    changedAreaHa: 342.6,
    detections: 14,
  },
  port: {
    name: 'Rotterdam Europort Deep-Water Terminal',
    bbox: [4.01, 51.91, 4.19, 51.98],
    sensor: 'WorldView-3 30cm + ICEYE X-Band SAR',
    index: 'SAR_VV_DB',
    meanIndexValue: -6.4,
    changeDeltaPct: 16.2,
    changedAreaHa: 48.1,
    detections: 27,
  },
  indus: {
    name: 'Lower Indus Agricultural Floodplain',
    bbox: [68.18, 26.82, 68.54, 27.14],
    sensor: 'ICEYE Stripmap SAR + Sentinel-2B',
    index: 'NDWI',
    meanIndexValue: 0.48,
    changeDeltaPct: 44.7,
    changedAreaHa: 1840.5,
    detections: 31,
  },
  energy: {
    name: 'Permian Basin Cushing-West Storage Hub',
    bbox: [-102.31, 31.89, -102.19, 31.97],
    sensor: 'WorldView-3 30cm Panchromatic',
    index: 'SHADOW_RATIO',
    meanIndexValue: 0.74,
    changeDeltaPct: -8.9,
    changedAreaHa: 12.4,
    detections: 48,
  },
  urban: {
    name: 'Bay Estuary Bridge & Transit Corridor',
    bbox: [-122.36, 37.78, -122.24, 37.84],
    sensor: 'TerraSAR-X InSAR + Pléiades Neo 30cm',
    index: 'INSAR_MM_YR',
    meanIndexValue: -4.2,
    changeDeltaPct: -11.3,
    changedAreaHa: 94.8,
    detections: 19,
  },
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const aoiKey = (searchParams.get('aoi') || 'amazon').toLowerCase();
  const preset = AOI_PRESETS[aoiKey] || AOI_PRESETS.amazon;
  const demo = runGeospatialDemo();

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    demo,
    query: {
      aoi: aoiKey,
      name: preset.name,
      sensor: preset.sensor,
      spectralIndex: preset.index,
    },
    metrics: {
      meanIndexValue: preset.meanIndexValue,
      changeDeltaPct: preset.changeDeltaPct,
      changedAreaHa: preset.changedAreaHa,
      objectsDetected: preset.detections,
      embeddingIndex: 'FAISS-HNSW-768d',
    },
    geojson: {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          id: `aoi-${aoiKey}-001`,
          properties: {
            name: preset.name,
            sensor: preset.sensor,
            index: preset.index,
            changed_area_ha: preset.changedAreaHa,
            confidence: 0.94,
          },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [preset.bbox[0], preset.bbox[1]],
                [preset.bbox[2], preset.bbox[1]],
                [preset.bbox[2], preset.bbox[3]],
                [preset.bbox[0], preset.bbox[3]],
                [preset.bbox[0], preset.bbox[1]],
              ],
            ],
          },
        },
      ],
    },
  });
}
