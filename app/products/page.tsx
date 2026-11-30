"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CorporateHeader } from "@/components/corporate/CorporateHeader";
import { CorporateFooter } from "@/components/corporate/CorporateFooter";
import { QuoteModal } from "@/components/corporate/QuoteModal";
import {
  Cpu,
  Radio,
  Thermometer,
  Box,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Battery,
  Wifi,
  Download,
} from "lucide-react";

export default function ProductsPage() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | undefined>();

  const openQuote = (prod?: string) => {
    setSelectedProduct(prod);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <CorporateHeader onOpenQuote={openQuote} />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#161513] via-[#1A1917] to-[#22201D] text-white py-16 sm:py-24 border-b border-white/10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
            HARDWARE CATALOG & SENSOR SPECIFICATIONS
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Industrial IoT Sensors Built for Extreme Thermal Environments
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            Engineered from the ground up for cold-chain reliability. Low-power wireless radios, ruggedized
            weatherproof enclosures, and high-accuracy calibrated thermal probes.
          </p>
        </div>
      </section>

      {/* Notice Banner: Concept Renders */}
      <div className="bg-slate-100 border-b border-slate-200 py-3 text-center text-xs text-slate-600 font-mono">
        <span>Notice: Visual hardware schematics presented below represent concept designs and specification architectures.</span>
      </div>

      {/* Product 1: GLACIX Go */}
      <section id="glacix-go" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 bg-[#0F172A] rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
              <div className="flex justify-between items-start">
                <span className="text-xs font-mono uppercase bg-sky-500/20 text-sky-400 border border-sky-500/30 px-2.5 py-1 rounded">
                  4G LTE-M / NB-IoT / GPS
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-white/10 px-2 py-0.5 rounded">
                  CONCEPT DESIGN
                </span>
              </div>
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-32 h-40 rounded-2xl bg-slate-950 border-4 border-sky-400/60 shadow-2xl flex flex-col items-center justify-center p-4">
                  <Cpu className="w-12 h-12 text-sky-400 mb-2 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-white tracking-widest">GLACIX GO</span>
                  <span className="text-[9px] text-emerald-400 font-mono mt-1">TELEMETRY LOCK</span>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between text-xs font-mono text-slate-300">
                <span>Operating: -30°C to +60°C</span>
                <span>IP67 Rated</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF6000] font-bold">
                MULTI-SENSOR SHIPMENT TRACKER
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">GLACIX Go</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                The flagship mobile tracker for high-value refrigerated loads. Houses a calibrated thermal probe,
                ambient humidity sensor, sensitive light intrusion detector, 3-axis accelerometer for transit shock,
                and a multi-constellation GPS engine.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Accuracy</span>
                  <span className="text-sm font-bold font-mono text-slate-900">±0.2°C calibrated</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Battery Life</span>
                  <span className="text-sm font-bold font-mono text-slate-900">Up to 90 Days</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Enclosure</span>
                  <span className="text-sm font-bold font-mono text-slate-900">IP67 Waterproof</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Sensors</span>
                  <span className="text-sm font-bold font-mono text-slate-900">Temp, RH, Light, G</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">SIM</span>
                  <span className="text-sm font-bold font-mono text-slate-900">Embedded Global eSIM</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Memory</span>
                  <span className="text-sm font-bold font-mono text-slate-900">10,000 Offline Logs</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => openQuote("GLACIX Go Cellular Tracker")}
                  className="px-6 py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
                >
                  Request GLACIX Go Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product 2: GLACIX Anchor */}
      <section id="glacix-anchor" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 font-bold">
                WAREHOUSE MESH GATEWAY
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">GLACIX Anchor</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                A permanent cold-room infrastructure gateway. Anchors to warehouse walls, connects via PoE or AC
                power, and aggregates telemetry from up to 128 multi-tiered wireless probe nodes across the facility.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Node Capacity</span>
                  <span className="text-sm font-bold font-mono text-slate-900">128 BLE / Sub-GHz</span>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Power Supply</span>
                  <span className="text-sm font-bold font-mono text-slate-900">100-240V AC / PoE</span>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Backup Battery</span>
                  <span className="text-sm font-bold font-mono text-slate-900">72 Hours LiFePO4</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => openQuote("GLACIX Anchor Gateway")}
                  className="px-6 py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
                >
                  Request Anchor Quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 bg-[#1C1B18] rounded-3xl p-8 text-white relative shadow-xl">
              <div className="flex justify-between items-start">
                <span className="text-xs font-mono uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded">
                  STATIONARY GATEWAY
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-white/10 px-2 py-0.5 rounded">
                  CONCEPT DESIGN
                </span>
              </div>
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-36 h-36 rounded-2xl bg-slate-900 border-4 border-emerald-400/60 shadow-2xl flex flex-col items-center justify-center p-4">
                  <Radio className="w-12 h-12 text-emerald-400 mb-2" />
                  <span className="text-xs font-mono font-bold text-white tracking-widest">GLACIX ANCHOR</span>
                  <span className="text-[9px] text-emerald-400 font-mono mt-1">MESH ONLINE</span>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between text-xs font-mono text-slate-300">
                <span>Ethernet + Cellular Fallback</span>
                <span>Relay Alarm Trigger</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product 3: GLACIX Lite */}
      <section id="glacix-lite" className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-8 text-white relative shadow-xl">
              <div className="flex justify-between items-start">
                <span className="text-xs font-mono uppercase bg-slate-500/20 text-slate-300 border border-slate-500/30 px-2.5 py-1 rounded">
                  OFFLINE USB LOGGER
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-white/10 px-2 py-0.5 rounded">
                  CONCEPT DESIGN
                </span>
              </div>
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-36 rounded-xl bg-slate-950 border-4 border-slate-400/60 shadow-xl flex flex-col items-center justify-center p-4">
                  <Box className="w-10 h-10 text-slate-300 mb-2" />
                  <span className="text-[10px] font-mono font-bold text-white tracking-widest">GLACIX LITE</span>
                  <span className="text-[8px] text-sky-400 font-mono mt-1">USB PLUG</span>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between text-xs font-mono text-slate-300">
                <span>Auto-PDF Generated</span>
                <span>32,000 Points</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-600 font-bold">
                PORTABLE OFFLINE DATA LOGGER
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">GLACIX Lite</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                An ultra-compact, cost-effective temperature logger designed for shipments where active cellular
                transmission is prohibited or impractical (such as commercial air freight cargo). Plug directly into
                any PC or tablet USB port at destination to generate an unalterable PDF audit record.
              </p>
              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => openQuote("GLACIX Lite USB Logger")}
                  className="px-6 py-3 rounded-full bg-[#FF6000] hover:bg-[#E65500] text-white text-xs font-bold transition-all shadow-md shadow-orange-600/20"
                >
                  Request GLACIX Lite Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product 4 & 5: Probe & Alert */}
      <section id="glacix-probe" className="py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* GLACIX Probe */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4">
              <span className="text-xs font-mono uppercase text-purple-600 font-bold bg-purple-50 px-2.5 py-1 rounded">
                EXTERNAL SENSOR ACCESSORY
              </span>
              <h3 className="text-2xl font-bold text-slate-900">GLACIX Probe</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Class A Pt100 / Pt1000 cryogenic insertion probe. Connects to GLACIX Go or Anchor for extreme
                environments (-80°C to +125°C) such as dry-ice vaccine containers and autoclave validation.
              </p>
              <button
                onClick={() => openQuote("GLACIX Probe")}
                className="mt-2 text-xs font-bold text-[#FF6000] hover:underline"
              >
                Quote Probe Accessory →
              </button>
            </div>

            {/* GLACIX Alert */}
            <div id="glacix-alert" className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4">
              <span className="text-xs font-mono uppercase text-amber-600 font-bold bg-amber-50 px-2.5 py-1 rounded">
                AUDIBLE & STROBE ALARM STATION
              </span>
              <h3 className="text-2xl font-bold text-slate-900">GLACIX Alert</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Local wall-mounted 95dB audible horn and optical red strobe beacon. Instantly warns packing crew
                and warehouse personnel when cold-room doors remain open beyond configured safety duration.
              </p>
              <button
                onClick={() => openQuote("GLACIX Alert")}
                className="mt-2 text-xs font-bold text-[#FF6000] hover:underline"
              >
                Quote Alert Station →
              </button>
            </div>
          </div>
        </div>
      </section>

      <CorporateFooter />
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} initialProduct={selectedProduct} />
    </div>
  );
}
