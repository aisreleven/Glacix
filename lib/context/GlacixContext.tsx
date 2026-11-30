"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Shipment,
  Vehicle,
  Device,
  Alert,
  AIInsight,
  Organization,
  User,
  SystemThresholds,
} from "@/types";
import {
  initialAlerts,
  initialDevices,
  initialOrganization,
  initialShipments,
  initialUser,
  initialVehicles,
  initialAIInsights,
} from "../mock-data";
import { DEFAULT_THRESHOLDS } from "../constants";

interface GlacixContextType {
  shipments: Shipment[];
  vehicles: Vehicle[];
  devices: Device[];
  alerts: Alert[];
  aiInsights: AIInsight[];
  user: User;
  organization: Organization;
  thresholds: SystemThresholds;
  tempUnit: "C" | "F";
  isLiveSimulationActive: boolean;
  searchQuery: string;
  selectedDateRange: string;
  lastSimulatedTick: Date;
  isAuthenticated: boolean;
  
  // Actions
  login: (email?: string, password?: string) => Promise<boolean>;
  logout: () => void;
  toggleLiveSimulation: () => void;
  setSearchQuery: (query: string) => void;
  setSelectedDateRange: (range: string) => void;
  setTempUnit: (unit: "C" | "F") => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  createShipment: (newShipment: Omit<Shipment, "id">) => Shipment;
  updateThresholds: (thresholds: Partial<SystemThresholds>) => void;
  updateUser: (userData: Partial<User>) => void;
  updateOrganization: (orgData: Partial<Organization>) => void;
  resetToDemoDefaults: () => void;
}

const GlacixContext = createContext<GlacixContextType | undefined>(undefined);

const LOCAL_STORAGE_PREFIX = "glacix_tower_";

export function GlacixProvider({ children }: { children: React.ReactNode }) {
  const [shipments, setShipments] = useState<Shipment[]>(initialShipments);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [aiInsights, setAIInsights] = useState<AIInsight[]>(initialAIInsights);
  const [user, setUser] = useState<User>(initialUser);
  const [organization, setOrganization] = useState<Organization>(initialOrganization);
  const [thresholds, setThresholds] = useState<SystemThresholds>(DEFAULT_THRESHOLDS);
  const [tempUnit, setTempUnitState] = useState<"C" | "F">("C");
  const [isLiveSimulationActive, setIsLiveSimulationActive] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDateRange, setSelectedDateRange] = useState<string>("Last 24 Hours");
  const [lastSimulatedTick, setLastSimulatedTick] = useState<Date>(new Date());
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Load persisted user preferences and auth state if in browser
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedAuth = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}auth`);
      if (savedAuth === "true") {
        setIsAuthenticated(true);
      }

      const savedTempUnit = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}temp_unit`);
      if (savedTempUnit === "C" || savedTempUnit === "F") setTempUnitState(savedTempUnit);

      const savedThresholds = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}thresholds`);
      if (savedThresholds) setThresholds(JSON.parse(savedThresholds));

      const savedAlerts = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}alerts`);
      if (savedAlerts) setAlerts(JSON.parse(savedAlerts));

      const savedShipments = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}shipments`);
      if (savedShipments) setShipments(JSON.parse(savedShipments));
    } catch {
      // Fallback cleanly
    }
  }, []);

  // Periodic simulation tick for live IoT feel
  useEffect(() => {
    if (!isLiveSimulationActive) return;

    const interval = setInterval(() => {
      setLastSimulatedTick(new Date());

      // Subtle live jitter to temperatures (+- 0.05°C) and network signals
      setShipments((prev) =>
        prev.map((s) => {
          if (s.status !== "in_transit" && s.status !== "loading") return s;
          const jitter = (Math.random() - 0.49) * 0.1;
          const newTemp = Number((s.currentTemp + jitter).toFixed(2));
          return {
            ...s,
            currentTemp: newTemp,
            lastUpdated: new Date().toISOString(),
          };
        })
      );

      // Jitter vehicles slightly
      setVehicles((prev) =>
        prev.map((v) => {
          if (v.status !== "moving") return v;
          const speedJitter = Math.floor((Math.random() - 0.5) * 4);
          const newSpeed = Math.max(45, Math.min(95, v.currentSpeedKmH + speedJitter));
          return {
            ...v,
            currentSpeedKmH: newSpeed,
            lastUpdated: new Date().toISOString(),
          };
        })
      );
    }, 7000);

    return () => clearInterval(interval);
  }, [isLiveSimulationActive]);

  const toggleLiveSimulation = () => setIsLiveSimulationActive((prev) => !prev);

  const setTempUnit = (unit: "C" | "F") => {
    setTempUnitState(unit);
    if (typeof window !== "undefined") {
      localStorage.setItem(`${LOCAL_STORAGE_PREFIX}temp_unit`, unit);
    }
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts((prev) => {
      const updated = prev.map((a) =>
        a.id === alertId
          ? {
              ...a,
              status: "acknowledged" as const,
              acknowledgedAt: new Date().toISOString(),
            }
          : a
      );
      if (typeof window !== "undefined") {
        localStorage.setItem(`${LOCAL_STORAGE_PREFIX}alerts`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const resolveAlert = (alertId: string) => {
    setAlerts((prev) => {
      const updated = prev.map((a) =>
        a.id === alertId
          ? {
              ...a,
              status: "resolved" as const,
              resolvedAt: new Date().toISOString(),
              resolvedBy: "Marcus Vance (Lead Dispatcher)",
            }
          : a
      );
      if (typeof window !== "undefined") {
        localStorage.setItem(`${LOCAL_STORAGE_PREFIX}alerts`, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const createShipment = (newShipmentData: Omit<Shipment, "id">): Shipment => {
    const newId = `SHP-${800 + shipments.length + 1}`;
    const newShipment: Shipment = {
      ...newShipmentData,
      id: newId,
    };
    const updated = [newShipment, ...shipments];
    setShipments(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(`${LOCAL_STORAGE_PREFIX}shipments`, JSON.stringify(updated));
    }
    return newShipment;
  };

  const updateThresholds = (newThresholds: Partial<SystemThresholds>) => {
    const updated = { ...thresholds, ...newThresholds };
    setThresholds(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem(`${LOCAL_STORAGE_PREFIX}thresholds`, JSON.stringify(updated));
    }
  };

  const updateUser = (userData: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...userData }));
  };

  const login = async (email?: string, password?: string): Promise<boolean> => {
    setIsAuthenticated(true);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(`${LOCAL_STORAGE_PREFIX}auth`, "true");
      } catch {
        // ignore
      }
    }
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}auth`);
      } catch {
        // ignore
      }
    }
  };

  const updateOrganization = (orgData: Partial<Organization>) => {
    setOrganization((prev) => ({ ...prev, ...orgData }));
  };

  const resetToDemoDefaults = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}temp_unit`);
      localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}thresholds`);
      localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}alerts`);
      localStorage.removeItem(`${LOCAL_STORAGE_PREFIX}shipments`);
    }
    setShipments(initialShipments);
    setVehicles(initialVehicles);
    setDevices(initialDevices);
    setAlerts(initialAlerts);
    setAIInsights(initialAIInsights);
    setUser(initialUser);
    setOrganization(initialOrganization);
    setThresholds(DEFAULT_THRESHOLDS);
    setTempUnitState("C");
  };

  return (
    <GlacixContext.Provider
      value={{
        shipments,
        vehicles,
        devices,
        alerts,
        aiInsights,
        user,
        organization,
        thresholds,
        tempUnit,
        isLiveSimulationActive,
        searchQuery,
        selectedDateRange,
        lastSimulatedTick,
        isAuthenticated,
        login,
        logout,
        toggleLiveSimulation,
        setSearchQuery,
        setSelectedDateRange,
        setTempUnit,
        acknowledgeAlert,
        resolveAlert,
        createShipment,
        updateThresholds,
        updateUser,
        updateOrganization,
        resetToDemoDefaults,
      }}
    >
      {children}
    </GlacixContext.Provider>
  );
}

export function useGlacix() {
  const context = useContext(GlacixContext);
  if (!context) {
    throw new Error("useGlacix must be used within a GlacixProvider");
  }
  return context;
}
