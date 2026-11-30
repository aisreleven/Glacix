"use client";

import React, { useState, useEffect } from "react";
import { Search, X, ArrowRight, Cpu, ShieldCheck, Thermometer, Truck, FileText } from "lucide-react";
import Link from "next/link";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SEARCH_ITEMS = [
  {
    category: "Hardware Products",
    title: "GLACIX Go — Multi-Sensor Shipment Tracker",
    description: "Portable real-time cellular IoT device with GPS, temperature, and door shock telemetry.",
    href: "/products#glacix-go",
    icon: Cpu,
  },
  {
    category: "Hardware Products",
    title: "GLACIX Anchor — Warehouse Mesh Gateway",
    description: "Mains-powered cold storage gateway connecting up to 128 BLE probe nodes.",
    href: "/products#glacix-anchor",
    icon: Cpu,
  },
  {
    category: "Hardware Products",
    title: "GLACIX Lite — Offline Data Logger",
    description: "USB exportable multi-use temperature data logger for short-haul shipments.",
    href: "/products#glacix-lite",
    icon: Cpu,
  },
  {
    category: "Solutions",
    title: "Pharmaceutical Cold Chain Monitoring",
    description: "GDP compliant -80°C to +25°C vaccine and biologics monitoring with continuous chain of custody.",
    href: "/solutions#pharmaceutical",
    icon: Thermometer,
  },
  {
    category: "Solutions",
    title: "Refrigerated Transport Monitoring",
    description: "Reefer telematics, door event correlation, and predictive route delay modeling.",
    href: "/solutions#transport",
    icon: Truck,
  },
  {
    category: "Solutions",
    title: "Dairy & Frozen Food Monitoring",
    description: "Sub-zero ice cream and dairy preservation with automated anomaly alerts.",
    href: "/solutions#dairy-frozen",
    icon: ShieldCheck,
  },
  {
    category: "Resources",
    title: "Cold Chain GDP Compliance Guide (FDA 21 CFR Part 11)",
    description: "Regulatory blueprint for temperature mapping, audit logs, and electronic signatures.",
    href: "/about#compliance",
    icon: FileText,
  },
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_ITEMS.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-[#181715] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 border-b border-white/10 bg-[#141312]">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search GLACIX products, solutions, compliance guides..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-3 py-4 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-slate-400 hover:text-white mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-white/5 border border-white/10 rounded">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="p-3 max-h-96 overflow-y-auto divide-y divide-white/5">
          <div className="px-3 py-2 text-[11px] font-mono tracking-wider text-slate-400 uppercase">
            {query.trim() ? `Search Results (${filtered.length})` : "Recommended Topics"}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No matching products or solutions found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-start gap-3.5 p-3 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#FF6000]/50 group-hover:bg-[#FF6000]/10 transition-colors">
                    <Icon className="w-4 h-4 text-slate-300 group-hover:text-[#FF6000]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white group-hover:text-[#FF6000] transition-colors mt-0.5">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 transition-all self-center" />
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
