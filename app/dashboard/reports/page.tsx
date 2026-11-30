"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { exportToCSV, formatTemp } from "@/lib/utils";
import {
  FileBarChart2,
  Download,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Truck,
  Package,
  Layers,
  Info,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

export default function ReportsPage() {
  const { shipments, vehicles, devices, alerts, tempUnit } = useGlacix();

  const [datePeriod, setDatePeriod] = useState<"7d" | "30d" | "90d">("30d");
  const [activeReportTab, setActiveReportTab] = useState<
    "compliance" | "excursions" | "devices" | "fleet"
  >("compliance");

  // Mock performance metrics
  const totalShipments = shipments.length;
  const compliantShipments = shipments.filter(
    (s) => s.tempStatus === "optimal" || s.riskLevel === "low"
  ).length;
  const complianceRate = ((compliantShipments / totalShipments) * 100).toFixed(1);

  const totalExcursions = alerts.filter(
    (a) => a.category === "temperature_critical" || a.category === "temperature_warning"
  ).length;

  const avgDeviceUptime = "99.82%";
  const avgFleetEfficiency = "94.6%";

  // Compliance by cargo breakdown chart data
  const cargoComplianceData = [
    { name: "Biopharma", compliance: 98.4, excursions: 1 },
    { name: "mRNA Vaccines", compliance: 99.6, excursions: 0 },
    { name: "Organic Dairy", compliance: 91.2, excursions: 3 },
    { name: "Seafood", compliance: 96.0, excursions: 1 },
    { name: "Frozen Meat", compliance: 99.0, excursions: 0 },
    { name: "Produce", compliance: 93.5, excursions: 2 },
    { name: "Plasma/Blood", compliance: 92.8, excursions: 2 },
  ];

  // Excursion breakdown pie
  const excursionTypeData = [
    { name: "Upper Temp Breach", value: 14, color: "#ef4444" },
    { name: "Door Thermal Leak", value: 8, color: "#f59e0b" },
    { name: "Defrost Cycle Spike", value: 5, color: "#38bdf8" },
    { name: "Humidity Excursion", value: 3, color: "#06b6d4" },
  ];

  // Historical shipment volume trend
  const historicalTrendData = [
    { period: "Week 1", completed: 38, excursions: 2, volume: 1420 },
    { period: "Week 2", completed: 42, excursions: 1, volume: 1580 },
    { period: "Week 3", completed: 46, excursions: 3, volume: 1690 },
    { period: "Week 4", completed: 44, excursions: 2, volume: 1640 },
  ];

  // Functional CSV Export
  const handleExportCSV = () => {
    const rows = shipments.map((s) => ({
      ShipmentID: s.trackingNumber,
      Customer: s.customerName,
      Vehicle: s.vehicleNumber,
      CargoType: s.cargoType,
      Origin: s.origin,
      Destination: s.destination,
      Departure: s.departureTime,
      CurrentTempC: s.currentTemp,
      CurrentHumidity: s.currentHumidity,
      Status: s.status,
      RiskLevel: s.riskLevel,
      RiskScore: s.riskScore,
    }));

    exportToCSV("GLACIX_ColdChain_Shipment_Compliance_Report", rows);
  };

  const handleExportAlertsCSV = () => {
    const rows = alerts.map((a) => ({
      AlertID: a.id,
      Severity: a.severity,
      Category: a.category,
      Title: a.title,
      Vehicle: a.vehicleNumber || "",
      Shipment: a.shipmentCode || "",
      RecordedValue: a.valueRecorded || "",
      Limit: a.thresholdLimit || "",
      Status: a.status,
      CreatedAt: a.createdAt,
    }));

    exportToCSV("GLACIX_Thermal_Excursions_Incident_Log", rows);
  };

  return (
    <DashboardShell>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Cold-Chain Compliance & Analytics Reports
            </h1>
            <DemoDataTag size="sm" text="DEMO ANALYTICS" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Historical thermal excursion tracking, device uptime logs and fleet telemetry audits.
          </p>
        </div>

        {/* Date Filter & Export Button */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            {(["7d", "30d", "90d"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setDatePeriod(period)}
                className={`px-3 py-1.5 text-xs font-mono rounded ${
                  datePeriod === period
                    ? "bg-sky-500 text-white font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Last {period === "7d" ? "7 Days" : period === "30d" ? "30 Days" : "90 Days"}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={handleExportCSV}
            className="shadow-lg shadow-sky-500/20"
          >
            <Download className="w-4 h-4 mr-1.5" />
            Export Shipments CSV
          </Button>

          <Button
            variant="outline"
            size="md"
            onClick={handleExportAlertsCSV}
          >
            <Download className="w-4 h-4 mr-1.5" />
            Export Incident Log
          </Button>
        </div>
      </div>

      {/* Compliance Regulatory Notice Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start gap-3">
        <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-white">Demonstration Quality Analytics Notice:</p>
          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed font-sans">
            These analytics reports are demonstration outputs generated from simulated IoT telemetry
            for dashboard prototyping purposes. They are not certified FDA Title 21 CFR Part 11 or
            European Annex 11 regulatory compliance audit certificates.
          </p>
        </div>
      </div>

      {/* 4 Big KPI Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-slate-900/90">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Thermal Compliance Rate</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-bold font-mono text-emerald-400 mt-2">{complianceRate}%</p>
          <span className="text-[10px] font-mono text-slate-500">
            {compliantShipments} of {totalShipments} shipments strictly in-band
          </span>
        </Card>

        <Card className="p-4 bg-slate-900/90">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Thermal Excursions</span>
            <Flame className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-3xl font-bold font-mono text-rose-400 mt-2">{totalExcursions}</p>
          <span className="text-[10px] font-mono text-slate-500">
            Incidents flagged across all active corridors
          </span>
        </Card>

        <Card className="p-4 bg-slate-900/90">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Hardware Beacon Uptime</span>
            <Cpu className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-3xl font-bold font-mono text-sky-400 mt-2">{avgDeviceUptime}</p>
          <span className="text-[10px] font-mono text-slate-500">
            25 IoT sensor nodes continuous telemetry
          </span>
        </Card>

        <Card className="p-4 bg-slate-900/90">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Fleet Transit Efficiency</span>
            <Truck className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-3xl font-bold font-mono text-cyan-400 mt-2">{avgFleetEfficiency}</p>
          <span className="text-[10px] font-mono text-slate-500">
            On-time delivery without Reefer stoppage
          </span>
        </Card>
      </div>

      {/* Visual Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Compliance by Cargo Profile (col-span 2) */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader className="py-3">
            <div>
              <CardTitle className="text-sm font-semibold">
                Temperature Compliance by Cargo Profile (%)
              </CardTitle>
              <p className="text-xs text-slate-400">
                Monitored against strict WHO GDP & FDA cold chain tolerances
              </p>
            </div>
            <DemoDataTag size="xs" />
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={cargoComplianceData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} domain={[85, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="compliance" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Excursion Distribution Pie (col-span 1) */}
        <Card className="col-span-1">
          <CardHeader className="py-3">
            <CardTitle className="text-sm font-semibold">
              Thermal Excursion Root Causes
            </CardTitle>
            <DemoDataTag size="xs" />
          </CardHeader>
          <CardContent className="pt-2 flex flex-col items-center">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={excursionTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {excursionTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderColor: "#334155",
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono w-full pt-2 border-t border-slate-800">
              {excursionTypeData.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-slate-300 truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Historical Shipment Trends Chart */}
      <Card>
        <CardHeader className="py-3">
          <div>
            <CardTitle className="text-sm font-semibold">
              Historical Shipment Volume & Cold-Chain Health Trends
            </CardTitle>
            <p className="text-xs text-slate-400">
              Correlating total cargo volume transported against detected thermal excursions
            </p>
          </div>
          <DemoDataTag size="xs" />
        </CardHeader>
        <CardContent className="pt-2">
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={historicalTrendData}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="period" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Completed Shipments"
                />
                <Line
                  type="monotone"
                  dataKey="excursions"
                  stroke="#ef4444"
                  strokeWidth={2}
                  name="Thermal Excursions"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
