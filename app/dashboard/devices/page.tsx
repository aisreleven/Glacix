"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Device, DeviceType } from "@/types";
import {
  Cpu,
  Battery,
  Wifi,
  Search,
  CheckCircle,
  AlertTriangle,
  RotateCw,
  SlidersHorizontal,
  ExternalLink,
  Eye,
  Radio,
  Clock,
  Layers,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { DeviceDetailModal } from "@/components/devices/DeviceDetailModal";

export default function DevicesPage() {
  const { devices } = useGlacix();

  const [filter, setFilter] = useState<"all" | "online" | "offline" | "low_battery" | "maintenance">("all");
  const [modelFilter, setModelFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);

  const filteredDevices = devices.filter((d) => {
    const matchesSearch =
      d.id.toLowerCase().includes(search.toLowerCase()) ||
      d.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
      (d.assignedVehicleNumber &&
        d.assignedVehicleNumber.toLowerCase().includes(search.toLowerCase())) ||
      d.model.toLowerCase().includes(search.toLowerCase());

    const matchesModel = modelFilter === "all" || d.model === modelFilter;

    let matchesStatus = true;
    if (filter === "online") matchesStatus = d.networkStatus === "online";
    if (filter === "offline") matchesStatus = d.networkStatus === "offline";
    if (filter === "low_battery") matchesStatus = d.batteryPct < 25;
    if (filter === "maintenance") matchesStatus = d.deviceHealth === "maintenance" || d.deviceHealth === "critical";

    return matchesSearch && matchesModel && matchesStatus;
  });

  const onlineCount = devices.filter((d) => d.networkStatus === "online").length;
  const offlineCount = devices.filter((d) => d.networkStatus === "offline").length;
  const lowBatteryCount = devices.filter((d) => d.batteryPct < 25).length;
  const maintenanceCount = devices.filter((d) => d.deviceHealth === "maintenance" || d.deviceHealth === "critical").length;

  return (
    <DashboardShell>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              GLACIX Hardware & IoT Sensor Nodes
            </h1>
            <DemoDataTag size="sm" text="SIMULATED ASSETS" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Diagnostics, firmware telemetry, battery levels and network statuses across 25 deployed sensor units.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {onlineCount}/{devices.length} Online
          </span>
        </div>
      </div>

      {/* KPI Status Quick Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setFilter("all")}
          className={`p-3 rounded-xl border text-left transition-all ${
            filter === "all"
              ? "bg-sky-950/40 border-sky-500/50 shadow-sm"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <span className="text-[10px] font-mono text-slate-400 uppercase">Total Deployed</span>
          <p className="text-xl font-bold font-mono text-white mt-1">{devices.length}</p>
          <span className="text-[10px] font-mono text-slate-500">All hardware types</span>
        </button>

        <button
          onClick={() => setFilter("online")}
          className={`p-3 rounded-xl border text-left transition-all ${
            filter === "online"
              ? "bg-emerald-950/40 border-emerald-500/50 shadow-sm"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <span className="text-[10px] font-mono text-emerald-400 uppercase">Online & Streaming</span>
          <p className="text-xl font-bold font-mono text-emerald-300 mt-1">{onlineCount}</p>
          <span className="text-[10px] font-mono text-emerald-500">Normal heartbeats</span>
        </button>

        <button
          onClick={() => setFilter("low_battery")}
          className={`p-3 rounded-xl border text-left transition-all ${
            filter === "low_battery"
              ? "bg-amber-950/40 border-amber-500/50 shadow-sm"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <span className="text-[10px] font-mono text-amber-400 uppercase">Low Battery (&lt;25%)</span>
          <p className="text-xl font-bold font-mono text-amber-300 mt-1">{lowBatteryCount}</p>
          <span className="text-[10px] font-mono text-amber-500">Requires recharge/swap</span>
        </button>

        <button
          onClick={() => setFilter("offline")}
          className={`p-3 rounded-xl border text-left transition-all ${
            filter === "offline"
              ? "bg-rose-950/40 border-rose-500/50 shadow-sm"
              : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
          }`}
        >
          <span className="text-[10px] font-mono text-rose-400 uppercase">Offline / Maintenance</span>
          <p className="text-xl font-bold font-mono text-rose-300 mt-1">{offlineCount + maintenanceCount}</p>
          <span className="text-[10px] font-mono text-rose-500">Investigation required</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-3 bg-slate-900/90 border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by device ID, serial, vehicle..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={modelFilter}
              onChange={(e) => setModelFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="all">All Device Models</option>
              <option value="GLACIX Go Portable">GLACIX Go Portable</option>
              <option value="GLACIX Go Fixed">GLACIX Go Fixed</option>
              <option value="GLACIX Anchor">GLACIX Anchor</option>
              <option value="GLACIX Probe">GLACIX Probe</option>
              <option value="GLACIX Lite">GLACIX Lite</option>
              <option value="GLACIX Alert">GLACIX Alert</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredDevices.map((device) => {
          const isOffline = device.networkStatus === "offline";
          const isLowBattery = device.batteryPct < 25;

          return (
            <Card
              key={device.id}
              onClick={() => setSelectedDevice(device)}
              className={`cursor-pointer hover:border-slate-600 transition-all p-4 flex flex-col justify-between ${
                isOffline
                  ? "border-rose-500/30 bg-rose-950/10"
                  : isLowBattery
                  ? "border-amber-500/30 bg-amber-950/10"
                  : "bg-slate-900/90"
              }`}
            >
              <div>
                {/* Header: Model & Status */}
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-sky-400" />
                    {device.id}
                  </span>
                  <Badge
                    variant={
                      isOffline
                        ? "danger"
                        : device.networkStatus === "weak_signal"
                        ? "warning"
                        : "success"
                    }
                    size="sm"
                    dot={!isOffline}
                  >
                    {device.networkStatus.toUpperCase()}
                  </Badge>
                </div>

                <p className="text-xs font-semibold text-sky-300 mb-1">{device.model}</p>
                <p className="text-[11px] font-mono text-slate-500 mb-3 truncate">
                  S/N: {device.serialNumber}
                </p>

                {/* Telemetry rows */}
                <div className="space-y-1.5 text-xs font-mono bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Battery className="w-3.5 h-3.5 text-emerald-400" /> Battery:
                    </span>
                    <span
                      className={`font-bold ${
                        isLowBattery ? "text-rose-400" : "text-emerald-300"
                      }`}
                    >
                      {device.batteryPct}% ({device.batteryVoltage}V)
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Wifi className="w-3.5 h-3.5 text-sky-400" /> Protocol:
                    </span>
                    <span className="text-slate-300 truncate max-w-[120px]">
                      {device.networkType}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-slate-400" /> Firmware:
                    </span>
                    <span className="text-slate-300">{device.firmwareVersion}</span>
                  </div>
                </div>

                {/* Location / Assigned Asset */}
                <div className="mt-3 text-xs font-mono space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Assignment:</span>
                    <span className="text-white font-medium">
                      {device.assignedVehicleNumber || "Warehouse Staging"}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Last Ping:</span>
                    <span className="text-slate-300">{device.lastPing}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-sky-400">
                <span>View Full Diagnostics</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Device Detail Modal */}
      {selectedDevice && (
        <DeviceDetailModal
          device={selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}
    </DashboardShell>
  );
}
