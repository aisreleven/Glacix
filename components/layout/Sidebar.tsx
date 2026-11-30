"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Activity,
  Truck,
  Package,
  Cpu,
  BrainCircuit,
  BellRing,
  FileBarChart2,
  Settings,
  HelpCircle,
  Radio,
  LogOut,
  Layers,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useGlacix } from "@/lib/context/GlacixContext";
import { BRAND } from "@/lib/constants";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    alerts,
    shipments,
    isLiveSimulationActive,
    toggleLiveSimulation,
    user,
    organization,
    logout,
  } = useGlacix();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const activeAlertsCount = alerts.filter((a) => a.status === "active").length;
  const inTransitCount = shipments.filter((s) => s.status === "in_transit").length;

  const navItems = [
    {
      name: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
      badge: null,
    },
    {
      name: "Live Monitoring",
      href: "/dashboard/monitoring",
      icon: Activity,
      badge: (
        <span className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          LIVE
        </span>
      ),
    },
    {
      name: "Fleet Tracking",
      href: "/dashboard/fleet",
      icon: Truck,
      badge: null,
    },
    {
      name: "Shipments",
      href: "/dashboard/shipments",
      icon: Package,
      badge: inTransitCount > 0 ? (
        <span className="text-[11px] font-mono text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full">
          {inTransitCount}
        </span>
      ) : null,
    },
    {
      name: "Devices",
      href: "/dashboard/devices",
      icon: Cpu,
      badge: null,
    },
    {
      name: "AI Intelligence",
      href: "/dashboard/intelligence",
      icon: BrainCircuit,
      badge: (
        <span className="text-[10px] font-mono text-sky-300 bg-sky-950/80 px-1.5 py-0.5 rounded border border-sky-400/30">
          AI
        </span>
      ),
    },
    {
      name: "Alerts",
      href: "/dashboard/alerts",
      icon: BellRing,
      badge: activeAlertsCount > 0 ? (
        <span className="text-[11px] font-mono font-bold text-rose-300 bg-rose-950/80 border border-rose-500/40 px-2 py-0.5 rounded-full animate-pulse">
          {activeAlertsCount}
        </span>
      ) : null,
    },
    {
      name: "Reports",
      href: "/dashboard/reports",
      icon: FileBarChart2,
      badge: null,
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-40 w-64 bg-navy-900 border-r border-slate-800/80 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 select-none",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand Logo Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/90 bg-navy-950/60">
          <Link href="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-black tracking-wider text-white font-mono">
                  {BRAND.name}
                </span>
                <span className="text-[9px] font-mono bg-sky-950 text-sky-400 border border-sky-600/40 px-1 py-0.2 rounded font-semibold">
                  TOWER
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono tracking-tight -mt-0.5">
                {BRAND.tagline}
              </p>
            </div>
          </Link>
        </div>

        {/* Live IoT Telemetry Heartbeat Status */}
        <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLiveSimulation}
              className={cn(
                "relative flex h-2.5 w-2.5 items-center justify-center cursor-pointer",
                isLiveSimulationActive ? "text-emerald-400" : "text-slate-500"
              )}
              title="Click to pause or resume simulated IoT telemetry"
            >
              {isLiveSimulationActive && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={cn(
                  "relative inline-flex rounded-full h-2 w-2",
                  isLiveSimulationActive ? "bg-emerald-400" : "bg-slate-500"
                )}
              />
            </button>
            <span className="text-[11px] font-mono text-slate-300">
              {isLiveSimulationActive ? "MQTT Stream Active" : "Stream Paused"}
            </span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400/90 bg-cyan-950/70 border border-cyan-500/30 px-1.5 py-0.5 rounded">
            MOCK
          </span>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard" || pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group",
                  isActive
                    ? "bg-sky-500/15 text-sky-300 border border-sky-500/30 shadow-sm"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "w-4 h-4 transition-colors",
                      isActive ? "text-sky-400" : "text-slate-400 group-hover:text-slate-200"
                    )}
                  />
                  <span>{item.name}</span>
                </div>
                {item.badge}
              </Link>
            );
          })}
        </nav>

        {/* Organization & User Profile at bottom */}
        <div className="p-3 border-t border-slate-800/90 bg-navy-950/80 space-y-2">
          {/* Organization badge */}
          <div className="px-2.5 py-2 rounded-lg bg-slate-900/90 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                Organization
              </span>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                ENTERPRISE
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-200 truncate mt-0.5">
              {organization.name}
            </p>
          </div>

          {/* User profile item */}
          <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-900/50 hover:bg-slate-800/60 transition-colors">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                MV
              </div>
              <div className="truncate">
                <p className="text-xs font-medium text-slate-200 truncate">{user.name}</p>
                <p className="text-[10px] text-slate-400 truncate">{user.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
              title="Sign Out of Control Tower"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
