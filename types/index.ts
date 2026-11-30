export type CargoType =
  | "Biopharmaceuticals"
  | "mRNA Vaccines"
  | "Organic Dairy"
  | "Premium Seafood"
  | "Frozen Meat"
  | "Fresh Produce"
  | "Plasma & Blood Products"
  | "Clinical Trials";

export type ShipmentStatus =
  | "in_transit"
  | "loading"
  | "delivered"
  | "delayed"
  | "customs_hold";

export type TemperatureStatus = "optimal" | "warning" | "critical";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type DeviceType =
  | "GLACIX Go Portable"
  | "GLACIX Go Fixed"
  | "GLACIX Anchor"
  | "GLACIX Probe"
  | "GLACIX Lite"
  | "GLACIX Alert";

export type DeviceStatus = "online" | "offline" | "low_battery" | "maintenance";

export type AlertCategory =
  | "temperature_warning"
  | "temperature_critical"
  | "humidity_warning"
  | "device_offline"
  | "low_battery"
  | "door_activity"
  | "gps_unavailable";

export type AlertSeverity = "critical" | "warning" | "info";

export type AlertStatus = "active" | "acknowledged" | "resolved";

export interface SensorReading {
  timestamp: string;
  temperature: number; // in Celsius
  humidity: number; // in %
  battery: number; // 0-100%
  doorOpen: boolean;
  latitude: number;
  longitude: number;
  speedKmH: number;
}

export interface ShipmentEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: "status" | "alert" | "milestone" | "door";
  location?: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  customerName: string;
  vehicleId: string;
  vehicleNumber: string;
  deviceId: string;
  deviceType: DeviceType;
  origin: string;
  destination: string;
  cargoType: CargoType;
  departureTime: string;
  estimatedArrival: string;
  actualArrival?: string;
  currentTemp: number;
  currentHumidity: number;
  targetTempMin: number;
  targetTempMax: number;
  targetHumidityMin: number;
  targetHumidityMax: number;
  tempStatus: TemperatureStatus;
  riskLevel: RiskLevel;
  riskScore: number; // 0-100
  status: ShipmentStatus;
  doorOpen: boolean;
  batteryPct: number;
  networkSignalPct: number;
  currentSpeedKmH: number;
  latitude: number;
  longitude: number;
  lastUpdated: string;
  totalDistanceKm: number;
  completedDistanceKm: number;
  events: ShipmentEvent[];
  temperatureHistory: { timestamp: string; temperature: number; humidity: number }[];
}

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  model: string;
  driverName: string;
  driverPhone: string;
  status: "moving" | "stopped" | "idle" | "maintenance";
  currentShipmentId?: string;
  currentShipmentCode?: string;
  deviceId: string;
  latitude: number;
  longitude: number;
  currentSpeedKmH: number;
  heading: number; // degrees
  temperature: number;
  humidity: number;
  fuelPct: number;
  reeferStatus: "cooling" | "defrost" | "standby" | "off";
  hasActiveAlert: boolean;
  lastUpdated: string;
  locationName: string;
}

export interface Device {
  id: string;
  serialNumber: string;
  model: DeviceType;
  firmwareVersion: string;
  assignedVehicleId?: string;
  assignedVehicleNumber?: string;
  assignedShipmentId?: string;
  currentLocation: string;
  batteryPct: number;
  batteryVoltage: number;
  networkStatus: "online" | "offline" | "weak_signal";
  networkType: "4G LTE-M" | "NB-IoT" | "Satellite Failover" | "BLE 5.2";
  signalStrengthDbm: number;
  deviceHealth: "healthy" | "warning" | "critical" | "offline" | "maintenance";
  calibrationDueDate: string;
  lastPing: string;
  samplingIntervalSeconds: number;
  sensorAccuracy: string;
  hardwareTempC: number;
}

export interface Alert {
  id: string;
  category: AlertCategory;
  title: string;
  description: string;
  shipmentId?: string;
  shipmentCode?: string;
  vehicleId?: string;
  vehicleNumber?: string;
  deviceId?: string;
  severity: AlertSeverity;
  status: AlertStatus;
  createdAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  resolvedBy?: string;
  valueRecorded?: string;
  thresholdLimit?: string;
  location?: string;
}

export interface AIInsight {
  id: string;
  event: string;
  shipmentId: string;
  shipmentCode: string;
  vehicleNumber: string;
  cargoType: CargoType;
  riskLevel: RiskLevel;
  riskScore: number;
  supportingData: string;
  explanation: string;
  suggestedAction: string;
  detectedAt: string;
  category:
    | "temperature_fluctuation"
    | "repeated_deviations"
    | "humidity_spike"
    | "door_compromise"
    | "missing_telemetry"
    | "route_delay_risk";
}

export interface Organization {
  name: string;
  slug: string;
  tier: "Enterprise Tier" | "Pro" | "Global Fleet";
  activeRegions: string[];
  totalAssetsMonitored: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Lead Cold-Chain Dispatcher" | "Fleet Operations Director" | "Quality Assurance Manager";
  avatarUrl: string;
  organization: string;
}

export interface SystemThresholds {
  tempMinWarning: number;
  tempMaxWarning: number;
  tempMinCritical: number;
  tempMaxCritical: number;
  humidityMaxWarning: number;
  humidityMaxCritical: number;
  doorOpenTimeoutMinutes: number;
  offlineTimeoutMinutes: number;
}
