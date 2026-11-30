"use client";

import React from "react";
import Link from "next/link";
import { Truck, Navigation, PauseCircle, AlertTriangle, ExternalLink } from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { DemoDataTag } from "@/components/ui/DemoDataTag";

export function FleetStatusCard() {
  const { vehicles } = useGlacix();

  const total = vehicles.length;
  const moving = vehicles.filter((v) => v.status === "moving").length;
  const stopped = vehicles.filter((v) => v.status === "stopped").length;
  const withAlerts = vehicles.filter((v) => v.hasActiveAlert).length;
  const maintenance = vehicles.filter((v) => v.status === "maintenance").length;

  return (
    <Card className="col-span-1">
      <CardHeader className="py-3.5">
        <div className="flex items-center gap-2">
          <CardTitle className="text-sm font-semibold">Fleet Telemetry Status</CardTitle>
          <DemoDataTag size="xs" />
        </div>
        <Link
          href="/dashboard/fleet"
          className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
        >
          Fleet Map <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="space-y-4 pt-2">
        {/* Progress bar visualizer */}
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-mono">
            <span>Fleet Utilization</span>
            <span className="text-white font-bold">{Math.round((moving / total) * 100)}% Moving</span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden flex">
            <div
              style={{ width: `${(moving / total) * 100}%` }}
              className="bg-emerald-500 transition-all duration-500"
              title={`${moving} Moving`}
            />
            <div
              style={{ width: `${(stopped / total) * 100}%` }}
              className="bg-sky-500 transition-all duration-500"
              title={`${stopped} Stopped`}
            />
            <div
              style={{ width: `${(maintenance / total) * 100}%` }}
              className="bg-slate-600 transition-all duration-500"
              title={`${maintenance} Maintenance`}
            />
          </div>
        </div>

        {/* 4 status grid tiles */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-mono">Total Vehicles</span>
              <Truck className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xl font-bold font-mono text-white mt-1">{total}</p>
            <span className="text-[10px] text-slate-500 font-mono">100% telemetry online</span>
          </div>

          <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20">
            <div className="flex items-center justify-between">
              <span className="text-emerald-400 text-xs font-mono">Moving</span>
              <Navigation className="w-4 h-4 text-emerald-400 animate-pulse" />
            </div>
            <p className="text-xl font-bold font-mono text-emerald-300 mt-1">{moving}</p>
            <span className="text-[10px] text-emerald-500 font-mono">In transit routes</span>
          </div>

          <div className="p-3 rounded-lg bg-sky-950/20 border border-sky-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sky-400 text-xs font-mono">Stopped</span>
              <PauseCircle className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl font-bold font-mono text-sky-300 mt-1">{stopped}</p>
            <span className="text-[10px] text-sky-500 font-mono">At docks / rest</span>
          </div>

          <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-500/30">
            <div className="flex items-center justify-between">
              <span className="text-rose-400 text-xs font-mono">With Alerts</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <p className="text-xl font-bold font-mono text-rose-300 mt-1">{withAlerts}</p>
            <span className="text-[10px] text-rose-500 font-mono">Requiring action</span>
          </div>
        </div>

        {/* Quick Fleet Highlights List */}
        <div className="pt-2 border-t border-slate-800/80 space-y-2">
          {vehicles.slice(0, 3).map((v) => (
            <div
              key={v.id}
              className="flex items-center justify-between text-xs py-1.5 px-2 rounded-lg bg-slate-900/60 hover:bg-slate-800/60 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    v.status === "moving"
                      ? "bg-emerald-400"
                      : v.status === "stopped"
                      ? "bg-sky-400"
                      : "bg-amber-400"
                  }`}
                />
                <span className="font-mono font-medium text-slate-200">
                  {v.vehicleNumber}
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 truncate max-w-[140px]">
                {v.currentSpeedKmH} km/h • {v.locationName.split(",")[0]}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
