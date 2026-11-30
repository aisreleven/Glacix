import { CargoType, DeviceType, SystemThresholds } from "@/types";

export const BRAND = {
  name: "GLACIX",
  tagline: "Beyond Cold. Beyond Limits.",
  subtext: "Enterprise Cold-Chain Intelligence & IoT Fleet Telemetry",
  version: "v4.8.2-PROD",
};

export const DEFAULT_THRESHOLDS: SystemThresholds = {
  tempMinWarning: 2.0,
  tempMaxWarning: 7.5,
  tempMinCritical: 0.5,
  tempMaxCritical: 9.0,
  humidityMaxWarning: 65,
  humidityMaxCritical: 75,
  doorOpenTimeoutMinutes: 8,
  offlineTimeoutMinutes: 15,
};

export const CARGO_PROFILES: Record<
  CargoType,
  {
    tempMin: number;
    tempMax: number;
    humidityMin: number;
    humidityMax: number;
    description: string;
    criticality: "Standard" | "Strict" | "Ultra-Strict";
  }
> = {
  "Biopharmaceuticals": {
    tempMin: 2.0,
    tempMax: 8.0,
    humidityMin: 35,
    humidityMax: 60,
    description: "Requires WHO GDP certified cold storage (2°C to 8°C).",
    criticality: "Ultra-Strict",
  },
  "mRNA Vaccines": {
    tempMin: -25.0,
    tempMax: -15.0,
    humidityMin: 20,
    humidityMax: 50,
    description: "Sub-zero frozen chain (-20°C target nominal).",
    criticality: "Ultra-Strict",
  },
  "Organic Dairy": {
    tempMin: 1.5,
    tempMax: 4.5,
    humidityMin: 40,
    humidityMax: 70,
    description: "Pasteurized and unpasteurized organic milk & artisan cheese.",
    criticality: "Strict",
  },
  "Premium Seafood": {
    tempMin: -1.0,
    tempMax: 2.0,
    humidityMin: 60,
    humidityMax: 85,
    description: "Wild catch chilled fresh on crushed ice.",
    criticality: "Strict",
  },
  "Frozen Meat": {
    tempMin: -22.0,
    tempMax: -18.0,
    humidityMin: 30,
    humidityMax: 60,
    description: "Deep freeze transport (-18°C or lower).",
    criticality: "Standard",
  },
  "Fresh Produce": {
    tempMin: 4.0,
    tempMax: 10.0,
    humidityMin: 70,
    humidityMax: 90,
    description: "Berries, specialty greens and controlled atmosphere fruits.",
    criticality: "Standard",
  },
  "Plasma & Blood Products": {
    tempMin: 1.0,
    tempMax: 6.0,
    humidityMin: 30,
    humidityMax: 55,
    description: "Medical-grade biologics with dual probe validation.",
    criticality: "Ultra-Strict",
  },
  "Clinical Trials": {
    tempMin: 2.0,
    tempMax: 8.0,
    humidityMin: 30,
    humidityMax: 55,
    description: "Investigational medicinal products with tamper sensors.",
    criticality: "Ultra-Strict",
  },
};

export const DEVICE_SPECS: Record<
  DeviceType,
  {
    batteryLife: string;
    connectivity: string;
    accuracy: string;
    formFactor: string;
    useCase: string;
  }
> = {
  "GLACIX Go Portable": {
    batteryLife: "90 Days (Rechargeable Li-Ion)",
    connectivity: "4G LTE-M / NB-IoT / GPS",
    accuracy: "±0.15°C / ±2.0% RH",
    formFactor: "Ruggedized IP67 Handheld / Pallet tag",
    useCase: "In-box and pallet-level high-value pharmaceutical tracking",
  },
  "GLACIX Go Fixed": {
    batteryLife: "5 Years (Internal Backup + 12/24V Reefer direct)",
    connectivity: "4G LTE-M / Dual SIM / CAN-bus / GPS",
    accuracy: "±0.1°C / ±1.5% RH",
    formFactor: "Heavy industrial DIN / Chassis mount",
    useCase: "Refrigerated truck telematics & compressor telemetry",
  },
  "GLACIX Anchor": {
    batteryLife: "Mains Powered + 72h LiFePO4 battery failover",
    connectivity: "Ethernet / Wi-Fi 6 / LoRaWAN gateway / Cellular",
    accuracy: "Gateway Hub (Supports up to 64 wireless sensors)",
    formFactor: "Industrial wall-mount hub with dual antennas",
    useCase: "Cold-storage warehouse, blast chillers and cross-docking bays",
  },
  "GLACIX Probe": {
    batteryLife: "3 Years continuous",
    connectivity: "Bluetooth Low Energy 5.4 to Anchor / Go",
    accuracy: "±0.05°C (Ultra-precision PT100 platinum RTD)",
    formFactor: "Stainless steel food-grade immersion probe (IP69K)",
    useCase: "Core cargo immersion, cryogenic vials and meat insertion",
  },
  "GLACIX Lite": {
    batteryLife: "180 Days (Single-use or Multi-use replaceable)",
    connectivity: "Cellular Cat-M1 / QR Cloud Pairing",
    accuracy: "±0.3°C / ±3.0% RH",
    formFactor: "Slim credit-card profile",
    useCase: "Export containers, one-way distribution and clinical kits",
  },
  "GLACIX Alert": {
    batteryLife: "2 Years (CR123A battery)",
    connectivity: "BLE 5.2 / Sub-GHz RF Mesh",
    accuracy: "Magnetic hall effect (0.1ms door delta response)",
    formFactor: "Compact hermetic enclosure with visual LED beacon",
    useCase: "Reefer door open/close intrusion and thermal curtain monitoring",
  },
};
