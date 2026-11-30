"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataTag } from "@/components/ui/DemoDataTag";
import { useGlacix } from "@/lib/context/GlacixContext";
import {
  Settings,
  Building2,
  User,
  Bell,
  Thermometer,
  Cpu,
  Shield,
  Globe,
  RotateCcw,
  Save,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

export default function SettingsPage() {
  const {
    organization,
    updateOrganization,
    user,
    updateUser,
    thresholds,
    updateThresholds,
    tempUnit,
    setTempUnit,
    resetToDemoDefaults,
  } = useGlacix();

  const [activeTab, setActiveTab] = useState<
    | "organization"
    | "user"
    | "thresholds"
    | "notifications"
    | "devices"
    | "roles"
    | "localization"
  >("thresholds");

  // Local form states
  const [tempMinWarn, setTempMinWarn] = useState(thresholds.tempMinWarning);
  const [tempMaxWarn, setTempMaxWarn] = useState(thresholds.tempMaxWarning);
  const [tempMinCrit, setTempMinCrit] = useState(thresholds.tempMinCritical);
  const [tempMaxCrit, setTempMaxCrit] = useState(thresholds.tempMaxCritical);
  const [humMaxWarn, setHumMaxWarn] = useState(thresholds.humidityMaxWarning);
  const [doorTimeout, setDoorTimeout] = useState(thresholds.doorOpenTimeoutMinutes);

  const [orgName, setOrgName] = useState(organization.name);
  const [userName, setUserName] = useState(user.name);
  const [userEmail, setUserEmail] = useState(user.email);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveThresholds = (e: React.FormEvent) => {
    e.preventDefault();
    updateThresholds({
      tempMinWarning: Number(tempMinWarn),
      tempMaxWarning: Number(tempMaxWarn),
      tempMinCritical: Number(tempMinCrit),
      tempMaxCritical: Number(tempMaxCrit),
      humidityMaxWarning: Number(humMaxWarn),
      doorOpenTimeoutMinutes: Number(doorTimeout),
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSaveProfiles = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrganization({ name: orgName });
    updateUser({ name: userName, email: userEmail });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <DashboardShell>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              System Configuration & Telemetry Thresholds
            </h1>
            <DemoDataTag size="sm" text="LOCAL CONFIG" />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Global fleet parameters, alert triggers, units and organization security profiles.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (confirm("Reset demo data and configured thresholds to initial defaults?")) {
              resetToDemoDefaults();
              window.location.reload();
            }
          }}
          className="text-xs font-mono text-slate-400 hover:text-rose-400"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
          Reset Demo Defaults
        </Button>
      </div>

      {saveSuccess && (
        <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2 font-mono">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Preferences updated and persisted locally to browser state.
        </div>
      )}

      {/* Main Settings Tabs & Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar of Tabs (col-span 1) */}
        <Card className="col-span-1 p-2 bg-slate-900 border-slate-800 space-y-1">
          {(
            [
              { id: "thresholds", label: "Temperature & Humidity", icon: Thermometer },
              { id: "organization", label: "Organization Profile", icon: Building2 },
              { id: "user", label: "User Account & Role", icon: User },
              { id: "notifications", label: "Alert Notification Rules", icon: Bell },
              { id: "devices", label: "Device Sampling & Cadence", icon: Cpu },
              { id: "roles", label: "Access Control & Permissions", icon: Shield },
              { id: "localization", label: "Units, Timezone & Regional", icon: Globe },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-colors text-left ${
                  activeTab === item.id
                    ? "bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <Icon className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </Card>

        {/* Settings Form Panel (col-span 3) */}
        <Card className="col-span-1 lg:col-span-3 p-6 border-slate-800 bg-slate-900/90">
          {/* Tab 1: Temperature & Humidity Thresholds */}
          {activeTab === "thresholds" && (
            <form onSubmit={handleSaveThresholds} className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-white">
                  Temperature Excursion & Humidity Trigger Limits
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Define global telemetry excursion thresholds that generate real-time alarms.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
                  <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                    <Thermometer className="w-4 h-4" />
                    SOFT WARNING THRESHOLDS
                  </span>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Lower Temperature Warning (°C)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={tempMinWarn}
                      onChange={(e) => setTempMinWarn(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Upper Temperature Warning (°C)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={tempMaxWarn}
                      onChange={(e) => setTempMaxWarn(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
                  <span className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1.5">
                    <Thermometer className="w-4 h-4" />
                    CRITICAL EXCURSION LIMITS
                  </span>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Lower Temperature Critical Floor (°C)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={tempMinCrit}
                      onChange={(e) => setTempMinCrit(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Upper Temperature Critical Ceiling (°C)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={tempMaxCrit}
                      onChange={(e) => setTempMaxCrit(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <label className="block text-xs font-mono font-bold text-cyan-400">
                    Maximum Relative Humidity Ceiling (%RH)
                  </label>
                  <input
                    type="number"
                    value={humMaxWarn}
                    onChange={(e) => setHumMaxWarn(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                  />
                  <span className="text-[10px] text-slate-500 block">
                    Biopharma packaging safety caps relative humidity at 65% RH.
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                  <label className="block text-xs font-mono font-bold text-amber-400">
                    Door Open Timeout (Minutes)
                  </label>
                  <input
                    type="number"
                    value={doorTimeout}
                    onChange={(e) => setDoorTimeout(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                  />
                  <span className="text-[10px] text-slate-500 block">
                    Continuous seal break exceeding this generates Critical Door Breach alert.
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end">
                <Button type="submit" variant="primary" size="md">
                  <Save className="w-4 h-4 mr-1.5" />
                  Save Thresholds
                </Button>
              </div>
            </form>
          )}

          {/* Tab 2: Organization Profile */}
          {activeTab === "organization" && (
            <form onSubmit={handleSaveProfiles} className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-white">Organization Profile</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Manage corporate identity, operating license tier and active logistics hubs.
                </p>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Organization Legal Entity Name
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">SUBSCRIPTION TIER</span>
                  <span className="text-emerald-400 font-bold">{organization.tier}</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">MONITORED ASSET CAPACITY</span>
                  <span className="text-white font-bold">148 Telemetry Nodes</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end">
                <Button type="submit" variant="primary" size="md">
                  <Save className="w-4 h-4 mr-1.5" />
                  Save Organization
                </Button>
              </div>
            </form>
          )}

          {/* Tab 3: User Account */}
          {activeTab === "user" && (
            <form onSubmit={handleSaveProfiles} className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-white">Dispatcher User Profile</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Account identity, authorization level and notification channels.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs font-mono">
                <span className="text-slate-500 block text-[10px]">DISPATCHER ROLE</span>
                <span className="text-sky-300 font-bold">{user.role}</span>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end">
                <Button type="submit" variant="primary" size="md">
                  <Save className="w-4 h-4 mr-1.5" />
                  Save Profile
                </Button>
              </div>
            </form>
          )}

          {/* Tab 7: Units, Timezone & Localization */}
          {activeTab === "localization" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-white">Units & Regional Format</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Configure temperature measurement system and telemetry display clock.
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-mono text-slate-300">
                  Primary Temperature Unit
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTempUnit("C")}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                      tempUnit === "C"
                        ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                        : "bg-slate-950 text-slate-400 border border-slate-800"
                    }`}
                  >
                    Celsius (°C) — Standard Cold Chain
                  </button>
                  <button
                    onClick={() => setTempUnit("F")}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                      tempUnit === "F"
                        ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                        : "bg-slate-950 text-slate-400 border border-slate-800"
                    }`}
                  >
                    Fahrenheit (°F)
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-mono space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">System Timezone:</span>
                  <span className="text-white">UTC / GMT (Zulu Telemetry Sync)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Geodetic Datum:</span>
                  <span className="text-white">WGS 84 (GPS Standard)</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4, 5, 6: Informational enterprise panels */}
          {(activeTab === "notifications" || activeTab === "devices" || activeTab === "roles") && (
            <div className="space-y-4 font-sans text-xs">
              <h3 className="text-base font-semibold text-white capitalize">
                {activeTab.replace("_", " ")} Configuration
              </h3>
              <p className="text-slate-400">
                Enterprise parameters configured for demo operations. Connected to mock local state.
              </p>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Dispatch Push Webhooks:</span>
                  <span className="text-emerald-400 font-bold">ACTIVE (Local Bus)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">SMS Escalation Gateway:</span>
                  <span className="text-sky-300">Simulated Carrier</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Role-Based Access Control:</span>
                  <span className="text-emerald-400">Enforced (RBAC Level 3)</span>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </DashboardShell>
  );
}
