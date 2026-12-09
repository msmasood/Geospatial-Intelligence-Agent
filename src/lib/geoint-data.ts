import type { StaticImageData } from 'next/image';
import heroOrbitalEarth from '@/assets/images/hero_orbital_earth_1796834501607.jpg';
import satPortMaritime from '@/assets/images/sat_port_maritime_1796834501916.jpg';
import satAmazonForest from '@/assets/images/sat_amazon_forest_1796834500340.jpg';
import satIndusFlood from '@/assets/images/sat_indus_flood_1796834500613.jpg';
import satEnergyTerminal from '@/assets/images/sat_energy_terminal_1796834502686.jpg';
import satUrbanInfra from '@/assets/images/sat_urban_infra_1796834502385.jpg';

export type AoiId = 'amazon' | 'port' | 'indus' | 'energy' | 'urban';
export type SpectralBandMode = 'rgb' | 'ndvi' | 'ndwi' | 'nbr' | 'sar';

export interface DetectionBox {
  id: string;
  label: string;
  category: string;
  confidence: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  w: number; // percentage 0-100
  h: number; // percentage 0-100
  areaHa?: number;
  deltaMetric: string;
  severity: 'critical' | 'warning' | 'nominal';
  notes: string;
}

export interface SpectralProfilePoint {
  band: string;
  wavelengthNm: number;
  healthy: number;
  target: number;
  waterOrShadow: number;
}

export interface TimeSeriesPoint {
  date: string;
  primary: number;
  baseline: number;
  anomalyThreshold: number;
}

export interface AoiScenario {
  id: AoiId;
  name: string;
  shortName: string;
  region: string;
  sector: string;
  image: StaticImageData;
  imageAlt: string;
  lat: number;
  lon: number;
  mgrs: string;
  areaKm2: number;
  sensorStack: string;
  gsdMeters: number;
  revisitHours: number;
  cloudCoverPct: number;
  t1Date: string;
  t2Date: string;
  defaultBand: SpectralBandMode;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  primaryMetricUnit: string;
  primaryDelta: string;
  summary: string;
  detections: DetectionBox[];
  spectralProfile: SpectralProfilePoint[];
  timeSeriesLabel: string;
  timeSeriesUnit: string;
  timeSeries: TimeSeriesPoint[];
  insarSeries: { month: string; displacementMm: number; coherence: number }[];
}

export const HERO_IMAGE = heroOrbitalEarth;

export const AOI_SCENARIOS: Record<AoiId, AoiScenario> = {
  amazon: {
    id: 'amazon',
    name: 'Amazon Basin — Pará Deforestation Corridor',
    shortName: 'Pará Forest Corridor',
    region: 'Pará, Brazil',
    sector: 'Forestry & EUDR Compliance',
    image: satAmazonForest,
    imageAlt:
      'Vertical nadir satellite orthophoto of dense Amazon rainforest canopy bordering a meandering river with distinct cleared deforestation plots and logging tracks',
    lat: -5.6942,
    lon: -53.2984,
    mgrs: '22M BU 45210 70412',
    areaKm2: 184.5,
    sensorStack: 'Sentinel-2B L2A (10m) + SkySat (0.5m)',
    gsdMeters: 0.5,
    revisitHours: 24,
    cloudCoverPct: 8.4,
    t1Date: '2026-06-14',
    t2Date: '2026-11-28',
    defaultBand: 'ndvi',
    primaryMetricLabel: 'Mean Canopy NDVI Shift',
    primaryMetricValue: '-0.34',
    primaryMetricUnit: 'dNDVI',
    primaryDelta: '342.6 ha forest loss detected in 167 days',
    summary:
      'Multi-temporal NDVI differencing fused with 50 cm SkySat confirmation reveals three rectilinear clear-cut polygons and 4.8 km of newly graded logging tracks encroaching on riparian buffer zones.',
    detections: [
      {
        id: 'DET-AMZ-01',
        label: 'West Rectilinear Clearing',
        category: 'Canopy Removal',
        confidence: 0.97,
        x: 11,
        y: 41,
        w: 17,
        h: 29,
        areaHa: 128.4,
        deltaMetric: '-0.51 dNDVI',
        severity: 'critical',
        notes: 'Fresh bare-soil signature (SWIR-1 spike) connected via primary haul track to eastern riverbank.',
      },
      {
        id: 'DET-AMZ-02',
        label: 'Riparian Bank Clearance',
        category: 'Buffer Encroachment',
        confidence: 0.95,
        x: 48,
        y: 14,
        w: 18,
        h: 51,
        areaHa: 146.2,
        deltaMetric: '-0.44 dNDVI',
        severity: 'critical',
        notes: 'Clearing intersects protected 100 m river setback boundary; triggers EUDR traceability flag.',
      },
      {
        id: 'DET-AMZ-03',
        label: 'South-Central Felling Block',
        category: 'Active Logging',
        confidence: 0.92,
        x: 33,
        y: 59,
        w: 15,
        h: 26,
        areaHa: 48.9,
        deltaMetric: '-0.38 dNDVI',
        severity: 'warning',
        notes: 'Partial canopy thinning and stacked timber reflectance anomalies detected in T2 SkySat capture.',
      },
      {
        id: 'DET-AMZ-04',
        label: 'Northeast Spur Track',
        category: 'Road Expansion',
        confidence: 0.89,
        x: 80,
        y: 4,
        w: 13,
        h: 23,
        areaHa: 19.1,
        deltaMetric: '-0.29 dNDVI',
        severity: 'warning',
        notes: 'Early fishbone road cutting pattern historically precedes broader agricultural clearing by 45–60 days.',
      },
    ],
    spectralProfile: [
      { band: 'B2 Blue', wavelengthNm: 490, healthy: 0.04, target: 0.14, waterOrShadow: 0.07 },
      { band: 'B3 Green', wavelengthNm: 560, healthy: 0.08, target: 0.18, waterOrShadow: 0.11 },
      { band: 'B4 Red', wavelengthNm: 665, healthy: 0.04, target: 0.26, waterOrShadow: 0.12 },
      { band: 'B5 RedEdge', wavelengthNm: 705, healthy: 0.15, target: 0.29, waterOrShadow: 0.09 },
      { band: 'B8 NIR', wavelengthNm: 842, healthy: 0.56, target: 0.31, waterOrShadow: 0.05 },
      { band: 'B11 SWIR1', wavelengthNm: 1610, healthy: 0.19, target: 0.43, waterOrShadow: 0.02 },
      { band: 'B12 SWIR2', wavelengthNm: 2190, healthy: 0.09, target: 0.35, waterOrShadow: 0.01 },
    ],
    timeSeriesLabel: 'AOI Mean NDVI Index',
    timeSeriesUnit: 'NDVI',
    timeSeries: [
      { date: 'Jan', primary: 0.82, baseline: 0.83, anomalyThreshold: 0.65 },
      { date: 'Mar', primary: 0.81, baseline: 0.82, anomalyThreshold: 0.65 },
      { date: 'May', primary: 0.79, baseline: 0.81, anomalyThreshold: 0.65 },
      { date: 'Jul', primary: 0.71, baseline: 0.80, anomalyThreshold: 0.65 },
      { date: 'Sep', primary: 0.60, baseline: 0.79, anomalyThreshold: 0.65 },
      { date: 'Nov', primary: 0.48, baseline: 0.80, anomalyThreshold: 0.65 },
    ],
    insarSeries: [
      { month: 'Jun', displacementMm: -0.4, coherence: 0.42 },
      { month: 'Jul', displacementMm: -1.1, coherence: 0.39 },
      { month: 'Aug', displacementMm: -2.0, coherence: 0.51 },
      { month: 'Sep', displacementMm: -3.2, coherence: 0.64 },
      { month: 'Oct', displacementMm: -4.1, coherence: 0.72 },
      { month: 'Nov', displacementMm: -4.8, coherence: 0.76 },
    ],
  },
  port: {
    id: 'port',
    name: 'Rotterdam Europort — Deep-Water Terminal',
    shortName: 'Europort Maritime Hub',
    region: 'South Holland, Netherlands',
    sector: 'Maritime & Supply Chain',
    image: satPortMaritime,
    imageAlt:
      'Vertical nadir 30cm commercial satellite orthophoto of a deep-water maritime container port showing berthed cargo vessels, container stacks, cranes, and channel approach',
    lat: 51.9548,
    lon: 4.0821,
    mgrs: '31U ET 74410 56290',
    areaKm2: 42.8,
    sensorStack: 'WorldView-3 (0.31m) + ICEYE SAR (0.5m) + AIS',
    gsdMeters: 0.31,
    revisitHours: 6,
    cloudCoverPct: 14.2,
    t1Date: '2026-11-18',
    t2Date: '2026-12-08',
    defaultBand: 'rgb',
    primaryMetricLabel: 'Active Berth Utilization',
    primaryMetricValue: '88.4',
    primaryMetricUnit: '%',
    primaryDelta: '5 mega-vessels berthed · 1 dark approach vessel',
    summary:
      'Fusing 30 cm optical OBIA detections with X-Band SAR backscatter and terrestrial AIS feeds flags an inbound 235 m bulk carrier operating with a 42-minute transponder gap in the eastern approach channel.',
    detections: [
      {
        id: 'DET-PRT-01',
        label: 'Inbound Bulk Carrier (No AIS)',
        category: 'Dark Vessel Alert',
        confidence: 0.96,
        x: 75,
        y: 52,
        w: 11,
        h: 6,
        deltaMetric: 'LOA 235 m · SAR +14.2 dB',
        severity: 'critical',
        notes: 'Strong double-bounce X-Band radar return with visible wake; no correlated Class-A AIS ping in last 42 minutes.',
      },
      {
        id: 'DET-PRT-02',
        label: 'North Quay Berth 2 Vessel',
        category: 'Container Ship',
        confidence: 0.98,
        x: 47,
        y: 41,
        w: 12,
        h: 6,
        deltaMetric: 'LOA 312 m · 3 cranes active',
        severity: 'nominal',
        notes: 'AIS verified (IMO 9842110). Gantry crane boom positions indicate active starboard discharge.',
      },
      {
        id: 'DET-PRT-03',
        label: 'South Quay Berth 4 Vessel',
        category: 'Container Ship',
        confidence: 0.97,
        x: 58,
        y: 62,
        w: 14,
        h: 7,
        deltaMetric: 'LOA 366 m · Turnaround +6h',
        severity: 'warning',
        notes: 'Dwell time exceeding 30-day rolling port median by 6.4 hours; yard stack density at 91%.',
      },
      {
        id: 'DET-PRT-04',
        label: 'Northwest Intermodal Yard',
        category: 'Container Inventory',
        confidence: 0.93,
        x: 20,
        y: 25,
        w: 17,
        h: 13,
        deltaMetric: '+14.8% TEU stack height',
        severity: 'warning',
        notes: 'Shadow-ratio measurement indicates 4-high average stacking across blocks A1–A6.',
      },
    ],
    spectralProfile: [
      { band: 'B2 Blue', wavelengthNm: 490, healthy: 0.22, target: 0.31, waterOrShadow: 0.05 },
      { band: 'B3 Green', wavelengthNm: 560, healthy: 0.24, target: 0.29, waterOrShadow: 0.04 },
      { band: 'B4 Red', wavelengthNm: 665, healthy: 0.25, target: 0.34, waterOrShadow: 0.03 },
      { band: 'B5 RedEdge', wavelengthNm: 705, healthy: 0.26, target: 0.33, waterOrShadow: 0.02 },
      { band: 'B8 NIR', wavelengthNm: 842, healthy: 0.27, target: 0.36, waterOrShadow: 0.01 },
      { band: 'B11 SWIR1', wavelengthNm: 1610, healthy: 0.29, target: 0.42, waterOrShadow: 0.01 },
      { band: 'B12 SWIR2', wavelengthNm: 2190, healthy: 0.26, target: 0.38, waterOrShadow: 0.01 },
    ],
    timeSeriesLabel: 'Daily TEU Berth Throughput Index',
    timeSeriesUnit: 'k TEU',
    timeSeries: [
      { date: 'Wk 1', primary: 38.2, baseline: 35.0, anomalyThreshold: 44.0 },
      { date: 'Wk 2', primary: 40.5, baseline: 35.4, anomalyThreshold: 44.0 },
      { date: 'Wk 3', primary: 42.1, baseline: 35.8, anomalyThreshold: 44.0 },
      { date: 'Wk 4', primary: 46.8, baseline: 36.1, anomalyThreshold: 44.0 },
      { date: 'Wk 5', primary: 48.4, baseline: 36.5, anomalyThreshold: 44.0 },
      { date: 'Wk 6', primary: 45.9, baseline: 36.8, anomalyThreshold: 44.0 },
    ],
    insarSeries: [
      { month: 'Jun', displacementMm: -0.2, coherence: 0.91 },
      { month: 'Jul', displacementMm: -0.4, coherence: 0.90 },
      { month: 'Aug', displacementMm: -0.5, coherence: 0.92 },
      { month: 'Sep', displacementMm: -0.7, coherence: 0.89 },
      { month: 'Oct', displacementMm: -0.9, coherence: 0.91 },
      { month: 'Nov', displacementMm: -1.1, coherence: 0.93 },
    ],
  },
  indus: {
    id: 'indus',
    name: 'Lower Indus Valley — Monsoon Floodplain',
    shortName: 'Indus Floodplain',
    region: 'Sindh, Pakistan',
    sector: 'Climate Risk & Parametric Insurance',
    image: satIndusFlood,
    imageAlt:
      'Vertical nadir satellite orthophoto of irrigated green agricultural fields and a braided silt river overflowing into surrounding farmland',
    lat: 26.9714,
    lon: 68.3489,
    mgrs: '42R UP 35890 84120',
    areaKm2: 312.0,
    sensorStack: 'ICEYE Stripmap SAR (1m) + Sentinel-2B NDWI',
    gsdMeters: 1.0,
    revisitHours: 12,
    cloudCoverPct: 62.0,
    t1Date: '2026-07-10',
    t2Date: '2026-08-29',
    defaultBand: 'ndwi',
    primaryMetricLabel: 'Inundated Cropland Extent',
    primaryMetricValue: '1,840.5',
    primaryMetricUnit: 'ha',
    primaryDelta: '+44.7% surface water expansion · SAR cloud-free',
    summary:
      'Despite 62% monsoon cloud cover obstructing optical passes, X-Band SAR specular-reflection thresholding fused with post-storm NDWI maps 1,840.5 hectares of inundated cotton and rice parcels for rapid parametric payout triage.',
    detections: [
      {
        id: 'DET-IND-01',
        label: 'West Bank Breach Inundation',
        category: 'Standing Floodwater',
        confidence: 0.96,
        x: 41,
        y: 25,
        w: 20,
        h: 44,
        areaHa: 912.0,
        deltaMetric: '+0.62 dNDWI · -18.4 dB SAR',
        severity: 'critical',
        notes: 'Specular dark SAR return confirms > 0.6 m standing water submerging irrigated parcels west of primary levee.',
      },
      {
        id: 'DET-IND-02',
        label: 'Southern Canal Overflow',
        category: 'Crop Submersion',
        confidence: 0.94,
        x: 54,
        y: 62,
        w: 19,
        h: 33,
        areaHa: 584.2,
        deltaMetric: '+0.54 dNDWI',
        severity: 'critical',
        notes: 'High sediment turbidity detected; triggers automated parametric agricultural insurance threshold (> 500 ha).',
      },
      {
        id: 'DET-IND-03',
        label: 'East Embankment Seepage',
        category: 'Waterlogged Soil',
        confidence: 0.89,
        x: 78,
        y: 53,
        w: 14,
        h: 29,
        areaHa: 344.3,
        deltaMetric: '+0.31 dNDWI',
        severity: 'warning',
        notes: 'Saturated field boundaries adjacent to secondary feeder road; monitor over next 48-hour SAR pass.',
      },
      {
        id: 'DET-IND-04',
        label: 'Southwest Settlement Cluster',
        category: 'Exposed Structures',
        confidence: 0.92,
        x: 24,
        y: 60,
        w: 18,
        h: 24,
        areaHa: 64.0,
        deltaMetric: '412 buildings within 1.2 km',
        severity: 'warning',
        notes: 'Currently dry elevation pocket; primary southern access road at risk if river stage rises 0.4 m.',
      },
    ],
    spectralProfile: [
      { band: 'B2 Blue', wavelengthNm: 490, healthy: 0.06, target: 0.16, waterOrShadow: 0.13 },
      { band: 'B3 Green', wavelengthNm: 560, healthy: 0.11, target: 0.21, waterOrShadow: 0.18 },
      { band: 'B4 Red', wavelengthNm: 665, healthy: 0.06, target: 0.19, waterOrShadow: 0.15 },
      { band: 'B5 RedEdge', wavelengthNm: 705, healthy: 0.18, target: 0.14, waterOrShadow: 0.09 },
      { band: 'B8 NIR', wavelengthNm: 842, healthy: 0.52, target: 0.07, waterOrShadow: 0.04 },
      { band: 'B11 SWIR1', wavelengthNm: 1610, healthy: 0.22, target: 0.03, waterOrShadow: 0.02 },
      { band: 'B12 SWIR2', wavelengthNm: 2190, healthy: 0.11, target: 0.02, waterOrShadow: 0.01 },
    ],
    timeSeriesLabel: 'Flooded Surface Area (SAR + NDWI)',
    timeSeriesUnit: 'ha',
    timeSeries: [
      { date: 'Jun', primary: 145, baseline: 160, anomalyThreshold: 500 },
      { date: 'Jul W2', primary: 290, baseline: 210, anomalyThreshold: 500 },
      { date: 'Jul W4', primary: 640, baseline: 260, anomalyThreshold: 500 },
      { date: 'Aug W2', primary: 1420, baseline: 310, anomalyThreshold: 500 },
      { date: 'Aug W4', primary: 1840, baseline: 295, anomalyThreshold: 500 },
      { date: 'Sep W2', primary: 1180, baseline: 240, anomalyThreshold: 500 },
    ],
    insarSeries: [
      { month: 'Jun', displacementMm: 0.0, coherence: 0.78 },
      { month: 'Jul', displacementMm: -1.4, coherence: 0.62 },
      { month: 'Aug', displacementMm: -3.8, coherence: 0.28 },
      { month: 'Sep', displacementMm: -4.2, coherence: 0.45 },
      { month: 'Oct', displacementMm: -3.5, coherence: 0.69 },
      { month: 'Nov', displacementMm: -2.9, coherence: 0.74 },
    ],
  },
  energy: {
    id: 'energy',
    name: 'Permian Basin — Crude Storage Terminal',
    shortName: 'Permian Oil Hub',
    region: 'West Texas, USA',
    sector: 'Energy & Commodity Intelligence',
    image: satEnergyTerminal,
    imageAlt:
      'Vertical nadir 30cm satellite orthophoto of an industrial petroleum tank farm with neat grids of cylindrical white floating-roof crude oil storage tanks casting dark shadows',
    lat: 31.9312,
    lon: -102.2498,
    mgrs: '13R GN 59820 34910',
    areaKm2: 14.6,
    sensorStack: 'WorldView-3 (0.31m) + PlanetScope Daily',
    gsdMeters: 0.31,
    revisitHours: 18,
    cloudCoverPct: 2.1,
    t1Date: '2026-11-01',
    t2Date: '2026-12-06',
    defaultBand: 'rgb',
    primaryMetricLabel: 'Estimated Crude Inventory',
    primaryMetricValue: '18.42',
    primaryMetricUnit: 'M bbl',
    primaryDelta: '-1.78M bbl drawdown (-8.9% vs 30d avg)',
    summary:
      'Automated solar-angle shadow mensuration across 48 floating-roof cylindrical storage tanks calculates individual roof heights to ±2.4% accuracy, surfacing an accelerated 1.78M barrel inventory drawdown ahead of weekly EIA releases.',
    detections: [
      {
        id: 'DET-ENG-01',
        label: 'Northwest Tank Battery (16 Tanks)',
        category: 'Floating-Roof Fill',
        confidence: 0.98,
        x: 6,
        y: 8,
        w: 22,
        h: 35,
        deltaMetric: 'Avg Fill 64.2% (-11.4%)',
        severity: 'warning',
        notes: 'Inner rim shadow crescents widened by 1.9 m since Nov 1, indicating active pipeline export draw.',
      },
      {
        id: 'DET-ENG-02',
        label: 'Northeast Tank Battery (16 Tanks)',
        category: 'Floating-Roof Fill',
        confidence: 0.97,
        x: 54,
        y: 8,
        w: 22,
        h: 35,
        deltaMetric: 'Avg Fill 79.8% (-4.2%)',
        severity: 'nominal',
        notes: 'Nominal inventory cadence across 16 tanks; 1 tank undergoing external rim seal inspection.',
      },
      {
        id: 'DET-ENG-03',
        label: 'East Trunk Pipeline Manifold',
        category: 'Corridor Integrity',
        confidence: 0.94,
        x: 79,
        y: 4,
        w: 7,
        h: 92,
        deltaMetric: '0 thermal / soil anomalies',
        severity: 'nominal',
        notes: 'SWIR hydrocarbon absorption check clean; zero excavation encroachment within 25 m right-of-way.',
      },
      {
        id: 'DET-ENG-04',
        label: 'Eastern Metering & Pump Station',
        category: 'Thermal Activity',
        confidence: 0.91,
        x: 90,
        y: 16,
        w: 10,
        h: 26,
        deltaMetric: '+4.8°C LWIR signature',
        severity: 'warning',
        notes: 'Elevated pump-house thermal signature consistent with peak export pumping schedule.',
      },
    ],
    spectralProfile: [
      { band: 'B2 Blue', wavelengthNm: 490, healthy: 0.42, target: 0.68, waterOrShadow: 0.06 },
      { band: 'B3 Green', wavelengthNm: 560, healthy: 0.46, target: 0.71, waterOrShadow: 0.06 },
      { band: 'B4 Red', wavelengthNm: 665, healthy: 0.51, target: 0.72, waterOrShadow: 0.05 },
      { band: 'B5 RedEdge', wavelengthNm: 705, healthy: 0.53, target: 0.73, waterOrShadow: 0.05 },
      { band: 'B8 NIR', wavelengthNm: 842, healthy: 0.55, target: 0.74, waterOrShadow: 0.04 },
      { band: 'B11 SWIR1', wavelengthNm: 1610, healthy: 0.58, target: 0.69, waterOrShadow: 0.03 },
      { band: 'B12 SWIR2', wavelengthNm: 2190, healthy: 0.49, target: 0.61, waterOrShadow: 0.03 },
    ],
    timeSeriesLabel: 'Derived Crude Storage Volume',
    timeSeriesUnit: 'M bbl',
    timeSeries: [
      { date: 'Jul', primary: 21.4, baseline: 20.0, anomalyThreshold: 17.5 },
      { date: 'Aug', primary: 20.9, baseline: 20.1, anomalyThreshold: 17.5 },
      { date: 'Sep', primary: 20.2, baseline: 19.9, anomalyThreshold: 17.5 },
      { date: 'Oct', primary: 19.8, baseline: 19.8, anomalyThreshold: 17.5 },
      { date: 'Nov', primary: 19.1, baseline: 19.7, anomalyThreshold: 17.5 },
      { date: 'Dec', primary: 18.4, baseline: 19.6, anomalyThreshold: 17.5 },
    ],
    insarSeries: [
      { month: 'Jun', displacementMm: -0.3, coherence: 0.94 },
      { month: 'Jul', displacementMm: -0.6, coherence: 0.95 },
      { month: 'Aug', displacementMm: -0.8, coherence: 0.94 },
      { month: 'Sep', displacementMm: -1.0, coherence: 0.93 },
      { month: 'Oct', displacementMm: -1.2, coherence: 0.95 },
      { month: 'Nov', displacementMm: -1.4, coherence: 0.94 },
    ],
  },
  urban: {
    id: 'urban',
    name: 'Estuary Bridge & Coastal Infrastructure Corridor',
    shortName: 'Estuary Bridge Corridor',
    region: 'San Francisco Bay, USA',
    sector: 'Civil Infrastructure & InSAR',
    image: satUrbanInfra,
    imageAlt:
      'Vertical nadir satellite orthophoto of a coastal city with a suspension bridge over an estuary, highway interchange, container terminal, and large active construction excavation site',
    lat: 37.8044,
    lon: -122.2991,
    mgrs: '10S EG 61680 84250',
    areaKm2: 28.4,
    sensorStack: 'TerraSAR-X InSAR + Pléiades Neo (0.3m)',
    gsdMeters: 0.3,
    revisitHours: 11,
    cloudCoverPct: 5.0,
    t1Date: '2026-03-04',
    t2Date: '2026-12-02',
    defaultBand: 'sar',
    primaryMetricLabel: 'Peak Vertical Subsidence',
    primaryMetricValue: '-11.8',
    primaryMetricUnit: 'mm/yr',
    primaryDelta: 'Localized settlement near west approach earthworks',
    summary:
      'Persistent Scatterer Interferometry (PS-InSAR) across 26 TerraSAR-X orbital passes detects -11.8 mm/yr localized ground settlement along the reclaimed west bridge abutment adjacent to active foundation dewatering.',
    detections: [
      {
        id: 'DET-URB-01',
        label: 'West Basin Excavation & Fill',
        category: 'Earthwork Progress',
        confidence: 0.97,
        x: 19,
        y: 31,
        w: 38,
        h: 36,
        areaHa: 41.2,
        deltaMetric: '+218k m³ earth moved',
        severity: 'warning',
        notes: 'Stereo DSM differencing shows 4.2 m excavation cut along southern perimeter; dewatering pumps active.',
      },
      {
        id: 'DET-URB-02',
        label: 'Suspension Bridge Span & West Pier',
        category: 'InSAR Displacement',
        confidence: 0.95,
        x: 54,
        y: 45,
        w: 34,
        h: 10,
        deltaMetric: '-11.8 mm/yr at west pier',
        severity: 'critical',
        notes: 'Exceeds -8.0 mm/yr structural engineering alert threshold; geotechnical inspection dispatched.',
      },
      {
        id: 'DET-URB-03',
        label: 'North-South Highway Interchange',
        category: 'Thermal & Deck Stability',
        confidence: 0.93,
        x: 11,
        y: 60,
        w: 13,
        h: 36,
        deltaMetric: '-1.9 mm/yr (Nominal)',
        severity: 'nominal',
        notes: 'High scatterer coherence (0.94) confirms stable viaduct piers across seasonal thermal cycle.',
      },
      {
        id: 'DET-URB-04',
        label: 'East Estuary Container Quay',
        category: 'Port Expansion',
        confidence: 0.92,
        x: 76,
        y: 2,
        w: 19,
        h: 40,
        deltaMetric: '+2 new quay cranes',
        severity: 'nominal',
        notes: 'Berth apron resurfacing complete; zero shoreline liquefaction shift detected.',
      },
    ],
    spectralProfile: [
      { band: 'B2 Blue', wavelengthNm: 490, healthy: 0.14, target: 0.34, waterOrShadow: 0.05 },
      { band: 'B3 Green', wavelengthNm: 560, healthy: 0.17, target: 0.38, waterOrShadow: 0.06 },
      { band: 'B4 Red', wavelengthNm: 665, healthy: 0.15, target: 0.44, waterOrShadow: 0.04 },
      { band: 'B5 RedEdge', wavelengthNm: 705, healthy: 0.21, target: 0.45, waterOrShadow: 0.03 },
      { band: 'B8 NIR', wavelengthNm: 842, healthy: 0.39, target: 0.47, waterOrShadow: 0.02 },
      { band: 'B11 SWIR1', wavelengthNm: 1610, healthy: 0.24, target: 0.51, waterOrShadow: 0.01 },
      { band: 'B12 SWIR2', wavelengthNm: 2190, healthy: 0.18, target: 0.42, waterOrShadow: 0.01 },
    ],
    timeSeriesLabel: 'Cumulative West Pier Settlement',
    timeSeriesUnit: 'mm',
    timeSeries: [
      { date: 'Feb', primary: -1.4, baseline: -1.0, anomalyThreshold: -8.0 },
      { date: 'Apr', primary: -3.2, baseline: -1.6, anomalyThreshold: -8.0 },
      { date: 'Jun', primary: -5.6, baseline: -2.1, anomalyThreshold: -8.0 },
      { date: 'Aug', primary: -8.1, baseline: -2.5, anomalyThreshold: -8.0 },
      { date: 'Oct', primary: -10.3, baseline: -2.9, anomalyThreshold: -8.0 },
      { date: 'Dec', primary: -11.8, baseline: -3.2, anomalyThreshold: -8.0 },
    ],
    insarSeries: [
      { month: 'Jun', displacementMm: -5.6, coherence: 0.93 },
      { month: 'Jul', displacementMm: -6.9, coherence: 0.92 },
      { month: 'Aug', displacementMm: -8.1, coherence: 0.94 },
      { month: 'Sep', displacementMm: -9.4, coherence: 0.91 },
      { month: 'Oct', displacementMm: -10.3, coherence: 0.93 },
      { month: 'Nov', displacementMm: -11.8, coherence: 0.92 },
    ],
  },
};

export interface SatellitePass {
  id: string;
  satellite: string;
  operator: string;
  modality: 'Optical VHR' | 'Multispectral' | 'X-Band SAR' | 'Thermal IR';
  gsd: string;
  swathKm: number;
  offNadirDeg: number;
  cloudForecastPct: number;
  nextPassUtc: string;
  targetAoi: AoiId;
  orbitAltitudeKm: number;
  inclinationDeg: number;
  status: 'Scheduled' | 'Tasked' | 'Standby';
}

export const SATELLITE_PASSES: SatellitePass[] = [
  {
    id: 'PASS-WV3-409',
    satellite: 'WorldView-3',
    operator: 'Maxar / Vantor',
    modality: 'Optical VHR',
    gsd: '0.31 m',
    swathKm: 13.1,
    offNadirDeg: 11.4,
    cloudForecastPct: 4,
    nextPassUtc: '2026-12-09 17:42 UTC',
    targetAoi: 'energy',
    orbitAltitudeKm: 617,
    inclinationDeg: 97.9,
    status: 'Tasked',
  },
  {
    id: 'PASS-ICE-882',
    satellite: 'ICEYE-X28',
    operator: 'ICEYE',
    modality: 'X-Band SAR',
    gsd: '0.50 m',
    swathKm: 15.0,
    offNadirDeg: 28.5,
    cloudForecastPct: 68,
    nextPassUtc: '2026-12-09 18:15 UTC',
    targetAoi: 'indus',
    orbitAltitudeKm: 560,
    inclinationDeg: 97.6,
    status: 'Tasked',
  },
  {
    id: 'PASS-S2B-117',
    satellite: 'Sentinel-2B',
    operator: 'ESA Copernicus',
    modality: 'Multispectral',
    gsd: '10.0 m',
    swathKm: 290.0,
    offNadirDeg: 0.0,
    cloudForecastPct: 9,
    nextPassUtc: '2026-12-09 19:08 UTC',
    targetAoi: 'amazon',
    orbitAltitudeKm: 786,
    inclinationDeg: 98.6,
    status: 'Scheduled',
  },
  {
    id: 'PASS-CAP-514',
    satellite: 'Capella-12',
    operator: 'Capella Space',
    modality: 'X-Band SAR',
    gsd: '0.40 m',
    swathKm: 10.0,
    offNadirDeg: 31.2,
    cloudForecastPct: 19,
    nextPassUtc: '2026-12-09 20:24 UTC',
    targetAoi: 'port',
    orbitAltitudeKm: 525,
    inclinationDeg: 45.0,
    status: 'Scheduled',
  },
  {
    id: 'PASS-PLN-302',
    satellite: 'SkySat-19',
    operator: 'Planet Labs',
    modality: 'Optical VHR',
    gsd: '0.50 m',
    swathKm: 5.9,
    offNadirDeg: 14.8,
    cloudForecastPct: 6,
    nextPassUtc: '2026-12-09 21:50 UTC',
    targetAoi: 'urban',
    orbitAltitudeKm: 450,
    inclinationDeg: 53.0,
    status: 'Standby',
  },
  {
    id: 'PASS-L9-064',
    satellite: 'Landsat-9 TIRS-2',
    operator: 'USGS / NASA',
    modality: 'Thermal IR',
    gsd: '30.0 m',
    swathKm: 185.0,
    offNadirDeg: 0.0,
    cloudForecastPct: 2,
    nextPassUtc: '2026-12-10 01:12 UTC',
    targetAoi: 'energy',
    orbitAltitudeKm: 705,
    inclinationDeg: 98.2,
    status: 'Scheduled',
  },
];

export interface StacCatalogItem {
  id: string;
  collection: string;
  aoiId: AoiId;
  capturedAt: string;
  sensor: string;
  gsd: string;
  cloudPct: number;
  format: string;
  sizeMb: number;
  bands: string;
  ardReady: boolean;
}

export const STAC_CATALOG_ITEMS: StacCatalogItem[] = [
  {
    id: 'STAC-S2B-20261128-AMZ',
    collection: 'sentinel-2-l2a',
    aoiId: 'amazon',
    capturedAt: '2026-11-28 13:52 UTC',
    sensor: 'Sentinel-2B MSI',
    gsd: '10.0 m',
    cloudPct: 8.4,
    format: 'COG / GeoTIFF',
    sizeMb: 412,
    bands: '13-Band VNIR+SWIR',
    ardReady: true,
  },
  {
    id: 'STAC-WV3-20261208-PRT',
    collection: 'worldview-vhr-ard',
    aoiId: 'port',
    capturedAt: '2026-12-08 10:41 UTC',
    sensor: 'WorldView-3 Pan+MS',
    gsd: '0.31 m',
    cloudPct: 14.2,
    format: 'COG / Pansharpened',
    sizeMb: 1280,
    bands: '8-Band + Pan',
    ardReady: true,
  },
  {
    id: 'STAC-ICE-20260829-IND',
    collection: 'iceye-sar-stripmap',
    aoiId: 'indus',
    capturedAt: '2026-08-29 04:19 UTC',
    sensor: 'ICEYE-X28 X-SAR',
    gsd: '1.0 m',
    cloudPct: 0.0,
    format: 'COG / GRD VV+VH',
    sizeMb: 685,
    bands: 'X-Band 9.65 GHz',
    ardReady: true,
  },
  {
    id: 'STAC-WV3-20261206-ENG',
    collection: 'worldview-vhr-ard',
    aoiId: 'energy',
    capturedAt: '2026-12-06 16:58 UTC',
    sensor: 'WorldView-3',
    gsd: '0.31 m',
    cloudPct: 2.1,
    format: 'COG / Stereo Pair',
    sizeMb: 940,
    bands: 'RGB + NIR + Shadow',
    ardReady: true,
  },
  {
    id: 'STAC-TSX-20261202-URB',
    collection: 'terrasar-x-insar',
    aoiId: 'urban',
    capturedAt: '2026-12-02 06:05 UTC',
    sensor: 'TerraSAR-X',
    gsd: '1.2 m',
    cloudPct: 0.0,
    format: 'SLC Interferogram',
    sizeMb: 810,
    bands: 'X-Band Phase Coherent',
    ardReady: true,
  },
];

export interface SpatialRagPreset {
  id: string;
  query: string;
  aoiId: AoiId;
  bandMode: SpectralBandMode;
  executionMs: number;
  stacFilter: string;
  answerHeadline: string;
  answerBody: string;
  keyFindings: { metric: string; value: string }[];
  matchedTiles: {
    tileId: string;
    mgrs: string;
    encoder: string;
    similarity: number;
    dominantClass: string;
  }[];
}

export const SPATIAL_RAG_PRESETS: SpatialRagPreset[] = [
  {
    id: 'rag-amazon',
    query: 'Find all forest tiles with NDVI drop > 25% in Pará Corridor over the last 180 days',
    aoiId: 'amazon',
    bandMode: 'ndvi',
    executionMs: 142,
    stacFilter: "collection='sentinel-2-l2a' AND dNDVI < -0.25 AND cloud_cover < 15",
    answerHeadline: '342.6 ha of high-confidence canopy loss retrieved across 4 vector clusters',
    answerBody:
      'Semantic similarity search over 1,420 embedded 256×256 Sentinel-2 chips (Prithvi-EO 768-d vectors in FAISS HNSW) surfaced four contiguous deforestation fronts. The largest clearing (146.2 ha) breaches the eastern riparian setback and exhibits bare-soil SWIR-1 reflectance spikes confirmed by 50 cm SkySat.',
    keyFindings: [
      { metric: 'Total Cleared Area', value: '342.6 ha' },
      { metric: 'Peak dNDVI Drop', value: '-0.51' },
      { metric: 'New Logging Tracks', value: '4.8 km' },
      { metric: 'EUDR Risk Status', value: 'Non-Compliant' },
    ],
    matchedTiles: [
      { tileId: 'TILE-22M-0841', mgrs: '22M BU 448 701', encoder: 'Prithvi-EO-v2', similarity: 0.962, dominantClass: 'Fresh Clear-Cut' },
      { tileId: 'TILE-22M-0844', mgrs: '22M BU 454 706', encoder: 'Prithvi-EO-v2', similarity: 0.947, dominantClass: 'Riparian Breach' },
      { tileId: 'TILE-22M-0852', mgrs: '22M BU 451 698', encoder: 'Prithvi-EO-v2', similarity: 0.918, dominantClass: 'Logging Spur' },
    ],
  },
  {
    id: 'rag-port',
    query: 'Identify unflagged vessels > 180m in Europort channel with missing AIS pings',
    aoiId: 'port',
    bandMode: 'sar',
    executionMs: 118,
    stacFilter: "collection='iceye-sar-stripmap' AND vessel_loa_m > 180 AND ais_match = false",
    answerHeadline: '1 dark bulk carrier (235 m LOA) isolated in the eastern approach channel',
    answerBody:
      'Cross-referencing X-Band SAR bright-target detections against real-time terrestrial AIS streams isolated one 235 m vessel moving inbound at 8.4 knots without a broadcast MMSI for 42 minutes. Four berthed container vessels inside the main basin match registered IMO transponders.',
    keyFindings: [
      { metric: 'Dark Vessels Flagged', value: '1 vessel' },
      { metric: 'Estimated Hull Length', value: '235 m' },
      { metric: 'SAR Return Intensity', value: '+14.2 dB' },
      { metric: 'AIS Silence Window', value: '42 min' },
    ],
    matchedTiles: [
      { tileId: 'TILE-31U-1920', mgrs: '31U ET 748 562', encoder: 'Clay-v1.5-SAR', similarity: 0.974, dominantClass: 'Unmatched Hull + Wake' },
      { tileId: 'TILE-31U-1914', mgrs: '31U ET 742 563', encoder: 'Clay-v1.5-SAR', similarity: 0.892, dominantClass: 'Berthed Container' },
      { tileId: 'TILE-31U-1909', mgrs: '31U ET 739 565', encoder: 'Clay-v1.5-SAR', similarity: 0.861, dominantClass: 'Container Stack Block' },
    ],
  },
  {
    id: 'rag-indus',
    query: 'Calculate flooded agricultural acreage in Lower Indus Basin under monsoon cloud cover',
    aoiId: 'indus',
    bandMode: 'ndwi',
    executionMs: 164,
    stacFilter: "collection='iceye-sar-stripmap' AND sigma0_vv < -16.5 AND landcover='cropland'",
    answerHeadline: '1,840.5 ha of inundated farmland delineated through 62% cloud cover',
    answerBody:
      'Optical bands were 62% obscured during peak discharge, so the pipeline automatically switched to ICEYE X-Band SAR backscatter thresholding (<-16.5 dB) fused with clear-sky NDWI. Three flood pockets exceed the 500 ha parametric insurance trigger, while 412 residential structures remain on a dry pocket 1.2 km southwest.',
    keyFindings: [
      { metric: 'Inundated Cropland', value: '1,840.5 ha' },
      { metric: 'Surface Water Surge', value: '+44.7%' },
      { metric: 'Parametric Trigger', value: 'Activated (>500 ha)' },
      { metric: 'Nearby Structures', value: '412 buildings' },
    ],
    matchedTiles: [
      { tileId: 'TILE-42R-4410', mgrs: '42R UP 356 842', encoder: 'SatMAE-Flood', similarity: 0.968, dominantClass: 'Submerged Cotton/Rice' },
      { tileId: 'TILE-42R-4418', mgrs: '42R UP 360 838', encoder: 'SatMAE-Flood', similarity: 0.951, dominantClass: 'Canal Overflow' },
      { tileId: 'TILE-42R-4422', mgrs: '42R UP 364 840', encoder: 'SatMAE-Flood', similarity: 0.904, dominantClass: 'Saturated Levee Toe' },
    ],
  },
  {
    id: 'rag-energy',
    query: 'Estimate crude oil inventory shift across Permian floating-roof storage tanks',
    aoiId: 'energy',
    bandMode: 'rgb',
    executionMs: 129,
    stacFilter: "collection='worldview-vhr-ard' AND object_class='floating_roof_tank'",
    answerHeadline: '18.42M bbl estimated inventory (-1.78M bbl drawdown over 35 days)',
    answerBody:
      'Shadow-geometry mensuration across 48 tanks using solar azimuth (162.4°) and elevation (34.8°) shows internal roof shadows deepening most sharply in the Northwest Battery (average fill down to 64.2%). Export pump-house LWIR temperature is +4.8°C above seasonal baseline.',
    keyFindings: [
      { metric: 'Estimated Volume', value: '18.42M bbl' },
      { metric: '35-Day Drawdown', value: '-1.78M bbl' },
      { metric: 'Tanks Measured', value: '48 / 48' },
      { metric: 'Mensuration Error', value: '±2.4%' },
    ],
    matchedTiles: [
      { tileId: 'TILE-13R-7102', mgrs: '13R GN 595 351', encoder: 'VHR-TankNet', similarity: 0.981, dominantClass: 'NW Battery Drawdown' },
      { tileId: 'TILE-13R-7108', mgrs: '13R GN 601 351', encoder: 'VHR-TankNet', similarity: 0.946, dominantClass: 'NE Battery Nominal' },
      { tileId: 'TILE-13R-7115', mgrs: '13R GN 604 349', encoder: 'VHR-TankNet', similarity: 0.912, dominantClass: 'Pump Station Thermal' },
    ],
  },
];

export interface IndustryMission {
  id: string;
  sector: string;
  buyerPersonas: string;
  problemSolved: string;
  sensorStack: string;
  aoiId: AoiId;
  bandMode: SpectralBandMode;
  quantifiedOutcome: string;
  workflowSteps: string[];
}

export const INDUSTRY_MISSIONS: IndustryMission[] = [
  {
    id: 'defense-maritime',
    sector: 'Defense, Border & Maritime Domain Awareness',
    buyerPersonas: 'Maritime Security Commands, Coast Guards, National Geospatial Agencies',
    problemSolved:
      'Detects dark vessels switching off AIS transponders, illegal transshipments, border earthworks, and airfield force readiness regardless of cloud cover or night.',
    sensorStack: 'X-Band SAR (0.5m) + VHR Optical (0.3m) + RF / AIS Correlation',
    aoiId: 'port',
    bandMode: 'sar',
    quantifiedOutcome: '15-minute alert latency from satellite downlink to watchfloor brief',
    workflowSteps: [
      'Define maritime chokepoint or port AOI polygon',
      'Task high-revisit SAR + optical passes (up to 15x/day)',
      'Correlate SAR double-bounce hull returns against AIS feeds',
      'Dispatch GeoJSON dark-vessel alert to command console',
    ],
  },
  {
    id: 'agriculture-forestry',
    sector: 'Precision Agriculture, Forestry & Carbon MRV',
    buyerPersonas: 'Agribusinesses, Commodity Traders, Carbon Registries, EUDR Compliance Teams',
    problemSolved:
      'Monitors crop vigor, drought stress, harvest progression, and supply-chain deforestation compliance across millions of hectares without costly ground surveys.',
    sensorStack: 'Sentinel-2 Multispectral (10m) + PlanetScope Daily (3m) + SkySat Confirmation',
    aoiId: 'amazon',
    bandMode: 'ndvi',
    quantifiedOutcome: '94% reduction in field audit hours across 1.2M monitored hectares',
    workflowSteps: [
      'Ingest daily cloud-masked NIR, Red, and Red-Edge reflectance bands',
      'Compute rolling NDVI and EVI anomalies per farm or concession parcel',
      'Trigger 50 cm tasking automatically when canopy loss exceeds 2 hectares',
      'Export cryptographically dated GeoJSON compliance proof for EUDR audits',
    ],
  },
  {
    id: 'climate-insurance',
    sector: 'Climate Risk, Disaster Response & Parametric Insurance',
    buyerPersonas: 'Reinsurers, Parametric Underwriters, Emergency Management Agencies',
    problemSolved:
      'Maps floodwater extents through dense storm clouds and scores post-wildfire burn severity within hours to accelerate disaster relief and automate parametric payouts.',
    sensorStack: 'ICEYE Stripmap SAR (1m) + Sentinel-2 NDWI / dNBR + Building Footprints',
    aoiId: 'indus',
    bandMode: 'ndwi',
    quantifiedOutcome: '72-hour faster catastrophe claims settlement vs post-storm aerial flights',
    workflowSteps: [
      'Detect storm surge or flood forecast over insured river basin',
      'Acquire all-weather X-Band SAR pass penetrating monsoon cloud deck',
      'Intersect flood polygon mask with insured cropland and structure layers',
      'Generate verified payout trigger dossier and emergency routing map',
    ],
  },
  {
    id: 'energy-supply-chain',
    sector: 'Energy, Commodities & Global Supply Chain',
    buyerPersonas: 'Energy Traders, Pipeline Operators, Port Authorities, Hedge Funds',
    problemSolved:
      'Quantifies crude oil tank storage volumes via shadow mensuration, tracks port berth congestion, and detects unauthorized digging near high-pressure pipelines.',
    sensorStack: 'WorldView-3 (0.31m) + Thermal LWIR + Weekly Corridor Monitoring',
    aoiId: 'energy',
    bandMode: 'rgb',
    quantifiedOutcome: '±2.4% barrel volume accuracy 5 days ahead of public inventory reports',
    workflowSteps: [
      'Acquire high-sun-angle 30 cm optical imagery over tank farms and ports',
      'Measure floating-roof interior shadow arcs to derive physical fill levels',
      'Flag SWIR soil moisture or excavation activity along pipeline rights-of-way',
      'Stream structured time-series inventory metrics via REST API',
    ],
  },
  {
    id: 'infrastructure-insar',
    sector: 'Civil Infrastructure, Mining & Urban Subsidence',
    buyerPersonas: 'Transportation Departments, Dam Engineers, Geotechnical Consultants',
    problemSolved:
      'Measures millimeter-scale vertical ground deformation across bridges, tailings dams, rail corridors, and reclaimed urban shorelines before structural cracks appear.',
    sensorStack: 'TerraSAR-X Persistent Scatterer InSAR + Stereo 3D Digital Surface Models',
    aoiId: 'urban',
    bandMode: 'sar',
    quantifiedOutcome: '±1.5 mm vertical displacement precision across 25+ km² corridors',
    workflowSteps: [
      'Stack coherent interferometric SAR phase pairs over 6–12 months',
      'Extract persistent scatterers on bridge piers, viaducts, and embankments',
      'Flag acceleration beyond engineering threshold (e.g. -8 mm/yr)',
      'Deliver millimeter heatmap and excavation cut/fill volume report',
    ],
  },
];

export const PLATFORM_COMPARISON = [
  {
    capability: 'Data Ingestion & Storage',
    legacyGis: 'Manual GeoTIFF downloads to local desktop drives (GBs per scene)',
    visionTact: 'Cloud-native STAC catalog streaming Cloud-Optimized GeoTIFFs (COGs) on demand',
  },
  {
    capability: 'Weather & Cloud Resilience',
    legacyGis: 'Optical-only workflows stall for weeks under monsoon or winter cloud decks',
    visionTact: 'Automated Optical + X-Band SAR fusion ensures 24/7 all-weather observability',
  },
  {
    capability: 'Change Detection Speed',
    legacyGis: 'Analysts manually blink-compare before/after rasters over 5–10 days',
    visionTact: 'Automated OBIA, dNDVI/dNDWI, and Siamese vision alerts in under 15 minutes',
  },
  {
    capability: 'Discovery & Querying',
    legacyGis: 'Rigid bounding-box SQL queries requiring specialist GIS syntax',
    visionTact: 'FAISS 768-d tile embeddings enabling plain-language Spatial RAG retrieval',
  },
  {
    capability: 'Operational Delivery',
    legacyGis: 'Static PDF slide decks emailed days after physical changes occur',
    visionTact: 'Live GeoJSON webhooks, interactive APIs, and auditable provenance briefs',
  },
];

export const LANDING_FAQS = [
  {
    q: 'What is Geospatial Intelligence (GEOINT) and how does the pipeline actually work?',
    a: 'Geospatial Intelligence combines Earth observation satellite imagery (optical, multispectral, thermal, and Synthetic Aperture Radar) with vector map layers and AI models to monitor physical changes on Earth. In a modern cloud pipeline, raw satellite downlinks are orthorectified, atmospherically corrected into Analysis-Ready Data (ARD), indexed in a STAC catalog, analyzed for spectral shifts (NDVI/NDWI) or object counts, and embedded into a spatial vector store for instant querying.',
  },
  {
    q: 'Who needs a commercial geospatial intelligence platform?',
    a: 'Five operational teams rely on GEOINT daily: maritime and defense watchfloors tracking dark vessels; agribusiness and sustainability teams auditing crop health and EUDR deforestation rules; parametric insurers quantifying flood and wildfire extents immediately after storms; energy and logistics analysts measuring oil tank levels and port queues; and civil engineers tracking millimeter-scale InSAR subsidence on bridges and dams.',
  },
  {
    q: 'Why combine Synthetic Aperture Radar (SAR) with optical satellite imagery?',
    a: 'Optical sensors produce intuitive visual imagery down to 30 cm resolution and capture vegetation/water chemistry across Near-Infrared and Short-Wave Infrared bands, but cannot see through clouds, smoke, or night. Active SAR satellites transmit microwave pulses that penetrate clouds and darkness 24/7, enabling uninterrupted flood mapping, ship detection, and millimeter-scale InSAR deformation tracking.',
  },
  {
    q: 'How do spectral indices like NDVI, NDWI, and NBR expose invisible physical changes?',
    a: 'Materials reflect solar wavelengths differently. Healthy foliage absorbs red light and reflects near-infrared light, so NDVI = (NIR − Red) / (NIR + Red) reveals drought stress or illegal felling weeks before the naked eye sees it. NDWI isolates open surface water for flood mapping, while NBR contrasts NIR and SWIR-2 bands to quantify wildfire burn severity.',
  },
  {
    q: 'What is Spatial RAG (FAISS Vector Retrieval) over satellite imagery?',
    a: 'Rather than scanning thousands of square kilometers visually, foundation Earth-observation vision encoders convert 256×256 satellite chips into semantic vector embeddings stored in a FAISS index alongside MGRS coordinates and capture timestamps. Analysts can search in plain language—such as finding recent riverbank clearings or unflagged vessels—and immediately inspect the matched tiles and GeoJSON polygons.',
  },
  {
    q: 'Who created the VisionTact GeoInt concept and where is it hosted?',
    a: 'The VisionTact GeoInt geospatial intelligence concept was created and architected by Saqib Masood (saqibmasood.com), combining multi-sensor Earth observation with FAISS spatial retrieval. It is deployed as part of the VisionTact enterprise ecosystem (visiontact.com) at geoint.visiontact.com, with all rights reserved under VisionTact.',
  },
  {
    q: 'How can I explore the live VisionTact GeoInt workspace?',
    a: 'Click "Launch Console" in the header or hero section and sign in with the interactive demo credentials (demo@visiontact.com). Inside the platform, every module—from Mission Control and satellite tasking to spectral band math, ground distance mensuration, bi-temporal swipe comparisons, InSAR charts, and live GeoJSON API execution—is clickable and interactive.',
  },
];

export const GEOINT_GLOSSARY = [
  {
    term: 'Synthetic Aperture Radar (SAR)',
    formula: 'X-Band 9.65 GHz · σ⁰ (dB)',
    definition:
      'Active orbital radar that emits microwave pulses and measures ground backscatter through clouds, smoke, and darkness—critical for 24/7 flood delineation and maritime dark-vessel detection.',
  },
  {
    term: 'Interferometric SAR (InSAR)',
    formula: '±1.5 mm Vertical Precision',
    definition:
      'Compares radar phase differences across repeated satellite orbits to detect millimeter-scale ground subsidence on bridges, dams, pipelines, and reclaimed urban shorelines.',
  },
  {
    term: 'Normalized Difference Vegetation Index (NDVI)',
    formula: '(NIR − Red) / (NIR + Red)',
    definition:
      'Quantifies photosynthetic canopy health by contrasting near-infrared reflectance with red-band absorption, flagging crop stress and illegal deforestation weeks before visual decay.',
  },
  {
    term: 'Normalized Difference Water Index (NDWI)',
    formula: '(Green − NIR) / (Green + NIR)',
    definition:
      'Isolates open surface water from dry terrain and vegetation to measure monsoon inundation extents, coastal surges, and reservoir storage levels automatically.',
  },
  {
    term: 'STAC & Cloud-Optimized GeoTIFF (COG)',
    formula: 'STAC 1.0 · HTTP Range Reads',
    definition:
      'Open cloud-native geospatial standards that index satellite metadata and tile pyramids in object storage, allowing browsers and AI workers to stream pixels on demand.',
  },
  {
    term: 'Spatial RAG & FAISS Embeddings',
    formula: '256×256 Chips → 768-d Vectors',
    definition:
      'Foundation vision encoders embed multispectral and SAR tiles into a FAISS HNSW index linked to MGRS coordinates, enabling natural-language retrieval of physical anomalies.',
  },
];

