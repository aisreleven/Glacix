"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Eye, Thermometer } from "lucide-react";
import { useGlacix } from "@/lib/context/GlacixContext";
import { formatTemp } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { ShipmentDetailModal } from "@/components/shipments/ShipmentDetailModal";
import { Shipment } from "@/types";

export function RecentShipmentsTable() {
  const { shipments, tempUnit } = useGlacix();
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  const displayShipments = shipments.slice(0, 7);

  const getStatusBadge = (status: Shipment["status"]) => {
    switch (status) {
      case "in_transit":
        return (
          <Badge variant="cyan" size="sm" dot>
            In Transit
          </Badge>
        );
      case "loading":
        return (
          <Badge variant="info" size="sm">
            Loading Dock
          </Badge>
        );
      case "delivered":
        return (
          <Badge variant="success" size="sm">
            Delivered
          </Badge>
        );
      case "delayed":
        return (
          <Badge variant="danger" size="sm" dot>
            Delayed
          </Badge>
        );
      case "customs_hold":
        return (
          <Badge variant="warning" size="sm">
            Customs Hold
          </Badge>
        );
      default:
        return <Badge size="sm">{status}</Badge>;
    }
  };

  const getRiskBadge = (risk: Shipment["riskLevel"]) => {
    switch (risk) {
      case "low":
        return (
          <Badge variant="success" size="sm">
            Low Risk
          </Badge>
        );
      case "medium":
        return (
          <Badge variant="warning" size="sm">
            Medium
          </Badge>
        );
      case "high":
        return (
          <Badge variant="danger" size="sm">
            High Risk
          </Badge>
        );
      case "critical":
        return (
          <Badge variant="danger" size="sm" dot>
            Critical
          </Badge>
        );
      default:
        return <Badge size="sm">{risk}</Badge>;
    }
  };

  return (
    <>
      <Card>
        <CardHeader className="py-3.5">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-semibold">
              Recent Cold-Chain Shipments
            </CardTitle>
            <DemoDataTag size="xs" />
          </div>
          <Link
            href="/dashboard/shipments"
            className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
          >
            All Shipments ({shipments.length}) <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </CardHeader>

        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-950/70 border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Shipment ID</th>
                <th className="py-3 px-3">Vehicle</th>
                <th className="py-3 px-4">Route</th>
                <th className="py-3 px-3">Cargo Type</th>
                <th className="py-3 px-3">Temp</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">AI Risk</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {displayShipments.map((shipment) => {
                const isTempAlert =
                  shipment.tempStatus === "critical" || shipment.tempStatus === "warning";

                return (
                  <tr
                    key={shipment.id}
                    className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                    onClick={() => setSelectedShipment(shipment)}
                  >
                    <td className="py-3 px-4 font-semibold text-white whitespace-nowrap">
                      {shipment.trackingNumber}
                      <span className="block text-[10px] text-slate-400 font-sans truncate max-w-[120px]">
                        {shipment.customerName}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-300 whitespace-nowrap">
                      {shipment.vehicleNumber}
                    </td>

                    <td className="py-3 px-4 text-slate-300 font-sans text-xs">
                      <div className="flex items-center gap-1.5 truncate max-w-[190px]">
                        <span className="truncate">{shipment.origin.split(",")[0]}</span>
                        <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" />
                        <span className="truncate text-white">
                          {shipment.destination.split(",")[0]}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3 font-sans text-slate-300 whitespace-nowrap">
                      {shipment.cargoType}
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Thermometer
                          className={`w-3 h-3 ${
                            isTempAlert ? "text-rose-400" : "text-sky-400"
                          }`}
                        />
                        <span
                          className={`font-bold ${
                            shipment.tempStatus === "critical"
                              ? "text-rose-400"
                              : shipment.tempStatus === "warning"
                              ? "text-amber-400"
                              : "text-emerald-400"
                          }`}
                        >
                          {formatTemp(shipment.currentTemp, tempUnit)}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      {getStatusBadge(shipment.status)}
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      {getRiskBadge(shipment.riskLevel)}
                    </td>

                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedShipment(shipment);
                        }}
                        className="p-1.5 text-slate-400 hover:text-sky-400 hover:bg-slate-800 rounded-lg transition-colors"
                        title="View Full Shipment Dossier"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Shipment Detail Modal */}
      {selectedShipment && (
        <ShipmentDetailModal
          shipment={selectedShipment}
          onClose={() => setSelectedShipment(null)}
        />
      )}
    </>
  );
}
