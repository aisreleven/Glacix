"use client";

import React from "react";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { Device } from "@/types";
import { DEVICE_SPECS } from "@/lib/constants";
import {
  Cpu,
  Battery,
  Wifi,
  Calendar,
  Truck,
  MapPin,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Sliders,
  ShieldCheck,
  Radio,
} from "lucide-react";

interface DeviceDetailModalProps {
  device: Device;
  onClose: () => void;
}

export function DeviceDetailModal({ device, onClose }: DeviceDetailModalProps) {
  const specs = DEVICE_SPECS[device.model];

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={`Device Diagnostics — ${device.id}`}
      description={`${device.model} • S/N: ${device.serialNumber}`}
      maxWidth="lg"
    >
      <div className="space-y-4 font-sans">
        {/* Top Status Banner */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <span className="text-[10px] font-mono text-slate-400">CONNECTIVITY</span>
            <div className="flex items-center gap-1.5 mt-1 font-mono">
              <span
                className={`w-2 h-2 rounded-full ${
                  device.networkStatus === "online"
                    ? "bg-emerald-400 animate-pulse"
                    : device.networkStatus === "weak_signal"
                    ? "bg-amber-400"
                    : "bg-rose-500"
                }`}
              />
              <span className="text-sm font-bold text-white uppercase">
                {device.networkStatus}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              {device.networkType} ({device.signalStrengthDbm} dBm)
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono text-slate-400">BATTERY HEALTH</span>
            <div className="flex items-center gap-1.5 mt-1 font-mono">
              <Battery
                className={`w-4 h-4 ${
                  device.batteryPct < 20
                    ? "text-rose-400"
                    : device.batteryPct < 50
                    ? "text-amber-400"
                    : "text-emerald-400"
                }`}
              />
              <span className="text-sm font-bold text-white">{device.batteryPct}%</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              {device.batteryVoltage}V Direct
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono text-slate-400">DEVICE HEALTH</span>
            <div className="flex items-center gap-1.5 mt-1 font-mono">
              <span className="text-sm font-bold text-emerald-400 uppercase">
                {device.deviceHealth}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              HW Temp: {device.hardwareTempC}°C
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono text-slate-400">FIRMWARE</span>
            <div className="flex items-center gap-1.5 mt-1 font-mono">
              <span className="text-sm font-bold text-sky-400">{device.firmwareVersion}</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">OTA Up to date</span>
          </div>
        </div>

        {/* Hardware Specifications from constants */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold text-slate-200 font-mono flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-sky-400" />
              Factory Specification Dossier
            </h4>
            <DemoDataTag size="xs" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono pt-1">
            <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">SENSOR ACCURACY</span>
              <span className="text-emerald-300 font-bold">{device.sensorAccuracy}</span>
            </div>

            <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">BATTERY ENDURANCE</span>
              <span className="text-slate-200">{specs?.batteryLife || "3 Years"}</span>
            </div>

            <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">FORM FACTOR & RATING</span>
              <span className="text-slate-200">{specs?.formFactor || "IP67 Industrial"}</span>
            </div>

            <div className="p-2.5 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">PRIMARY DEPLOYMENT</span>
              <span className="text-slate-200 truncate">{specs?.useCase || "Cold chain asset"}</span>
            </div>
          </div>
        </div>

        {/* Assignment & Calibration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs font-mono">
            <span className="text-slate-400 font-bold block mb-1">ASSET LINKAGE</span>
            <div className="flex justify-between">
              <span className="text-slate-500">Assigned Vehicle:</span>
              <span className="text-white">{device.assignedVehicleNumber || "Unassigned"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Active Shipment:</span>
              <span className="text-sky-300">{device.assignedShipmentId || "None"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Physical Location:</span>
              <span className="text-slate-300 truncate max-w-[140px]">
                {device.currentLocation}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs font-mono">
            <span className="text-slate-400 font-bold block mb-1">MAINTENANCE & NIST</span>
            <div className="flex justify-between">
              <span className="text-slate-500">Next Calibration:</span>
              <span className="text-white">{device.calibrationDueDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Sampling Interval:</span>
              <span className="text-slate-300">{device.samplingIntervalSeconds} seconds</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Last Ping:</span>
              <span className="text-emerald-400">{device.lastPing}</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
