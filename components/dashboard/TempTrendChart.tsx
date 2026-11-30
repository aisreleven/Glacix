"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import { useGlacix } from "@/lib/context/GlacixContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { formatTemp } from "@/lib/utils";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";

export function TempTrendChart() {
  const { shipments, tempUnit } = useGlacix();
  const [selectedShipmentId, setSelectedShipmentId] = useState<string>("SHP-803"); // Flagged shipment by default or SHP-801

  const activeShipments = shipments.slice(0, 8);
  const currentShipment =
    shipments.find((s) => s.id === selectedShipmentId) || shipments[0];

  const data = currentShipment.temperatureHistory;
  const targetMin = currentShipment.targetTempMin;
  const targetMax = currentShipment.targetTempMax;

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      const tempVal = point.temperature;
      const isExcursion = tempVal > targetMax || tempVal < targetMin;

      return (
        <div className="bg-slate-900 border border-slate-700/80 p-3 rounded-xl shadow-2xl text-xs font-mono">
          <p className="text-slate-400 font-medium mb-1">Time: {label}</p>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-slate-300">Temp:</span>
            <span
              className={`font-bold ${
                isExcursion ? "text-rose-400" : "text-emerald-400"
              }`}
            >
              {formatTemp(tempVal, tempUnit)}
            </span>
            {isExcursion && (
              <span className="text-[10px] bg-rose-950 text-rose-300 border border-rose-500/30 px-1 rounded">
                EXCURSION
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span>Humidity:</span>
            <span className="text-cyan-300">{point.humidity}%</span>
          </div>
          {point.doorOpen && (
            <p className="mt-1 text-[10px] text-amber-300 bg-amber-950/60 px-1 py-0.5 rounded">
              Door open event logged
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-semibold">
              24-Hour Thermal Telemetry & Excursion Band
            </CardTitle>
            <DemoDataTag size="xs" />
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Target envelope: {formatTemp(targetMin, tempUnit)} to{" "}
            {formatTemp(targetMax, tempUnit)} ({currentShipment.cargoType})
          </p>
        </div>

        {/* Shipment Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 font-mono hidden sm:inline">
            Shipment:
          </label>
          <select
            value={selectedShipmentId}
            onChange={(e) => setSelectedShipmentId(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 font-mono focus:outline-none focus:border-sky-500"
          >
            {activeShipments.map((s) => (
              <option key={s.id} value={s.id}>
                {s.trackingNumber} ({s.cargoType})
              </option>
            ))}
          </select>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        {/* Status Pill Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span className="text-slate-400 font-mono text-[11px]">Sensor Trace</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/20 border border-emerald-500/40" />
              <span className="text-slate-400 font-mono text-[11px]">Acceptable Band</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="text-slate-400 font-mono text-[11px]">Excursion Ceiling</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-mono">
            <span className="text-slate-400">Current:</span>
            <span
              className={`font-bold ${
                currentShipment.tempStatus === "critical"
                  ? "text-rose-400"
                  : currentShipment.tempStatus === "warning"
                  ? "text-amber-400"
                  : "text-emerald-400"
              }`}
            >
              {formatTemp(currentShipment.currentTemp, tempUnit)}
            </span>
          </div>
        </div>

        {/* Recharts chart */}
        <div className="h-64 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

              <XAxis
                dataKey="timestamp"
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: "#334155" }}
                interval={3}
              />

              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: "#334155" }}
                tickFormatter={(val) => `${val}°`}
              />

              <Tooltip content={<CustomTooltip />} />

              {/* Acceptable Band Area */}
              <ReferenceArea
                y1={targetMin}
                y2={targetMax}
                fill="#10b981"
                fillOpacity={0.08}
                stroke="#10b981"
                strokeOpacity={0.3}
                strokeDasharray="2 2"
              />

              {/* Upper Ceiling Line */}
              <ReferenceLine
                y={targetMax}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{
                  value: `Max: ${targetMax}°C`,
                  position: "insideTopRight",
                  fill: "#ef4444",
                  fontSize: 10,
                }}
              />

              {/* Lower Floor Line */}
              <ReferenceLine
                y={targetMin}
                stroke="#0284c7"
                strokeDasharray="3 3"
                label={{
                  value: `Min: ${targetMin}°C`,
                  position: "insideBottomRight",
                  fill: "#38bdf8",
                  fontSize: 10,
                }}
              />

              <Area
                type="monotone"
                dataKey="temperature"
                stroke="#38bdf8"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#tempGradient)"
                dot={false}
                activeDot={{ r: 5, fill: "#38bdf8", stroke: "#0f172a", strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
