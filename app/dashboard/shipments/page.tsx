"use client";

import React, { useState, useMemo } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import { CargoType, RiskLevel, Shipment, ShipmentStatus } from "@/types";
import { formatTemp, formatDateTime } from "@/lib/utils";
import {
  Package,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  ArrowRight,
  Eye,
  Thermometer,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Flame,
} from "lucide-react";
import { ShipmentDetailModal } from "@/components/shipments/ShipmentDetailModal";
import { CreateShipmentModal } from "@/components/shipments/CreateShipmentModal";

export default function ShipmentsPage() {
  const { shipments, tempUnit } = useGlacix();

  const [search, setSearch] = useState("");
  const [cargoFilter, setCargoFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"departure" | "arrival" | "temp" | "risk" | "id">("departure");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Filter and sort
  const filteredShipments = useMemo(() => {
    return shipments
      .filter((s) => {
        const matchesSearch =
          s.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
          s.customerName.toLowerCase().includes(search.toLowerCase()) ||
          s.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
          s.origin.toLowerCase().includes(search.toLowerCase()) ||
          s.destination.toLowerCase().includes(search.toLowerCase());

        const matchesCargo = cargoFilter === "all" || s.cargoType === cargoFilter;
        const matchesStatus = statusFilter === "all" || s.status === statusFilter;
        const matchesRisk = riskFilter === "all" || s.riskLevel === riskFilter;

        return matchesSearch && matchesCargo && matchesStatus && matchesRisk;
      })
      .sort((a, b) => {
        let valA: any = a.departureTime;
        let valB: any = b.departureTime;

        if (sortBy === "arrival") {
          valA = a.estimatedArrival;
          valB = b.estimatedArrival;
        } else if (sortBy === "temp") {
          valA = a.currentTemp;
          valB = b.currentTemp;
        } else if (sortBy === "risk") {
          valA = a.riskScore;
          valB = b.riskScore;
        } else if (sortBy === "id") {
          valA = a.trackingNumber;
          valB = b.trackingNumber;
        }

        if (valA < valB) return sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
  }, [shipments, search, cargoFilter, statusFilter, riskFilter, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredShipments.length / itemsPerPage) || 1;
  const paginatedShipments = filteredShipments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: ShipmentStatus) => {
    switch (status) {
      case "in_transit":
        return <Badge variant="cyan" size="sm" dot>In Transit</Badge>;
      case "loading":
        return <Badge variant="info" size="sm">Loading Dock</Badge>;
      case "delivered":
        return <Badge variant="success" size="sm">Delivered</Badge>;
      case "delayed":
        return <Badge variant="danger" size="sm" dot>Delayed</Badge>;
      case "customs_hold":
        return <Badge variant="warning" size="sm">Customs Hold</Badge>;
      default:
        return <Badge size="sm">{status}</Badge>;
    }
  };

  const getRiskBadge = (risk: RiskLevel) => {
    switch (risk) {
      case "low":
        return <Badge variant="success" size="sm">Low Risk</Badge>;
      case "medium":
        return <Badge variant="warning" size="sm">Medium</Badge>;
      case "high":
        return <Badge variant="danger" size="sm">High Risk</Badge>;
      case "critical":
        return <Badge variant="danger" size="sm" dot>Critical</Badge>;
      default:
        return <Badge size="sm">{risk}</Badge>;
    }
  };

  return (
    <DashboardShell>
      {/* Header with Title and Create Shipment Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Cold-Chain Shipments & Manifests
            </h1>
            <DemoDataTag size="sm" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            End-to-end pharmaceutical, biologic and fresh logistics custody tracking.
          </p>
        </div>

        <Button
          onClick={() => setIsCreateOpen(true)}
          variant="primary"
          size="md"
          className="shadow-lg shadow-sky-500/20"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Create Shipment
        </Button>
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
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by ID, customer, vehicle, origin or destination..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          {/* Dropdown Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Cargo Type Filter */}
            <select
              value={cargoFilter}
              onChange={(e) => {
                setCargoFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="all">All Cargo Types</option>
              <option value="Biopharmaceuticals">Biopharmaceuticals</option>
              <option value="mRNA Vaccines">mRNA Vaccines</option>
              <option value="Organic Dairy">Organic Dairy</option>
              <option value="Premium Seafood">Premium Seafood</option>
              <option value="Frozen Meat">Frozen Meat</option>
              <option value="Fresh Produce">Fresh Produce</option>
              <option value="Plasma & Blood Products">Plasma & Blood</option>
              <option value="Clinical Trials">Clinical Trials</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="in_transit">In Transit</option>
              <option value="loading">Loading</option>
              <option value="delivered">Delivered</option>
              <option value="delayed">Delayed</option>
              <option value="customs_hold">Customs Hold</option>
            </select>

            {/* Risk Filter */}
            <select
              value={riskFilter}
              onChange={(e) => {
                setRiskFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:outline-none"
            >
              <option value="all">All Risk Levels</option>
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
              <option value="critical">Critical Risk</option>
            </select>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs text-slate-300 font-mono focus:outline-none"
              >
                <option value="departure" className="bg-slate-900">Departure</option>
                <option value="arrival" className="bg-slate-900">ETA</option>
                <option value="temp" className="bg-slate-900">Temperature</option>
                <option value="risk" className="bg-slate-900">Risk Score</option>
                <option value="id" className="bg-slate-900">Tracking ID</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className="text-[10px] font-mono text-sky-400 ml-1 px-1 rounded hover:bg-slate-800"
                title="Toggle sort direction"
              >
                {sortOrder.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Shipments Data Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Shipment ID</th>
                <th className="py-3.5 px-3">Customer</th>
                <th className="py-3.5 px-3">Vehicle</th>
                <th className="py-3.5 px-4">Route (Origin → Destination)</th>
                <th className="py-3.5 px-3">Cargo Type</th>
                <th className="py-3.5 px-3">Departure</th>
                <th className="py-3.5 px-3">Expected ETA</th>
                <th className="py-3.5 px-3">Current Temp</th>
                <th className="py-3.5 px-3">AI Risk</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {paginatedShipments.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-slate-400 text-xs font-sans">
                    No shipments match the selected filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedShipments.map((shipment) => {
                  const isTempAlert =
                    shipment.tempStatus === "critical" || shipment.tempStatus === "warning";

                  return (
                    <tr
                      key={shipment.id}
                      onClick={() => setSelectedShipment(shipment)}
                      className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                        {shipment.trackingNumber}
                      </td>

                      <td className="py-3.5 px-3 font-sans text-slate-200 whitespace-nowrap">
                        {shipment.customerName}
                      </td>

                      <td className="py-3.5 px-3 text-slate-300 whitespace-nowrap">
                        {shipment.vehicleNumber}
                      </td>

                      <td className="py-3.5 px-4 font-sans text-slate-300">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="truncate max-w-[120px]">{shipment.origin.split(",")[0]}</span>
                          <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" />
                          <span className="truncate max-w-[120px] text-white">
                            {shipment.destination.split(",")[0]}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-3 font-sans text-slate-300 whitespace-nowrap">
                        {shipment.cargoType}
                      </td>

                      <td className="py-3.5 px-3 text-[11px] text-slate-400 whitespace-nowrap">
                        {formatDateTime(shipment.departureTime)}
                      </td>

                      <td className="py-3.5 px-3 text-[11px] text-slate-300 whitespace-nowrap">
                        {formatDateTime(shipment.estimatedArrival)}
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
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

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {getRiskBadge(shipment.riskLevel)}
                      </td>

                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {getStatusBadge(shipment.status)}
                      </td>

                      <td className="py-3.5 px-3 text-right whitespace-nowrap">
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
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            Showing {paginatedShipments.length} of {filteredShipments.length} shipments
          </span>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="text-xs font-mono"
            >
              <ChevronLeft className="w-3.5 h-3.5 mr-1" />
              Previous
            </Button>
            <span className="text-xs font-mono text-slate-300 px-2">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="text-xs font-mono"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Shipment Detail Modal */}
      {selectedShipment && (
        <ShipmentDetailModal
          shipment={selectedShipment}
          onClose={() => setSelectedShipment(null)}
        />
      )}

      {/* Create Shipment Modal */}
      <CreateShipmentModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </DashboardShell>
  );
}
