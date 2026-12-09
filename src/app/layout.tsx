import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://geoint.visiontact.com';
const parentOrgUrl = 'https://visiontact.com';
const creatorUrl = 'https://saqibmasood.com';

const pageTitle = 'VisionTact GeoInt – Geospatial Intelligence & Satellite AI';
const pageDescription =
  'Multi-sensor satellite change detection, SAR & NDVI spectral analysis, and FAISS spatial querying by VisionTact—architected from the GEOINT concept by Saqib Masood.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    'Geospatial Intelligence',
    'VisionTact GeoInt',
    'Saqib Masood Geospatial Intelligence',
    'geoint.visiontact.com',
    'GEOINT platform',
    'satellite change detection',
    'Synthetic Aperture Radar SAR',
    'NDVI vegetation analysis',
    'NDWI flood mapping',
    'InSAR ground subsidence',
    'STAC Cloud-Optimized GeoTIFF',
    'FAISS spatial RAG vector retrieval',
    'maritime dark vessel detection',
    'Earth observation AI',
  ],
  authors: [
    { name: 'Saqib Masood', url: creatorUrl },
    { name: 'VisionTact', url: parentOrgUrl },
  ],
  creator: 'Saqib Masood',
  publisher: 'VisionTact',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    siteName: 'VisionTact GeoInt',
    title: pageTitle,
    description: pageDescription,
    url: siteUrl,
    images: [
      {
        url: '/images/og-orbital-earth.jpg',
        width: 1280,
        height: 720,
        alt: 'Earth horizon from low-Earth orbit showing sunlit coastal river delta and cloud formations — VisionTact GeoInt',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/images/og-orbital-earth.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

const jsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${creatorUrl}/#person`,
      name: 'Saqib Masood',
      url: creatorUrl,
      jobTitle: 'Geospatial Intelligence & AI Systems Architect',
      description:
        'Creator of the VisionTact GeoInt geospatial intelligence concept combining multi-sensor Earth observation, automated change detection, and FAISS spatial vector retrieval.',
      affiliation: {
        '@id': `${parentOrgUrl}/#organization`,
      },
      sameAs: [creatorUrl, parentOrgUrl, siteUrl],
      knowsAbout: [
        'Geospatial Intelligence (GEOINT)',
        'Satellite Remote Sensing',
        'Synthetic Aperture Radar (SAR & InSAR)',
        'Multispectral Band Math (NDVI, NDWI, NBR)',
        'Object-Based Image Analysis (OBIA)',
        'FAISS Spatial Vector Retrieval (Spatial RAG)',
        'STAC & Cloud-Optimized GeoTIFF (COG)',
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${parentOrgUrl}/#organization`,
      name: 'VisionTact',
      url: parentOrgUrl,
      description:
        'Enterprise AI and geospatial intelligence technology organization operating VisionTact GeoInt at geoint.visiontact.com.',
      founder: {
        '@id': `${creatorUrl}/#person`,
      },
      sameAs: [parentOrgUrl, siteUrl, creatorUrl],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'VisionTact GeoInt',
      description: pageDescription,
      publisher: {
        '@id': `${parentOrgUrl}/#organization`,
      },
      creator: {
        '@id': `${creatorUrl}/#person`,
      },
      copyrightHolder: {
        '@id': `${parentOrgUrl}/#organization`,
      },
      copyrightYear: 2026,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#software`,
      name: 'VisionTact GeoInt',
      url: siteUrl,
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Geospatial Intelligence & Remote Sensing',
      operatingSystem: 'Web, Cloud API',
      description: pageDescription,
      author: {
        '@id': `${creatorUrl}/#person`,
      },
      creator: {
        '@id': `${creatorUrl}/#person`,
      },
      publisher: {
        '@id': `${parentOrgUrl}/#organization`,
      },
      copyrightHolder: {
        '@id': `${parentOrgUrl}/#organization`,
      },
      copyrightYear: 2026,
      featureList: [
        'Mission Control Overview and custom Area of Interest (AOI) portfolio builder',
        'Multi-constellation satellite tasking (Optical VHR, X-Band SAR, Multispectral)',
        'Interactive spectral band math (RGB, NDVI, NDWI, NBR, SAR) with ground distance mensuration',
        'Bi-temporal automated change detection, OBIA object counting, and InSAR millimeter-scale subsidence tracking',
        'FAISS 768-d spatial vector embedding search and natural-language GEOINT querying',
        'STAC, Cloud-Optimized GeoTIFF (COG), and live REST GeoJSON API delivery',
      ],
      audience: {
        '@type': 'Audience',
        audienceType:
          'Defense & Maritime Analysts, Precision Agriculture Teams, Climate Insurers, Energy & Infrastructure Operators',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        description: 'Interactive demonstration environment hosted at geoint.visiontact.com',
      },
    },
    {
      '@type': 'HowTo',
      '@id': `${siteUrl}/#howto`,
      name: 'How Modern Cloud-Native Geospatial Intelligence (GEOINT) Works',
      description:
        'Five-stage operational workflow converting raw Low-Earth Orbit satellite passes into verified ground intelligence.',
      author: {
        '@id': `${creatorUrl}/#person`,
      },
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Multi-Sensor Tasking & STAC Ingest',
          text: 'Task optical VHR, multispectral, and all-weather X-Band SAR passes and stream Cloud-Optimized GeoTIFFs into a STAC 1.0 catalog.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'ARD Calibration & Spectral Band Math',
          text: 'Orthorectify terrain, correct atmospheric scattering, mask clouds, and compute NDVI, NDWI, NBR, and SAR backscatter grids.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Automated GeoAI Change Detection & InSAR',
          text: 'Run bi-temporal comparison, Object-Based Image Analysis (OBIA), and Persistent Scatterer InSAR to measure physical shifts.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'FAISS Spatial Vector Embeddings & RAG',
          text: 'Encode 256x256 satellite chips into 768-dimensional semantic vectors indexed in FAISS for natural-language spatial retrieval.',
        },
        {
          '@type': 'HowToStep',
          position: 5,
          name: 'Operational Alerts & GeoJSON Delivery',
          text: 'Arm persistent AOI watch rules and deliver auditable GeoJSON, CSV telemetry, and executive intelligence briefs.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Geospatial Intelligence (GEOINT) and how does it work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Geospatial Intelligence (GEOINT) fuses Earth observation imagery (optical satellites, Synthetic Aperture Radar, thermal sensors) with geographic vector data and AI analytics to monitor physical activity on Earth. A modern pipeline ingests Cloud-Optimized GeoTIFFs into a STAC catalog, applies atmospheric and geometric corrections, computes spectral indices like NDVI and NDWI, runs automated change detection, and indexes tile embeddings for natural-language spatial querying.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who uses commercial geospatial intelligence platforms?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Five primary sectors rely on commercial GEOINT: defense and maritime security (dark-vessel tracking, border watch), precision agriculture and forestry (NDVI yield forecasting, EUDR deforestation audits), insurance and disaster response (post-flood SAR mapping, wildfire burn scars), energy and supply chains (floating-roof crude tank inventories, port congestion), and civil infrastructure (InSAR bridge, dam, and pipeline subsidence monitoring).',
          },
        },
        {
          '@type': 'Question',
          name: 'Why is Synthetic Aperture Radar (SAR) combined with optical satellite imagery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Optical satellites deliver intuitive true-color and multispectral imagery down to 30 cm resolution but are blocked by clouds, smoke, and darkness. Active SAR satellites emit microwave pulses that penetrate cloud cover and operate 24/7, enabling uninterrupted flood mapping, maritime vessel detection, and millimeter-scale InSAR ground movement measurement.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does spectral indexing like NDVI and NDWI detect physical change?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Healthy vegetation strongly reflects Near-Infrared (NIR) light and absorbs Red light, so NDVI = (NIR - Red) / (NIR + Red) quantifies biomass health and flags deforestation or drought stress early. NDWI = (Green - NIR) / (Green + NIR) isolates open surface water to measure reservoir drawdown or monsoon flood inundation automatically.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is Spatial RAG and how do vector embeddings work on satellite tiles?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Foundation Earth-observation encoders convert 256x256 satellite image chips into dense semantic vector embeddings stored in a vector index such as FAISS alongside bounding-box coordinates and timestamps. Analysts can query in plain language to retrieve matching terrain changes, anomalies, or historical analogs across thousands of square kilometers in milliseconds.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who created the VisionTact GeoInt concept and where is it hosted?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The VisionTact GeoInt geospatial intelligence concept was created and architected by Saqib Masood (saqibmasood.com) and is operated under the VisionTact platform ecosystem (visiontact.com) on the dedicated subdomain geoint.visiontact.com, with all rights reserved under VisionTact.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#FAFBFC] text-slate-900 selection:bg-cyan-500/20 selection:text-cyan-950">
        {children}
      </body>
    </html>
  );
}
