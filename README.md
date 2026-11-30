# GLACIX Control Tower
> **Tagline:** Beyond Cold. Beyond Limits.  
> **Platform:** Enterprise Cold-Chain Telemetry, Hardware Monitoring & AI Risk Intelligence

---

## 1. Overview

**GLACIX Control Tower** is a production-grade SaaS dashboard designed for refrigerated logistics fleets, biopharmaceutical distributors, clinical trial managers, and cold-storage operators. It unifies high-frequency IoT sensor telemetry, GPS fleet positioning, shipment custody tracking, automated excursion alarms, and simulated predictive AI risk modeling.

---

## 2. Key Pages & Capabilities

| Page | Route | Description |
|---|---|---|
| **Overview** | `/dashboard` or `/` | High-level executive KPI cards, live telemetry strip, 24h temperature band trend chart with reference limits, fleet utilization status, recent shipments, active alerts and top AI risk alerts. |
| **Live Monitoring** | `/dashboard/monitoring` | Real-time IoT sensor telemetry console (temperature, humidity, door seal state, battery %, network RSSI, GPS coordinates, MQTT stream cadence). Features live telemetry simulation with pause/play. |
| **Fleet Tracking** | `/dashboard/fleet` | Interactive vector map of European and North American transit corridors. Displays moving/stopped/alerted reefer trucks with real-time telematics, driver dispatch details and cargo manifests. |
| **Shipments** | `/dashboard/shipments` | Full cold-chain custody manifest table. Features search, multi-parameter filtering, sorting, pagination, full modal dossiers with 24h thermal curves, and a functional **Create Shipment** modal. |
| **Devices** | `/dashboard/devices` | Management for 25 GLACIX IoT hardware nodes across 6 hardware models (*GLACIX Go Portable, Go Fixed, Anchor, Probe, Lite, Alert*). Shows battery levels, firmware, signal dBm, calibration dates. |
| **AI Intelligence** | `/dashboard/intelligence` | Predictive risk center with simulated anomaly detection (door breach thermal rise, compressor cycling failure, humidity creep, route delays). Includes health breakdowns and clear demo disclaimers. |
| **Alerts** | `/dashboard/alerts` | Centralized incident command center. Filter by critical/warning/info, search, and perform interactive **Acknowledge** and **Resolve** workflows that persist to state. |
| **Reports** | `/dashboard/reports` | Temperature compliance analytics by cargo profile, excursion root-cause breakdown, historical fleet volume trends, and a functional **CSV Export** for local data download. |
| **Settings** | `/dashboard/settings` | Configure soft warning and critical excursion temperature/humidity limits, door timeout triggers, organization profile, dispatcher identity, °C/°F units, and reset to demo defaults. |

---

## 3. Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5 (Strict Mode)
- **Styling:** Tailwind CSS with custom GLACIX enterprise industrial IoT theme
- **Icons:** Lucide React
- **Data Visualization:** Recharts (ComposedChart, Area, Line, Bar, Pie)
- **State Management:** React Context (`GlacixContext`) with persistent `localStorage` support

---

## 4. Visual Design System

- **Sidebar Surface:** Midnight Navy (`#0A0F1D` / `#060913`)
- **Dashboard Surface:** Deep Slate Navy (`#0F172A` / `#1E293B`)
- **Primary Brand Accent:** Ice-Blue (`#0EA5E9` / `#38BDF8`)
- **Secondary Highlights:** Subtle Cyan (`#06B6D4` / `#22D3EE`)
- **Status Indicators:**
  - Optimal / Healthy: Emerald (`#10B981`)
  - Warning / Attention: Amber (`#F59E0B`)
  - Critical Excursion: Rose / Red (`#EF4444`)
- **Compliance Tagging:** Explicit `[DEMO DATA]` badges indicating synthetic telemetry.

---

## 5. Development & Running

### Starting Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production
```bash
npm run build
npm start
```

---

## 6. Future Backend Integration Guide

This frontend has been structured to connect directly to:
1. **FastAPI Backend:** All models in `types/index.ts` map directly to Pydantic schemas (`Shipment`, `Vehicle`, `Device`, `Alert`, `AIInsight`).
2. **PostgreSQL Database:** Database tables can match the exact relational structure established in `lib/mock-data/index.ts`.
3. **MQTT Telemetry Ingestion:** The live telemetry ticker in `GlacixContext.tsx` can be swapped with a real MQTT WebSocket client (e.g. via `paho-mqtt` or `@glideapps/mqtt`) subscribing to `glacix/telemetry/+/readings`.
