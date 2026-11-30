"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { AlertCategory, AlertSeverity, AlertStatus } from "@/types";
import { formatDateTime } from "@/lib/utils";
import {
  BellRing,
  Flame,
  AlertTriangle,
  Info,
  CheckCircle2,
  Search,
  Check,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  MapPin,
  Clock,
  Truck,
  Cpu,
} from "lucide-react";

export default function AlertsPage() {
  const { alerts, acknowledgeAlert, resolveAlert } = useGlacix();

  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("active_first");

  const criticalCount = alerts.filter(
    (a) => a.severity === "critical" && a.status !== "resolved"
  ).length;
  const warningCount = alerts.filter(
    (a) => a.severity === "warning" && a.status !== "resolved"
  ).length;
  const resolvedCount = alerts.filter((a) => a.status === "resolved").length;

  const filteredAlerts = alerts
    .filter((a) => {
      const matchesSearch =
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.description.toLowerCase().includes(search.toLowerCase()) ||
        (a.vehicleNumber && a.vehicleNumber.toLowerCase().includes(search.toLowerCase())) ||
        (a.shipmentCode && a.shipmentCode.toLowerCase().includes(search.toLowerCase())) ||
        (a.deviceId && a.deviceId.toLowerCase().includes(search.toLowerCase()));

      const matchesSeverity = severityFilter === "all" || a.severity === severityFilter;
      const matchesCategory = categoryFilter === "all" || a.category === categoryFilter;

      let matchesStatus = true;
      if (statusFilter === "active") matchesStatus = a.status === "active";
      if (statusFilter === "acknowledged") matchesStatus = a.status === "acknowledged";
      if (statusFilter === "resolved") matchesStatus = a.status === "resolved";

      return matchesSearch && matchesSeverity && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (statusFilter === "active_first") {
        if (a.status === "active" && b.status !== "active") return -1;
        if (a.status !== "active" && b.status === "active") return 1;
        if (a.status === "acknowledged" && b.status === "resolved") return -1;
        if (a.status === "resolved" && b.status === "acknowledged") return 1;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case "critical":
        return (
          <Badge variant="danger" size="sm" dot>
            Critical
          </Badge>
        );
      case "warning":
        return (
          <Badge variant="warning" size="sm">
            Warning
          </Badge>
        );
      case "info":
        return (
          <Badge variant="info" size="sm">
            Informational
          </Badge>
        );
      default:
        return <Badge size="sm">{severity}</Badge>;
    }
  };

  const getStatusBadge = (status: AlertStatus) => {
    switch (status) {
      case "active":
        return (
          <span className="text-[11px] font-mono font-bold text-rose-400 bg-rose-950/80 border border-rose-500/30 px-2 py-0.5 rounded">
            ACTIVE
          </span>
        );
      case "acknowledged":
        return (
          <span className="text-[11px] font-mono font-semibold text-sky-400 bg-sky-950/80 border border-sky-500/30 px-2 py-0.5 rounded">
            ACKNOWLEDGED
          </span>
        );
      case "resolved":
        return (
          <span className="text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 rounded">
            RESOLVED
          </span>
        );
    }
  };

  return (
    <DashboardShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Centralized Alert & Incident Command
            </h1>
            <DemoDataTag size="sm" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time thermal alarms, door breaches, connectivity drops and battery warnings.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Total Incidents: {alerts.length}</span>
        </div>
      </div>

      {/* 3 Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Critical Card */}
        <div
          onClick={() => {
            setSeverityFilter("critical");
            setStatusFilter("all");
          }}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            severityFilter === "critical"
              ? "bg-rose-950/40 border-rose-500 shadow-md shadow-rose-950/40"
              : "bg-slate-900 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-rose-400 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-rose-400 animate-pulse" />
              CRITICAL UNRESOLVED
            </span>
            <Badge variant="danger" size="sm">
              Requires Action
            </Badge>
          </div>
          <p className="text-3xl font-bold font-mono text-white mt-2">{criticalCount}</p>
          <span className="text-[11px] font-mono text-rose-400">
            Thermal threshold & door breach violations
          </span>
        </div>

        {/* Warning Card */}
        <div
          onClick={() => {
            setSeverityFilter("warning");
            setStatusFilter("all");
          }}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            severityFilter === "warning"
              ? "bg-amber-950/40 border-amber-500 shadow-md shadow-amber-950/40"
              : "bg-slate-900 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              WARNING ALARMS
            </span>
            <Badge variant="warning" size="sm">
              Attention
            </Badge>
          </div>
          <p className="text-3xl font-bold font-mono text-white mt-2">{warningCount}</p>
          <span className="text-[11px] font-mono text-amber-400">
            Approaching margins or low battery states
          </span>
        </div>

        {/* Resolved Card */}
        <div
          onClick={() => {
            setStatusFilter("resolved");
            setSeverityFilter("all");
          }}
          className={`p-4 rounded-xl border cursor-pointer transition-all ${
            statusFilter === "resolved"
              ? "bg-emerald-950/40 border-emerald-500 shadow-md shadow-emerald-950/40"
              : "bg-slate-900 border-slate-800 hover:border-slate-700"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              RESOLVED INCIDENTS
            </span>
            <Badge variant="success" size="sm">
              Archived
            </Badge>
          </div>
          <p className="text-3xl font-bold font-mono text-white mt-2">{resolvedCount}</p>
          <span className="text-[11px] font-mono text-emerald-400">
            Acknowledged & cleared by dispatchers
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-3 bg-slate-900/90 border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search alerts by title, shipment, truck or sensor ID..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="active_first">Active First (Default)</option>
              <option value="active">Active Only</option>
              <option value="acknowledged">Acknowledged Only</option>
              <option value="resolved">Resolved Only</option>
              <option value="all">All Statuses</option>
            </select>

            {/* Severity Filter */}
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="warning">Warning</option>
              <option value="info">Informational</option>
            </select>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="all">All Categories</option>
              <option value="temperature_critical">Temperature Critical</option>
              <option value="temperature_warning">Temperature Warning</option>
              <option value="humidity_warning">Humidity Warning</option>
              <option value="door_activity">Door Activity</option>
              <option value="device_offline">Device Offline</option>
              <option value="low_battery">Low Battery</option>
              <option value="gps_unavailable">GPS Unavailable</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Main Alerts Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Alert ID</th>
                <th className="py-3.5 px-3">Severity</th>
                <th className="py-3.5 px-4">Incident Title & Description</th>
                <th className="py-3.5 px-3">Asset / Target</th>
                <th className="py-3.5 px-3">Recorded Value</th>
                <th className="py-3.5 px-3">Threshold Limit</th>
                <th className="py-3.5 px-3">Timestamp</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3 text-right">Interventions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {filteredAlerts.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400 text-xs font-sans">
                    No alerts match the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredAlerts.map((alert) => {
                  const isCritical = alert.severity === "critical";

                  return (
                    <tr
                      key={alert.id}
                      className={`hover:bg-slate-800/40 transition-colors ${
                        alert.status === "active" && isCritical
                          ? "bg-rose-950/10"
                          : alert.status === "resolved"
                          ? "opacity-60"
                          : ""
                      }`}
                    >
                      <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                        {alert.id}
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {getSeverityBadge(alert.severity)}
                      </td>

                      <td className="py-3.5 px-4 font-sans text-xs">
                        <div className="max-w-md">
                          <p className="font-semibold text-white leading-snug">{alert.title}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">
                            {alert.description}
                          </p>
                          {alert.location && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 font-mono mt-1">
                              <MapPin className="w-3 h-3 text-slate-500" />
                              {alert.location}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <div>
                          {alert.vehicleNumber && (
                            <p className="font-semibold text-white flex items-center gap-1">
                              <Truck className="w-3 h-3 text-sky-400" />
                              {alert.vehicleNumber}
                            </p>
                          )}
                          {alert.shipmentCode && (
                            <p className="text-[11px] text-slate-400">{alert.shipmentCode}</p>
                          )}
                          {alert.deviceId && !alert.vehicleNumber && (
                            <p className="text-slate-300 flex items-center gap-1">
                              <Cpu className="w-3 h-3 text-cyan-400" />
                              {alert.deviceId}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {alert.valueRecorded ? (
                          <span
                            className={`font-bold px-1.5 py-0.5 rounded text-xs ${
                              isCritical
                                ? "text-rose-400 bg-rose-950/80 border border-rose-500/30"
                                : "text-amber-400 bg-amber-950/80 border border-amber-500/30"
                            }`}
                          >
                            {alert.valueRecorded}
                          </span>
                        ) : (
                          <span className="text-slate-500">—</span>
                        )}
                      </td>

                      <td className="py-3.5 px-3 text-[11px] text-slate-400 whitespace-nowrap">
                        {alert.thresholdLimit || "Standard"}
                      </td>

                      <td className="py-3.5 px-3 text-[11px] text-slate-400 whitespace-nowrap">
                        {formatDateTime(alert.createdAt)}
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {getStatusBadge(alert.status)}
                      </td>

                      <td className="py-3.5 px-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          {alert.status === "active" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => acknowledgeAlert(alert.id)}
                              className="text-[11px] font-mono h-7 px-2"
                              title="Acknowledge alert"
                            >
                              Ack
                            </Button>
                          )}

                          {alert.status !== "resolved" && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => resolveAlert(alert.id)}
                              className="text-[11px] font-mono h-7 px-2.5 bg-emerald-600 hover:bg-emerald-500 border-emerald-500/30"
                              title="Resolve and clear incident"
                            >
                              <Check className="w-3 h-3 mr-1" />
                              Resolve
                            </Button>
                          )}

                          {alert.status === "resolved" && (
                            <span className="text-[10px] font-mono text-slate-500">
                              Cleared by {alert.resolvedBy?.split(" ")[0] || "System"}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardShell>
  );
}
