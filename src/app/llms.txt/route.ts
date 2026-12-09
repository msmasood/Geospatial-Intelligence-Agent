import { NextResponse } from 'next/server';

const LLMS_TXT = `# VisionTact GeoInt — Geospatial Intelligence & Satellite AI Platform

> VisionTact GeoInt (https://geoint.visiontact.com) is an interactive Geospatial Intelligence (GEOINT) platform owned by VisionTact (https://visiontact.com) and architected from the geospatial intelligence concept created by Saqib Masood (https://saqibmasood.com). It fuses multi-sensor satellite imagery (Optical VHR, Multispectral, X-Band SAR), spectral band analysis (NDVI, NDWI, NBR), automated bi-temporal change detection, InSAR subsidence tracking, and FAISS-indexed spatial vector querying into a single cloud-native console.

## Authorship, Ownership & Canonical Links
- **Platform Subdomain**: https://geoint.visiontact.com
- **Parent Organization & Rights Holder**: VisionTact — https://visiontact.com (All rights reserved under VisionTact)
- **Concept Owner & Systems Architect**: Saqib Masood — https://saqibmasood.com

## What Is Geospatial Intelligence (GEOINT)?
Geospatial Intelligence combines Earth observation imagery, geographic information systems (GIS), and automated machine learning to turn raw orbital data into verified physical-world decisions. Rather than waiting weeks for manual desktop raster inspection, cloud-native GEOINT pipelines ingest Cloud-Optimized GeoTIFFs (COGs) indexed via STAC (SpatioTemporal Asset Catalog), execute radiometric and atmospheric correction, extract semantic objects and spectral shifts, and expose structured GeoJSON alerts and natural-language spatial retrieval.

## Core Technical Glossary
- **SAR (Synthetic Aperture Radar)**: Active microwave imaging (X-Band 9.65 GHz) that penetrates cloud cover, smoke, and darkness for 24/7 flood mapping and maritime dark-vessel detection.
- **InSAR (Interferometric SAR)**: Radar phase-difference interferometry measuring millimeter-scale (±1.5 mm) vertical ground subsidence on bridges, dams, pipelines, and urban shorelines.
- **NDVI (Normalized Difference Vegetation Index)**: \`(NIR - Red) / (NIR + Red)\` quantifying photosynthetic biomass vitality, crop drought stress, and illegal deforestation.
- **NDWI (Normalized Difference Water Index)**: \`(Green - NIR) / (Green + NIR)\` isolating open surface water to measure monsoon flood inundation and reservoir drawdown.
- **NBR (Normalized Burn Ratio)**: \`(NIR - SWIR2) / (NIR + SWIR2)\` evaluating wildfire burn scars and bare-earth excavation contrast.
- **STAC & COG**: Open cloud-native geospatial standards (SpatioTemporal Asset Catalog + Cloud-Optimized GeoTIFF) enabling instant HTTP range streaming of imagery pyramids without full downloads.
- **Spatial RAG (FAISS Vector Retrieval)**: Encoding 256x256 satellite chips into 768-dimensional semantic vectors indexed in FAISS HNSW alongside MGRS coordinates for plain-language anomaly retrieval.

## Who Uses VisionTact GeoInt?
- **Defense & Maritime Security**: Persistent dark-vessel detection combining X-Band SAR with AIS transponder correlation, border change alerts, and port readiness monitoring.
- **Precision Agriculture & Forestry**: Daily NDVI and Red-Edge biomass tracking, crop yield forecasting, irrigation stress mapping, and EUDR deforestation verification.
- **Climate Risk & Parametric Insurance**: All-weather SAR flood inundation delineation, dNBR wildfire burn-scar quantification, and rapid post-catastrophe structural damage triage.
- **Energy, Commodities & Supply Chains**: Shadow-length floating-roof crude tank inventory estimation, container terminal throughput monitoring, and InSAR pipeline corridor stability.
- **Civil Infrastructure & Urban Planning**: Millimeter-scale interferometric SAR (InSAR) displacement monitoring for bridges, dams, transit corridors, and excavation zones.

## Interactive Platform Modules (7 Modules · 20 Sub-Modules)
1. **Mission Control**: Global AOI operations summary and custom AOI polygon portfolio builder.
2. **Constellation & Tasking**: Live LEO revisit schedules (WorldView-3, ICEYE SAR, Sentinel-2B, Capella-12, SkySat, Landsat-9), AOI tasking builder, and STAC COG archive catalog.
3. **Spectral Imagery Lab**: True-color RGB, NDVI, NDWI, NBR, and X-Band SAR modes, calibrated ground distance mensuration, 7-band pixel spectral signature profiler, and 5-stage ARD preprocessing simulator.
4. **Change Detection & GeoAI**: Bi-temporal split-swipe T1/T2 imagery comparison, Object-Based Image Analysis (OBIA) ledgers, and InSAR millimeter-scale displacement charts.
5. **Spatial Vector & Query Agent**: Natural-language FAISS Spatial RAG, 256x256 satellite chip embedding grid inspector, and live REST GeoJSON API playground.
6. **Industry Missions**: Sector playbooks for Defense/Maritime, Agriculture/Forestry, Climate/Insurance, Energy/Supply Chain, and Civil Infrastructure.
7. **Briefs & Governance**: Automated AOI watch rules, downloadable GeoJSON/CSV/Markdown executive briefs, and 5-layer system provenance architecture.

## Key Routes
- \`https://geoint.visiontact.com/\`: SEO & GEO optimized landing page detailing GEOINT architecture, sector playbooks, technical glossary, comparison matrix, concept authorship by Saqib Masood, and FAQ.
- \`https://geoint.visiontact.com/login\`: Authenticated access portal for the interactive VisionTact GeoInt workspace.
- \`https://geoint.visiontact.com/api/geospatial/run\`: Live JSON geospatial endpoint returning GeoJSON FeatureCollection telemetry.

---
© 2026 VisionTact (https://visiontact.com). Concept owned by Saqib Masood (https://saqibmasood.com). All rights reserved under VisionTact.
`;

export async function GET() {
  return new NextResponse(LLMS_TXT, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
