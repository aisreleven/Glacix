"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Vehicle } from "@/types";
import { formatTemp } from "@/lib/utils";
import {
  Truck,
  Navigation,
  PauseCircle,
  AlertTriangle,
  Phone,
  Thermometer,
  Droplets,
  Fuel,
  Compass,
  MapPin,
  X,
  Crosshair,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import { ShipmentDetailModal } from "@/components/shipments/ShipmentDetailModal";

export default function FleetTrackingPage() {
  const { vehicles, shipments, tempUnit } = useGlacix();

  const [filter, setFilter] = useState<"all" | "moving" | "stopped" | "alert">("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(vehicles[0]);
  const [viewRegion, setViewRegion] = useState<"eu" | "na">("eu");
  const [inspectShipmentId, setInspectShipmentId] = useState<string | null>(null);

  // Filtered vehicles
  const filteredVehicles = vehicles.filter((v) => {
    if (filter === "moving") return v.status === "moving";
    if (filter === "stopped") return v.status === "stopped";
    if (filter === "alert") return v.hasActiveAlert;
    return true;
  });

  const selectedShipment = shipments.find(
    (s) => s.id === selectedVehicle?.currentShipmentId
  );

  const inspectedShipmentObj = shipments.find((s) => s.id === inspectShipmentId);

  // Map coordinates projection for simulated interactive vector map
  // European Corridor: Lat 40 to 60, Lon -10 to 25
  // North American Corridor: Lat 32 to 50, Lon -125 to -70
  const getMapPosition = (v: Vehicle) => {
    if (viewRegion === "eu") {
      // Bounds: lon -10 to 25 (range 35), lat 40 to 60 (range 20)
      const x = ((v.longitude - -10) / 35) * 100;
      const y = ((60 - v.latitude) / 20) * 100;
      return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
    } else {
      // Bounds: lon -125 to -70 (range 55), lat 32 to 50 (range 18)
      const x = ((v.longitude - -125) / 55) * 100;
      const y = ((50 - v.latitude) / 18) * 100;
      return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
    }
  };

  const currentRegionVehicles = filteredVehicles.filter((v) => {
    if (viewRegion === "eu") return v.longitude > -15 && v.longitude < 35;
    return v.longitude <= -70 && v.longitude >= -130;
  });

  return (
    <DashboardShell>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Fleet Telematics & Geographic Tracking
            </h1>
            <DemoDataTag size="sm" text="SIMULATED GPS CORRIDOR" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Global reefer fleet positioning, speed telemetry, and thermal status.
          </p>
        </div>

        {/* Region Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            <button
              onClick={() => setViewRegion("eu")}
              className={`px-3 py-1.5 text-xs font-mono rounded ${
                viewRegion === "eu"
                  ? "bg-sky-500 text-white font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              European Corridor ({vehicles.filter((v) => v.longitude > -15).length})
            </button>
            <button
              onClick={() => setViewRegion("na")}
              className={`px-3 py-1.5 text-xs font-mono rounded ${
                viewRegion === "na"
                  ? "bg-sky-500 text-white font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              North America ({vehicles.filter((v) => v.longitude <= -70).length})
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
              filter === "all"
                ? "bg-slate-800 text-white font-bold border border-slate-700"
                : "text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
            }`}
          >
            All Trucks ({vehicles.length})
          </button>
          <button
            onClick={() => setFilter("moving")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5 ${
              filter === "moving"
                ? "bg-emerald-950 text-emerald-300 font-bold border border-emerald-500/40"
                : "text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
            }`}
          >
            <Navigation className="w-3 h-3 text-emerald-400" />
            Moving ({vehicles.filter((v) => v.status === "moving").length})
          </button>
          <button
            onClick={() => setFilter("stopped")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5 ${
              filter === "stopped"
                ? "bg-sky-950 text-sky-300 font-bold border border-sky-500/40"
                : "text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
            }`}
          >
            <PauseCircle className="w-3 h-3 text-sky-400" />
            Stopped ({vehicles.filter((v) => v.status === "stopped").length})
          </button>
          <button
            onClick={() => setFilter("alert")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5 ${
              filter === "alert"
                ? "bg-rose-950 text-rose-300 font-bold border border-rose-500/40"
                : "text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
            }`}
          >
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            With Alerts ({vehicles.filter((v) => v.hasActiveAlert).length})
          </button>
        </div>

        <span className="text-xs font-mono text-slate-400 hidden sm:inline">
          Showing {currentRegionVehicles.length} vehicles in {viewRegion.toUpperCase()} corridor
        </span>
      </div>

      {/* Main Map + Side Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Interactive Simulated Vector Map (col-span 2) */}
        <Card className="col-span-1 lg:col-span-2 relative overflow-hidden h-[540px] sm:h-[600px] border-slate-800 bg-[#070b14] flex flex-col">
          {/* Map Top Bar Controls */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-300 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-lg backdrop-blur shadow flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              GLACIX VECTOR RADAR: {viewRegion === "eu" ? "EUROPE CENTRAL" : "NORTH AMERICA"}
            </span>
            <DemoDataTag size="xs" text="SIMULATED MAP" />
          </div>

          <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-lg p-1 backdrop-blur">
            <button
              onClick={() => alert("Simulated zoom in")}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => alert("Simulated zoom out")}
              className="p-1 text-slate-400 hover:text-white rounded"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          {/* SVG Map Canvas with corridor grids and highways */}
          <div className="relative w-full h-full flex-1">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              style={{ background: "radial-gradient(ellipse at center, #0c1527 0%, #060913 100%)" }}
            >
              {/* Coordinate Grid lines */}
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#141e33" strokeWidth="0.8" />
                </pattern>
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1000" height="600" fill="url(#grid)" />

              {/* Major Highway Corridors Representation */}
              {viewRegion === "eu" ? (
                <g stroke="#1e2d4a" strokeWidth="2" strokeDasharray="4 4" fill="none">
                  {/* North-South corridor: Amsterdam -> Frankfurt -> Zurich -> Milan */}
                  <path d="M 450,150 Q 520,280 500,420" />
                  {/* West-East: Paris -> Frankfurt -> Berlin -> Warsaw */}
                  <path d="M 280,320 Q 520,280 720,200" />
                  {/* Nordics corridor */}
                  <path d="M 580,70 L 640,180" />
                  {/* Southwest: Paris -> Lyon -> Madrid */}
                  <path d="M 280,320 L 220,510" />
                </g>
              ) : (
                <g stroke="#1e2d4a" strokeWidth="2" strokeDasharray="4 4" fill="none">
                  {/* I-80 Coast to Coast Corridor */}
                  <path d="M 120,380 Q 450,300 850,260" />
                  {/* I-5 West Coast Corridor */}
                  <path d="M 120,120 L 140,500" />
                  {/* I-95 East Coast Corridor */}
                  <path d="M 880,180 L 820,520" />
                </g>
              )}

              {/* Major city / corridor hubs */}
              {viewRegion === "eu" ? (
                <g fill="#475569" fontSize="10" fontFamily="monospace">
                  <circle cx="450" cy="150" r="3" fill="#38bdf8" />
                  <text x="460" y="153">Amsterdam Hub</text>

                  <circle cx="520" cy="280" r="3" fill="#38bdf8" />
                  <text x="530" y="283">Frankfurt Hub</text>

                  <circle cx="280" cy="320" r="3" fill="#38bdf8" />
                  <text x="210" y="323">Paris Rungis</text>

                  <circle cx="500" cy="420" r="3" fill="#38bdf8" />
                  <text x="510" y="423">Milan Corridor</text>

                  <circle cx="640" cy="110" r="3" fill="#38bdf8" />
                  <text x="650" y="113">Stockholm</text>
                </g>
              ) : (
                <g fill="#475569" fontSize="10" fontFamily="monospace">
                  <circle cx="120" cy="160" r="3" fill="#38bdf8" />
                  <text x="130" y="163">Seattle Port</text>

                  <circle cx="130" cy="380" r="3" fill="#38bdf8" />
                  <text x="140" y="383">Bay Area Biotech</text>

                  <circle cx="580" cy="280" r="3" fill="#38bdf8" />
                  <text x="590" y="283">Chicago Intermodal</text>

                  <circle cx="880" cy="250" r="3" fill="#38bdf8" />
                  <text x="810" y="253">Boston / NY Hub</text>
                </g>
              )}
            </svg>

            {/* Interactive HTML Truck Markers overlay */}
            {currentRegionVehicles.map((truck) => {
              const pos = getMapPosition(truck);
              const isSelected = selectedVehicle?.id === truck.id;

              return (
                <div
                  key={truck.id}
                  onClick={() => setSelectedVehicle(truck)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
                >
                  {/* Ping pulse ring */}
                  {truck.hasActiveAlert ? (
                    <span className="absolute -inset-2 rounded-full bg-rose-500/40 animate-ping" />
                  ) : truck.status === "moving" ? (
                    <span className="absolute -inset-1 rounded-full bg-emerald-400/30 animate-pulse" />
                  ) : null}

                  {/* Vehicle icon marker */}
                  <div
                    className={`relative p-2 rounded-xl flex items-center justify-center shadow-2xl transition-all duration-200 ${
                      isSelected
                        ? "bg-sky-500 text-white ring-4 ring-sky-500/40 scale-110"
                        : truck.hasActiveAlert
                        ? "bg-rose-600 text-white ring-2 ring-rose-400"
                        : truck.status === "moving"
                        ? "bg-emerald-600 text-white hover:scale-105"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                  </div>

                  {/* Marker label pill */}
                  <div
                    className={`mt-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap shadow-md pointer-events-none transition-all ${
                      isSelected
                        ? "bg-sky-500 text-white"
                        : "bg-slate-900/90 text-slate-200 border border-slate-700 group-hover:bg-slate-800"
                    }`}
                  >
                    {truck.vehicleNumber}
                    <span
                      className={`ml-1 ${
                        truck.hasActiveAlert ? "text-rose-400" : "text-emerald-400"
                      }`}
                    >
                      {truck.temperature > 0 ? `+${truck.temperature}` : truck.temperature}°C
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map Footer legend */}
          <div className="p-3 bg-navy-950/90 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Moving Reefer
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" /> Stopped / Dock
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" /> Thermal
                Alert Active
              </span>
            </div>
            <span>Click any marker to inspect telemetry</span>
          </div>
        </Card>

        {/* Selected Vehicle Information Panel (col-span 1) */}
        <Card className="col-span-1 flex flex-col justify-between">
          {selectedVehicle ? (
            <div>
              <CardHeader className="py-3.5">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-sky-500/20 text-sky-400">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-semibold">
                      {selectedVehicle.vehicleNumber}
                    </CardTitle>
                    <p className="text-[11px] text-slate-400">{selectedVehicle.model}</p>
                  </div>
                </div>
                <Badge
                  variant={
                    selectedVehicle.hasActiveAlert
                      ? "danger"
                      : selectedVehicle.status === "moving"
                      ? "success"
                      : "neutral"
                  }
                  size="sm"
                  dot={selectedVehicle.status === "moving"}
                >
                  {selectedVehicle.hasActiveAlert
                    ? "Alert Triggered"
                    : selectedVehicle.status.toUpperCase()}
                </Badge>
              </CardHeader>

              <CardContent className="space-y-4 pt-3">
                {/* Location & Speed Strip */}
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-2">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {selectedVehicle.locationName}
                      </p>
                      <p className="text-[10px] font-mono text-slate-400">
                        GPS: {selectedVehicle.latitude.toFixed(4)},{" "}
                        {selectedVehicle.longitude.toFixed(4)} • Heading:{" "}
                        {selectedVehicle.heading}°
                      </p>
                    </div>
                  </div>
                </div>

                {/* Core Live Telemetry Grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Thermometer className="w-3.5 h-3.5 text-sky-400" />
                      REEFER TEMP
                    </span>
                    <p
                      className={`text-lg font-bold font-mono mt-1 ${
                        selectedVehicle.hasActiveAlert ? "text-rose-400" : "text-emerald-400"
                      }`}
                    >
                      {formatTemp(selectedVehicle.temperature, tempUnit)}
                    </p>
                    <span className="text-[10px] font-mono text-slate-500">
                      Reefer: {selectedVehicle.reeferStatus.toUpperCase()}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                      HUMIDITY
                    </span>
                    <p className="text-lg font-bold font-mono text-cyan-300 mt-1">
                      {selectedVehicle.humidity}%
                    </p>
                    <span className="text-[10px] font-mono text-slate-500">Relative RH</span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                      ROAD SPEED
                    </span>
                    <p className="text-lg font-bold font-mono text-white mt-1">
                      {selectedVehicle.currentSpeedKmH}{" "}
                      <span className="text-xs font-normal text-slate-400">km/h</span>
                    </p>
                    <span className="text-[10px] font-mono text-slate-500">
                      {selectedVehicle.status === "moving" ? "Cruising" : "Stationary"}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Fuel className="w-3.5 h-3.5 text-amber-400" />
                      DIESEL / BATTERY
                    </span>
                    <p className="text-lg font-bold font-mono text-amber-300 mt-1">
                      {selectedVehicle.fuelPct}%
                    </p>
                    <span className="text-[10px] font-mono text-slate-500">Autonomy 18+ hrs</span>
                  </div>
                </div>

                {/* Assigned Active Shipment Details */}
                {selectedShipment ? (
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-300 font-mono">
                        Active Cargo Manifest
                      </span>
                      <button
                        onClick={() => setInspectShipmentId(selectedShipment.id)}
                        className="text-[11px] font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1"
                      >
                        Inspect Dossier <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Code:</span>
                        <span className="font-mono font-bold text-white">
                          {selectedShipment.trackingNumber}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Cargo:</span>
                        <span className="text-slate-200">{selectedShipment.cargoType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Client:</span>
                        <span className="text-slate-200">{selectedShipment.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Destination:</span>
                        <span className="text-slate-200 truncate max-w-[150px]">
                          {selectedShipment.destination}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-400 text-center">
                    Vehicle currently staged for dispatch. No cargo assigned.
                  </div>
                )}

                {/* Driver Contact & Dispatch Info */}
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400">ASSIGNED DRIVER</span>
                    <p className="text-xs font-semibold text-white">
                      {selectedVehicle.driverName}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400">
                      {selectedVehicle.driverPhone}
                    </p>
                  </div>
                  <a
                    href={`tel:${selectedVehicle.driverPhone}`}
                    className="p-2 rounded-lg bg-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-white transition-colors"
                    title="Direct Dispatch Call"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </CardContent>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              Select a vehicle marker on the map to view telematics.
            </div>
          )}
        </Card>
      </div>

      {/* Shipment Modal Inspection */}
      {inspectedShipmentObj && (
        <ShipmentDetailModal
          shipment={inspectedShipmentObj}
          onClose={() => setInspectShipmentId(null)}
        />
      )}
    </DashboardShell>
  );
}
