import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AOI_SCENARIOS,
  GEOINT_GLOSSARY,
  HERO_IMAGE,
  INDUSTRY_MISSIONS,
  PLATFORM_COMPARISON,
} from '@/lib/geoint-data';
import {
  InteractiveFaqList,
  PipelineInteractiveExplorer,
} from '@/components/LandingInteractive';

const HERO_METRICS = [
  {
    value: '0.31 m',
    label: 'VHR Optical Ground Resolution',
    context: 'WorldView-3 & SkySat pansharpened tasking',
  },
  {
    value: '24/7',
    label: 'All-Weather X-Band SAR',
    context: 'Cloud-penetrating flood & maritime detection',
  },
  {
    value: '< 15 min',
    label: 'Downlink to Spatial Alert',
    context: 'Automated OBIA, dNDVI & dark-vessel triage',
  },
  {
    value: '768-d',
    label: 'FAISS Spatial Tile Vectors',
    context: 'Natural-language RAG over satellite archives',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFC] text-slate-900">
      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FAFBFC]/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            VisionTact
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#architecture"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#industries"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Industries
            </a>
            <a
              href="#comparison"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Comparison
            </a>
            <a
              href="#origin"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Concept Origin
            </a>
            <a
              href="#faq"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="shrink-0">
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-slate-950 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600"
            >
              Launch Console
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Section 1: Hero Proposition with Single Dominant Orbital Focal Carrier */}
        <section className="relative bg-[#070B12] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-cyan-400 mb-4">
                    Geospatial Intelligence · geoint.visiontact.com
                  </p>
                  <h1 className="font-display font-bold tracking-tight text-white text-balance leading-[1.08] text-[clamp(2.25rem,4.1vw,3.65rem)]">
                    Turn orbital satellite data into verified ground decisions.
                  </h1>
                  <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                    Built by{' '}
                    <a
                      href="https://visiontact.com"
                      target="_blank"
                      rel="noopener"
                      className="text-white underline decoration-slate-500 hover:decoration-cyan-400 underline-offset-4 transition-colors"
                    >
                      VisionTact
                    </a>{' '}
                    from the geospatial intelligence concept pioneered by{' '}
                    <a
                      href="https://saqibmasood.com"
                      target="_blank"
                      rel="noopener"
                      className="text-white underline decoration-slate-500 hover:decoration-cyan-400 underline-offset-4 transition-colors"
                    >
                      Saqib Masood
                    </a>
                    , VisionTact GeoInt fuses optical, multispectral, and Synthetic Aperture
                    Radar imagery with automated change detection and FAISS spatial querying
                    for defense, agriculture, climate insurance, energy, and civil
                    infrastructure teams.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    <span>Explore Interactive Demo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#architecture"
                    className="text-sm font-medium text-slate-300 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    See how GEOINT works
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <Image
                    src={HERO_IMAGE}
                    alt="Low-Earth orbit view of sunlit coastal river delta, mountain ridges, and atmospheric horizon — VisionTact GeoInt"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B12]/85 via-[#070B12]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-xs font-mono text-slate-200">
                    <div>
                      <div className="text-cyan-300 font-medium">
                        Orbital Swath Telemetry
                      </div>
                      <div className="text-slate-300 mt-0.5">
                        Optical VHR · Multispectral VNIR/SWIR · X-Band SAR
                      </div>
                    </div>
                    <div className="text-right tabular-nums text-slate-300 shrink-0">
                      ALT 560–786 km
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Quantified Metrics Row Below Hero Split */}
            <div className="mt-14 pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {HERO_METRICS.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-slate-200">
                    {item.label}
                  </div>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    {item.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Mechanism — How Modern Geospatial Intelligence Actually Works */}
        <section id="architecture" className="py-20 lg:py-24 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-12">
              <p className="text-sm font-medium text-cyan-700 mb-2">
                End-to-End GEOINT Pipeline
              </p>
              <h2 className="font-display font-bold tracking-tight text-slate-950 text-3xl sm:text-4xl text-balance">
                How geospatial intelligence turns raw orbital passes into operational answers
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Legacy GIS required analysts to download multi-gigabyte rasters and visually
                compare before-and-after files by hand. Modern cloud-native GEOINT automates
                every step from satellite tasking to semantic spatial retrieval. Click each
                stage below to inspect the mechanism.
              </p>
            </div>

            <PipelineInteractiveExplorer />

            {/* Structured Semantic Glossary (<dl>) for SEO Featured Snippets & GEO Citation */}
            <div className="mt-16 pt-14 border-t border-slate-200">
              <div className="max-w-2xl mb-8">
                <p className="text-sm font-medium text-cyan-700 mb-1.5">
                  Remote Sensing &amp; GeoAI Reference
                </p>
                <h3 className="font-display font-bold text-2xl text-slate-950 tracking-tight">
                  Core geospatial intelligence concepts explained
                </h3>
              </div>

              <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                {GEOINT_GLOSSARY.map((item) => (
                  <div key={item.term} className="pt-4 border-t border-slate-200">
                    <dt className="font-display font-bold text-base text-slate-950">
                      {item.term}
                    </dt>
                    <div className="mt-1 font-mono text-xs text-cyan-800">
                      {item.formula}
                    </div>
                    <dd className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Section 3: Who Uses GEOINT — Real Sector Proof & Quantified Outcomes */}
        <section id="industries" className="py-20 lg:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-cyan-700 mb-2">
                  Who Uses Geospatial Intelligence
                </p>
                <h2 className="font-display font-bold tracking-tight text-slate-950 text-3xl sm:text-4xl text-balance">
                  Five industries making physical-world decisions from orbit
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
                Every sector below is pre-loaded as a clickable scenario inside the
                VisionTact interactive console with real orthophotos, detections, and
                spectral curves.
              </p>
            </div>

            {/* Asymmetric Bento Grid — Marquee spans + Zero-Pill Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
              {INDUSTRY_MISSIONS.map((mission, idx) => {
                const scenario = AOI_SCENARIOS[mission.aoiId];
                const colSpan = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
                return (
                  <article
                    key={mission.id}
                    className={`${colSpan} flex flex-col rounded-xl overflow-hidden border border-slate-200 bg-[#FAFBFC]`}
                  >
                    <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                      <Image
                        src={scenario.image}
                        alt={scenario.imageAlt}
                        fill
                        sizes={
                          idx < 2
                            ? '(max-width: 768px) 100vw, 50vw'
                            : '(max-width: 768px) 100vw, 33vw'
                        }
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-200">
                        <span className="truncate">{scenario.shortName}</span>
                        <span className="tabular-nums shrink-0 ml-2 text-cyan-300">
                          {scenario.gsdMeters} m GSD
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="text-xs text-slate-500 mb-2">
                          <span>{scenario.region}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{mission.sensorStack.split('+')[0].trim()}</span>
                        </div>
                        <h3 className="font-display font-bold text-lg text-slate-950 leading-snug">
                          {mission.sector}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {mission.problemSolved}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-200 space-y-2">
                        <div className="text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">Teams: </span>
                          {mission.buyerPersonas}
                        </div>
                        <div className="font-mono text-xs font-medium text-cyan-800">
                          {mission.quantifiedOutcome}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: GEO-Optimized Comparison Matrix */}
        <section id="comparison" className="py-20 lg:py-24 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-10">
              <p className="text-sm font-medium text-cyan-700 mb-2">
                Architectural Comparison
              </p>
              <h2 className="font-display font-bold tracking-tight text-slate-950 text-3xl sm:text-4xl text-balance">
                Cloud-native GeoAI vs. legacy desktop GIS workflows
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                A side-by-side breakdown of why enterprise teams are replacing manual raster
                processing with continuous, multi-sensor spatial intelligence platforms.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="py-4 px-5 text-xs font-semibold text-slate-600 w-1/4">
                      Operational Dimension
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold text-slate-600 w-3/8">
                      Legacy Desktop GIS
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold text-slate-950 w-3/8">
                      VisionTact GeoInt Platform
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {PLATFORM_COMPARISON.map((row) => (
                    <tr key={row.capability} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-5 font-semibold text-slate-900 align-top">
                        {row.capability}
                      </td>
                      <td className="py-4 px-5 text-slate-600 align-top leading-relaxed">
                        {row.legacyGis}
                      </td>
                      <td className="py-4 px-5 text-slate-900 font-medium align-top leading-relaxed">
                        {row.visionTact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 5: Concept Origin, Authorship & Ecosystem Backlinks (Saqib Masood & VisionTact) */}
        <section id="origin" className="py-20 lg:py-24 bg-[#0B1220] text-slate-100 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-sm font-medium text-cyan-400">
                  Concept Ownership &amp; Platform Provenance
                </p>
                <h2 className="font-display font-bold tracking-tight text-white text-3xl sm:text-4xl text-balance">
                  Architected by Saqib Masood. Engineered for operational scale at VisionTact.
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  The Geospatial Intelligence Agent concept originated in the applied AI and
                  remote sensing work of{' '}
                  <a
                    href="https://saqibmasood.com"
                    target="_blank"
                    rel="noopener"
                    className="text-cyan-300 font-medium hover:text-cyan-200 underline underline-offset-4"
                  >
                    Saqib Masood
                  </a>
                  —designed to bridge the gap between raw PyTorch satellite computer vision,
                  FAISS vector retrieval, and intuitive geospatial workflows for real-world
                  analysts.
                </p>
                <p className="text-base text-slate-300 leading-relaxed">
                  Today, that blueprint powers{' '}
                  <a
                    href="https://geoint.visiontact.com"
                    className="text-white font-medium hover:text-cyan-300 underline decoration-slate-600 underline-offset-4"
                  >
                    geoint.visiontact.com
                  </a>{' '}
                  inside the broader{' '}
                  <a
                    href="https://visiontact.com"
                    target="_blank"
                    rel="noopener"
                    className="text-cyan-300 font-medium hover:text-cyan-200 underline underline-offset-4"
                  >
                    VisionTact
                  </a>{' '}
                  intelligence ecosystem—combining multi-constellation Earth observation,
                  spectral band math, InSAR deformation tracking, and spatial RAG into a
                  single browser-native workspace.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <a
                  href="https://saqibmasood.com"
                  target="_blank"
                  rel="noopener"
                  className="group rounded-xl border border-slate-800 bg-[#070B12] p-6 hover:border-cyan-500/60 transition-colors block"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-cyan-400">
                      saqibmasood.com
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-2">
                    Saqib Masood — Concept Creator &amp; Portfolio
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Explore Saqib Masood&apos;s AI architecture research, geospatial
                    intelligence initiatives, and engineering portfolio.
                  </p>
                </a>

                <a
                  href="https://visiontact.com"
                  target="_blank"
                  rel="noopener"
                  className="group rounded-xl border border-slate-800 bg-[#070B12] p-6 hover:border-cyan-500/60 transition-colors block"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-cyan-400">
                      visiontact.com · geoint.visiontact.com
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-2">
                    VisionTact — Enterprise Platform Suite
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Discover VisionTact&apos;s enterprise AI systems, custom deployments,
                    and dedicated geospatial intelligence hosting.
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Technical & GEO Frequently Asked Questions */}
        <section id="faq" className="py-20 lg:py-24 bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-cyan-700 mb-2">
                Geospatial Intelligence Reference
              </p>
              <h2 className="font-display font-bold tracking-tight text-slate-950 text-3xl sm:text-4xl text-balance">
                Frequently asked questions about GEOINT, SAR, NDVI, and Spatial RAG
              </h2>
            </div>

            <InteractiveFaqList />

            {/* Final Conversion Band */}
            <div className="mt-16 rounded-xl bg-[#0B1220] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
              <div className="max-w-xl">
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-balance">
                  Step inside the interactive geospatial intelligence console
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Test satellite tasking, measure ground spans, switch between RGB, NDVI,
                  NDWI, NBR, and SAR modes, drag the bi-temporal change swipe, and query
                  FAISS tile embeddings with demo access.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Sign In to Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Authoritative Footer with Ecosystem Backlinks & VisionTact Rights Notice */}
      <footer className="bg-[#FAFBFC] py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200 text-sm">
            <div className="md:col-span-5 space-y-2.5">
              <div className="font-display font-bold text-base text-slate-950">
                VisionTact GeoInt
              </div>
              <p className="text-slate-600 leading-relaxed max-w-md">
                Cloud-native geospatial intelligence platform for multi-sensor Earth
                observation, spectral analytics, and FAISS spatial retrieval at{' '}
                <a
                  href="https://geoint.visiontact.com"
                  className="font-mono text-xs text-slate-900 underline underline-offset-2 hover:text-cyan-700"
                >
                  geoint.visiontact.com
                </a>
                .
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <div className="font-semibold text-xs text-slate-900">
                Ecosystem &amp; Attribution
              </div>
              <ul className="space-y-1.5 text-slate-600 text-xs">
                <li>
                  <a
                    href="https://visiontact.com"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-slate-950 underline-offset-2 hover:underline"
                  >
                    VisionTact (visiontact.com)
                  </a>
                </li>
                <li>
                  <a
                    href="https://geoint.visiontact.com"
                    className="hover:text-slate-950 underline-offset-2 hover:underline"
                  >
                    GeoInt Subdomain (geoint.visiontact.com)
                  </a>
                </li>
                <li>
                  <a
                    href="https://saqibmasood.com"
                    target="_blank"
                    rel="noopener"
                    className="hover:text-slate-950 underline-offset-2 hover:underline"
                  >
                    Concept by Saqib Masood (saqibmasood.com)
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2">
              <div className="font-semibold text-xs text-slate-900">
                Platform &amp; AI Indexing Routes
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-mono text-slate-600">
                <li>
                  <Link href="/login" className="hover:text-slate-950 transition-colors">
                    /login
                  </Link>
                </li>
                <li>
                  <a href="/llms.txt" className="hover:text-slate-950 transition-colors">
                    /llms.txt
                  </a>
                </li>
                <li>
                  <a href="/sitemap.xml" className="hover:text-slate-950 transition-colors">
                    /sitemap.xml
                  </a>
                </li>
                <li>
                  <a href="/robots.txt" className="hover:text-slate-950 transition-colors">
                    /robots.txt
                  </a>
                </li>
                <li>
                  <a href="/run" className="hover:text-slate-950 transition-colors">
                    /run
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <div>© 2026 VisionTact. All rights reserved.</div>
            <div>
              Geospatial Intelligence Concept by{' '}
              <a
                href="https://saqibmasood.com"
                target="_blank"
                rel="noopener"
                className="text-slate-700 font-medium hover:text-slate-950 underline underline-offset-2"
              >
                Saqib Masood
              </a>{' '}
              · Operated under{' '}
              <a
                href="https://visiontact.com"
                target="_blank"
                rel="noopener"
                className="text-slate-700 font-medium hover:text-slate-950 underline underline-offset-2"
              >
                VisionTact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
