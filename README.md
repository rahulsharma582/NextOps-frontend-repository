<div align="center">

# NextOps Industrial Operations Console
### React • TypeScript • Vite • NGINX • Operational Visualization

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20UI-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Docker](https://img.shields.io/badge/Docker-Multi--stage-2496ED?logo=docker&logoColor=white)](https://docs.docker.com/)
[![NGINX](https://img.shields.io/badge/NGINX-Web%20Serving-009639?logo=nginx&logoColor=white)](https://nginx.org/)

**A web-based operations console concept for industrial asset visibility, telemetry trends and plant operations workflows.**

</div>

---

## Product overview

NextOps is a React and TypeScript single-page application organized around industrial operations experiences: fleet and asset views, alarms, trends, plant schematics, maps, thermal visualization and an AI copilot interface.

The repository contains the frontend application and its container build. Backend APIs and AI services are configured as external integration endpoints; this repository does not itself implement those services.

## Reference architecture

```mermaid
flowchart LR
  USER[Operations User] --> WEB[NGINX / React SPA]
  WEB --> API[Operations API]
  WEB --> AI[Copilot API]
  API --> DATA[(Telemetry / Asset Data)]
  AI --> MODEL[Approved AI Service]
  WEB --> MAP[Map / Geospatial UI]
  WEB --> CHART[Trends / KPI Visualization]
```

## Functional areas

| Area | UI capability represented in source |
|---|---|
| Operations overview | Dashboard and KPI components |
| Asset management | Asset registry and hierarchy views |
| Alarms and events | Alarm and alert panels |
| Telemetry | Live and historical trend components |
| Plant visualization | Plant schematic and digital-twin components |
| Thermal monitoring | Thermal asset and camera components |
| Geography | Region and map widgets |
| AI-assisted operations | Industrial copilot interface |
| Export and sharing | Report/image and share-link utilities |

These are frontend capabilities; availability and correctness of live data depend on compatible API services.

## Technology stack

- React 19 and TypeScript
- Vite build tooling
- React Router
- Tailwind CSS
- Recharts for data visualization
- Three.js / React Three Fiber for 3D experiences
- Leaflet / React Leaflet for map views
- NGINX for static production serving
- Docker multi-stage image build

## Repository layout

The application is located under `nextops-dashboard-main/nextops-dashboard-main/`.

```text
nextops-dashboard-main/nextops-dashboard-main/
├── src/
│   ├── components/       # Operations widgets and page components
│   ├── config/api.ts     # API endpoint configuration
│   ├── types/            # TypeScript domain types
│   ├── utils/            # Shared utilities
│   ├── App.tsx
│   └── main.tsx
├── public/               # Static assets
├── Dockerfile
├── nginx.conf
├── package.json
└── package-lock.json
```

## Local development

Prerequisites: Node.js 22.12+ and npm compatible with the committed lock file.

```bash
cd nextops-dashboard-main/nextops-dashboard-main
npm ci
npm run dev
```

Use the Vite URL printed by the development server.

## Quality checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## API configuration

The central API configuration is in `src/config/api.ts`.

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Operations API base URL |
| `VITE_COPILOT_API_BASE_URL` | Copilot API base URL |

Vite variables are embedded into the browser bundle and are **not secrets**. Never put API keys, passwords, private tokens or privileged credentials in `VITE_*` variables. Enforce authentication and authorization in the backend services.

Configure trusted origins, TLS, API gateway policies, request timeouts and appropriate error handling in the services that back this UI.

## Container workflow

From the application directory:

```bash
docker build -t nextops-operations-console:local .
docker run --rm -p 8080:80 nextops-operations-console:local
```

Open `http://localhost:8080`.

The Dockerfile currently builds the SPA and serves its static output with NGINX. Verify the NGINX routing, cache headers, security headers, non-root runtime and image vulnerability scan before using the image in production.

## Production-readiness checklist

- [ ] Run `npm ci`, lint and production build on a clean CI runner.
- [ ] Add automated component and end-to-end tests for critical operator journeys.
- [ ] Confirm every UI route handles loading, empty, error and offline states.
- [ ] Integrate APIs through authenticated, authorized service endpoints.
- [ ] Validate role-based access and audit requirements with backend owners.
- [ ] Remove hard-coded environment-specific service URLs from production defaults.
- [ ] Add CSP and other security headers; review third-party browser dependencies.
- [ ] Build and scan a minimal, non-root container image.
- [ ] Add SBOM, provenance and immutable image promotion.
- [ ] Configure CDN/Ingress TLS, monitoring, frontend error telemetry and rollback.
- [ ] Conduct accessibility, browser compatibility and performance testing.

## Project maturity

**Classification:** Advanced frontend application / industrial operations console reference.  
**Not yet evidenced:** connected production APIs, identity provider integration, end-to-end tests, security assessment, performance baseline or production deployment.

## Maintainer

[rahulsharma582](https://github.com/rahulsharma582) · Frontend Engineering · Cloud-Native Operations UI


## CI verification note

The GitHub Actions workflow runs dependency installation, lint reporting, the production Vite build and a Docker image build. The current legacy UI lint step is advisory because the existing source reports React Hooks/compiler and TypeScript lint findings; it remains visible in CI and should be remediated incrementally. The latest CI run completed the production build and Docker image build successfully. This repository remains the frontend tier; backend and database services are separate projects/integrations.
