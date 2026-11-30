"use client";

import React from "react";
import Link from "next/link";
import {
  BellRing,
  Flame,
  AlertTriangle,
  Info,
  CheckCircle,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoDataTag } from "@/components/ui/DemoDataTag";

export function RecentAlertsList() {
  const { alerts, acknowledgeAlert, resolveAlert } = useGlacix();

  const activeAlerts = alerts
    .filter((a) => a.status === "active" || a.status === "acknowledged")
    .slice(0, 5);

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Flame className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />;
      default:
        return <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />;
    }
  };

  return (
    <Card className="col-span-1">
      <CardHeader className="py-3.5">
        <div className="flex items-center gap-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            Recent Active Incidents
          </CardTitle>
          <DemoDataTag size="xs" />
        </div>
        <Link
          href="/dashboard/alerts"
          className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
        >
          Alert Center <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 divide-y divide-slate-800/80">
        {activeAlerts.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400">
            <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-80" />
            No active incidents. Cold chain within nominal parameters.
          </div>
        ) : (
          activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 hover:bg-slate-800/30 transition-colors flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                {getSeverityIcon(alert.severity)}
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold text-slate-100">{alert.title}</p>
                    {alert.status === "acknowledged" && (
                      <span className="text-[10px] font-mono bg-sky-950 text-sky-300 border border-sky-500/30 px-1.5 py-0.2 rounded">
                        ACK
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {alert.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-mono text-slate-500">
                    {alert.vehicleNumber && (
                      <span className="text-slate-300 font-semibold">
                        {alert.vehicleNumber}
                      </span>
                    )}
                    {alert.shipmentCode && (
                      <span className="text-slate-400">({alert.shipmentCode})</span>
                    )}
                    {alert.valueRecorded && (
                      <span className="text-rose-400 font-bold bg-rose-950/60 px-1 rounded">
                        {alert.valueRecorded}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="shrink-0 flex flex-col gap-1.5">
                {alert.status === "active" ? (
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="text-[11px] font-mono text-sky-400 hover:text-sky-300 bg-sky-950/80 hover:bg-sky-900 border border-sky-500/30 px-2 py-1 rounded transition-colors"
                  >
                    Ack
                  </button>
                ) : (
                  <button
                    onClick={() => resolveAlert(alert.id)}
                    className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 px-2 py-1 rounded transition-colors"
                  >
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
