"use client";

import React from "react";
import Link from "next/link";
import { BrainCircuit, Sparkles, AlertTriangle, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { Badge } from "@/components/ui/Badge";

export function AIInsightsSummary() {
  const { aiInsights } = useGlacix();

  const primaryInsight = aiInsights[0]; // Highest priority
  const secondaryInsight = aiInsights[1];

  return (
    <Card className="col-span-1 border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/20">
      <CardHeader className="py-3.5 border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400">
            <BrainCircuit className="w-3.5 h-3.5" />
          </div>
          <div>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              AI Risk Intelligence
            </CardTitle>
          </div>
          <DemoDataTag size="xs" text="SIMULATED AI" />
        </div>
        <Link
          href="/dashboard/intelligence"
          className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
        >
          Intelligence Center <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="space-y-4 pt-3">
        {/* Important notice for demo data / non-regulatory compliance disclaimer */}
        <div className="p-2.5 rounded-lg bg-sky-950/40 border border-sky-500/20 text-[11px] text-sky-300/90 leading-relaxed font-sans">
          <span className="font-semibold text-white">Demonstration AI Model:</span> Simulated
          neural anomaly detection based on mock IoT telemetry streams. Not certified for regulatory
          spoilage or clinical clearance.
        </div>

        {/* Highlighted Top Threat Insight */}
        {primaryInsight && (
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-rose-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span className="text-[11px] font-mono font-bold text-rose-400">
                  CRITICAL ANOMALY
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-rose-300 bg-rose-950/80 border border-rose-500/30 px-2 py-0.5 rounded">
                Risk Score {primaryInsight.riskScore}/100
              </span>
            </div>

            <h4 className="text-xs font-semibold text-white leading-snug">
              {primaryInsight.event}
            </h4>

            <p className="text-[11px] text-slate-300 line-clamp-2">
              {primaryInsight.explanation}
            </p>

            <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[11px] font-sans text-sky-200">
              <span className="font-semibold text-sky-400">Suggested Action: </span>
              {primaryInsight.suggestedAction}
            </div>

            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-slate-400">
              <span>{primaryInsight.shipmentCode} ({primaryInsight.vehicleNumber})</span>
              <span>Detected {primaryInsight.detectedAt}</span>
            </div>
          </div>
        )}

        {/* Secondary insight preview */}
        {secondaryInsight && (
          <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-200 truncate max-w-[240px]">
                {secondaryInsight.event}
              </p>
              <p className="text-[10px] font-mono text-slate-400">
                {secondaryInsight.vehicleNumber} • Risk {secondaryInsight.riskScore}/100
              </p>
            </div>
            <Link
              href="/dashboard/intelligence"
              className="text-xs text-sky-400 hover:text-sky-300 font-mono shrink-0"
            >
              Analyze
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
