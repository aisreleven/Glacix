"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { AIInsight, RiskLevel } from "@/types";
import {
  BrainCircuit,
  Sparkles,
  AlertTriangle,
  Flame,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Activity,
  Layers,
  Info,
  Clock,
  ArrowRight,
  Eye,
  Sliders,
  ExternalLink,
} from "lucide-react";
import { ShipmentDetailModal } from "@/components/shipments/ShipmentDetailModal";

export default function AIIntelligencePage() {
  const { aiInsights, shipments } = useGlacix();

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(aiInsights[0]);
  const [inspectShipmentId, setInspectShipmentId] = useState<string | null>(null);

  // Shipment health categories
  const healthyShipments = shipments.filter((s) => s.riskLevel === "low");
  const attentionShipments = shipments.filter((s) => s.riskLevel === "medium");
  const highRiskShipments = shipments.filter(
    (s) => s.riskLevel === "high" || s.riskLevel === "critical"
  );

  const inspectedShipmentObj = shipments.find((s) => s.id === inspectShipmentId);

  // Filtered insights
  const filteredInsights = aiInsights.filter((insight) => {
    if (categoryFilter === "all") return true;
    return insight.category === categoryFilter;
  });

  // Calculate average fleet risk score
  const avgRiskScore = Math.round(
    shipments.reduce((acc, s) => acc + s.riskScore, 0) / shipments.length
  );

  return (
    <DashboardShell>
      {/* Page Title & Mandatory Compliance Safety Banner */}
      <div className="space-y-3 pb-2 border-b border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
                AI Telemetry & Predictive Risk Intelligence Center
              </h1>
              <DemoDataTag size="sm" text="SIMULATED DEMO AI" />
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Neural anomaly recognition and multi-sensor correlation across refrigerated transit corridors.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="p-2 rounded-lg bg-sky-950/60 border border-sky-500/30 text-sky-300 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-sky-400" />
              Fleet Thermal Index: 92.4% Optimal
            </span>
          </div>
        </div>

        {/* Prominent Mandatory Compliance Disclaimer */}
        <div className="p-3 rounded-xl bg-slate-900 border border-sky-500/30 text-xs text-slate-300 flex items-start gap-3 shadow-sm">
          <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-white">
              Simulation Disclaimer & Demonstration Model Notice:
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              All anomaly scores, risk indexes (0–100), and predictive alerts generated on this
              screen are demonstration outputs calculated from synthetic mock telemetry. They do not
              constitute validated clinical shelf-life predictions, guaranteed spoilage forecasts, or
              regulatory compliance certifications (e.g. FDA 21 CFR Part 11 or WHO GDP).
            </p>
          </div>
        </div>
      </div>

      {/* Shipment Health Overview (3 Cards: Healthy, Attention, High Risk) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Healthy Shipments */}
        <Card className="p-4 bg-emerald-950/20 border-emerald-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              HEALTHY SHIPMENTS
            </span>
            <Badge variant="success" size="sm">
              Optimal
            </Badge>
          </div>
          <p className="text-3xl font-bold font-mono text-white mt-2">
            {healthyShipments.length}
            <span className="text-xs text-slate-400 font-normal ml-2">
              ({Math.round((healthyShipments.length / shipments.length) * 100)}% of active fleet)
            </span>
          </p>
          <p className="text-xs text-slate-400 mt-2 font-mono">
            Zero excursions detected; steady compressor duty cycle and latched cargo seals.
          </p>
        </Card>

        {/* Requiring Attention */}
        <Card className="p-4 bg-amber-950/20 border-amber-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              REQUIRING ATTENTION
            </span>
            <Badge variant="warning" size="sm">
              Watchlist
            </Badge>
          </div>
          <p className="text-3xl font-bold font-mono text-white mt-2">
            {attentionShipments.length}
            <span className="text-xs text-slate-400 font-normal ml-2">
              ({Math.round((attentionShipments.length / shipments.length) * 100)}%)
            </span>
          </p>
          <p className="text-xs text-slate-400 mt-2 font-mono">
            Minor humidity creep or pre-cooling rate deviations monitored by anomaly filters.
          </p>
        </Card>

        {/* High Risk Shipments */}
        <Card className="p-4 bg-rose-950/20 border-rose-500/30">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-rose-400 flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-rose-400 animate-pulse" />
              HIGH RISK SHIPMENTS
            </span>
            <Badge variant="danger" size="sm" dot>
              Action Required
            </Badge>
          </div>
          <p className="text-3xl font-bold font-mono text-white mt-2">
            {highRiskShipments.length}
            <span className="text-xs text-slate-400 font-normal ml-2">
              (Immediate Dispatch Interventions)
            </span>
          </p>
          <p className="text-xs text-slate-400 mt-2 font-mono">
            Breached upper thermal ceiling or prolonged unlatched door detected.
          </p>
        </Card>
      </div>

      {/* Anomaly Detection Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono text-slate-400 mr-1">Anomaly Pattern:</span>
          {(
            [
              { id: "all", label: "All Anomalies" },
              { id: "door_compromise", label: "Door & Temperature Correlation" },
              { id: "temperature_fluctuation", label: "Compressor Instability" },
              { id: "repeated_deviations", label: "Repeated Deviations" },
              { id: "humidity_spike", label: "Micro-Climate Humidity" },
              { id: "missing_telemetry", label: "Telemetry Drop Rate" },
              { id: "route_delay_risk", label: "Route & Weather Delay" },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                categoryFilter === cat.id
                  ? "bg-sky-500 text-white font-semibold"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-slate-500">
          {filteredInsights.length} anomaly detections logged
        </span>
      </div>

      {/* Main Anomaly Insights List & Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Insights Selection List (col-span 1) */}
        <div className="space-y-3">
          {filteredInsights.map((insight) => {
            const isSelected = selectedInsight?.id === insight.id;
            const isCritical = insight.riskLevel === "critical" || insight.riskLevel === "high";

            return (
              <Card
                key={insight.id}
                onClick={() => setSelectedInsight(insight)}
                className={`p-3.5 cursor-pointer transition-all ${
                  isSelected
                    ? "border-sky-500 ring-2 ring-sky-500/20 bg-slate-850"
                    : isCritical
                    ? "border-rose-500/30 bg-slate-900 hover:border-slate-700"
                    : "border-slate-800 bg-slate-900/80 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                    {insight.shipmentCode}
                  </span>
                  <Badge
                    variant={isCritical ? "danger" : "warning"}
                    size="sm"
                    dot={isCritical}
                  >
                    Risk: {insight.riskScore}/100
                  </Badge>
                </div>

                <h4 className="text-xs font-semibold text-slate-200 line-clamp-2 mb-1">
                  {insight.event}
                </h4>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-2 pt-2 border-t border-slate-800/80">
                  <span>{insight.vehicleNumber}</span>
                  <span>{insight.detectedAt}</span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Selected Insight Comprehensive Diagnostic Panel (col-span 2) */}
        {selectedInsight ? (
          <Card className="col-span-1 lg:col-span-2 p-5 space-y-4 border-slate-800 bg-slate-900/90">
            {/* Header: Title, Category, Risk */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-sky-400 uppercase">
                    GLACIX AI Anomaly ID: {selectedInsight.id}
                  </span>
                  <DemoDataTag size="xs" text="SIMULATED OUTPUT" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                  {selectedInsight.event}
                </h3>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono text-slate-400 block">
                  SIMULATED RISK SCORE
                </span>
                <span
                  className={`text-2xl font-bold font-mono ${
                    selectedInsight.riskScore > 70
                      ? "text-rose-400"
                      : selectedInsight.riskScore > 40
                      ? "text-amber-400"
                      : "text-emerald-400"
                  }`}
                >
                  {selectedInsight.riskScore}
                  <span className="text-xs text-slate-500">/100</span>
                </span>
              </div>
            </div>

            {/* Affected Asset Quick Meta */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono p-3 rounded-xl bg-slate-950/70 border border-slate-800">
              <div>
                <span className="text-slate-500 block text-[10px]">AFFECTED SHIPMENT</span>
                <span className="text-white font-bold">{selectedInsight.shipmentCode}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">VEHICLE</span>
                <span className="text-slate-200">{selectedInsight.vehicleNumber}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">CARGO TYPE</span>
                <span className="text-sky-300 truncate block">{selectedInsight.cargoType}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">DETECTION TIME</span>
                <span className="text-slate-200">{selectedInsight.detectedAt}</span>
              </div>
            </div>

            {/* Supporting Data Strip */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-xs">
              <span className="text-slate-400 font-bold block flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                Supporting IoT Telemetry Evidence:
              </span>
              <p className="text-slate-200 bg-slate-900/90 p-2 rounded border border-slate-800 text-[11px]">
                {selectedInsight.supportingData}
              </p>
            </div>

            {/* Scientific Explanation */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-300 font-mono">
                Neural Anomaly Explanation:
              </span>
              <p className="text-xs text-slate-300 leading-relaxed p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-sans">
                {selectedInsight.explanation}
              </p>
            </div>

            {/* Suggested Action Box */}
            <div className="p-4 rounded-xl bg-sky-950/40 border border-sky-500/30 space-y-2">
              <span className="text-xs font-bold text-sky-300 font-mono flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-sky-400" />
                Suggested Operational Protocol:
              </span>
              <p className="text-xs text-white leading-relaxed font-sans">
                {selectedInsight.suggestedAction}
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => setInspectShipmentId(selectedInsight.shipmentId)}
                className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1.5 font-mono"
              >
                Inspect Full Shipment Dossier ({selectedInsight.shipmentCode}){" "}
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  alert(
                    `Dispatch intervention broadcast sent for vehicle ${selectedInsight.vehicleNumber}`
                  )
                }
              >
                Execute Suggested Intervention
              </Button>
            </div>
          </Card>
        ) : null}
      </div>

      {/* Inspect Shipment Modal */}
      {inspectedShipmentObj && (
        <ShipmentDetailModal
          shipment={inspectedShipmentObj}
          onClose={() => setInspectShipmentId(null)}
        />
      )}
    </DashboardShell>
  );
}
