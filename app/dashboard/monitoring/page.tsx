"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { formatTemp, formatDateTime } from "@/lib/utils";
import {
  Thermometer,
  Droplets,
  Radio,
  MapPin,
  Battery,
  Wifi,
  DoorClosed,
  DoorOpen,
  Clock,
  Cpu,
  Truck,
  Activity,
  Play,
  Pause,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceArea,
  ReferenceLine,
} from "recharts";

export default function LiveMonitoringPage() {
  const {
    shipments,
    vehicles,
    devices,
    tempUnit,
    isLiveSimulationActive,
    toggleLiveSimulation,
    lastSimulatedTick,
  } = useGlacix();

  const [selectedShipmentId, setSelectedShipmentId] = useState<string>("SHP-801");
  const [selectedTimeRange, setSelectedTimeRange] = useState<"1h" | "6h" | "12h" | "24h">("24h");

  const currentShipment =
    shipments.find((s) => s.id === selectedShipmentId) || shipments[0];
  const currentVehicle = vehicles.find((v) => v.id === currentShipment.vehicleId);
  const currentDevice = devices.find((d) => d.id === currentShipment.deviceId);

  // Filter history based on time range
  const historyData = (() => {
    const raw = currentShipment.temperatureHistory;
    if (selectedTimeRange === "1h") return raw.slice(-4);
    if (selectedTimeRange === "6h") return raw.slice(-8);
    if (selectedTimeRange === "12h") return raw.slice(-14);
    return raw;
  })();

  const isCritical = currentShipment.tempStatus === "critical";
  const isWarning = currentShipment.tempStatus === "warning";

  return (
    <DashboardShell>
      {/* Header Bar with Simulation Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Live IoT Sensor Telemetry
            </h1>
            <DemoDataTag size="sm" text="STREAMING DEMO TELEMETRY" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time sensor telemetry ingested via MQTT / BLE beacon mesh.
          </p>
        </div>

        {/* Action Controls & Selectors */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Pause / Play Live Telemetry */}
          <Button
            variant={isLiveSimulationActive ? "secondary" : "outline"}
            size="sm"
            onClick={toggleLiveSimulation}
            className="font-mono text-xs"
          >
            {isLiveSimulationActive ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400 mr-1" />
                Pause Stream
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                Resume Stream
              </>
            )}
          </Button>

          {/* Shipment Select */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
            <Truck className="w-3.5 h-3.5 text-sky-400" />
            <select
              value={selectedShipmentId}
              onChange={(e) => setSelectedShipmentId(e.target.value)}
              className="bg-transparent text-xs text-slate-200 font-mono focus:outline-none"
            >
              {shipments.map((s) => (
                <option key={s.id} value={s.id} className="bg-slate-900">
                  {s.trackingNumber} ({s.vehicleNumber} - {s.cargoType})
                </option>
              ))}
            </select>
          </div>

          {/* Time range buttons */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            {(["1h", "6h", "12h", "24h"] as const).map((range) => (
              <button
                key={range}
                onClick={() => setSelectedTimeRange(range)}
                className={`px-2.5 py-1 text-xs font-mono rounded ${
                  selectedTimeRange === range
                    ? "bg-sky-500 text-white font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live IoT Sensor Metric Grid (8 Essential IoT Telemetry Points) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {/* 1. Temp */}
        <Card
          className={`p-3.5 ${
            isCritical
              ? "bg-rose-950/30 border-rose-500/40"
              : isWarning
              ? "bg-amber-950/30 border-amber-500/40"
              : "bg-slate-900/90"
          }`}
        >
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Thermometer className="w-3 h-3 text-sky-400" />
            CHAMBER TEMP
          </span>
          <p
            className={`text-xl font-bold font-mono mt-1 ${
              isCritical
                ? "text-rose-400"
                : isWarning
                ? "text-amber-400"
                : "text-emerald-400"
            }`}
          >
            {formatTemp(currentShipment.currentTemp, tempUnit)}
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            Band: {currentShipment.targetTempMin}° to {currentShipment.targetTempMax}°C
          </span>
        </Card>

        {/* 2. Humidity */}
        <Card className="p-3.5 bg-slate-900/90">
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Droplets className="w-3 h-3 text-cyan-400" />
            HUMIDITY
          </span>
          <p className="text-xl font-bold font-mono text-cyan-300 mt-1">
            {currentShipment.currentHumidity}%
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            Target: {currentShipment.targetHumidityMin}%-{currentShipment.targetHumidityMax}%
          </span>
        </Card>

        {/* 3. Door Seal Status */}
        <Card
          className={`p-3.5 ${
            currentShipment.doorOpen
              ? "bg-rose-950/30 border-rose-500/40"
              : "bg-slate-900/90"
          }`}
        >
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            {currentShipment.doorOpen ? (
              <DoorOpen className="w-3 h-3 text-rose-400" />
            ) : (
              <DoorClosed className="w-3 h-3 text-emerald-400" />
            )}
            DOOR SEAL
          </span>
          <p
            className={`text-base font-bold font-mono mt-1 ${
              currentShipment.doorOpen ? "text-rose-400" : "text-emerald-400"
            }`}
          >
            {currentShipment.doorOpen ? "BREACHED" : "SEALED"}
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            {currentShipment.doorOpen ? "Exceeds 8m max" : "Magnetic Latched"}
          </span>
        </Card>

        {/* 4. Battery Level */}
        <Card className="p-3.5 bg-slate-900/90">
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Battery className="w-3 h-3 text-emerald-400" />
            BATTERY
          </span>
          <p className="text-xl font-bold font-mono text-emerald-300 mt-1">
            {currentShipment.batteryPct}%
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            {currentDevice?.batteryVoltage || 3.8}V Li-Ion
          </span>
        </Card>

        {/* 5. Network Signal */}
        <Card className="p-3.5 bg-slate-900/90">
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Wifi className="w-3 h-3 text-sky-400" />
            SIGNAL
          </span>
          <p className="text-xl font-bold font-mono text-sky-300 mt-1">
            {currentShipment.networkSignalPct}%
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            {currentDevice?.networkType || "4G LTE-M"}
          </span>
        </Card>

        {/* 6. GPS Coordinates */}
        <Card className="p-3.5 bg-slate-900/90">
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-400" />
            COORDINATES
          </span>
          <p className="text-xs font-bold font-mono text-slate-200 mt-1 truncate">
            {currentShipment.latitude.toFixed(4)}, {currentShipment.longitude.toFixed(4)}
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            Speed: {currentShipment.currentSpeedKmH} km/h
          </span>
        </Card>

        {/* 7. Connectivity Status */}
        <Card className="p-3.5 bg-slate-900/90">
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Radio className="w-3 h-3 text-emerald-400" />
            LINK STATE
          </span>
          <p className="text-sm font-bold font-mono text-emerald-400 mt-1 uppercase flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {currentDevice?.networkStatus || "ONLINE"}
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            Sync: 15s cadence
          </span>
        </Card>

        {/* 8. Last Update Time */}
        <Card className="p-3.5 bg-slate-900/90">
          <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" />
            LAST UPDATE
          </span>
          <p className="text-xs font-bold font-mono text-slate-200 mt-1">
            {isLiveSimulationActive ? "Streaming" : "Paused"}
          </p>
          <span className="text-[10px] font-mono text-slate-500">
            {lastSimulatedTick.toLocaleTimeString()}
          </span>
        </Card>
      </div>

      {/* Primary Graphs Row: Temperature and Humidity dual telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Temperature History Chart */}
        <Card>
          <CardHeader className="py-3">
            <div>
              <CardTitle className="text-sm font-semibold">
                Temperature History ({selectedTimeRange})
              </CardTitle>
              <p className="text-xs text-slate-400">
                Regulatory cold-chain envelope: {currentShipment.targetTempMin}°C to{" "}
                {currentShipment.targetTempMax}°C
              </p>
            </div>
            <DemoDataTag size="xs" />
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={historyData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      fontSize: 12,
                    }}
                  />
                  <ReferenceArea
                    y1={currentShipment.targetTempMin}
                    y2={currentShipment.targetTempMax}
                    fill="#10b981"
                    fillOpacity={0.1}
                  />
                  <ReferenceLine
                    y={currentShipment.targetTempMax}
                    stroke="#ef4444"
                    strokeDasharray="3 3"
                  />
                  <ReferenceLine
                    y={currentShipment.targetTempMin}
                    stroke="#0284c7"
                    strokeDasharray="3 3"
                  />
                  <Area
                    type="monotone"
                    dataKey="temperature"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    fill="#38bdf8"
                    fillOpacity={0.2}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Humidity History Chart */}
        <Card>
          <CardHeader className="py-3">
            <div>
              <CardTitle className="text-sm font-semibold">
                Relative Humidity History ({selectedTimeRange})
              </CardTitle>
              <p className="text-xs text-slate-400">
                Nominal limit: {currentShipment.targetHumidityMin}% to{" "}
                {currentShipment.targetHumidityMax}% RH
              </p>
            </div>
            <DemoDataTag size="xs" />
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={historyData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      fontSize: 12,
                    }}
                  />
                  <ReferenceLine
                    y={currentShipment.targetHumidityMax}
                    stroke="#f59e0b"
                    strokeDasharray="3 3"
                    label={{
                      value: `Max ${currentShipment.targetHumidityMax}%`,
                      fill: "#f59e0b",
                      fontSize: 10,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="humidity"
                    stroke="#22d3ee"
                    strokeWidth={2}
                    fill="#22d3ee"
                    fillOpacity={0.15}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Device Health Information & Hardware Diagnostics */}
      <Card>
        <CardHeader className="py-3.5">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-400" />
            Device Health & Telemetry Diagnostic Dossier
          </CardTitle>
          <Badge
            variant={currentDevice?.deviceHealth === "healthy" ? "success" : "warning"}
            size="sm"
          >
            Hardware: {currentDevice?.deviceHealth || "Healthy"}
          </Badge>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5 text-xs font-mono">
            <span className="text-slate-400 font-bold block mb-2">IDENTIFICATION</span>
            <div className="flex justify-between">
              <span className="text-slate-500">Device ID:</span>
              <span className="text-white">{currentDevice?.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Serial No:</span>
              <span className="text-slate-300">{currentDevice?.serialNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Model:</span>
              <span className="text-sky-300">{currentDevice?.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Firmware:</span>
              <span className="text-slate-300">{currentDevice?.firmwareVersion}</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5 text-xs font-mono">
            <span className="text-slate-400 font-bold block mb-2">RF & CELLULAR METRICS</span>
            <div className="flex justify-between">
              <span className="text-slate-500">Bearer Protocol:</span>
              <span className="text-white">{currentDevice?.networkType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Signal RSSI:</span>
              <span className="text-slate-300">{currentDevice?.signalStrengthDbm} dBm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Sampling Cadence:</span>
              <span className="text-slate-300">{currentDevice?.samplingIntervalSeconds}s interval</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Internal HW Temp:</span>
              <span className="text-slate-300">{currentDevice?.hardwareTempC}°C</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5 text-xs font-mono">
            <span className="text-slate-400 font-bold block mb-2">CALIBRATION & COMPLIANCE</span>
            <div className="flex justify-between">
              <span className="text-slate-500">NIST Accuracy:</span>
              <span className="text-emerald-400">{currentDevice?.sensorAccuracy}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Calibration Valid:</span>
              <span className="text-slate-300">{currentDevice?.calibrationDueDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Assigned Asset:</span>
              <span className="text-sky-300">{currentShipment.vehicleNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Location Tag:</span>
              <span className="text-slate-300 truncate max-w-[150px]">
                {currentDevice?.currentLocation}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
