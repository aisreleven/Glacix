"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Calendar,
  Bell,
  Menu,
  CheckCircle,
  AlertTriangle,
  Flame,
  ChevronDown,
  Layers,
  Thermometer,
  ExternalLink,
} from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export function Header({ onToggleSidebar }: HeaderProps) {
  const pathname = usePathname();
  const {
    searchQuery,
    setSearchQuery,
    selectedDateRange,
    setSelectedDateRange,
    tempUnit,
    setTempUnit,
    alerts,
    acknowledgeAlert,
    user,
  } = useGlacix();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);

  const activeAlerts = alerts.filter((a) => a.status === "active");
  const criticalCount = alerts.filter((a) => a.status === "active" && a.severity === "critical").length;

  const dateRanges = [
    "Last 1 Hour",
    "Last 6 Hours",
    "Last 24 Hours",
    "Last 7 Days",
    "Last 30 Days",
  ];

  const getBreadcrumbs = () => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 0 || (parts.length === 1 && parts[0] === "dashboard")) {
      return { title: "Cold Chain Control Tower", category: "Dashboard / Overview" };
    }
    const current = parts[parts.length - 1];
    const map: Record<string, { title: string; category: string }> = {
      monitoring: { title: "Live IoT Sensor Telemetry", category: "Fleet & Sensors / Live Monitoring" },
      fleet: { title: "Real-Time Fleet Tracking", category: "Fleet Operations / Map View" },
      shipments: { title: "Shipment Logistics & Cold Chain", category: "Operations / Shipment Manifests" },
      devices: { title: "IoT Device Management & Diagnostics", category: "Hardware Assets / Sensor Nodes" },
      intelligence: { title: "AI Predictive Risk Intelligence", category: "Advanced Analytics / Neural Models" },
      alerts: { title: "Alert Management & Incidents", category: "Control Operations / Alert Center" },
      reports: { title: "Cold-Chain Compliance & Analytics", category: "Quality Assurance / Reports & Excursions" },
      settings: { title: "System Preferences & Telemetry Rules", category: "Administration / Configuration" },
    };
    return map[current] || { title: "Cold Chain Tower", category: "Control Tower" };
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="sticky top-0 z-30 h-16 bg-navy-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile hamburger + Page Title & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-semibold text-white tracking-tight">
              {breadcrumbs.title}
            </h1>
            <DemoDataTag size="xs" />
          </div>
          <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
            {breadcrumbs.category}
          </p>
        </div>
      </div>

      {/* Right: Search + Date Range + Unit Toggle + Alerts Popover + User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Search Bar */}
        <div className="relative hidden md:block w-48 lg:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shipments, trucks, devices..."
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
          />
        </div>

        {/* Date Range Selector */}
        <div className="relative">
          <button
            onClick={() => setShowDateDropdown(!showDateDropdown)}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline font-mono text-[11px]">{selectedDateRange}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showDateDropdown && (
            <div className="absolute right-0 mt-2 w-40 bg-slate-900 border border-slate-700/80 rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95">
              {dateRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => {
                    setSelectedDateRange(range);
                    setShowDateDropdown(false);
                  }}
                  className={cn(
                    "w-full text-left px-3 py-1.5 text-xs font-mono transition-colors",
                    selectedDateRange === range
                      ? "bg-sky-500/20 text-sky-300 font-semibold"
                      : "text-slate-300 hover:bg-slate-800"
                  )}
                >
                  {range}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Temperature Unit Switcher: °C / °F */}
        <button
          onClick={() => setTempUnit(tempUnit === "C" ? "F" : "C")}
          className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 font-mono transition-colors"
          title={`Switch temperature display unit (Currently °${tempUnit})`}
        >
          <Thermometer className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-semibold text-sky-400">°{tempUnit}</span>
        </button>

        {/* Notifications Icon + Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
          >
            <Bell className="w-4 h-4" />
            {activeAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-navy-950">
                {activeAlerts.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-white">Active Alerts</h4>
                  <p className="text-[10px] text-slate-400">
                    {criticalCount} critical, {activeAlerts.length - criticalCount} warnings
                  </p>
                </div>
                <Link
                  href="/dashboard/alerts"
                  onClick={() => setShowNotifications(false)}
                  className="text-[11px] font-medium text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  View All <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/60">
                {activeAlerts.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No active alerts. All cold-chain assets nominal.
                  </div>
                ) : (
                  activeAlerts.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="p-3 hover:bg-slate-800/40 transition-colors">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                          {alert.severity === "critical" ? (
                            <Flame className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <p className="text-xs font-semibold text-slate-200 leading-tight">
                              {alert.title}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                              {alert.description}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] font-mono text-slate-400">
                                {alert.vehicleNumber || alert.deviceId}
                              </span>
                              {alert.valueRecorded && (
                                <span className="text-[10px] font-mono text-rose-400 font-bold bg-rose-950/60 px-1 rounded">
                                  {alert.valueRecorded}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="shrink-0 text-[10px] font-medium text-sky-400 hover:text-sky-300 bg-sky-950 border border-sky-500/30 px-2 py-1 rounded hover:bg-sky-900/60 transition-colors"
                        >
                          Ack
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User avatar indicator */}
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-2 pl-2 border-l border-slate-800 hover:opacity-90 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-sm ring-1 ring-sky-500/30">
            MV
          </div>
        </Link>
      </div>
    </header>
  );
}
