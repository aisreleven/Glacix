"use client";

import React, { useState } from "react";
import {
  Thermometer,
  Droplets,
  Truck,
  Cpu,
  MapPin,
  Calendar,
  AlertTriangle,
  Clock,
  Battery,
  Wifi,
  BrainCircuit,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { Shipment } from "@/types";
import { useGlacix } from "@/lib/context/GlacixContext";
import { formatTemp, formatDateTime } from "@/lib/utils";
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

interface ShipmentDetailModalProps {
  shipment: Shipment;
  onClose: () => void;
}

export function ShipmentDetailModal({ shipment, onClose }: ShipmentDetailModalProps) {
  const { tempUnit, vehicles, devices, alerts, aiInsights } = useGlacix();
  const [activeTab, setActiveTab] = useState<"overview" | "thermal" | "timeline" | "ai">(
    "overview"
  );

  const vehicle = vehicles.find((v) => v.id === shipment.vehicleId);
  const device = devices.find((d) => d.id === shipment.deviceId);
  const shipmentAlerts = alerts.filter((a) => a.shipmentId === shipment.id);
  const shipmentInsight = aiInsights.find((i) => i.shipmentId === shipment.id);

  const targetMin = shipment.targetTempMin;
  const targetMax = shipment.targetTempMax;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={`Shipment Dossier — ${shipment.trackingNumber}`}
      description={`${shipment.cargoType} • Customer: ${shipment.customerName}`}
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Top Status & Metrics Banner */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <span className="text-[11px] font-mono text-slate-400">Current Temp</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Thermometer
                className={`w-4 h-4 ${
                  shipment.tempStatus === "critical"
                    ? "text-rose-400"
                    : shipment.tempStatus === "warning"
                    ? "text-amber-400"
                    : "text-emerald-400"
                }`}
              />
              <span
                className={`text-xl font-bold font-mono ${
                  shipment.tempStatus === "critical"
                    ? "text-rose-400"
                    : shipment.tempStatus === "warning"
                    ? "text-amber-400"
                    : "text-emerald-400"
                }`}
              >
                {formatTemp(shipment.currentTemp, tempUnit)}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              Target: {targetMin}° to {targetMax}°C
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono text-slate-400">Humidity</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Droplets className="w-4 h-4 text-cyan-400" />
              <span className="text-xl font-bold font-mono text-white">
                {shipment.currentHumidity}%
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              Envelope: {shipment.targetHumidityMin}%-{shipment.targetHumidityMax}%
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono text-slate-400">AI Risk Score</span>
            <div className="flex items-center gap-1.5 mt-1">
              <BrainCircuit
                className={`w-4 h-4 ${
                  shipment.riskScore > 70
                    ? "text-rose-400"
                    : shipment.riskScore > 40
                    ? "text-amber-400"
                    : "text-emerald-400"
                }`}
              />
              <span className="text-xl font-bold font-mono text-white">
                {shipment.riskScore}
                <span className="text-xs text-slate-500">/100</span>
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase text-slate-400">
              {shipment.riskLevel} Risk
            </span>
          </div>

          <div>
            <span className="text-[11px] font-mono text-slate-400">Telemetry Status</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-bold font-mono text-white uppercase">
                {shipment.status.replace("_", " ")}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              {shipment.completedDistanceKm} / {shipment.totalDistanceKm} km
            </span>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-1 border-b border-slate-800 pb-2">
          {(
            [
              { id: "overview", label: "Route & Hardware" },
              { id: "thermal", label: "Thermal History (24h)" },
              { id: "timeline", label: `Timeline Events (${shipment.events.length})` },
              { id: "ai", label: "AI Risk Analysis" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                activeTab === tab.id
                  ? "bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Overview, Route & Hardware */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Route Cards */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <h4 className="text-xs font-semibold text-slate-300 mb-3 font-mono uppercase tracking-wider">
                Transit Corridor & Waypoints
              </h4>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400">ORIGIN</span>
                  <p className="text-xs font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    {shipment.origin}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    Departed: {formatDateTime(shipment.departureTime)}
                  </p>
                </div>

                <div className="flex-1 px-4 flex flex-col items-center">
                  <span className="text-[10px] font-mono text-slate-500">
                    {shipment.totalDistanceKm} km corridor
                  </span>
                  <div className="w-full h-1 bg-slate-800 rounded-full my-1 relative overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full"
                      style={{
                        width: `${Math.round(
                          (shipment.completedDistanceKm / shipment.totalDistanceKm) * 100
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-sky-400 font-bold">
                    {Math.round(
                      (shipment.completedDistanceKm / shipment.totalDistanceKm) * 100
                    )}
                    % Completed
                  </span>
                </div>

                <div className="space-y-1 text-right">
                  <span className="text-[10px] font-mono text-slate-400">DESTINATION</span>
                  <p className="text-xs font-bold text-white flex items-center justify-end gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {shipment.destination}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    ETA: {formatDateTime(shipment.estimatedArrival)}
                  </p>
                </div>
              </div>
            </div>

            {/* Hardware & Telematics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-sky-400" />
                    Vehicle Telematics
                  </span>
                  <Badge variant="cyan" size="sm">
                    {shipment.vehicleNumber}
                  </Badge>
                </div>
                <div className="text-xs space-y-1.5 font-mono text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Model:</span>
                    <span>{vehicle?.model || "Refrigerated Reefer"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Driver:</span>
                    <span>{vehicle?.driverName || "Assigned Driver"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Speed:</span>
                    <span>{shipment.currentSpeedKmH} km/h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Door Seal:</span>
                    <span
                      className={
                        shipment.doorOpen ? "text-rose-400 font-bold" : "text-emerald-400"
                      }
                    >
                      {shipment.doorOpen ? "OPEN / BREACH" : "LATCHED & SEALED"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    IoT Sensor Hardware
                  </span>
                  <Badge variant="default" size="sm">
                    {shipment.deviceId}
                  </Badge>
                </div>
                <div className="text-xs space-y-1.5 font-mono text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Device Type:</span>
                    <span>{shipment.deviceType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Battery Cell:</span>
                    <span className="text-emerald-400">{shipment.batteryPct}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Network Signal:</span>
                    <span>{shipment.networkSignalPct}% (4G LTE-M)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Last Telemetry:</span>
                    <span>{shipment.lastUpdated ? "Just now" : "Pending"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Active alerts on this shipment */}
            {shipmentAlerts.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 text-xs font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  Active Excursion Alerts ({shipmentAlerts.length})
                </div>
                {shipmentAlerts.map((a) => (
                  <div
                    key={a.id}
                    className="p-2.5 rounded bg-slate-900/80 border border-rose-500/20 text-xs text-slate-200 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-white">{a.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{a.description}</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-rose-400 bg-rose-950 px-2 py-0.5 rounded">
                      {a.valueRecorded}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Thermal History Chart */}
        {activeTab === "thermal" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>24-Hour Continuous Telemetry Trace</span>
              <DemoDataTag size="xs" />
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={shipment.temperatureHistory}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} interval={4} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      fontSize: 12,
                    }}
                  />
                  <ReferenceArea
                    y1={targetMin}
                    y2={targetMax}
                    fill="#10b981"
                    fillOpacity={0.1}
                    stroke="#10b981"
                    strokeOpacity={0.3}
                  />
                  <ReferenceLine y={targetMax} stroke="#ef4444" strokeDasharray="3 3" />
                  <ReferenceLine y={targetMin} stroke="#0ea5e9" strokeDasharray="3 3" />
                  <Area
                    type="monotone"
                    dataKey="temperature"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    fill="#38bdf8"
                    fillOpacity={0.2}
                  />
                  <Line
                    type="monotone"
                    dataKey="humidity"
                    stroke="#22d3ee"
                    strokeWidth={1.5}
                    strokeDasharray="2 2"
                    dot={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-sky-400">
                  <span className="w-2.5 h-1 bg-sky-400 inline-block" /> Temperature (°C)
                </span>
                <span className="flex items-center gap-1 text-cyan-400">
                  <span className="w-2.5 h-1 bg-cyan-400 border-b border-dashed inline-block" />{" "}
                  Humidity (%RH)
                </span>
              </div>
              <span>Sampling: 30s intervals</span>
            </div>
          </div>
        )}

        {/* Tab 3: Timeline Events */}
        {activeTab === "timeline" && (
          <div className="space-y-4">
            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {shipment.events.map((event) => (
                <div key={event.id} className="relative">
                  <div
                    className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-slate-900 ${
                      event.type === "alert"
                        ? "bg-rose-500 ring-4 ring-rose-500/20"
                        : event.type === "milestone"
                        ? "bg-sky-500 ring-4 ring-sky-500/20"
                        : "bg-slate-500"
                    }`}
                  />
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white font-mono">
                        {event.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {formatDateTime(event.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">{event.description}</p>
                    {event.location && (
                      <span className="inline-block mt-2 text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">
                        Location: {event.location}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: AI Risk Analysis */}
        {activeTab === "ai" && (
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-500/20 text-xs text-sky-200">
              <span className="font-semibold text-white">Demonstration AI Intelligence:</span>{" "}
              Risk assessment calculated via simulated multi-variate telemetry pattern models.
            </div>

            {shipmentInsight ? (
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-white">
                    {shipmentInsight.event}
                  </span>
                  <Badge
                    variant={shipmentInsight.riskScore > 70 ? "danger" : "warning"}
                    size="sm"
                  >
                    Risk Score: {shipmentInsight.riskScore}/100
                  </Badge>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {shipmentInsight.explanation}
                </p>
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400">
                  <span className="text-slate-300 font-bold block mb-1">Telemetry Proof:</span>
                  {shipmentInsight.supportingData}
                </div>
                <div className="p-2.5 rounded bg-sky-950/60 border border-sky-500/30 text-xs text-sky-200">
                  <span className="font-bold text-sky-400 block mb-1">Recommended Action:</span>
                  {shipmentInsight.suggestedAction}
                </div>
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-slate-400 rounded-xl bg-slate-900 border border-slate-800">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                No active anomalies flagged for this shipment. AI thermal profile stability index:
                98.4%.
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
