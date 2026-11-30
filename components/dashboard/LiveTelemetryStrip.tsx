"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Thermometer,
  Droplets,
  Radio,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  Truck,
} from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { formatTemp, formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export function LiveTelemetryStrip() {
  const { shipments, vehicles, devices, tempUnit } = useGlacix();

  // Active in-transit shipments
  const activeShipments = shipments
    .filter((s) => s.status === "in_transit" || s.status === "loading")
    .slice(0, 4);

  return (
    <Card className="border-slate-800 bg-slate-900/90">
      <CardHeader className="py-3.5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            Live Telemetry Fast Stream
          </CardTitle>
          <DemoDataTag size="xs" text="MQTT STREAM" />
        </div>
        <Link
          href="/dashboard/monitoring"
          className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
        >
          Open Live Console <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-3 sm:p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {activeShipments.map((shipment) => {
            const vehicle = vehicles.find((v) => v.id === shipment.vehicleId);
            const device = devices.find((d) => d.id === shipment.deviceId);
            const isCritical = shipment.tempStatus === "critical";
            const isWarning = shipment.tempStatus === "warning";

            return (
              <div
                key={shipment.id}
                className={`p-3.5 rounded-xl border transition-all ${
                  isCritical
                    ? "bg-rose-950/20 border-rose-500/40"
                    : isWarning
                    ? "bg-amber-950/20 border-amber-500/40"
                    : "bg-slate-800/40 border-slate-700/60 hover:border-slate-600"
                }`}
              >
                {/* Header: Shipment Code & Vehicle */}
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-white">
                    {shipment.trackingNumber}
                  </span>
                  <div className="flex items-center gap-1">
                    <Truck className="w-3 h-3 text-slate-400" />
                    <span className="font-mono text-[11px] text-slate-300">
                      {shipment.vehicleNumber}
                    </span>
                  </div>
                </div>

                {/* Cargo */}
                <p className="text-[11px] text-slate-400 truncate mb-3">
                  {shipment.cargoType} • {shipment.customerName}
                </p>

                {/* Telemetry numbers: Temp & Humidity */}
                <div className="grid grid-cols-2 gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Thermometer className="w-3 h-3 text-sky-400" />
                      TEMP
                    </span>
                    <span
                      className={`text-base font-bold font-mono ${
                        isCritical
                          ? "text-rose-400"
                          : isWarning
                          ? "text-amber-400"
                          : "text-emerald-400"
                      }`}
                    >
                      {formatTemp(shipment.currentTemp, tempUnit)}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                      <Droplets className="w-3 h-3 text-cyan-400" />
                      HUMIDITY
                    </span>
                    <span className="text-base font-bold font-mono text-slate-200">
                      {shipment.currentHumidity}%
                    </span>
                  </div>
                </div>

                {/* Footer: Device Status & Ping */}
                <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        device?.networkStatus === "online"
                          ? "bg-emerald-400"
                          : "bg-amber-400 animate-ping"
                      }`}
                    />
                    <span className="text-slate-300 truncate max-w-[100px]">
                      {device?.model.replace("GLACIX ", "") || "IoT Device"}
                    </span>
                  </div>
                  <span className="text-slate-400">
                    {device?.lastPing || "Just now"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
