"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CargoType, DeviceType, Shipment } from "@/types";
import { useGlacix } from "@/lib/context/GlacixContext";
import { CARGO_PROFILES } from "@/lib/constants";
import { generate24HourReadings } from "@/lib/mock-data";

interface CreateShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateShipmentModal({ isOpen, onClose }: CreateShipmentModalProps) {
  const { vehicles, devices, createShipment } = useGlacix();

  const [customerName, setCustomerName] = useState("");
  const [cargoType, setCargoType] = useState<CargoType>("Biopharmaceuticals");
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || "");
  const [deviceId, setDeviceId] = useState(devices[0]?.id || "");
  const [origin, setOrigin] = useState("Basel Bio-Campus, Switzerland");
  const [destination, setDestination] = useState("Rotterdam Harbour Logistics, Netherlands");
  const [totalDistanceKm, setTotalDistanceKm] = useState(650);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedVehicle = vehicles.find((v) => v.id === vehicleId) || vehicles[0];
    const selectedDevice = devices.find((d) => d.id === deviceId) || devices[0];
    const profile = CARGO_PROFILES[cargoType];

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const trackingNumber = `GLX-${randomSuffix}`;

    const now = new Date();
    const arrivalDate = new Date(now.getTime() + 14 * 3600 * 1000);

    const nominalTemp = Number(
      ((profile.tempMin + profile.tempMax) / 2 + (Math.random() - 0.5) * 0.4).toFixed(1)
    );

    const newShipmentData: Omit<Shipment, "id"> = {
      trackingNumber,
      customerName: customerName.trim() || "Global Healthcare Freight",
      vehicleId: selectedVehicle.id,
      vehicleNumber: selectedVehicle.vehicleNumber,
      deviceId: selectedDevice.id,
      deviceType: selectedDevice.model as DeviceType,
      origin,
      destination,
      cargoType,
      departureTime: now.toISOString(),
      estimatedArrival: arrivalDate.toISOString(),
      currentTemp: nominalTemp,
      currentHumidity: Math.round((profile.humidityMin + profile.humidityMax) / 2),
      targetTempMin: profile.tempMin,
      targetTempMax: profile.tempMax,
      targetHumidityMin: profile.humidityMin,
      targetHumidityMax: profile.humidityMax,
      tempStatus: "optimal",
      riskLevel: "low",
      riskScore: Math.floor(8 + Math.random() * 12),
      status: "in_transit",
      doorOpen: false,
      batteryPct: 98,
      networkSignalPct: 95,
      currentSpeedKmH: 74,
      latitude: selectedVehicle.latitude,
      longitude: selectedVehicle.longitude,
      lastUpdated: now.toISOString(),
      totalDistanceKm: Number(totalDistanceKm) || 500,
      completedDistanceKm: 15,
      events: [
        {
          id: `EV-${Date.now()}`,
          timestamp: now.toISOString(),
          title: "Shipment Created & Dispatched",
          description: `Dispatched under ${profile.criticality} temperature control specs (${profile.tempMin}°C to ${profile.tempMax}°C).`,
          type: "milestone",
          location: origin.split(",")[0],
        },
      ],
      temperatureHistory: generate24HourReadings(nominalTemp, 0.3, profile.humidityMin + 10),
    };

    createShipment(newShipmentData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Cold-Chain Shipment"
      description="Initialize an electronic manifest and link active IoT sensors."
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customer & Cargo Profile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Customer / Shipper Name *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Novartis Pharma AG"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Cargo Thermal Profile *
            </label>
            <select
              value={cargoType}
              onChange={(e) => setCargoType(e.target.value as CargoType)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
            >
              {Object.keys(CARGO_PROFILES).map((type) => (
                <option key={type} value={type}>
                  {type} ({CARGO_PROFILES[type as CargoType].tempMin}° to{" "}
                  {CARGO_PROFILES[type as CargoType].tempMax}°C)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Assigned Vehicle & Device */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Assigned Vehicle / Reefer *
            </label>
            <select
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.vehicleNumber} ({v.model.split(" ")[0]} - {v.driverName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Paired GLACIX IoT Device *
            </label>
            <select
              value={deviceId}
              onChange={(e) => setDeviceId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
            >
              {devices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.id} - {d.model} ({d.networkType})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Route Origin & Destination */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Origin Cold Facility *
            </label>
            <input
              type="text"
              required
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="Origin facility & city"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Destination Terminal *
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Destination hospital / depot"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Estimated Distance */}
        <div>
          <label className="block text-xs font-mono text-slate-300 mb-1">
            Total Transit Distance (km)
          </label>
          <input
            type="number"
            value={totalDistanceKm}
            onChange={(e) => setTotalDistanceKm(Number(e.target.value))}
            min={50}
            max={5000}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Thermal Specification Preview Card */}
        <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-500/20 text-xs font-mono text-sky-200">
          <p className="font-bold text-white mb-1">Telemetry Compliance Envelope:</p>
          <div className="flex justify-between">
            <span>Target Temperature:</span>
            <span className="font-bold text-emerald-400">
              {CARGO_PROFILES[cargoType].tempMin}°C to {CARGO_PROFILES[cargoType].tempMax}°C
            </span>
          </div>
          <div className="flex justify-between mt-1">
            <span>Criticality Level:</span>
            <span className="text-white">{CARGO_PROFILES[cargoType].criticality}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-sans">
            {CARGO_PROFILES[cargoType].description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
          <Button type="button" variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            Initialize Shipment Manifest
          </Button>
        </div>
      </form>
    </Modal>
  );
}
