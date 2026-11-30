"use client";

import React from "react";
import { KPICards } from "@/components/dashboard/KPICards";
import { LiveTelemetryStrip } from "@/components/dashboard/LiveTelemetryStrip";
import { TempTrendChart } from "@/components/dashboard/TempTrendChart";
import { FleetStatusCard } from "@/components/dashboard/FleetStatusCard";
import { RecentShipmentsTable } from "@/components/dashboard/RecentShipmentsTable";
import { RecentAlertsList } from "@/components/dashboard/RecentAlertsList";
import { AIInsightsSummary } from "@/components/dashboard/AIInsightsSummary";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { Sparkles, Layers, ShieldCheck } from "lucide-react";

export default function DashboardOverviewPage() {
  return (
    <DashboardShell>
      {/* Page Title & Mission Statement */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/60">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Cold Chain Control Tower
            </h1>
            <DemoDataTag text="SIMULATED DEMO ENVIRONMENT" size="sm" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor your fleet, shipments and cold-chain health in one place.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            20 Shipments Active • 12 Vehicles Online
          </span>
        </div>
      </div>

      {/* Top 5 KPI Cards */}
      <KPICards />

      {/* Live Telemetry Fast Stream */}
      <LiveTelemetryStrip />

      {/* Charts & Fleet Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <TempTrendChart />
        <FleetStatusCard />
      </div>

      {/* Recent Shipments Table */}
      <RecentShipmentsTable />

      {/* Alert Center & AI Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RecentAlertsList />
        <AIInsightsSummary />
      </div>
    </DashboardShell>
  );
}
