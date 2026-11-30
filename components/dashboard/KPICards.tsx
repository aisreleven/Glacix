"use client";

import React from "react";
import {
  Package,
  Truck,
  Cpu,
  AlertTriangle,
  Flame,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
} from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export function KPICards() {
  const { shipments, vehicles, devices, alerts } = useGlacix();

  const activeShipments = shipments.filter(
    (s) => s.status === "in_transit" || s.status === "loading"
  ).length;

  const monitoredVehicles = vehicles.length;
  const onlineDevices = devices.filter((d) => d.networkStatus === "online").length;
  const tempAlertsCount = alerts.filter(
    (a) =>
      a.status === "active" &&
      (a.category === "temperature_critical" || a.category === "temperature_warning")
  ).length;
  const atRiskShipments = shipments.filter(
    (s) => s.riskLevel === "high" || s.riskLevel === "critical"
  ).length;

  const kpis = [
    {
      title: "Active Shipments",
      value: activeShipments,
      total: shipments.length,
      icon: Package,
      trend: "+12.5%",
      isPositiveTrend: true,
      period: "vs last week",
      accentColor: "from-sky-500/20 to-sky-600/5",
      iconColor: "text-sky-400 bg-sky-950/80 border border-sky-500/30",
    },
    {
      title: "Monitored Vehicles",
      value: monitoredVehicles,
      total: 12,
      icon: Truck,
      trend: "100%",
      isPositiveTrend: true,
      period: "fleet connected",
      accentColor: "from-cyan-500/20 to-cyan-600/5",
      iconColor: "text-cyan-400 bg-cyan-950/80 border border-cyan-500/30",
    },
    {
      title: "Online IoT Devices",
      value: onlineDevices,
      total: devices.length,
      icon: Cpu,
      trend: `${Math.round((onlineDevices / devices.length) * 100)}%`,
      isPositiveTrend: onlineDevices >= 22,
      period: `${devices.length - onlineDevices} requiring check`,
      accentColor: "from-emerald-500/20 to-emerald-600/5",
      iconColor: "text-emerald-400 bg-emerald-950/80 border border-emerald-500/30",
    },
    {
      title: "Temperature Alerts",
      value: tempAlertsCount,
      total: null,
      icon: Flame,
      trend: "+2 new",
      isPositiveTrend: false,
      period: "in last 4 hours",
      accentColor: "from-rose-500/20 to-rose-600/5",
      iconColor: "text-rose-400 bg-rose-950/80 border border-rose-500/30",
    },
    {
      title: "At-Risk Shipments",
      value: atRiskShipments,
      total: shipments.length,
      icon: ShieldAlert,
      trend: "2 flagged by AI",
      isPositiveTrend: false,
      period: "excursion risk detected",
      accentColor: "from-amber-500/20 to-amber-600/5",
      iconColor: "text-amber-400 bg-amber-950/80 border border-amber-500/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <Card
            key={idx}
            className="relative overflow-hidden group hover:border-slate-700 transition-all duration-200"
          >
            {/* Top gradient highlight */}
            <div
              className={cn(
                "absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80",
                kpi.accentColor
              )}
            />

            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400 tracking-wide">
                  {kpi.title}
                </span>
                <div className={cn("p-2 rounded-lg", kpi.iconColor)}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
                  {kpi.value}
                </span>
                {kpi.total !== null && (
                  <span className="text-xs font-mono text-slate-500">
                    / {kpi.total}
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 font-mono font-medium px-1.5 py-0.5 rounded",
                    kpi.isPositiveTrend
                      ? "text-emerald-400 bg-emerald-950/60"
                      : "text-rose-400 bg-rose-950/60"
                  )}
                >
                  {kpi.isPositiveTrend ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {kpi.trend}
                </span>
                <span className="text-slate-400 font-mono truncate ml-1">{kpi.period}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
