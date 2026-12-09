# VisionTact GeoInt

Interactive Geospatial Intelligence (GEOINT) platform hosted at [geoint.visiontact.com](https://geoint.visiontact.com), architected from the geospatial intelligence concept created by [Saqib Masood](https://saqibmasood.com) and operated under [VisionTact](https://visiontact.com).

## Tech Stack

- **Runtime**: Node.js 22 LTS (also supports Node.js 20.9+)
- **Framework**: Next.js 16 (App Router, Server Components, Route Handlers)
- **UI & Language**: React 19, TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations & Icons**: `motion` (`motion/react`), `lucide-react`
- **Data Visualization**: `recharts` (spectral reflectance, time-series trajectories, InSAR deformation)
- **SEO & GEO**: Server-Side Rendered HTML, Schema.org JSON-LD (`Person`, `Organization`, `WebSite`, `SoftwareApplication`, `HowTo`, `FAQPage`), `/llms.txt`, `/robots.txt`, `/sitemap.xml`
- **Authentication**: HMAC-SHA256 signed session tokens with HttpOnly cookies and Bearer verification

## Hosting on Hostinger (Node.js 22 / 20)

1. Connect this repository in **Hostinger hPanel → Websites → Node.js Web App** for subdomain `geoint.visiontact.com`.
2. Select **Node.js 22 (Recommended)** or **Node.js 20 (≥ 20.9)**.
3. Configure commands:
   - **Install command**: `npm install`
   - **Build command**: `npm run build`
   - **Start command**: `npm run start` (`next start -H 0.0.0.0`, automatically binds to Hostinger's injected `PORT`)
4. Set environment variables in Hostinger hPanel:
   - `APP_URL=https://geoint.visiontact.com`
   - `SESSION_SECRET=<generate-a-long-random-string>`

## Demo Access

- **URL**: `/login`
- **Email**: `demo@visiontact.com`
- **Password**: `test@123456`

---

© 2026 VisionTact. All rights reserved.
